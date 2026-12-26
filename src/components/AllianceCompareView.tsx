import React, { useEffect, useMemo, useState } from 'react';
import { Copy, LogOut, PlusCircle, Swords, Trash2, UserPlus } from 'lucide-react';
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
    handleSignIn,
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
      pushToast(`${label} copiado!`, 'success');
    } catch {
      pushToast(`Copie manualmente: ${text}`, 'info');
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="panel-card">
        <h2 className="section-title">⚔️ Alianças & Duelo de Árvores</h2>
        <p className="section-subtitle">
          Convide amigos para estudar juntos para a Câmara de Cuiabá e compare acertos, XP e progresso folha por folha!
        </p>

        {!user && (
          <div className="auth-banner" style={{ marginTop: 14, marginBottom: 0 }}>
            <div>
              <strong style={{ color: '#78350f' }}>Entre com Google para criar ou entrar em uma aliança.</strong>
              {pendingInviteCode && (
                <div style={{ fontSize: '0.84rem', color: '#92400e', fontWeight: 700 }}>
                  Convite detectado: <strong>{pendingInviteCode}</strong>
                </div>
              )}
            </div>
            <button type="button" className="btn-game btn-green btn-sm" onClick={handleSignIn}>
              Entrar com Google
            </button>
          </div>
        )}
      </div>

      {/* Create & Join Forms */}
      <div className="compare-duel-grid">
        <div className="panel-card">
          <h3 style={{ margin: '0 0 10px', fontFamily: 'var(--font-display)', color: '#4f2c12' }}>
            <PlusCircle size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Criar Nova Aliança
          </h3>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <input
              type="text"
              className="game-input"
              placeholder="Nome do clã (ex.: Esquadrão Cuiabá)"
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
              Criar Convite
            </button>
          </div>
        </div>

        <div className="panel-card">
          <h3 style={{ margin: '0 0 10px', fontFamily: 'var(--font-display)', color: '#4f2c12' }}>
            <UserPlus size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Entrar com Código de Convite
          </h3>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <input
              type="text"
              className="game-input"
              placeholder="Ex.: CMC9X2K7A"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              style={{ flex: 1, minWidth: 160, textTransform: 'uppercase' }}
            />
            <button
              type="button"
              className="btn-game btn-blue"
              onClick={async () => {
                const joined = await handleJoinAlliance(joinCode);
                if (joined) {
                  setJoinCode('');
                  clearPendingInviteCode();
                }
              }}
            >
              Entrar
            </button>
          </div>
        </div>
      </div>

      {/* Active Alliances List */}
      {alliances.length > 0 && (
        <div className="panel-card">
          <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--font-display)', color: '#4f2c12' }}>
            Suas Alianças ({alliances.length})
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {alliances.map((a) => {
              const inviteLink =
                typeof window !== 'undefined'
                  ? `${window.location.origin}/?invite=${a.inviteCode}`
                  : `/?invite=${a.inviteCode}`;
              const isCreator = user?.uid === a.creatorId;
              return (
                <div key={a.id} className="node-card">
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: '#292524' }}>
                      {getMascot(a.creatorMascot).emoji} {a.name}
                    </div>
                    <div style={{ fontSize: '0.84rem', color: '#57534e', fontWeight: 700 }}>
                      Código: <strong>{a.inviteCode}</strong> • Jogadores: {a.memberIds.length}/20
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn-game btn-gold btn-sm"
                      onClick={() => copyText(inviteLink, 'Link de convite')}
                    >
                      <Copy size={14} /> Copiar Link
                    </button>
                    <button
                      type="button"
                      className="btn-game btn-blue btn-sm"
                      onClick={() => copyText(a.inviteCode, 'Código')}
                    >
                      Código
                    </button>
                    {isCreator ? (
                      <button
                        type="button"
                        className="btn-game btn-rose btn-sm"
                        onClick={() => handleDeleteAlliance(a.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn-game btn-wood btn-sm"
                        onClick={() => handleLeaveAlliance(a.id)}
                      >
                        <LogOut size={14} /> Sair
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Arena */}
      <div className="panel-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', color: '#4f2c12' }}>
            <Swords size={20} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Comparador de Árvores Lado a Lado
          </h3>
          {rivalOptions.length > 0 && (
            <select
              className="game-select"
              style={{ width: 'auto', minWidth: 220 }}
              value={selectedRivalUid}
              onChange={(e) => setSelectedRivalUid(e.target.value)}
            >
              {rivalOptions.map((r) => (
                <option key={r.uid} value={r.uid}>
                  {getMascot(r.mascotId).emoji} {r.displayName} (Nv. {getLevelInfo(r.xp).current.level})
                </option>
              ))}
            </select>
          )}
        </div>

        {!rival || !rivalRoot ? (
          <div style={{ textAlign: 'center', padding: 24, color: '#78716c', fontWeight: 700 }}>
            Crie uma aliança acima, copie o link de convite e envie para um amigo! Assim que ele entrar, a árvore dele aparecerá lado a lado com a sua aqui.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Duel Header Cards */}
            <div className="compare-duel-grid">
              <div className="player-duel-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 36 }}>{getMascot(profile.mascotId).emoji}</span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: '#0369a1' }}>
                      {profile.displayName} (Você)
                    </div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#57534e' }}>
                      Nv. {getLevelInfo(profile.xp).current.level} • {getLevelInfo(profile.xp).current.title}
                    </div>
                  </div>
                </div>
                <div className="stats-mini-grid">
                  <div className="stat-pill-box">
                    <div className="stat-pill-val">{profile.xp}</div>
                    <div className="stat-pill-lbl">XP</div>
                  </div>
                  <div className="stat-pill-box">
                    <div className="stat-pill-val">{myRoot.pct}%</div>
                    <div className="stat-pill-lbl">Árvore</div>
                  </div>
                  <div className="stat-pill-box">
                    <div className="stat-pill-val">{myRoot.accuracy}%</div>
                    <div className="stat-pill-lbl">Acertos</div>
                  </div>
                </div>
              </div>

              <div className="player-duel-card rival">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 36 }}>{getMascot(rival.mascotId).emoji}</span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: '#be123c' }}>
                      {rival.displayName}
                    </div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#57534e' }}>
                      Nv. {getLevelInfo(rival.xp).current.level} • {getLevelInfo(rival.xp).current.title}
                    </div>
                  </div>
                </div>
                <div className="stats-mini-grid">
                  <div className="stat-pill-box">
                    <div className="stat-pill-val">{rival.xp}</div>
                    <div className="stat-pill-lbl">XP</div>
                  </div>
                  <div className="stat-pill-box">
                    <div className="stat-pill-val">{rivalRoot.pct}%</div>
                    <div className="stat-pill-lbl">Árvore</div>
                  </div>
                  <div className="stat-pill-box">
                    <div className="stat-pill-val">{rivalRoot.accuracy}%</div>
                    <div className="stat-pill-lbl">Acertos</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Branch Comparison Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {(SKILL_TREE.children || []).map((branch) => {
                const me = getNodeStats(branch.id, profile);
                const rv = getNodeStats(branch.id, rival);
                return (
                  <div
                    key={branch.id}
                    style={{
                      background: '#fff',
                      border: '2.5px solid #e7e0d2',
                      borderRadius: 16,
                      padding: 12,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-display)', fontWeight: 700, color: '#4f2c12', marginBottom: 6 }}>
                      <span>{branch.icon} {branch.title}</span>
                      <span style={{ fontSize: '0.84rem' }}>
                        Você {me.pct}% ({me.accuracy}% ac.) × Amigo {rv.pct}% ({rv.accuracy}% ac.)
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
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

            {/* Leaf-by-Leaf Differential Table */}
            <div>
              <div className="filter-row" style={{ marginBottom: 10 }}>
                <button type="button" className={`chip-toggle ${diffFilter === 'all' ? 'active' : ''}`} onClick={() => setDiffFilter('all')}>
                  Todos
                </button>
                <button type="button" className={`chip-toggle ${diffFilter === 'me_ahead' ? 'active' : ''}`} onClick={() => setDiffFilter('me_ahead')}>
                  Estou na frente
                </button>
                <button type="button" className={`chip-toggle ${diffFilter === 'rival_ahead' ? 'active' : ''}`} onClick={() => setDiffFilter('rival_ahead')}>
                  Amigo na frente
                </button>
                <button type="button" className={`chip-toggle ${diffFilter === 'both_mastered' ? 'active' : ''}`} onClick={() => setDiffFilter('both_mastered')}>
                  Ambos dominaram
                </button>
                <button type="button" className={`chip-toggle ${diffFilter === 'both_pending' ? 'active' : ''}`} onClick={() => setDiffFilter('both_pending')}>
                  Falta pros dois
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
                          <div style={{ fontSize: '0.75rem', color: '#78716c' }}>{row.leaf.editalRef}</div>
                        </td>
                        <td>
                          <span className={`node-status-pill ${row.meMaster ? 'mastered' : row.myAttempts > 0 ? 'in_progress' : 'not_started'}`}>
                            {row.meMaster ? '✓ Dominado' : `${row.myAcc}% (${row.myAttempts})`}
                          </span>
                        </td>
                        <td>
                          <span className={`node-status-pill ${row.rivalMaster ? 'mastered' : row.rivalAttempts > 0 ? 'in_progress' : 'not_started'}`}>
                            {row.rivalMaster ? '✓ Dominado' : `${row.rivalAcc}% (${row.rivalAttempts})`}
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="btn-game btn-green btn-sm"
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
