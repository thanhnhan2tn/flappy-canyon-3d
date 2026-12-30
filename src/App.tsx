import React, { useEffect } from 'react';

declare global {
  interface Window {
    __HYPER_CANYON_LOADED__?: boolean;
  }
}

export function App(): React.ReactElement {
  useEffect(() => {
    if (window.__HYPER_CANYON_LOADED__) return;
    window.__HYPER_CANYON_LOADED__ = true;

    const script = document.createElement('script');
    script.src = `${import.meta.env.BASE_URL}engine/hyper-canyon.js?v=3`;
    script.async = true;
    script.onerror = () => {
      const lt = document.getElementById('lt');
      if (lt) {
        lt.textContent = 'The game could not load. Check your connection and reload the page.';
      }
    };
    document.body.appendChild(script);
  }, []);

  return (
    <>
      <canvas
        id="c"
        role="img"
        aria-label="The game: a yellow bird flying along a river"
      />
      <div id="score" data-testid="live-score">0</div>
      <div id="hint" data-testid="flap-hint">Press Space or tap to flap</div>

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
        <div id="places" role="group" aria-label="Start place" data-testid="biome-picker" />
        <button type="button" className="go" id="play" data-testid="tap-prompt">
          Fly
        </button>
      </div>

      <div id="over" className="panel" data-testid="gameover-overlay">
        <h2 id="res" data-testid="final-score" />
        <p id="bst" data-testid="final-best" />
        <button type="button" className="go" id="again" data-testid="replay-btn">
          Fly again
        </button>
        <button type="button" id="place">
          Change start place
        </button>
      </div>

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
