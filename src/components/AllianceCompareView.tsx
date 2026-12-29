import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, LogOut, Plus, Trash2, UserPlus } from 'lucide-react';
import { ALL_LEAVES, SKILL_TREE } from '../data/editalTree';
import { getLevelInfo } from '../data/gamification';
import { useGame } from '../context/GameContext';
import type { LeafProgress, NodeStats, PlayerProfile } from '../types';
import { MascotCrest } from './CrestIcon';

type DiffFilter = 'all' | 'me_ahead' | 'rival_ahead' | 'both_mastered' | 'both_pending';

const ME_COLOR = '#266088';
const RIVAL_COLORS = ['#bc831c', '#1d7a42', '#b8422b', '#7b3f74', '#1f7a7a', '#8c5a2b'];

interface ParticipantEntry {
  player: PlayerProfile;
  isMe: boolean;
  color: string;
  shortName: string;
  rootStats: NodeStats;
}

function getShortName(displayName: string, fallback = 'Jogador'): string {
  const trimmed = (displayName || '').trim();
  if (!trimmed) return fallback;
  return trimmed.split(/\s+/)[0];
}

function compareLeafProgress(a?: LeafProgress, b?: LeafProgress): number {
  const aMaster = a?.status === 'mastered';
  const bMaster = b?.status === 'mastered';
  if (aMaster && !bMaster) return 1;
  if (!aMaster && bMaster) return -1;
  const aAtt = a?.attempts || 0;
  const bAtt = b?.attempts || 0;
  if (aAtt !== bAtt) return aAtt > bAtt ? 1 : -1;
  const aCor = a?.correct || 0;
  const bCor = b?.correct || 0;
  if (aCor !== bCor) return aCor > bCor ? 1 : -1;
  return 0;
}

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
  const [selectedAllianceId, setSelectedAllianceId] = useState<string>('all');
  const [selectedRivalUids, setSelectedRivalUids] = useState<string[]>([]);
  const [diffFilter, setDiffFilter] = useState<DiffFilter>('all');
  const [onlyNonZero, setOnlyNonZero] = useState<boolean>(true);

  useEffect(() => {
    if (pendingInviteCode) {
      setJoinCode(pendingInviteCode);
    }
  }, [pendingInviteCode]);

  useEffect(() => {
    if (
      selectedAllianceId !== 'all' &&
      !alliances.some((a) => a.id === selectedAllianceId)
    ) {
      setSelectedAllianceId('all');
    }
  }, [alliances, selectedAllianceId]);

  const activeAlliance = useMemo(
    () =>
      selectedAllianceId === 'all'
        ? null
        : alliances.find((a) => a.id === selectedAllianceId) || null,
    [alliances, selectedAllianceId]
  );

  const visibleRivalOptions = useMemo<PlayerProfile[]>(() => {
    return Object.values(allianceMembers)
      .filter((m) => {
        if (!m.uid || m.uid === profile.uid) return false;
        if (activeAlliance && !activeAlliance.memberIds.includes(m.uid)) return false;
        return true;
      })
      .sort((a, b) => (b.xp || 0) - (a.xp || 0));
  }, [allianceMembers, profile.uid, activeAlliance]);

  useEffect(() => {
    const allowedIds = new Set(visibleRivalOptions.map((r) => r.uid));
    setSelectedRivalUids((prev) => {
      const kept = prev.filter((uid) => allowedIds.has(uid));
      if (kept.length > 0) {
        return kept.length === prev.length ? prev : kept;
      }
      if (visibleRivalOptions.length > 0) {
        return visibleRivalOptions.slice(0, 4).map((r) => r.uid);
      }
      return prev.length === 0 ? prev : [];
    });
  }, [visibleRivalOptions]);

  const rivalColorMap = useMemo(() => {
    const map: Record<string, string> = {};
    visibleRivalOptions.forEach((r, idx) => {
      map[r.uid] = RIVAL_COLORS[idx % RIVAL_COLORS.length];
    });
    return map;
  }, [visibleRivalOptions]);

  const selectedRivals = useMemo<PlayerProfile[]>(() => {
    const chosen = new Set(selectedRivalUids);
    return visibleRivalOptions.filter((r) => chosen.has(r.uid));
  }, [visibleRivalOptions, selectedRivalUids]);

  const participants = useMemo<ParticipantEntry[]>(() => {
    const meEntry: ParticipantEntry = {
      player: profile,
      isMe: true,
      color: ME_COLOR,
      shortName: 'Você',
      rootStats: getNodeStats('root', profile),
    };
    const rivalEntries: ParticipantEntry[] = selectedRivals.map((r) => ({
      player: r,
      isMe: false,
      color: rivalColorMap[r.uid] || RIVAL_COLORS[0],
      shortName: getShortName(r.displayName),
      rootStats: getNodeStats('root', r),
    }));
    return [meEntry, ...rivalEntries];
  }, [profile, selectedRivals, rivalColorMap, getNodeStats]);

  const rankByUid = useMemo(() => {
    const sorted = [...participants].sort((a, b) => {
      if (b.rootStats.pct !== a.rootStats.pct) return b.rootStats.pct - a.rootStats.pct;
      if ((b.player.xp || 0) !== (a.player.xp || 0)) return (b.player.xp || 0) - (a.player.xp || 0);
      return b.rootStats.accuracy - a.rootStats.accuracy;
    });
    const map: Record<string, number> = {};
    sorted.forEach((p, idx) => {
      const prev = idx > 0 ? sorted[idx - 1] : null;
      const isTie =
        prev &&
        prev.rootStats.pct === p.rootStats.pct &&
        (prev.player.xp || 0) === (p.player.xp || 0) &&
        prev.rootStats.accuracy === p.rootStats.accuracy;
      map[p.player.uid || '__me__'] = isTie ? map[prev.player.uid || '__me__'] : idx + 1;
    });
    return map;
  }, [participants]);

  const toggleRival = (uid: string) => {
    setSelectedRivalUids((prev) => {
      if (prev.includes(uid)) {
        if (prev.length <= 1) return prev;
        return prev.filter((id) => id !== uid);
      }
      return [...prev, uid];
    });
  };

  const selectAllRivals = () => {
    setSelectedRivalUids(visibleRivalOptions.map((r) => r.uid));
  };

  const selectOnlyFirstRival = () => {
    if (visibleRivalOptions.length > 0) {
      setSelectedRivalUids([visibleRivalOptions[0].uid]);
    }
  };

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      pushToast(`${label} copiado.`, 'success');
    } catch {
      pushToast(`Copie: ${text}`, 'info');
    }
  };

  const isMultiRival = selectedRivals.length > 1;

  const leafRows = useMemo(() => {
    if (selectedRivals.length === 0) return [];
    return ALL_LEAVES.map((leaf) => {
      const myNode = profile.nodes[leaf.id];
      const meMaster = myNode?.status === 'mastered';
      const myAttempts = myNode?.attempts || 0;
      const myAcc =
        myNode && myNode.attempts > 0
          ? Math.round((myNode.correct / myNode.attempts) * 100)
          : 0;

      const rivalsData = selectedRivals.map((r) => {
        const node = r.nodes?.[leaf.id];
        const mastered = node?.status === 'mastered';
        const attempts = node?.attempts || 0;
        const acc =
          node && node.attempts > 0
            ? Math.round((node.correct / node.attempts) * 100)
            : 0;
        return {
          uid: r.uid,
          node,
          mastered,
          attempts,
          acc,
        };
      });

      const allMastered = meMaster && rivalsData.every((r) => r.mastered);
      const noneMastered = !meMaster && rivalsData.every((r) => !r.mastered);
      const meAheadAll = rivalsData.every((r) => compareLeafProgress(myNode, r.node) > 0);
      const anyRivalAhead = rivalsData.some((r) => compareLeafProgress(r.node, myNode) > 0);
      const hasActivity =
        myAttempts > 0 || meMaster || rivalsData.some((r) => r.attempts > 0 || r.mastered);

      return {
        leaf,
        meMaster,
        myAttempts,
        myAcc,
        rivalsData,
        allMastered,
        noneMastered,
        meAheadAll,
        anyRivalAhead,
        hasActivity,
      };
    }).filter((row) => {
      if (onlyNonZero && !row.hasActivity) return false;
      if (diffFilter === 'all') return true;
      if (diffFilter === 'both_mastered') return row.allMastered;
      if (diffFilter === 'both_pending') return row.noneMastered;
      if (diffFilter === 'me_ahead') return row.meAheadAll;
      if (diffFilter === 'rival_ahead') return row.anyRivalAhead;
      return true;
    });
  }, [selectedRivals, profile, diffFilter, onlyNonZero]);

  return (
    <div className="stack-md">
      <div className="panel-card">
        <h2 className="section-title">Alianças</h2>
        <p className="section-subtitle">
          Convide amigos por código ou link para comparar acertos e árvores folha por folha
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
              style={{ flex: 1, minWidth: 0 }}
            />
            <button
              type="button"
              className="btn-game btn-green"
              onClick={async () => {
                const created = await handleCreateAlliance(newName);
                if (created) setNewName('');
              }}
            >
              <Plus size={15} strokeWidth={1.85} aria-hidden="true" />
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
              style={{ flex: 1, minWidth: 0, textTransform: 'uppercase' }}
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
              <UserPlus size={15} strokeWidth={1.85} aria-hidden="true" />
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
                    <div className="alliance-row-title">
                      <MascotCrest mascotId={a.creatorMascot} size="xs" />
                      <span>{a.name}</span>
                    </div>
                    <div className="muted-meta" style={{ marginTop: 2 }}>
                      Código: <strong>{a.inviteCode}</strong>, jogadores: {a.memberIds.length}/20
                    </div>
                  </div>
                  <div className="toolbar-actions">
                    <button
                      type="button"
                      className="btn-game btn-gold btn-sm"
                      onClick={() => copyText(inviteLink, 'Link de convite')}
                    >
                      <Copy size={14} strokeWidth={1.85} aria-hidden="true" />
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
                        <Trash2 size={14} strokeWidth={1.85} color="#b8422b" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn-game btn-quiet btn-sm"
                        onClick={() => handleLeaveAlliance(a.id)}
                      >
                        <LogOut size={14} strokeWidth={1.85} aria-hidden="true" />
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

      {/* Multi-Player Comparison */}
      <div className="panel-card">
        <div className="panel-head-row" style={{ marginBottom: 12 }}>
          <h3 className="card-heading" style={{ margin: 0 }}>
            Comparar árvores
          </h3>
          {alliances.length > 1 && (
            <select
              className="game-select"
              style={{ width: 'auto', minWidth: 0, maxWidth: '100%' }}
              aria-label="Filtrar jogadores por grupo"
              value={selectedAllianceId}
              onChange={(e) => setSelectedAllianceId(e.target.value)}
            >
              <option value="all">Todos os grupos</option>
              {alliances.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          )}
        </div>

        {visibleRivalOptions.length === 0 ? (
          <div className="empty-state">
            <p>
              {activeAlliance
                ? 'Nenhum outro jogador neste grupo ainda'
                : 'Compartilhe um link de convite para comparar sua árvore com outro jogador'}
            </p>
          </div>
        ) : (
          <div className="stack-md">
            {/* Multi-select Member Picker */}
            <div className="compare-picker-bar">
              <div className="compare-picker-row">
                {visibleRivalOptions.map((r) => {
                  const active = selectedRivalUids.includes(r.uid);
                  const dotColor = rivalColorMap[r.uid] || RIVAL_COLORS[0];
                  return (
                    <button
                      key={r.uid}
                      type="button"
                      className={`chip-toggle compare-member-chip ${active ? 'active' : ''}`}
                      aria-pressed={active}
                      onClick={() => toggleRival(r.uid)}
                    >
                      <span
                        className="player-dot"
                        style={{ backgroundColor: dotColor }}
                        aria-hidden="true"
                      />
                      <MascotCrest mascotId={r.mascotId} size="xs" />
                      <span>
                        {getShortName(r.displayName)} (Nv. {getLevelInfo(r.xp).current.level})
                      </span>
                      {active && <Check size={13} strokeWidth={2.2} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              {visibleRivalOptions.length > 1 && (
                <div className="compare-picker-actions">
                  <span className="muted-meta tabular">
                    {selectedRivals.length}/{visibleRivalOptions.length} selecionados
                  </span>
                  <button
                    type="button"
                    className="btn-game btn-quiet btn-sm"
                    disabled={selectedRivals.length === visibleRivalOptions.length}
                    onClick={selectAllRivals}
                  >
                    Todos
                  </button>
                  <button
                    type="button"
                    className="btn-game btn-quiet btn-sm"
                    disabled={selectedRivals.length <= 1}
                    onClick={selectOnlyFirstRival}
                  >
                    Só 1
                  </button>
                </div>
              )}
            </div>

            {selectedRivals.length === 0 ? (
              <div className="empty-state">
                <p>Selecione pelo menos um jogador acima</p>
              </div>
            ) : (
              <>
                {/* Player Summary Cards Grid */}
                <div className="compare-players-grid">
                  {participants.map((p) => {
                    const rankKey = p.player.uid || '__me__';
                    const rank = rankByUid[rankKey] || 1;
                    const lvl = getLevelInfo(p.player.xp).current;
                    return (
                      <div
                        key={rankKey}
                        className="player-duel-card"
                        style={{ borderLeftColor: p.color }}
                      >
                        <div className="duel-head-row">
                          <div className="duel-player-head" style={{ minWidth: 0 }}>
                            <MascotCrest mascotId={p.player.mascotId} size="md" />
                            <div style={{ minWidth: 0 }}>
                              <div className="duel-name-line">
                                <span
                                  className="player-dot"
                                  style={{ backgroundColor: p.color }}
                                  aria-hidden="true"
                                />
                                <span className="duel-name">
                                  {p.player.displayName}
                                  {p.isMe ? ' (você)' : ''}
                                </span>
                              </div>
                              <div className="muted-meta">
                                Nv. {lvl.level}, {lvl.title}
                              </div>
                            </div>
                          </div>
                          <span className={`node-status-pill ${rank === 1 ? 'mastered' : 'neutral'}`}>
                            #{rank}
                          </span>
                        </div>

                        <div className="inline-stats spread">
                          <div className="stat-inline">
                            <strong>{p.player.xp}</strong>
                            <span>XP</span>
                          </div>
                          <div className="stat-inline">
                            <strong>{p.rootStats.pct}%</strong>
                            <span>árvore</span>
                          </div>
                          <div className="stat-inline">
                            <strong>{p.rootStats.accuracy}%</strong>
                            <span>acertos</span>
                          </div>
                          <div className="stat-inline">
                            <strong>
                              {Object.values(p.player.nodes || {}).reduce(
                                (sum, n) => sum + (n?.attempts || 0),
                                0
                              )}
                            </strong>
                            <span>questões respondidas</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Branch-by-Branch Multi-Player Bars */}
                <div className="plain-list">
                  {(SKILL_TREE.children || []).map((branch) => (
                    <div key={branch.id} className="compare-branch-row">
                      <div className="compare-branch-title">{branch.title}</div>
                      <div className="stack-xs">
                        {participants.map((p) => {
                          const st = getNodeStats(branch.id, p.player);
                          return (
                            <div key={`${branch.id}-${p.player.uid || '__me__'}`} className="compare-bar-line">
                              <span className="compare-bar-label">
                                <span
                                  className="player-dot"
                                  style={{ backgroundColor: p.color }}
                                  aria-hidden="true"
                                />
                                <span className="compare-bar-name">{p.shortName}</span>
                              </span>
                              <div className="progress-track" style={{ height: 9 }}>
                                <div
                                  className="progress-fill custom-tone"
                                  style={
                                    {
                                      width: `${st.pct}%`,
                                      '--bar-color': p.color,
                                    } as React.CSSProperties
                                  }
                                />
                              </div>
                              <span className="compare-bar-stat">
                                {st.pct}% ({st.accuracy}%)
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Leaf-by-Leaf Multi-Column Table */}
                <div>
                  <div className="filter-row compare-filter-bar" style={{ marginBottom: 12 }}>
                    <button
                      type="button"
                      className={`chip-toggle ${diffFilter === 'all' ? 'active' : ''}`}
                      onClick={() => setDiffFilter('all')}
                    >
                      Todos
                    </button>
                    <button
                      type="button"
                      className={`chip-toggle ${diffFilter === 'me_ahead' ? 'active' : ''}`}
                      onClick={() => setDiffFilter('me_ahead')}
                    >
                      Você na frente
                    </button>
                    <button
                      type="button"
                      className={`chip-toggle ${diffFilter === 'rival_ahead' ? 'active' : ''}`}
                      onClick={() => setDiffFilter('rival_ahead')}
                    >
                      {isMultiRival ? 'Grupo na frente' : 'Amigo na frente'}
                    </button>
                    <button
                      type="button"
                      className={`chip-toggle ${diffFilter === 'both_mastered' ? 'active' : ''}`}
                      onClick={() => setDiffFilter('both_mastered')}
                    >
                      {isMultiRival ? 'Todos dominaram' : 'Ambos dominaram'}
                    </button>
                    <button
                      type="button"
                      className={`chip-toggle ${diffFilter === 'both_pending' ? 'active' : ''}`}
                      onClick={() => setDiffFilter('both_pending')}
                    >
                      {isMultiRival ? 'Falta a todos' : 'Falta aos dois'}
                    </button>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={onlyNonZero}
                      className={`filter-switch ${onlyNonZero ? 'is-on' : ''}`}
                      onClick={() => setOnlyNonZero((prev) => !prev)}
                    >
                      <span className="filter-switch-track" aria-hidden="true">
                        <span className="filter-switch-thumb" />
                      </span>
                      <span className="filter-switch-label">Não zerados</span>
                    </button>
                  </div>

                  <div className="diff-table-wrap">
                    <table className="diff-table">
                      <thead>
                        <tr>
                          <th className="subtopic-col">Subtópico</th>
                          {participants.map((p) => (
                            <th key={`th-${p.player.uid || '__me__'}`} className="player-col-head">
                              <span className="player-col-label">
                                <span
                                  className="player-dot"
                                  style={{ backgroundColor: p.color }}
                                  aria-hidden="true"
                                />
                                <span>{p.shortName}</span>
                              </span>
                            </th>
                          ))}
                          <th>Ação</th>
                        </tr>
                      </thead>
                      <tbody>
                        {leafRows.length === 0 ? (
                          <tr>
                            <td
                              colSpan={participants.length + 2}
                              className="muted-meta"
                              style={{ textAlign: 'center', padding: '16px 12px' }}
                            >
                              Nenhum subtópico encontrado para este filtro
                            </td>
                          </tr>
                        ) : (
                          leafRows.map((row) => (
                            <tr key={row.leaf.id}>
                              <td className="subtopic-col">
                                <strong>{row.leaf.title}</strong>
                                <div className="muted-meta">{row.leaf.editalRef}</div>
                              </td>
                              <td className="player-col-cell">
                                <span
                                  className={`node-status-pill ${
                                    row.meMaster ? 'mastered' : row.myAttempts > 0 ? 'in_progress' : 'neutral'
                                  }`}
                                >
                                  {row.meMaster ? 'Dominado' : `${row.myAcc}% (${row.myAttempts})`}
                                </span>
                              </td>
                              {row.rivalsData.map((rd) => (
                                <td key={`td-${row.leaf.id}-${rd.uid}`} className="player-col-cell">
                                  <span
                                    className={`node-status-pill ${
                                      rd.mastered ? 'mastered' : rd.attempts > 0 ? 'in_progress' : 'neutral'
                                    }`}
                                  >
                                    {rd.mastered ? 'Dominado' : `${rd.acc}% (${rd.attempts})`}
                                  </span>
                                </td>
                              ))}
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
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
