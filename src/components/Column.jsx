import { useState } from 'react'
import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { AnimatePresence } from 'framer-motion'
import Card from './Card'
import CardModal from './CardModal'

export default function Column({ column, cards, onAddCard, onUpdateCard, onDeleteCard, onDeleteColumn }) {
  const [showAddModal, setShowAddModal] = useState(false)

  // useDroppable registrerer dette element som et gyldigt drop-mål
  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  return (
    <>
      <div className="flex flex-col w-64 shrink-0">
        {/* Kolonneoverskrift */}
        <div className="flex items-center justify-between mb-2 px-0.5 group/header">
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-sm"
              style={{ backgroundColor: column.color }}
            />
            <span className="text-[12px] font-semibold text-[#c8c8c8] uppercase tracking-wider">{column.title}</span>
            <span className="text-[11px] text-[#585858] font-medium">{cards.length}</span>
          </div>
          <button
            onClick={() => onDeleteColumn(column.id)}
            className="text-[#585858] hover:text-[#cc4444] transition-colors text-[11px] opacity-0 group-hover/header:opacity-100"
            title="Slet kolonne"
          >
            ✕
          </button>
        </div>

        {/* Drop-zone — skifter border ved hover */}
        <div
          ref={setNodeRef}
          className={`flex flex-col gap-1.5 flex-1 min-h-20 p-1.5 rounded-lg border transition-all ${
            isOver
              ? 'border-[#0d99ff]/40 bg-[#0d99ff]/5'
              : 'border-[#2e2e2e] bg-[#252525]'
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

        {/* Tilføj kort */}
        <button
          onClick={() => setShowAddModal(true)}
          className="mt-1.5 w-full py-1.5 text-[12px] text-[#585858] hover:text-[#c8c8c8] hover:bg-[#2c2c2c] rounded-md transition-colors flex items-center gap-1.5 px-2"
        >
          <span className="text-base leading-none">+</span> Tilføj kort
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
