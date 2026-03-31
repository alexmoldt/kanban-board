import { useState } from 'react'
import {
  DndContext,       // Wrapper der aktiverer drag-and-drop for alle children
  DragOverlay,      // Viser en "kopi" af kortet mens man trækker det
  PointerSensor,    // Registrerer mus- og touch-input
  useSensor,
  useSensors,
  closestCorners,   // Algoritme der finder nærmeste drop-zone
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import { useBoard } from '../hooks/useBoard'
import Column from './Column'
import Card from './Card'

export default function Board() {
  // Hent board-data og alle handlinger fra vores custom hook
  const { columns, cards, addCard, updateCard, deleteCard, moveCard, addColumn, deleteColumn } = useBoard()

  // Det kort der aktivt bliver trukket — bruges til DragOverlay
  const [activeCard, setActiveCard] = useState(null)

  // State til "tilføj kolonne" input-feltet
  const [newColTitle, setNewColTitle] = useState('')
  const [showAddCol, setShowAddCol] = useState(false)

  // Konfigurer sensor: drag starter først efter man har bevæget musen 5px.
  // Det forhindrer at klik utilsigtet starter et drag.
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  // Kaldes når et drag begynder — gem det aktive kort så DragOverlay kan vise det
  function handleDragStart({ active }) {
    const card = cards.find(c => c.id === active.id)
    setActiveCard(card ?? null)
  }

  // Kaldes løbende mens man trækker henover elementer.
  // Hvis man trækker over en anden kolonne (ikke et andet kort), flyt kortet derover med det samme.
  // Det giver den "live preview" effekt mens man er i gang med at trække.
  function handleDragOver({ active, over }) {
    if (!over) return
    const activeCard = cards.find(c => c.id === active.id)
    if (!activeCard) return

    const overColumn = columns.find(col => col.id === over.id)
    if (overColumn && activeCard.columnId !== overColumn.id) {
      moveCard(active.id, overColumn.id, null)
    }
  }

  // Kaldes når man slipper et kort.
  // Bestemmer om kortet er sluppet oven på et andet kort (sæt det foran)
  // eller direkte i en kolonne (sæt det sidst).
  function handleDragEnd({ active, over }) {
    setActiveCard(null) // Ryd overlay
    if (!over) return

    const draggedCard = cards.find(c => c.id === active.id)
    if (!draggedCard) return

    const overCard = cards.find(c => c.id === over.id)
    const overColumn = columns.find(col => col.id === over.id)

    if (overCard) {
      // Sluppet oven på et specifikt kort — placer det foran det kort
      moveCard(active.id, overCard.columnId, over.id)
    } else if (overColumn) {
      // Sluppet i en tom kolonne eller kolonneområdet — placer sidst
      moveCard(active.id, overColumn.id, null)
    }
  }

  // Tilføj ny kolonne hvis titlen ikke er tom
  function handleAddColumn() {
    if (!newColTitle.trim()) return
    addColumn(newColTitle.trim())
    setNewColTitle('')
    setShowAddCol(false)
  }

  return (
    // DndContext aktiverer drag-and-drop for alle kolonner og kort herinde
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-5 overflow-x-auto pb-6 items-start">
        {/* Render alle kolonner og send kun de kort der tilhører den pågældende kolonne */}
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

        {/* Knap/formular til at tilføje en ny kolonne */}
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

      {/* DragOverlay viser en "ghost" kopi af kortet mens man trækker det.
          Det originale kort bliver halvt gennemsigtigt (opacity: 0.4 i Card.jsx),
          og denne overlay følger musemarkøren. */}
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
