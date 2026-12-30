import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { QualityPreset } from './game/constants';
import { FlappyCanyonEngine, type GameHudSnapshot } from './game/engine';
import {
  LeaderboardClient,
  type LeaderboardSnapshot
} from './game/leaderboardClient';
import {
  buildRankedLeaderboard,
  evaluateKartRace,
  type KartRaceState,
  type OvertakeEvent
} from './game/raceTracker';
import {
  loadPlayerName,
  loadSessionState,
  savePlayerName,
  saveSessionState,
  type SessionState
} from './game/storage';

const INITIAL_HUD: GameHudSnapshot = {
  phase: 'ready',
  score: 0,
  bestScore: 0,
  isNewBest: false,
  muted: false,
  quality: 'auto',
  resolvedQuality: 'high',
  biomeIndex: 0,
  biomeName: 'Sunlit Forest Stream',
  scorePulseId: 0
};

const QUALITY_OPTIONS: readonly QualityPreset[] = ['auto', 'low', 'medium', 'high'];

export function App(): React.ReactElement {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<FlappyCanyonEngine | null>(null);
  const lbClientRef = useRef<LeaderboardClient | null>(null);
  const prevRankRef = useRef<number | null>(null);
  const prevPhaseRef = useRef<GameHudSnapshot['phase']>('ready');
  const overtakeIdRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);

  const [hud, setHud] = useState<GameHudSnapshot>(INITIAL_HUD);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [playerName, setPlayerName] = useState<string>(() => loadPlayerName());
  const [nameDraft, setNameDraft] = useState<string>(() => loadPlayerName());
  const [session, setSession] = useState<SessionState>(() => loadSessionState());
  const [lbSnapshot, setLbSnapshot] = useState<LeaderboardSnapshot>(() => ({
    mode: 'local',
    onlineCount: 1,
    entries: [],
    sessionDay: new Date().toISOString().slice(0, 10)
  }));
  const [overtakeToast, setOvertakeToast] = useState<OvertakeEvent | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const engine = new FlappyCanyonEngine(mount, (snapshot) => {
      setHud(snapshot);
    });
    engineRef.current = engine;
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    const client = new LeaderboardClient(session.sessionId, playerName, hud.bestScore);
    lbClientRef.current = client;
    const unsubscribe = client.subscribe((snap) => {
      setLbSnapshot(snap);
    });
    return () => {
      unsubscribe();
      client.dispose();
      lbClientRef.current = null;
    };
    // Initialize once per session; name/score updates go via client methods
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.sessionId]);

  // Track ephemeral session stats & report score to realtime worker
  useEffect(() => {
    const prevPhase = prevPhaseRef.current;
    prevPhaseRef.current = hud.phase;

    if (hud.phase === 'playing' && prevPhase !== 'playing' && prevPhase !== 'paused') {
      prevRankRef.current = null;
      setOvertakeToast(null);
      setLeaderboardOpen(false);
      setSettingsOpen(false);
      setSession((prev) => {
        const next: SessionState = {
          ...prev,
          sessionRuns: prev.sessionRuns + 1
        };
        saveSessionState(next);
        return next;
      });
    }

    if (hud.score > session.sessionBest || (hud.phase === 'gameover' && hud.score > 0)) {
      setSession((prev) => {
        const nextBest = Math.max(prev.sessionBest, hud.score);
        if (nextBest === prev.sessionBest) return prev;
        const next: SessionState = { ...prev, sessionBest: nextBest };
        saveSessionState(next);
        return next;
      });
    }

    lbClientRef.current?.reportScore(hud.score, hud.bestScore, hud.phase);
  }, [hud.phase, hud.score, hud.bestScore, session.sessionBest]);

  // Kart-style live race evaluation
  const kartRace: KartRaceState = useMemo(() => {
    return evaluateKartRace(
      hud.phase === 'playing' ? prevRankRef.current : null,
      hud.score,
      Math.max(hud.bestScore, session.sessionBest),
      session.sessionId,
      playerName,
      lbSnapshot.entries,
      overtakeIdRef.current + 1
    );
  }, [hud.phase, hud.score, hud.bestScore, session.sessionBest, session.sessionId, playerName, lbSnapshot.entries]);

  useEffect(() => {
    if (hud.phase !== 'playing') {
      prevRankRef.current = null;
      return;
    }
    if (kartRace.overtakeEvent && prevRankRef.current !== null && kartRace.rank < prevRankRef.current) {
      overtakeIdRef.current += 1;
      setOvertakeToast({
        ...kartRace.overtakeEvent,
        id: overtakeIdRef.current
      });
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setOvertakeToast(null);
      }, 1250);
    }
    prevRankRef.current = kartRace.rank;
  }, [hud.phase, kartRace.rank, kartRace.overtakeEvent]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const rankedLeaderboard = useMemo(() => {
    const selfScore = Math.max(hud.score, hud.bestScore, session.sessionBest);
    return buildRankedLeaderboard(lbSnapshot.entries, {
      id: session.sessionId,
      name: playerName,
      score: selfScore,
      bestScore: Math.max(hud.bestScore, session.sessionBest),
      online: true
    });
  }, [lbSnapshot.entries, session.sessionId, session.sessionBest, playerName, hud.score, hud.bestScore]);

  const selfRanked = useMemo(() => {
    return rankedLeaderboard.find((e) => e.id === session.sessionId) ?? null;
  }, [rankedLeaderboard, session.sessionId]);

  const commitName = (raw: string) => {
    const saved = savePlayerName(raw);
    setPlayerName(saved);
    setNameDraft(saved);
    lbClientRef.current?.setPlayerName(saved);
  };

  const onCanvasPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    if (settingsOpen) setSettingsOpen(false);
    if (leaderboardOpen) setLeaderboardOpen(false);
    if (nameDraft !== playerName) commitName(nameDraft);
    engineRef.current?.handleTap();
  };

  const stopProp = (e: React.PointerEvent | React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
  };

  const showLiveScore = hud.phase === 'playing' || hud.phase === 'dying';
  const rankTone =
    kartRace.rank === 1 ? 'gold' : kartRace.rank === 2 ? 'silver' : kartRace.rank === 3 ? 'bronze' : '';

  const medalFor = (rank: number): string => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  return (
    <div className="game-shell">
      <div
        ref={mountRef}
        className="canvas-mount"
        onPointerDown={onCanvasPointerDown}
        role="application"
        aria-label="Flappy Canyon 3D Game Canvas"
      />

      <div className="hud-layer">
        {/* Top-left safe-area: Online count OR Kart live race position */}
        <div className="top-left-hud">
          {showLiveScore ? (
            <div className={`kart-hud ${rankTone}`} data-testid="kart-hud">
              <div className="kart-rank-row">
                <span className="kart-rank">#{kartRace.rank}</span>
                <span className="kart-total">/ {kartRace.totalRacers}</span>
              </div>
              {kartRace.isLeader ? (
                <div className="kart-rival leader">👑 LEAD</div>
              ) : kartRace.nextRival ? (
                <div className="kart-rival">
                  ▲ #{kartRace.nextRival.rank} {kartRace.nextRival.name} (+{kartRace.nextRival.pipesToPass})
                </div>
              ) : null}
            </div>
          ) : (
            <button
              type="button"
              className="online-pill"
              data-testid="online-pill"
              onPointerDown={stopProp}
              onClick={() => {
                setSettingsOpen(false);
                setLeaderboardOpen(true);
              }}
            >
              <span className={`online-dot ${lbSnapshot.mode === 'live' ? 'live' : 'local'}`} />
              <span>
                {lbSnapshot.mode === 'live' ? `${lbSnapshot.onlineCount} ONLINE` : `${rankedLeaderboard.length} RACERS`}
              </span>
            </button>
          )}
        </div>

        {/* Live score: bold white centered score at top edge while playing */}
        {showLiveScore && (
          <div
            key={hud.scorePulseId}
            className={`live-score ${hud.scorePulseId > 0 ? 'pulse' : ''}`}
            data-testid="live-score"
          >
            {hud.score}
          </div>
        )}

        {/* Brief Kart-style overtake toast */}
        {showLiveScore && overtakeToast && (
          <div key={overtakeToast.id} className="overtake-toast" data-testid="overtake-toast">
            ⚡ #{overtakeToast.newRank} · VƯỢT {overtakeToast.rivalName}!
          </div>
        )}

        {/* Tiny corner utility icons tucked into safe-area */}
        <div className="corner-controls" onPointerDown={stopProp}>
          {hud.phase !== 'playing' && hud.phase !== 'dying' && (
            <button
              type="button"
              className="icon-btn"
              aria-label="Leaderboard"
              title="Leaderboard"
              data-testid="leaderboard-btn"
              onClick={() => {
                setSettingsOpen(false);
                setLeaderboardOpen((v) => !v);
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                <path d="M4 22h16" />
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
              </svg>
            </button>
          )}

          <button
            type="button"
            className="icon-btn"
            aria-label={hud.muted ? 'Unmute audio' : 'Mute audio'}
            title={hud.muted ? 'Unmute' : 'Mute'}
            onClick={() => engineRef.current?.toggleMute()}
          >
            {hud.muted ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
          </button>

          {(hud.phase === 'playing' || hud.phase === 'paused') && (
            <button
              type="button"
              className="icon-btn"
              aria-label={hud.phase === 'paused' ? 'Resume game' : 'Pause game'}
              title={hud.phase === 'paused' ? 'Resume' : 'Pause'}
              onClick={() => engineRef.current?.togglePause()}
            >
              {hud.phase === 'paused' ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="7,4 20,12 7,20" />
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              )}
            </button>
          )}

          {hud.phase !== 'playing' && hud.phase !== 'dying' && (
            <button
              type="button"
              className="icon-btn"
              aria-label="Graphics quality settings"
              title="Graphics quality"
              onClick={() => {
                setLeaderboardOpen(false);
                setSettingsOpen((v) => !v);
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </button>
          )}
        </div>

        {/* Small manual quality selector popover */}
        {settingsOpen && (
          <div className="quality-panel" onPointerDown={stopProp}>
            <div className="quality-header">
              <span>QUALITY</span>
              <span>{hud.resolvedQuality.toUpperCase()}</span>
            </div>
            <div className="quality-row">
              {QUALITY_OPTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  className={`quality-chip ${hud.quality === q ? 'active' : ''}`}
                  onClick={() => engineRef.current?.setQualityPreset(q)}
                >
                  {q === 'medium' ? 'MED' : q.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Ready / Menu Overlay */}
        {hud.phase === 'ready' && (
          <div className="ready-overlay" data-testid="ready-overlay">
            <div className="title-block">
              <h1 className="game-title">FLAPPY CANYON 3D</h1>
              <div className="ready-meta-row">
                <div className="best-pill" data-testid="menu-best">
                  BEST {hud.bestScore}
                </div>
                <label className="name-input-pill" onPointerDown={stopProp} onKeyDown={stopProp}>
                  <span className="name-icon" aria-hidden="true">✎</span>
                  <input
                    type="text"
                    className="name-input"
                    data-testid="player-name-input"
                    value={nameDraft}
                    maxLength={12}
                    placeholder="Tên của bạn"
                    aria-label="Player name"
                    onChange={(e) => setNameDraft(e.target.value)}
                    onBlur={() => commitName(nameDraft)}
                    onKeyDown={(e) => {
                      e.stopPropagation();
                      if (e.key === 'Enter') {
                        commitName(nameDraft);
                        e.currentTarget.blur();
                      }
                    }}
                  />
                </label>
              </div>
            </div>
            <div className="tap-prompt" data-testid="tap-prompt">
              TAP TO FLY
            </div>
          </div>
        )}

        {/* Leaderboard Modal */}
        {leaderboardOpen && hud.phase !== 'playing' && hud.phase !== 'dying' && (
          <div
            className="modal-backdrop"
            onPointerDown={(e) => {
              stopProp(e);
              setLeaderboardOpen(false);
            }}
            data-testid="leaderboard-modal"
          >
            <div className="modal-card leaderboard-card" onPointerDown={stopProp}>
              <div className="lb-header">
                <h2 className="modal-title" style={{ margin: 0 }}>TOP PHIÊN {lbSnapshot.sessionDay.slice(5)}</h2>
                <button
                  type="button"
                  className="lb-close"
                  aria-label="Close leaderboard"
                  onClick={() => setLeaderboardOpen(false)}
                >
                  ✕
                </button>
              </div>
              <div className="lb-subtitle">
                <span className={`online-dot ${lbSnapshot.mode === 'live' ? 'live' : 'local'}`} />
                {lbSnapshot.mode === 'live'
                  ? `${lbSnapshot.onlineCount} đang online · Realtime`
                  : 'Chế độ local (Ghost Rivals)'}
                {' · '}Phiên tạm: {session.sessionRuns} lượt · Best phiên {session.sessionBest}
              </div>
              <div className="lb-list">
                {rankedLeaderboard.slice(0, 10).map((entry) => {
                  const isSelf = entry.id === session.sessionId;
                  return (
                    <div key={entry.id} className={`lb-row ${isSelf ? 'self' : ''}`}>
                      <span className="lb-rank">{medalFor(entry.rank)}</span>
                      <span className="lb-name">
                        <span className={`mini-dot ${entry.online ? 'on' : 'off'}`} />
                        {entry.name}
                        {isSelf && <span className="you-tag">YOU</span>}
                      </span>
                      <span className="lb-score">{entry.score}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Paused Overlay */}
        {hud.phase === 'paused' && (
          <div className="modal-backdrop" onPointerDown={stopProp} data-testid="pause-overlay">
            <div className="modal-card">
              <h2 className="modal-title">PAUSED</h2>
              <button
                type="button"
                className="primary-btn"
                onClick={() => engineRef.current?.togglePause()}
              >
                RESUME
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => engineRef.current?.replay()}
              >
                RESTART
              </button>
            </div>
          </div>
        )}

        {/* Game Over Overlay */}
        {hud.phase === 'gameover' && (
          <div className="modal-backdrop" onPointerDown={stopProp} data-testid="gameover-overlay">
            <div className="modal-card">
              <h2 className="modal-title">GAME OVER</h2>
              {hud.isNewBest && hud.score > 0 && <div className="new-best-tag">NEW BEST!</div>}
              <div className="score-grid">
                <div className="score-box">
                  <div className="score-label">SCORE</div>
                  <div className="score-value" data-testid="final-score">
                    {hud.score}
                  </div>
                </div>
                <div className="score-box">
                  <div className="score-label">BEST</div>
                  <div className="score-value gold" data-testid="final-best">
                    {hud.bestScore}
                  </div>
                </div>
              </div>

              <div className="mini-rank-list" data-testid="gameover-leaderboard">
                <div className="mini-rank-header">
                  <span>{playerName}</span>
                  <span>HẠNG #{selfRanked?.rank ?? rankedLeaderboard.length}</span>
                </div>
                {rankedLeaderboard.slice(0, 3).map((entry) => (
                  <div
                    key={entry.id}
                    className={`mini-rank-row ${entry.id === session.sessionId ? 'self' : ''}`}
                  >
                    <span>
                      {medalFor(entry.rank)} {entry.name}
                    </span>
                    <span className="mini-rank-score">{entry.score}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="primary-btn"
                data-testid="replay-btn"
                onClick={() => engineRef.current?.replay()}
              >
                REPLAY
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
