import React from 'react'
import './Controls.css'

function Controls({ isPlaying, onPlayPause, onPrevious, onNext, volume, onVolumeChange, hasStation }) {
  return (
    <div className="controls">
      <div className="button-group">
        <button 
          className="control-btn prev-btn"
          onClick={onPrevious}
          disabled={!hasStation}
          title="Previous Station"
        >
          <span className="btn-icon">⏮</span>
        </button>

        <button 
          className={`control-btn play-btn ${isPlaying ? 'playing' : ''}`}
          onClick={onPlayPause}
          disabled={!hasStation}
          title={isPlaying ? 'Pause' : 'Play'}
        >
          <span className="btn-icon">{isPlaying ? '⏸' : '▶'}</span>
        </button>

        <button 
          className="control-btn next-btn"
          onClick={onNext}
          disabled={!hasStation}
          title="Next Station"
        >
          <span className="btn-icon">⏭</span>
        </button>
      </div>

      <div className="volume-control">
        <span className="volume-label">VOL</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
          className="volume-slider"
          disabled={!hasStation}
        />
        <span className="volume-value">{Math.round(volume * 100)}</span>
      </div>
    </div>
  )
}

export default Controls
