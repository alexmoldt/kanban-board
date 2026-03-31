import { useState } from 'react'
import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { AnimatePresence } from 'framer-motion'
import Card from './Card'
import CardModal from './CardModal'

export default function Column({ column, cards, onAddCard, onUpdateCard, onDeleteCard, onDeleteColumn }) {
  const [showAddModal, setShowAddModal] = useState(false)

  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  return (
    <>
      <div className="flex flex-col w-72 shrink-0">
        {/* Column header */}
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: column.color }}
            />
            <span className="text-sm font-semibold text-slate-200">{column.title}</span>
            <span className="text-xs text-slate-500 bg-[#22263a] rounded-full px-2 py-0.5">
              {cards.length}
            </span>
          </div>
          <button
            onClick={() => onDeleteColumn(column.id)}
            className="text-slate-600 hover:text-red-400 transition-colors text-xs opacity-0 group-hover:opacity-100"
            title="Slet kolonne"
          >
            ✕
          </button>
        </div>

        {/* Cards container */}
        <div
          ref={setNodeRef}
          className={`flex flex-col gap-2 flex-1 min-h-24 p-2 rounded-xl border transition-colors ${
            isOver
              ? 'border-indigo-500/50 bg-indigo-500/5'
              : 'border-[#2e3250]/50 bg-[#1a1d27]/30'
          }`}
        >
          <SortableContext
            items={cards.map(c => c.id)}
            strategy={verticalListSortingStrategy}
          >
            <AnimatePresence>
              {cards.map(card => (
                <Card
                  key={card.id}
                  card={card}
                  onUpdate={onUpdateCard}
                  onDelete={onDeleteCard}
                />
              ))}
            </AnimatePresence>
          </SortableContext>
        </div>

        {/* Add card button */}
        <button
          onClick={() => setShowAddModal(true)}
          className="mt-2 w-full py-2 text-sm text-slate-500 hover:text-slate-300 hover:bg-[#22263a] rounded-xl transition-colors flex items-center justify-center gap-1"
        >
          <span className="text-lg leading-none">+</span> Tilføj kort
        </button>
      </div>

      {showAddModal && (
        <CardModal
          card={null}
          onClose={() => setShowAddModal(false)}
          onSave={(data) => { onAddCard(column.id, data); setShowAddModal(false) }}
          onDelete={() => {}}
        />
      )}
    </>
  )
}
