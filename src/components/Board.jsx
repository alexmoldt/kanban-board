import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core'
import { useBoard } from '../hooks/useBoard'
import Column from './Column'
import Card from './Card'

export default function Board() {
  const { columns, cards, addCard, updateCard, deleteCard, moveCard, addColumn, deleteColumn } = useBoard()
  const [activeCard, setActiveCard] = useState(null)
  const [newColTitle, setNewColTitle] = useState('')
  const [showAddCol, setShowAddCol] = useState(false)

  // Drag starter først efter 5px bevægelse — forhindrer utilsigtet drag ved klik
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  function handleDragStart({ active }) {
    setActiveCard(cards.find(c => c.id === active.id) ?? null)
  }

  // Live preview: flyt kortet til ny kolonne mens man trækker over den
  function handleDragOver({ active, over }) {
    if (!over) return
    const activeCard = cards.find(c => c.id === active.id)
    if (!activeCard) return
    const overColumn = columns.find(col => col.id === over.id)
    if (overColumn && activeCard.columnId !== overColumn.id) {
      moveCard(active.id, overColumn.id, null)
    }
  }

  // Afgør endelig placering når man slipper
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
      <div className="flex gap-4 overflow-x-auto pb-6 items-start">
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

        {/* Tilføj ny kolonne */}
        <div className="w-64 shrink-0">
          {showAddCol ? (
            <div className="bg-[#252525] border border-[#3d3d3d] rounded-lg p-2.5">
              <input
                autoFocus
                className="w-full bg-[#383838] border border-[#4a4a4a] rounded-md px-2.5 py-1.5 text-[13px] text-[#e6e6e6] placeholder-[#585858] focus:outline-none focus:border-[#0d99ff] transition-colors mb-2"
                placeholder="Kolonne navn..."
                value={newColTitle}
                onChange={e => setNewColTitle(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleAddColumn()
                  if (e.key === 'Escape') setShowAddCol(false)
                }}
              />
              <div className="flex gap-1.5">
                <button
                  onClick={handleAddColumn}
                  className="px-2.5 py-1 text-[12px] bg-[#0d99ff] hover:bg-[#1aa3ff] text-white rounded-md transition-colors font-medium"
                >
                  Tilføj
                </button>
                <button
                  onClick={() => setShowAddCol(false)}
                  className="px-2.5 py-1 text-[12px] text-[#858585] hover:text-[#e6e6e6] rounded-md transition-colors"
                >
                  Annuller
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowAddCol(true)}
              className="w-full py-2 text-[12px] text-[#585858] hover:text-[#c8c8c8] border border-dashed border-[#3d3d3d] hover:border-[#525252] rounded-lg transition-colors flex items-center justify-center gap-1.5"
            >
              <span className="text-base leading-none">+</span> Ny kolonne
            </button>
          )}
        </div>
      </div>

      {/* Ghost-kopi af kortet der trækkes */}
      <DragOverlay>
        {activeCard && (
          <div className="rotate-1 scale-105 pointer-events-none">
            <Card card={activeCard} onUpdate={() => {}} onDelete={() => {}} />
          </div>
        )}
      </DragOverlay>
    </DndContext>
  )
}
