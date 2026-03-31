import { useState, useEffect } from 'react'
import { INITIAL_COLUMNS, INITIAL_CARDS } from '../data/initialData'

const STORAGE_KEY = 'kanban-board-data'

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function saveToStorage(columns, cards) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ columns, cards }))
}

export function useBoard() {
  const [columns, setColumns] = useState(() => {
    const stored = loadFromStorage()
    return stored?.columns ?? INITIAL_COLUMNS
  })

  const [cards, setCards] = useState(() => {
    const stored = loadFromStorage()
    return stored?.cards ?? INITIAL_CARDS
  })

  useEffect(() => {
    saveToStorage(columns, cards)
  }, [columns, cards])

  function addCard(columnId, { title, description, label, labelColor }) {
    const newCard = {
      id: `card-${Date.now()}`,
      columnId,
      title,
      description,
      label,
      labelColor,
      createdAt: Date.now(),
    }
    setCards(prev => [...prev, newCard])
  }

  function updateCard(cardId, updates) {
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, ...updates } : c))
  }

  function deleteCard(cardId) {
    setCards(prev => prev.filter(c => c.id !== cardId))
  }

  function moveCard(cardId, newColumnId, overId) {
    setCards(prev => {
      const card = prev.find(c => c.id === cardId)
      if (!card) return prev

      const withoutCard = prev.filter(c => c.id !== cardId)
      const updatedCard = { ...card, columnId: newColumnId }

      if (!overId || overId === newColumnId) {
        return [...withoutCard, updatedCard]
      }

      const overIndex = withoutCard.findIndex(c => c.id === overId)
      if (overIndex === -1) return [...withoutCard, updatedCard]

      const result = [...withoutCard]
      result.splice(overIndex, 0, updatedCard)
      return result
    })
  }

  function addColumn(title) {
    const colors = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#ec4899', '#06b6d4']
    const newCol = {
      id: `col-${Date.now()}`,
      title,
      color: colors[columns.length % colors.length],
    }
    setColumns(prev => [...prev, newCol])
  }

  function deleteColumn(columnId) {
    setColumns(prev => prev.filter(c => c.id !== columnId))
    setCards(prev => prev.filter(c => c.columnId !== columnId))
  }

  return { columns, cards, addCard, updateCard, deleteCard, moveCard, addColumn, deleteColumn }
}
