import React, { useEffect, useMemo, useState } from 'react';
import { Copy, LogOut, Plus, Trash2, UserPlus } from 'lucide-react';
import { ALL_LEAVES, SKILL_TREE } from '../data/editalTree';
import { getLevelInfo, getMascot } from '../data/gamification';
import { useGame } from '../context/GameContext';
import type { PlayerProfile } from '../types';

type DiffFilter = 'all' | 'me_ahead' | 'rival_ahead' | 'both_mastered' | 'both_pending';

export const AllianceCompareView: React.FC = () => {
  const {
    user,
    profile,
    alliances,
    allianceMembers,
    handleCreateAlliance,
    handleJoinAlliance,
    handleLeaveAlliance,
    handleDeleteAlliance,
    pendingInviteCode,
    clearPendingInviteCode,
    pushToast,
    getNodeStats,
    startLeaf,
  } = useGame();

  const [newName, setNewName] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [selectedRivalUid, setSelectedRivalUid] = useState<string>('');
  const [diffFilter, setDiffFilter] = useState<DiffFilter>('all');

  useEffect(() => {
    if (pendingInviteCode) {
      setJoinCode(pendingInviteCode);
    }
  }, [pendingInviteCode]);

  const rivalOptions = useMemo<PlayerProfile[]>(() => {
    return Object.values(allianceMembers).filter((m) => m.uid && m.uid !== profile.uid);
  }, [allianceMembers, profile.uid]);

  useEffect(() => {
    if (!selectedRivalUid && rivalOptions.length > 0) {
      setSelectedRivalUid(rivalOptions[0].uid);
    }
  }, [rivalOptions, selectedRivalUid]);

  const rival = rivalOptions.find((r) => r.uid === selectedRivalUid) || null;

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      pushToast(`${label} copiado.`, 'success');
    } catch {
      pushToast(`Copie: ${text}`, 'info');
    }
  };

  const leafRows = useMemo(() => {
    if (!rival) return [];
    return ALL_LEAVES.filter((l) => !(profile.hideDispensedIT && l.dispensed))
      .map((leaf) => {
        const myNode = profile.nodes[leaf.id];
        const rivalNode = rival.nodes?.[leaf.id];
        const meMaster = myNode?.status === 'mastered';
        const rivalMaster = rivalNode?.status === 'mastered';
        const myAcc = myNode && myNode.attempts > 0 ? Math.round((myNode.correct / myNode.attempts) * 100) : 0;
        const rivalAcc =
          rivalNode && rivalNode.attempts > 0 ? Math.round((rivalNode.correct / rivalNode.attempts) * 100) : 0;

        let tag: DiffFilter = 'both_pending';
        if (meMaster && rivalMaster) tag = 'both_mastered';
        else if (meMaster && !rivalMaster) tag = 'me_ahead';
        else if (!meMaster && rivalMaster) tag = 'rival_ahead';
        else if ((myNode?.attempts || 0) > (rivalNode?.attempts || 0)) tag = 'me_ahead';
        else if ((rivalNode?.attempts || 0) > (myNode?.attempts || 0)) tag = 'rival_ahead';

        return {
          leaf,
          meMaster,
          rivalMaster,
          myAttempts: myNode?.attempts || 0,
          rivalAttempts: rivalNode?.attempts || 0,
          myAcc,
          rivalAcc,
          tag,
        };
      })
      .filter((row) => diffFilter === 'all' || row.tag === diffFilter);
  }, [rival, profile, diffFilter]);

  const myRoot = getNodeStats('root', profile);
  const rivalRoot = rival ? getNodeStats('root', rival) : null;

  return (
    <div className="stack-md">
      <div className="panel-card">
        <h2 className="section-title">Alianças</h2>
        <p className="section-subtitle">
          Convide amigos por código ou link para comparar acertos e árvores folha por folha.
        </p>
      </div>

      {/* Create & Join Forms */}
      <div className="compare-duel-grid">
        <div className="panel-card">
          <h3 className="card-heading">Criar aliança</h3>
          <div className="form-inline-row">
            <input
              type="text"
              className="game-input"
              placeholder="Nome do grupo"
              aria-label="Nome do grupo"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={{ flex: 1, minWidth: 180 }}
            />
            <button
              type="button"
              className="btn-game btn-green"
              onClick={async () => {
                const created = await handleCreateAlliance(newName);
                if (created) setNewName('');
              }}
            >
              <Plus size={16} strokeWidth={2.2} aria-hidden="true" />
              Criar convite
            </button>
          </div>
        </div>

        <div className="panel-card">
          <h3 className="card-heading">Entrar com código</h3>
          <div className="form-inline-row">
            <input
              type="text"
              className="game-input"
              placeholder="Código de convite"
              aria-label="Código de convite"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              style={{ flex: 1, minWidth: 160, textTransform: 'uppercase' }}
            />
            <button
              type="button"
              className="btn-game btn-quiet"
              onClick={async () => {
                const joined = await handleJoinAlliance(joinCode);
                if (joined) {
                  setJoinCode('');
                  clearPendingInviteCode();
                }
              }}
            >
              <UserPlus size={16} strokeWidth={2.2} aria-hidden="true" />
              Entrar na aliança
            </button>
          </div>
        </div>
      </div>

      {/* Active Alliances List */}
      {alliances.length > 0 && (
        <div className="panel-card">
          <h3 className="card-heading">Suas alianças ({alliances.length})</h3>
          <div className="plain-list">
            {alliances.map((a) => {
              const inviteLink =
                typeof window !== 'undefined'
                  ? `${window.location.origin}/?invite=${a.inviteCode}`
                  : `/?invite=${a.inviteCode}`;
              const isCreator = user?.uid === a.creatorId;
              return (
                <div key={a.id} className="plain-list-row">
                  <div>
                    <div className="node-title" style={{ fontSize: 'var(--text-base)' }}>
                      {getMascot(a.creatorMascot).emoji} {a.name}
                    </div>
                    <div className="muted-meta">
                      Código: <strong>{a.inviteCode}</strong>, jogadores: {a.memberIds.length}/20
                    </div>
                  </div>
                  <div className="toolbar-actions">
                    <button
                      type="button"
                      className="btn-game btn-gold btn-sm"
                      onClick={() => copyText(inviteLink, 'Link de convite')}
                    >
                      <Copy size={14} strokeWidth={2.2} aria-hidden="true" />
                      Copiar link
                    </button>
                    <button
                      type="button"
                      className="btn-game btn-quiet btn-sm"
                      onClick={() => copyText(a.inviteCode, 'Código')}
                    >
                      Copiar código
                    </button>
                    {isCreator ? (
                      <button
                        type="button"
                        className="btn-game btn-quiet btn-sm"
                        aria-label="Excluir aliança"
                        onClick={() => handleDeleteAlliance(a.id)}
                      >
                        <Trash2 size={14} strokeWidth={2.2} color="#e11d48" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn-game btn-quiet btn-sm"
                        onClick={() => handleLeaveAlliance(a.id)}
                      >
                        <LogOut size={14} strokeWidth={2.2} aria-hidden="true" />
                        Sair
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison */}
      <div className="panel-card">
        <div className="panel-head-row" style={{ marginBottom: 16 }}>
          <h3 className="card-heading" style={{ margin: 0 }}>
            Comparar árvores
          </h3>
          {rivalOptions.length > 0 && (
            <select
              className="game-select"
              style={{ width: 'auto', minWidth: 220 }}
              aria-label="Escolher jogador para comparar"
              value={selectedRivalUid}
              onChange={(e) => setSelectedRivalUid(e.target.value)}
            >
              {rivalOptions.map((r) => (
                <option key={r.uid} value={r.uid}>
                  {r.displayName} (Nv. {getLevelInfo(r.xp).current.level})
                </option>
              ))}
            </select>
          )}
        </div>

        {!rival || !rivalRoot ? (
          <div className="empty-state">
            <p>Compartilhe um link de convite para comparar sua árvore com outro jogador.</p>
          </div>
        ) : (
          <div className="stack-md">
            <div className="compare-duel-grid">
              <div className="player-duel-card">
                <div className="duel-player-head">
                  <span style={{ fontSize: 32 }} aria-hidden="true">{getMascot(profile.mascotId).emoji}</span>
                  <div>
                    <div className="duel-name me">{profile.displayName} (você)</div>
                    <div className="muted-meta">
                      Nv. {getLevelInfo(profile.xp).current.level}, {getLevelInfo(profile.xp).current.title}
                    </div>
                  </div>
                </div>
                <div className="inline-stats spread">
                  <div className="stat-inline"><strong>{profile.xp}</strong><span>XP</span></div>
                  <div className="stat-inline"><strong>{myRoot.pct}%</strong><span>árvore</span></div>
                  <div className="stat-inline"><strong>{myRoot.accuracy}%</strong><span>acertos</span></div>
                </div>
              </div>

              <div className="player-duel-card rival">
                <div className="duel-player-head">
                  <span style={{ fontSize: 32 }} aria-hidden="true">{getMascot(rival.mascotId).emoji}</span>
                  <div>
                    <div className="duel-name rival">{rival.displayName}</div>
                    <div className="muted-meta">
                      Nv. {getLevelInfo(rival.xp).current.level}, {getLevelInfo(rival.xp).current.title}
                    </div>
                  </div>
                </div>
                <div className="inline-stats spread">
                  <div className="stat-inline"><strong>{rival.xp}</strong><span>XP</span></div>
                  <div className="stat-inline"><strong>{rivalRoot.pct}%</strong><span>árvore</span></div>
                  <div className="stat-inline"><strong>{rivalRoot.accuracy}%</strong><span>acertos</span></div>
                </div>
              </div>
            </div>

            <div className="plain-list">
              {(SKILL_TREE.children || []).map((branch) => {
                const me = getNodeStats(branch.id, profile);
                const rv = getNodeStats(branch.id, rival);
                return (
                  <div key={branch.id} className="compare-branch-row">
                    <div className="island-stats-line">
                      <span style={{ fontWeight: 700, color: '#292524' }}>{branch.title}</span>
                      <span>
                        Você {me.pct}% ({me.accuracy}%) vs {rival.displayName.split(' ')[0]} {rv.pct}% ({rv.accuracy}%)
                      </span>
                    </div>
                    <div className="stack-xs">
                      <div className="progress-track" style={{ height: 10 }}>
                        <div className="progress-fill blue" style={{ width: `${me.pct}%` }} />
                      </div>
                      <div className="progress-track" style={{ height: 10 }}>
                        <div className="progress-fill gold" style={{ width: `${rv.pct}%` }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div>
              <div className="filter-row" style={{ marginBottom: 12 }}>
                <button type="button" className={`chip-toggle ${diffFilter === 'all' ? 'active' : ''}`} onClick={() => setDiffFilter('all')}>
                  Todos
                </button>
                <button type="button" className={`chip-toggle ${diffFilter === 'me_ahead' ? 'active' : ''}`} onClick={() => setDiffFilter('me_ahead')}>
                  Você na frente
                </button>
                <button type="button" className={`chip-toggle ${diffFilter === 'rival_ahead' ? 'active' : ''}`} onClick={() => setDiffFilter('rival_ahead')}>
                  Amigo na frente
                </button>
                <button type="button" className={`chip-toggle ${diffFilter === 'both_mastered' ? 'active' : ''}`} onClick={() => setDiffFilter('both_mastered')}>
                  Ambos dominaram
                </button>
                <button type="button" className={`chip-toggle ${diffFilter === 'both_pending' ? 'active' : ''}`} onClick={() => setDiffFilter('both_pending')}>
                  Falta aos dois
                </button>
              </div>

              <div className="diff-table-wrap">
                <table className="diff-table">
                  <thead>
                    <tr>
                      <th>Subtópico</th>
                      <th>Você</th>
                      <th>{rival.displayName.split(' ')[0]}</th>
                      <th>Ação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leafRows.map((row) => (
                      <tr key={row.leaf.id}>
                        <td>
                          <strong>{row.leaf.title}</strong>
                          <div className="muted-meta">{row.leaf.editalRef}</div>
                        </td>
                        <td>
                          <span className={`node-status-pill ${row.meMaster ? 'mastered' : row.myAttempts > 0 ? 'in_progress' : 'neutral'}`}>
                            {row.meMaster ? 'Dominado' : `${row.myAcc}% (${row.myAttempts})`}
                          </span>
                        </td>
                        <td>
                          <span className={`node-status-pill ${row.rivalMaster ? 'mastered' : row.rivalAttempts > 0 ? 'in_progress' : 'neutral'}`}>
                            {row.rivalMaster ? 'Dominado' : `${row.rivalAcc}% (${row.rivalAttempts})`}
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="btn-game btn-quiet btn-sm"
                            onClick={() => startLeaf(row.leaf.id, false)}
                          >
                            Treinar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
