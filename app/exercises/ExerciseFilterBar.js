'use client'

import { useEffect, useRef, useState } from 'react'

export default function ExerciseFilterBar({ equipmentOptions, totalCount }) {
  const [query, setQuery] = useState('')
  const [selectedEquipment, setSelectedEquipment] = useState('all')
  const [visibleCount, setVisibleCount] = useState(totalCount)
  const hydratedRef = useRef(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const initialQuery = params.get('q') || ''
    const initialEq = params.get('eq') || 'all'
    const validEq = initialEq === 'all' || equipmentOptions.some((option) => option.key === initialEq)
    if (initialQuery) setQuery(initialQuery)
    if (validEq && initialEq !== 'all') setSelectedEquipment(initialEq)
    hydratedRef.current = true
  }, [equipmentOptions])

  useEffect(() => {
    if (!hydratedRef.current) return
    const timer = window.setTimeout(() => {
      const url = new URL(window.location.href)
      const trimmed = query.trim()
      if (trimmed) url.searchParams.set('q', trimmed)
      else url.searchParams.delete('q')
      if (selectedEquipment !== 'all') url.searchParams.set('eq', selectedEquipment)
      else url.searchParams.delete('eq')
      const next = `${url.pathname}${url.search}${url.hash}`
      const current = `${window.location.pathname}${window.location.search}${window.location.hash}`
      if (next !== current) window.history.replaceState(null, '', next)
    }, 350)
    return () => window.clearTimeout(timer)
  }, [query, selectedEquipment])

  useEffect(() => {
    const normalized = query.trim().toLowerCase()
    const cards = document.querySelectorAll('[data-exercise-card]')
    let shown = 0

    for (const card of cards) {
      const name = (card.getAttribute('data-exercise-name') || '').toLowerCase()
      const muscle = (card.getAttribute('data-exercise-muscle') || '').toLowerCase()
      const eq = (card.getAttribute('data-exercise-equipment') || '').split(',').filter(Boolean)
      const matchesText = !normalized || name.includes(normalized) || muscle.includes(normalized)
      const matchesEq = selectedEquipment === 'all' || eq.includes(selectedEquipment)
      const visible = matchesText && matchesEq
      card.hidden = !visible
      if (visible) shown += 1
    }

    const sections = document.querySelectorAll('[data-muscle-section]')
    for (const section of sections) {
      const hasVisible = section.querySelector('[data-exercise-card]:not([hidden])') !== null
      section.hidden = !hasVisible
    }

    setVisibleCount(shown)
  }, [query, selectedEquipment])

  const resetFilters = () => {
    setQuery('')
    setSelectedEquipment('all')
  }

  const isFiltered = query.trim().length > 0 || selectedEquipment !== 'all'

  return (
    <div className="lib-filter-bar">
      <div className="lib-filter-top">
        <label htmlFor="exercise-library-search" className="lib-sr-only">
          Search exercises
        </label>
        <input
          id="exercise-library-search"
          type="search"
          className="lib-search-input"
          placeholder="Search exercises or muscles (e.g. cable, press, quads)..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <span className="lib-filter-count" aria-live="polite">
          Showing {visibleCount} of {totalCount}
        </span>
        {isFiltered && (
          <button type="button" className="lib-filter-chip" onClick={resetFilters}>
            Reset
          </button>
        )}
      </div>
      <div className="lib-filter-chips" role="group" aria-label="Filter by equipment">
        <button
          type="button"
          className="lib-filter-chip"
          aria-pressed={selectedEquipment === 'all'}
          onClick={() => setSelectedEquipment('all')}
        >
          All equipment
        </button>
        {equipmentOptions.map((option) => (
          <button
            key={option.key}
            type="button"
            className="lib-filter-chip"
            aria-pressed={selectedEquipment === option.key}
            onClick={() => setSelectedEquipment(option.key)}
          >
            {option.label}
          </button>
        ))}
      </div>
      {visibleCount === 0 && (
        <div className="lib-empty-filter">
          No exercises match that search and equipment filter.{' '}
          <button type="button" className="lib-filter-chip" onClick={resetFilters} style={{ marginLeft: 8 }}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
