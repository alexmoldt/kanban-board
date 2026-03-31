import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import { useBoard } from '../hooks/useBoard'
import Column from './Column'
import Card from './Card'

export default function Board() {
  const { columns, cards, addCard, updateCard, deleteCard, moveCard, addColumn, deleteColumn } = useBoard()
  const [activeCard, setActiveCard] = useState(null)
  const [newColTitle, setNewColTitle] = useState('')
  const [showAddCol, setShowAddCol] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  function handleDragStart({ active }) {
    const card = cards.find(c => c.id === active.id)
    setActiveCard(card ?? null)
  }

  function handleDragOver({ active, over }) {
    if (!over) return
    const activeCard = cards.find(c => c.id === active.id)
    if (!activeCard) return

    const overColumn = columns.find(col => col.id === over.id)
    if (overColumn && activeCard.columnId !== overColumn.id) {
      moveCard(active.id, overColumn.id, null)
    }
  }

  function handleDragEnd({ active, over }) {
    setActiveCard(null)
    if (!over) return

    const draggedCard = cards.find(c => c.id === active.id)
    if (!draggedCard) return

    const overCard = cards.find(c => c.id === over.id)
    const overColumn = columns.find(col => col.id === over.id)

    if (overCard) {
      moveCard(active.id, overCard.columnId, over.id)
    } else if (overColumn) {
      moveCard(active.id, overColumn.id, null)
    }
  }

  function handleAddColumn() {
    if (!newColTitle.trim()) return
    addColumn(newColTitle.trim())
    setNewColTitle('')
    setShowAddCol(false)
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-5 overflow-x-auto pb-6 items-start">
        {columns.map(column => (
          <div key={column.id} className="group">
            <Column
              column={column}
              cards={cards.filter(c => c.columnId === column.id)}
              onAddCard={addCard}
              onUpdateCard={updateCard}
              onDeleteCard={deleteCard}
              onDeleteColumn={deleteColumn}
            />
          </div>
        ))}

        {/* Add column */}
        <div className="w-72 shrink-0">
          {showAddCol ? (
            <div className="bg-[#1a1d27] border border-[#2e3250] rounded-xl p-3">
              <input
                autoFocus
                className="w-full bg-[#22263a] border border-[#2e3250] rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors mb-2"
                placeholder="Kolonne navn..."
                value={newColTitle}
                onChange={e => setNewColTitle(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleAddColumn()
                  if (e.key === 'Escape') setShowAddCol(false)
                }}
              />
              <div className="flex gap-2">
                <button
                  onClick={handleAddColumn}
                  className="px-3 py-1.5 text-sm bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
                >
                  Tilføj
                </button>
                <button
                  onClick={() => setShowAddCol(false)}
                  className="px-3 py-1.5 text-sm text-slate-400 hover:text-white transition-colors"
                >
                  Annuller
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowAddCol(true)}
              className="w-full py-3 text-sm text-slate-500 hover:text-slate-300 border border-dashed border-[#2e3250] hover:border-[#4a4f7a] rounded-xl transition-colors flex items-center justify-center gap-1"
            >
              <span className="text-lg leading-none">+</span> Ny kolonne
            </button>
          )}
        </div>
      </div>

      <DragOverlay>
        {activeCard && (
          <div className="rotate-2 opacity-90 pointer-events-none">
            <Card card={activeCard} onUpdate={() => {}} onDelete={() => {}} />
          </div>
        )}
      </DragOverlay>
    </DndContext>
  )
}
