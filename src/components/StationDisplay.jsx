import React from 'react'
import './StationDisplay.css'

function StationDisplay({ station, frequency, isPlaying }) {
  return (
    <div className="station-display">
      <div className="display-box">
        <div className="display-content">
          <div className="station-name">
            {station ? station.name : 'NO SIGNAL'}
          </div>
          <div className="station-info">
            {station ? (
              <>
                <span className="country">{station.country || 'Unknown'}</span>
                <span className="separator">•</span>
                <span className="bitrate">{station.bitrate || '?'} kbps</span>
              </>
            ) : (
              <span className="no-info">Tune to a station</span>
            )}
          </div>
        </div>
        
        <div className={`status-indicator ${isPlaying ? 'playing' : ''}`}>
          {isPlaying && <div className="pulse"></div>}
          <span className="status-text">{isPlaying ? 'ON AIR' : 'STANDBY'}</span>
        </div>
      </div>
    </div>
  )
}

export default StationDisplay
