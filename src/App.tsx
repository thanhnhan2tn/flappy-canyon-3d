import React, { useEffect, useRef, useState } from 'react';
import type { QualityPreset } from './game/constants';
import { FlappyCanyonEngine, type GameHudSnapshot } from './game/engine';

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
  const [hud, setHud] = useState<GameHudSnapshot>(INITIAL_HUD);
  const [settingsOpen, setSettingsOpen] = useState(false);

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

  const onCanvasPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    if (settingsOpen) {
      setSettingsOpen(false);
    }
    engineRef.current?.handleTap();
  };

  const stopProp = (e: React.PointerEvent | React.MouseEvent) => {
    e.stopPropagation();
  };

  const showLiveScore = hud.phase === 'playing' || hud.phase === 'dying';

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
        {/* Live score: ONLY bold white centered score at top edge while playing */}
        {showLiveScore && (
          <div
            key={hud.scorePulseId}
            className={`live-score ${hud.scorePulseId > 0 ? 'pulse' : ''}`}
            data-testid="live-score"
          >
            {hud.score}
          </div>
        )}

        {/* Tiny corner utility icons tucked into safe-area */}
        <div className="corner-controls" onPointerDown={stopProp}>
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
              onClick={() => setSettingsOpen((v) => !v)}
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
              <div className="best-pill" data-testid="menu-best">
                BEST {hud.bestScore}
              </div>
            </div>
            <div className="tap-prompt" data-testid="tap-prompt">
              TAP TO FLY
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
