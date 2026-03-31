import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { motion } from 'framer-motion'
import CardModal from './CardModal'

export default function Card({ card, onUpdate, onDelete }) {
  // Styrer om redigerings-modalen er åben
  const [showModal, setShowModal] = useState(false)

  // useSortable gør dette element både draggable og sortable.
  // attributes: tilgængeligheds-props (aria, role, tabIndex)
  // listeners: event handlers der starter et drag (onMouseDown, onTouchStart etc.)
  // setNodeRef: ref der peger på DOM-elementet så dnd-kit kan måle det
  // transform: hvor meget elementet skal forskydes under drag (x/y offset)
  // transition: CSS transition der gør bevægelsen smooth
  // isDragging: true mens dette specifikke kort trækkes
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id })

  // Konvertér dnd-kit's transform-objekt til en CSS-streng
  // fx "translate3d(0px, -120px, 0)"
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1, // Gør originalen halvt usynlig mens man trækker
  }

  return (
    <>
      {/* motion.div giver adgang til Framer Motion animationer.
          layout: re-animerer kortet automatisk når det skifter position.
          initial/animate/exit: ind- og ud-animationer. */}
      <motion.div
        ref={setNodeRef}
        style={style}
        layout
        initial={{ opacity: 0, y: 8 }}   // Fade ind fra lidt nedenfor
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }} // Skrump ud ved sletning
        className="bg-[#1a1d27] border border-[#2e3250] rounded-xl p-3 cursor-grab active:cursor-grabbing group hover:border-[#4a4f7a] transition-colors"
        {...attributes} // Tilgængeligheds-props fra dnd-kit
        {...listeners}  // Drag-event handlers fra dnd-kit
        onClick={() => setShowModal(true)}
      >
        {/* Label-badge — vises kun hvis kortet har en label.
            20 til sidst i baggrundsfarven er hex for 12% opacity */}
        {card.label && (
          <span
            className="inline-block text-xs font-medium px-2 py-0.5 rounded-full mb-2"
            style={{ backgroundColor: `${card.labelColor}20`, color: card.labelColor }}
          >
            {card.label}
          </span>
        )}
        <p className="text-sm font-medium text-slate-200 leading-snug">{card.title}</p>
        {/* line-clamp-2 afskærer teksten efter 2 linjer */}
        {card.description && (
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">{card.description}</p>
        )}
      </motion.div>

      {/* Redigerings-modal — vises kun når showModal er true */}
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
