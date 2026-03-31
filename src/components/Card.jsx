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
    opacity: isDragging ? 0.35 : 1,
  }

  return (
    <>
      <motion.div
        ref={setNodeRef}
        style={style}
        layout
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97 }}
        className="bg-[#2c2c2c] border border-[#3d3d3d] rounded-lg p-3 cursor-grab active:cursor-grabbing hover:border-[#525252] hover:bg-[#303030] transition-colors group"
        {...attributes}
        {...listeners}
        onClick={() => setShowModal(true)}
      >
        {/* Label-badge: lille farvet prik + tekst */}
        {card.label && (
          <div className="flex items-center gap-1.5 mb-2">
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: card.labelColor }}
            />
            <span className="text-[11px] text-[#858585] font-medium">{card.label}</span>
          </div>
        )}
        <p className="text-[13px] font-medium text-[#e6e6e6] leading-snug">{card.title}</p>
        {card.description && (
          <p className="text-[12px] text-[#858585] mt-1.5 line-clamp-2 leading-relaxed">{card.description}</p>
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
