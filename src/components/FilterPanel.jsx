import React, { useState, useEffect } from 'react'
import './FilterPanel.css'

function genres() {
  return [
    'Pop',
    'Rock',
    'Punk',
    'Punk Rock',
    'Progressive Rock',
    'Metal',
    'Heavy Metal',
    'Alternative Rock',
    'Gospel',
    'Trap',
    'Hard Rock',
    'Hardcore',
    'Instrumental',
    'Folk',
    'Dance',
    'Country',
    'Rhythm And Blues',
    'Garage',
    'Grime',
    'Gangsta Rap',
    'Soul',
    'House',
    'Techno',
    'Jungle',
    'Ambient',
    'Trance',
    'Freestyle',
    'Drum And Bass',
    'Funk',
    'Funky',
    'Minimal',
    'Disco',
    'Reggae',
    'Electronic',
    'Electro',
    'Breakbeat',
    'Swing',
    'World',
    'Tech House',
    'Progressive House',
    'Indie',
    'Deep House',
    'Deep Techno',
    'Grunge',
    'New Wave',
    'Salsa',
    'Reggaeton',
    'Ska',
    'K-pop',
    'Classical',
    'Rap',
    'Hip Hop',
    'Latin',
    'Jazz',
    'Blues',
    'Psychedelic Rock'
  ]
}

function FilterPanel({ onFilterChange, loading }) {
  const [selectedCountry, setSelectedCountry] = useState('')
  const [selectedLanguage, setSelectedLanguage] = useState('')
  const [selectedTag, setSelectedTag] = useState('')
  const [countries, setCountries] = useState([])
  const [languages, setLanguages] = useState([])

  const genreList = genres()

  useEffect(() => {
    fetchMetadata()
  }, [])

  const fetchMetadata = async () => {
    try {
      const response = await fetch(
        'https://de1.api.radio-browser.info/json/stations/search?limit=5000&hidebroken=true'
      )
      const data = await response.json()

      const uniqueCountries = [...new Set(
        data
          .map(station => station.country)
          .filter(c => c && c.trim().length > 0)
      )].sort()

      const uniqueLanguages = [...new Set(
        data
          .flatMap(station =>
            station.language
              ? station.language.split(',').map(l => l.trim())
              : []
          )
          .filter(l => l.length > 0)
      )].sort()

      setCountries(uniqueCountries)
      setLanguages(uniqueLanguages)
    } catch (err) {
      console.error('Failed to fetch metadata:', err)
    }
  }

  const emitChange = (country, language, tag) => {
    onFilterChange({ country, language, tag })
  }

  const handleCountryChange = (e) => {
    const country = e.target.value
    setSelectedCountry(country)
    emitChange(country, selectedLanguage, selectedTag)
  }

  const handleLanguageChange = (e) => {
    const language = e.target.value
    setSelectedLanguage(language)
    emitChange(selectedCountry, language, selectedTag)
  }

  const handleTagChange = (e) => {
    const tag = e.target.value
    setSelectedTag(tag)
    emitChange(selectedCountry, selectedLanguage, tag)
  }

  const handleReset = () => {
    setSelectedCountry('')
    setSelectedLanguage('')
    setSelectedTag('')
    onFilterChange({ country: '', language: '', tag: '' })
  }

  const hasFilters = selectedCountry || selectedLanguage || selectedTag

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3>FILTERS</h3>
      </div>

      <div className="filter-controls">
        <div className="filter-group">
          <label htmlFor="country-select">COUNTRY ({countries.length})</label>
          <select
            id="country-select"
            value={selectedCountry}
            onChange={handleCountryChange}
            disabled={loading}
            className="filter-select"
          >
            <option value="">All Countries</option>
            {countries.map(country => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="language-select">LANGUAGE ({languages.length})</label>
          <select
            id="language-select"
            value={selectedLanguage}
            onChange={handleLanguageChange}
            disabled={loading}
            className="filter-select"
          >
            <option value="">All Languages</option>
            {languages.map(lang => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="tag-select">GENRE ({genreList.length})</label>
          <select
            id="tag-select"
            value={selectedTag}
            onChange={handleTagChange}
            disabled={loading}
            className="filter-select"
          >
            <option value="">All Genres</option>
            {genreList.map(tag => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </div>

        <button
          className="reset-btn"
          onClick={handleReset}
          disabled={loading || !hasFilters}
        >
          RESET
        </button>
      </div>
    </div>
  )
}

export default FilterPanel
