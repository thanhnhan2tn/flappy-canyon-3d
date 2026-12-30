import React, { useEffect, useMemo, useRef, useState } from 'react';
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

type HyperMode = 'title' | 'ready' | 'play' | 'fall' | 'over';

interface HyperStateEventDetail {
  mode: HyperMode;
  score: number;
  best: number;
}

declare global {
  interface Window {
    __HYPER_CANYON_LOADED__?: boolean;
  }
}

export function App(): React.ReactElement {
  const lbClientRef = useRef<LeaderboardClient | null>(null);
  const prevRankRef = useRef<number | null>(null);
  const prevModeRef = useRef<HyperMode>('title');
  const overtakeIdRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);

  const [gameState, setGameState] = useState<HyperStateEventDetail>({
    mode: 'title',
    score: 0,
    best: 0
  });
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

  // Load extracted hyper-canyon engine script once
  useEffect(() => {
    if (window.__HYPER_CANYON_LOADED__) return;
    window.__HYPER_CANYON_LOADED__ = true;

    const script = document.createElement('script');
    script.src = `${import.meta.env.BASE_URL}engine/hyper-canyon.js?v=10`;
    script.async = true;
    script.onerror = () => {
      const lt = document.getElementById('lt');
      if (lt) {
        lt.textContent = 'The game could not load. Check your connection and reload the page.';
      }
    };
    document.body.appendChild(script);
  }, []);

  // Bridge hyper:state events from hyper-canyon.js -> React
  useEffect(() => {
    const onHyperState = (e: Event) => {
      const detail = (e as CustomEvent<HyperStateEventDetail>).detail;
      if (!detail) return;
      setGameState({
        mode: detail.mode,
        score: Math.max(0, Math.floor(detail.score || 0)),
        best: Math.max(0, Math.floor(detail.best || 0))
      });
    };
    window.addEventListener('hyper:state', onHyperState);
    return () => window.removeEventListener('hyper:state', onHyperState);
  }, []);

  // Initialize dual-tier LeaderboardClient (Cloudflare Worker WS -> MQTT WSS -> Ghost Rivals)
  useEffect(() => {
    const client = new LeaderboardClient(session.sessionId, playerName, session.sessionBest);
    lbClientRef.current = client;
    const unsubscribe = client.subscribe((snap) => {
      setLbSnapshot(snap);
    });
    return () => {
      unsubscribe();
      client.dispose();
      lbClientRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.sessionId]);

  // Sync live score & session stats to online leaderboard
  useEffect(() => {
    const prevMode = prevModeRef.current;
    prevModeRef.current = gameState.mode;

    if (gameState.mode === 'play' && prevMode !== 'play') {
      prevRankRef.current = null;
      setOvertakeToast(null);
      setLeaderboardOpen(false);
      setSession((prev) => {
        const next: SessionState = { ...prev, sessionRuns: prev.sessionRuns + 1 };
        saveSessionState(next);
        return next;
      });
    }

    const combinedBest = Math.max(gameState.score, gameState.best, session.sessionBest);
    if (combinedBest > session.sessionBest) {
      setSession((prev) => {
        const nextBest = Math.max(prev.sessionBest, combinedBest);
        if (nextBest === prev.sessionBest) return prev;
        const next: SessionState = { ...prev, sessionBest: nextBest };
        saveSessionState(next);
        return next;
      });
    }

    const mappedPhase = gameState.mode === 'over' ? 'gameover' : gameState.mode === 'play' ? 'playing' : gameState.mode;
    lbClientRef.current?.reportScore(gameState.score, combinedBest, mappedPhase);
  }, [gameState.mode, gameState.score, gameState.best, session.sessionBest]);

  // Kart-style live rival race evaluation
  const kartRace: KartRaceState = useMemo(() => {
    return evaluateKartRace(
      gameState.mode === 'play' ? prevRankRef.current : null,
      gameState.score,
      Math.max(gameState.best, session.sessionBest),
      session.sessionId,
      playerName,
      lbSnapshot.entries,
      overtakeIdRef.current + 1
    );
  }, [gameState.mode, gameState.score, gameState.best, session.sessionBest, session.sessionId, playerName, lbSnapshot.entries]);

  useEffect(() => {
    if (gameState.mode !== 'play') {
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
      }, 1300);
    }
    prevRankRef.current = kartRace.rank;
  }, [gameState.mode, kartRace.rank, kartRace.overtakeEvent]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const rankedLeaderboard = useMemo(() => {
    const selfScore = Math.max(gameState.score, gameState.best, session.sessionBest);
    return buildRankedLeaderboard(lbSnapshot.entries, {
      id: session.sessionId,
      name: playerName,
      score: selfScore,
      bestScore: selfScore,
      online: true
    });
  }, [lbSnapshot.entries, session.sessionId, session.sessionBest, playerName, gameState.score, gameState.best]);

  const selfRanked = useMemo(() => {
    return rankedLeaderboard.find((e) => e.id === session.sessionId) ?? null;
  }, [rankedLeaderboard, session.sessionId]);

  const commitName = (raw: string) => {
    const saved = savePlayerName(raw);
    setPlayerName(saved);
    setNameDraft(saved);
    lbClientRef.current?.setPlayerName(saved);
  };

  const medalFor = (rank: number): string => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  const isLiveFlight = gameState.mode === 'play' || gameState.mode === 'fall';
  const rankTone =
    kartRace.rank === 1 ? 'gold' : kartRace.rank === 2 ? 'silver' : kartRace.rank === 3 ? 'bronze' : '';

  return (
    <>
      <canvas
        id="c"
        role="img"
        aria-label="The game: a yellow bird flying along a river"
      />
      <div id="score" data-testid="live-score">0</div>
      <div id="hint" data-testid="flap-hint">Press Space or tap to flap</div>

      {/* Top-Left Online Pill / Live Kart Rank HUD */}
      <div className="lb-top-left lb-ui">
        {isLiveFlight ? (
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
            onClick={(e) => {
              e.currentTarget.blur();
              setLeaderboardOpen((v) => !v);
            }}
          >
            <span className={`online-dot ${lbSnapshot.mode === 'live' ? 'live' : 'local'}`} />
            <span>
              {lbSnapshot.mode === 'live' ? `${lbSnapshot.onlineCount} ONLINE` : `${rankedLeaderboard.length} RACERS`}
            </span>
            <span className="lb-trophy-icon" aria-hidden="true">🏆</span>
          </button>
        )}
      </div>

      {/* Brief Kart Overtake Toast */}
      {isLiveFlight && overtakeToast && (
        <div key={overtakeToast.id} className="overtake-toast" data-testid="overtake-toast">
          ⚡ #{overtakeToast.newRank} · VƯỢT {overtakeToast.rivalName}!
        </div>
      )}

      <div id="au">
        <button type="button" id="mu" data-testid="music-toggle-btn">Music on</button>
        <button type="button" id="so" data-testid="sound-toggle-btn">Sound on</button>
      </div>

      <div id="title" className="panel" data-testid="title-overlay">
        <h1>
          Hyperrealistic 3D <br />
          Flappy Bird
        </h1>
        <p>Fly through the gaps. Press Space, or tap, to flap.</p>
        <div className="lb-name-row lb-ui">
          <label className="name-input-pill">
            <span aria-hidden="true">✎</span>
            <input
              type="text"
              className="name-input"
              data-testid="player-name-input"
              value={nameDraft}
              maxLength={12}
              placeholder="Your name"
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
        <div id="places" role="group" aria-label="Start place" data-testid="biome-picker" />
        <button type="button" className="go" id="play" data-testid="tap-prompt">
          Fly
        </button>
      </div>

      <div id="over" className="panel" data-testid="gameover-overlay">
        <h2 id="res" data-testid="final-score" />
        <p id="bst" data-testid="final-best" />

        <div className="mini-rank-list lb-ui" data-testid="gameover-leaderboard">
          <div className="mini-rank-header">
            <span>{playerName}</span>
            <span>RANK #{selfRanked?.rank ?? rankedLeaderboard.length}</span>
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

        <button type="button" className="go" id="again" data-testid="replay-btn">
          Fly again
        </button>
        <button type="button" id="place">
          Change start place
        </button>
      </div>

      {/* Top-10 Daily Leaderboard Modal */}
      {leaderboardOpen && !isLiveFlight && (
        <div
          className="lb-modal-backdrop lb-ui lb-modal-open"
          data-testid="leaderboard-modal"
          onClick={() => setLeaderboardOpen(false)}
        >
          <div className="lb-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="lb-header">
              <h3>TOP TODAY · {lbSnapshot.sessionDay.slice(5)}</h3>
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
                ? `${lbSnapshot.onlineCount} online · Realtime`
                : 'Local mode (Ghost Rivals)'}
              {' · '}Runs: {session.sessionRuns} · Session Best: {session.sessionBest}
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

      <div id="load" data-testid="loading-overlay">
        <div className="h1">
          Hyperrealistic 3D <br />
          Flappy Bird
        </div>
        <p id="lt" data-testid="load-label">Loading assets...</p>
        <div id="bar">
          <i />
        </div>
      </div>
    </>
  );
}

export default App;
