import { useState, useEffect } from 'react'
import { INITIAL_COLUMNS, INITIAL_CARDS } from '../data/initialData'

// Nøglen vi bruger til at gemme data i localStorage
const STORAGE_KEY = 'kanban-board-data'

// Læser gemt board-data fra localStorage og parser JSON tilbage til et objekt.
// Returnerer null hvis der ikke er gemt noget, eller hvis JSON er korrupt.
function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

// Gemmer kolonner og kort som JSON i localStorage
function saveToStorage(columns, cards) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ columns, cards }))
}

// Custom hook der indeholder al board-logik og state.
// Returnerer data og funktioner som Board-komponenten bruger.
export function useBoard() {
  // Indlæs kolonner fra localStorage, eller brug standard-data hvis intet er gemt
  const [columns, setColumns] = useState(() => {
    const stored = loadFromStorage()
    return stored?.columns ?? INITIAL_COLUMNS
  })

  // Indlæs kort fra localStorage, eller brug standard-data hvis intet er gemt
  const [cards, setCards] = useState(() => {
    const stored = loadFromStorage()
    return stored?.cards ?? INITIAL_CARDS
  })

  // Gem til localStorage hver gang kolonner eller kort ændres
  useEffect(() => {
    saveToStorage(columns, cards)
  }, [columns, cards])

  // Opretter et nyt kort i en given kolonne
  function addCard(columnId, { title, description, label, labelColor }) {
    const newCard = {
      id: `card-${Date.now()}`, // Unikt id baseret på tidsstempel
      columnId,
      title,
      description,
      label,
      labelColor,
      createdAt: Date.now(),
    }
    setCards(prev => [...prev, newCard])
  }

  // Opdaterer specifikke felter på et eksisterende kort
  // spread (...) bevarer de felter der ikke ændres
  function updateCard(cardId, updates) {
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, ...updates } : c))
  }

  // Sletter et kort ved at filtrere det ud af listen
  function deleteCard(cardId) {
    setCards(prev => prev.filter(c => c.id !== cardId))
  }

  // Flytter et kort til en ny kolonne og placerer det på den rigtige position.
  // overId er id'et på det kort man slipper oven på — bruges til at indsætte
  // det dragne kort præcis foran det kort man holder over.
  function moveCard(cardId, newColumnId, overId) {
    setCards(prev => {
      const card = prev.find(c => c.id === cardId)
      if (!card) return prev

      // Fjern kortet fra sin nuværende position
      const withoutCard = prev.filter(c => c.id !== cardId)
      const updatedCard = { ...card, columnId: newColumnId }

      // Hvis der ikke er et specifikt mål-kort, tilføj sidst i kolonnen
      if (!overId || overId === newColumnId) {
        return [...withoutCard, updatedCard]
      }

      // Find index på det kort vi dropper oven på og indsæt foran det
      const overIndex = withoutCard.findIndex(c => c.id === overId)
      if (overIndex === -1) return [...withoutCard, updatedCard]

      const result = [...withoutCard]
      result.splice(overIndex, 0, updatedCard)
      return result
    })
  }

  // Opretter en ny kolonne med en automatisk valgt farve
  function addColumn(title) {
    const colors = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#ec4899', '#06b6d4']
    const newCol = {
      id: `col-${Date.now()}`,
      title,
      // Rotér gennem farvepaletten baseret på antal eksisterende kolonner
      color: colors[columns.length % colors.length],
    }
    setColumns(prev => [...prev, newCol])
  }

  // Sletter en kolonne og alle kort der tilhører den
  function deleteColumn(columnId) {
    setColumns(prev => prev.filter(c => c.id !== columnId))
    setCards(prev => prev.filter(c => c.columnId !== columnId))
  }

  return { columns, cards, addCard, updateCard, deleteCard, moveCard, addColumn, deleteColumn }
}
