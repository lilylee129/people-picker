import { useState, useEffect, useRef } from 'react'
import './App.css'
import { samplePeople } from './data'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPeople, setSelectedPeople] = useState([])
  const [highlightIndex, setHighlightIndex] = useState(0)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const inputRef = useRef(null)
  const dropdownRef = useRef(null)
  const highlightedItemRef = useRef(null)

  // Filter people based on search term, excluding already selected people
  const filteredPeople = samplePeople.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase())
    const notSelected = !selectedPeople.find(p => p.id === person.id)
    return matchesSearch && notSelected
  })

  // Reset highlight when filtered list changes
  useEffect(() => {
    setHighlightIndex(0)
  }, [searchTerm])

  // Scroll highlighted item into view
  useEffect(() => {
    if (highlightedItemRef.current) {
      highlightedItemRef.current.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth'
      })
    }
  }, [highlightIndex])

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
    setIsDropdownOpen(true)
  }

  const handleSearchFocus = () => {
    setIsDropdownOpen(true)
  }

  const handleSearchBlur = () => {
    // Delay to allow click events on dropdown items to fire
    setTimeout(() => setIsDropdownOpen(false), 200)
  }

  const selectPerson = (person) => {
    if (!selectedPeople.find(p => p.id === person.id)) {
      setSelectedPeople([...selectedPeople, person])
      setSearchTerm('')
      inputRef.current?.focus()
    }
  }

  const removePerson = (personId) => {
    setSelectedPeople(selectedPeople.filter(p => p.id !== personId))
  }

  const clearAll = () => {
    setSelectedPeople([])
    setSearchTerm('')
    inputRef.current?.focus()
  }

  const handleKeyDown = (e) => {
    if (!isDropdownOpen) return

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setHighlightIndex(prev => 
          prev < filteredPeople.length - 1 ? prev + 1 : prev
        )
        break
      case 'ArrowUp':
        e.preventDefault()
        setHighlightIndex(prev => prev > 0 ? prev - 1 : 0)
        break
      case 'Enter':
        e.preventDefault()
        if (filteredPeople[highlightIndex]) {
          selectPerson(filteredPeople[highlightIndex])
        }
        break
      case 'Escape':
        e.preventDefault()
        setIsDropdownOpen(false)
        break
    }
  }

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="app">
      <div className="container">
        <h1>People Picker Demo</h1>
        <p className="subtitle">Search and select people with keyboard navigation</p>
        
        <div className="picker-container">
          {/* Selected people display */}
          <div className="selected-people">
            {selectedPeople.length > 0 && (
              <div className="selected-list">
                {selectedPeople.map(person => (
                  <div key={person.id} className="selected-person">
                    <div className="avatar" style={{ backgroundColor: person.color }}>
                      {getInitials(person.name)}
                    </div>
                    <span className="person-name">{person.name}</span>
                    <button
                      className="remove-btn"
                      onClick={() => removePerson(person.id)}
                      aria-label={`Remove ${person.name}`}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Search input */}
          <div className="search-container">
            <input
              ref={inputRef}
              type="text"
              className="search-input"
              placeholder="Search people..."
              value={searchTerm}
              onChange={handleSearchChange}
              onFocus={handleSearchFocus}
              onBlur={handleSearchBlur}
              onKeyDown={handleKeyDown}
              aria-label="Search people"
              aria-autocomplete="list"
              aria-controls="people-dropdown"
              aria-expanded={isDropdownOpen}
            />

            {/* Dropdown list */}
            {isDropdownOpen && filteredPeople.length > 0 && (
              <div 
                ref={dropdownRef}
                id="people-dropdown"
                className="dropdown"
                role="listbox"
              >
                {filteredPeople.map((person, index) => (
                  <div
                    key={person.id}
                    ref={index === highlightIndex ? highlightedItemRef : null}
                    className={`dropdown-item ${index === highlightIndex ? 'highlighted' : ''}`}
                    onClick={() => selectPerson(person)}
                    role="option"
                    aria-selected={index === highlightIndex}
                  >
                    <div className="avatar" style={{ backgroundColor: person.color }}>
                      {getInitials(person.name)}
                    </div>
                    <div className="person-info">
                      <div className="person-name">{person.name}</div>
                      <div className="person-role">{person.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {isDropdownOpen && searchTerm && filteredPeople.length === 0 && (
              <div className="dropdown">
                <div className="dropdown-item no-results">
                  No matching people found
                </div>
              </div>
            )}
          </div>

          {/* Clear all button */}
          {selectedPeople.length > 0 && (
            <button className="clear-all-btn" onClick={clearAll}>
              Clear All ({selectedPeople.length})
            </button>
          )}
        </div>

        {/* Instructions */}
        <div className="instructions">
          <h3>How to use:</h3>
          <ul>
            <li><strong>Search:</strong> Type to filter the people list</li>
            <li><strong>Select:</strong> Click a person or press Enter when highlighted</li>
            <li><strong>Navigate:</strong> Use ↑/↓ arrow keys to move through the list</li>
            <li><strong>Remove:</strong> Click the × button on a selected person</li>
            <li><strong>Clear:</strong> Click "Clear All" to remove all selections</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App
