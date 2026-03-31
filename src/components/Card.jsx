import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { motion } from 'framer-motion'
import CardModal from './CardModal'

export default function Card({ card, onUpdate, onDelete }) {
  const [showModal, setShowModal] = useState(false)

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  return (
    <>
      <motion.div
        ref={setNodeRef}
        style={style}
        layout
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-[#1a1d27] border border-[#2e3250] rounded-xl p-3 cursor-grab active:cursor-grabbing group hover:border-[#4a4f7a] transition-colors"
        {...attributes}
        {...listeners}
        onClick={() => setShowModal(true)}
      >
        {card.label && (
          <span
            className="inline-block text-xs font-medium px-2 py-0.5 rounded-full mb-2"
            style={{ backgroundColor: `${card.labelColor}20`, color: card.labelColor }}
          >
            {card.label}
          </span>
        )}
        <p className="text-sm font-medium text-slate-200 leading-snug">{card.title}</p>
        {card.description && (
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">{card.description}</p>
        )}
      </motion.div>

      {showModal && (
        <CardModal
          card={card}
          onClose={() => setShowModal(false)}
          onSave={(updates) => { onUpdate(card.id, updates); setShowModal(false) }}
          onDelete={() => { onDelete(card.id); setShowModal(false) }}
        />
      )}
    </>
  )
}
