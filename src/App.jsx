import React, { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import RadioPlayer from './components/RadioPlayer'
import FilterPanel from './components/FilterPanel'

function App() {
  const [stations, setStations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({
    country: '',
    language: '',
    tag: ''
  })

  useEffect(() => {
    fetchStations()
  }, [filters])

  const fetchStations = async () => {
    try {
      setLoading(true)
      const params = {
        limit: 100,
        order: 'bitrate',
        reverse: true,
        hidebroken: true
      }

      if (filters.country) params.country = filters.country
      if (filters.language) params.language = filters.language
      if (filters.tag) params.tag = filters.tag

      console.log('📡 Fetching stations with params:', params)

      const response = await axios.get(
        'https://de1.api.radio-browser.info/json/stations/search',
        { params }
      )

      console.log('📊 Stations returned:', response.data.length)
      setStations(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to load stations')
      console.error('❌ API Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
  }

  return (
    <div className="app">
      <div className="app-container">
        <FilterPanel onFilterChange={handleFilterChange} loading={loading} />
        <RadioPlayer stations={stations} loading={loading} error={error} />
      </div>
    </div>
  )
}

export default App
