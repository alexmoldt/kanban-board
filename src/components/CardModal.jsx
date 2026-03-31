import { useState } from 'react'
import { motion } from 'framer-motion'

const LABEL_COLORS = [
  { name: 'Blue',   value: '#0d99ff' },
  { name: 'Green',  value: '#14ae5c' },
  { name: 'Orange', value: '#ffcd29' },
  { name: 'Red',    value: '#f24822' },
  { name: 'Purple', value: '#9747ff' },
  { name: 'Cyan',   value: '#1abcfe' },
  { name: 'Gray',   value: '#858585' },
]

export default function CardModal({ card, onClose, onSave, onDelete }) {
  const [title, setTitle] = useState(card?.title ?? '')
  const [description, setDescription] = useState(card?.description ?? '')
  const [label, setLabel] = useState(card?.label ?? '')
  const [labelColor, setLabelColor] = useState(card?.labelColor ?? '#0d99ff')

  function handleSave() {
    if (!title.trim()) return
    onSave({ title: title.trim(), description: description.trim(), label: label.trim(), labelColor })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Baggrund */}
      <motion.div
        className="absolute inset-0 bg-black/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal */}
      <motion.div
        className="relative bg-[#2c2c2c] border border-[#3d3d3d] rounded-xl p-5 w-full max-w-sm shadow-2xl"
        initial={{ opacity: 0, scale: 0.97, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97 }}
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-[13px] font-semibold text-[#e6e6e6] mb-4">
          {card?.id ? 'Rediger issue' : 'Nyt issue'}
        </h2>

        <div className="space-y-3">
          {/* Titel */}
          <div>
            <label className="text-[11px] text-[#858585] font-medium block mb-1">Titel</label>
            <input
              autoFocus
              className="w-full bg-[#383838] border border-[#4a4a4a] rounded-md px-2.5 py-1.5 text-[13px] text-[#e6e6e6] placeholder-[#585858] focus:outline-none focus:border-[#0d99ff] transition-colors"
              placeholder="Hvad skal laves?"
              value={title}
              onChange={e => setTitle(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSave()}
            />
          </div>

          {/* Beskrivelse */}
          <div>
            <label className="text-[11px] text-[#858585] font-medium block mb-1">Beskrivelse</label>
            <textarea
              rows={3}
              className="w-full bg-[#383838] border border-[#4a4a4a] rounded-md px-2.5 py-1.5 text-[13px] text-[#e6e6e6] placeholder-[#585858] focus:outline-none focus:border-[#0d99ff] transition-colors resize-none"
              placeholder="Valgfri beskrivelse..."
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          {/* Label */}
          <div>
            <label className="text-[11px] text-[#858585] font-medium block mb-1">Label</label>
            <input
              className="w-full bg-[#383838] border border-[#4a4a4a] rounded-md px-2.5 py-1.5 text-[13px] text-[#e6e6e6] placeholder-[#585858] focus:outline-none focus:border-[#0d99ff] transition-colors"
              placeholder="fx Frontend, Design, Bug..."
              value={label}
              onChange={e => setLabel(e.target.value)}
            />
          </div>

          {/* Farve-vælger */}
          <div>
            <label className="text-[11px] text-[#858585] font-medium block mb-2">Farve</label>
            <div className="flex gap-2">
              {LABEL_COLORS.map(c => (
                <button
                  key={c.value}
                  className="w-5 h-5 rounded-full transition-transform hover:scale-110"
                  style={{
                    backgroundColor: c.value,
                    outline: labelColor === c.value ? `2px solid ${c.value}` : '2px solid transparent',
                    outlineOffset: '2px',
                  }}
                  onClick={() => setLabelColor(c.value)}
                  title={c.name}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bundlinje */}
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#3d3d3d]">
          {card?.id && (
            <button
              onClick={onDelete}
              className="text-[11px] text-[#858585] hover:text-[#cc4444] transition-colors"
            >
              Slet
            </button>
          )}
          <div className="flex gap-2 ml-auto">
            <button
              onClick={onClose}
              className="px-3 py-1.5 text-[12px] text-[#858585] hover:text-[#e6e6e6] bg-[#383838] hover:bg-[#404040] rounded-md transition-colors"
            >
              Annuller
            </button>
            <button
              onClick={handleSave}
              disabled={!title.trim()}
              className="px-3 py-1.5 text-[12px] bg-[#0d99ff] hover:bg-[#1aa3ff] disabled:opacity-30 disabled:cursor-not-allowed text-white rounded-md font-medium transition-colors"
            >
              Gem
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
