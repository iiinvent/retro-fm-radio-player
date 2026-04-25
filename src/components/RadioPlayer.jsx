import React, { useState, useEffect, useRef } from 'react'
import './RadioPlayer.css'
import FrequencyDial from './FrequencyDial'
import StationDisplay from './StationDisplay'
import Controls from './Controls'

function RadioPlayer({ stations, loading, error }) {
  const [currentStationIndex, setCurrentStationIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [frequency, setFrequency] = useState(88)
  const audioRef = useRef(null)

  const currentStation = stations[currentStationIndex] || null

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  useEffect(() => {
    setCurrentStationIndex(0)
    setIsPlaying(false)
  }, [stations])

  useEffect(() => {
    if (isPlaying && currentStation?.url_resolved) {
      audioRef.current.src = currentStation.url_resolved
      audioRef.current.play().catch(err => {
        console.error('Playback error:', err)
        setIsPlaying(false)
      })
    } else if (audioRef.current) {
      audioRef.current.pause()
    }
  }, [isPlaying, currentStation])

  const handleFrequencyChange = (newFrequency) => {
    setFrequency(newFrequency)
    const stationIndex = Math.floor((newFrequency - 88) / (108 - 88) * (stations.length - 1))
    setCurrentStationIndex(Math.max(0, Math.min(stationIndex, stations.length - 1)))
  }

  const handlePrevious = () => {
    setCurrentStationIndex(prev => (prev - 1 + stations.length) % stations.length)
    setFrequency(88 + ((currentStationIndex - 1 + stations.length) % stations.length) / stations.length * 20)
  }

  const handleNext = () => {
    setCurrentStationIndex(prev => (prev + 1) % stations.length)
    setFrequency(88 + ((currentStationIndex + 1) % stations.length) / stations.length * 20)
  }

  const handlePlayPause = () => {
    if (!currentStation) return
    setIsPlaying(!isPlaying)
  }

  if (loading) {
    return <div className="radio-player loading">Loading stations...</div>
  }

  if (error) {
    return <div className="radio-player error">{error}</div>
  }

  if (stations.length === 0) {
    return <div className="radio-player error">No stations found. Try different filters.</div>
  }

  return (
    <div className="radio-player">
      <audio ref={audioRef} crossOrigin="anonymous" />
      
      <div className="radio-body">
        {/* Top speaker grille */}
        <div className="speaker-grille top"></div>

        {/* Display section */}
        <div className="display-section">
          <StationDisplay 
            station={currentStation} 
            frequency={frequency}
            isPlaying={isPlaying}
          />
        </div>

        {/* Frequency dial */}
        <div className="dial-section">
          <FrequencyDial 
            frequency={frequency}
            onFrequencyChange={handleFrequencyChange}
          />
        </div>

        {/* Controls section */}
        <div className="controls-section">
          <Controls 
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
            onPrevious={handlePrevious}
            onNext={handleNext}
            volume={volume}
            onVolumeChange={setVolume}
            hasStation={!!currentStation}
          />
        </div>

        {/* Bottom speaker grille */}
        <div className="speaker-grille bottom"></div>
      </div>
    </div>
  )
}

export default RadioPlayer
