import React from 'react'
import './FrequencyDial.css'

function FrequencyDial({ frequency, onFrequencyChange }) {
  const handleSliderChange = (e) => {
    onFrequencyChange(parseFloat(e.target.value))
  }

  return (
    <div className="frequency-dial">
      <div className="dial-container">
        <div className="dial-background">
          <div className="dial-markings">
            {[...Array(21)].map((_, i) => (
              <div 
                key={i} 
                className="marking"
                style={{
                  left: `${(i / 20) * 100}%`,
                  height: i % 5 === 0 ? '12px' : '6px'
                }}
              />
            ))}
          </div>
          
          <div className="frequency-labels">
            <span className="label">88</span>
            <span className="label">98</span>
            <span className="label">108</span>
          </div>

          <input
            type="range"
            min="88"
            max="108"
            step="0.1"
            value={frequency}
            onChange={handleSliderChange}
            className="frequency-slider"
          />

          <div className="needle-container">
            <div 
              className="needle"
              style={{
                left: `${((frequency - 88) / 20) * 100}%`
              }}
            />
          </div>
        </div>
      </div>

      <div className="frequency-display">
        <span className="freq-value">{frequency.toFixed(1)}</span>
        <span className="freq-unit">FM</span>
      </div>
    </div>
  )
}

export default FrequencyDial
