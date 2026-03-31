import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Tilgængelige farver til label-badges
const LABEL_COLORS = [
  { name: 'Indigo', value: '#6366f1' },
  { name: 'Amber', value: '#f59e0b' },
  { name: 'Green', value: '#10b981' },
  { name: 'Red', value: '#ef4444' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Cyan', value: '#06b6d4' },
  { name: 'Purple', value: '#8b5cf6' },
]

// Bruges til både oprettelse (card=null) og redigering (card=eksisterende kort).
// card?.title ?? '' bruger optional chaining: hvis card er null, fald tilbage på tom streng.
export default function CardModal({ card, onClose, onSave, onDelete }) {
  const [title, setTitle] = useState(card?.title ?? '')
  const [description, setDescription] = useState(card?.description ?? '')
  const [label, setLabel] = useState(card?.label ?? '')
  const [labelColor, setLabelColor] = useState(card?.labelColor ?? '#6366f1')

  // Valider at titlen ikke er tom, og kald derefter onSave med de opdaterede værdier.
  // trim() fjerner mellemrum i starten og slutningen.
  function handleSave() {
    if (!title.trim()) return
    onSave({ title: title.trim(), description: description.trim(), label: label.trim(), labelColor })
  }

  return (
    // Klik på baggrunden lukker modalen
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Halvt gennemsigtig baggrund med blur-effekt */}
      <motion.div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal-boksen. stopPropagation forhindrer at klik inde i modalen
          bobler op og lukker den via baggrunds-onClick. */}
      <motion.div
        className="relative bg-[#1a1d27] border border-[#2e3250] rounded-2xl p-6 w-full max-w-md shadow-2xl"
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        onClick={e => e.stopPropagation()}
      >
        {/* Titel afhænger af om det er et nyt eller eksisterende kort */}
        <h2 className="text-white font-semibold text-lg mb-5">
          {card?.id ? 'Rediger kort' : 'Nyt kort'}
        </h2>

        <div className="space-y-4">
          <div>
            <label className="text-xs text-slate-400 font-medium block mb-1">Titel</label>
            <input
              autoFocus
              className="w-full bg-[#22263a] border border-[#2e3250] rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
              placeholder="Hvad skal laves?"
              value={title}
              onChange={e => setTitle(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSave()} // Gem med Enter
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 font-medium block mb-1">Beskrivelse</label>
            <textarea
              rows={3}
              className="w-full bg-[#22263a] border border-[#2e3250] rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
              placeholder="Valgfri beskrivelse..."
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 font-medium block mb-1">Label</label>
            <input
              className="w-full bg-[#22263a] border border-[#2e3250] rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
              placeholder="fx Frontend, Design, Bug..."
              value={label}
              onChange={e => setLabel(e.target.value)}
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 font-medium block mb-2">Label farve</label>
            {/* Farve-vælger: klik på en cirkel for at vælge farve til label-badget */}
            <div className="flex gap-2 flex-wrap">
              {LABEL_COLORS.map(c => (
                <button
                  key={c.value}
                  className="w-6 h-6 rounded-full transition-transform hover:scale-110 ring-2 ring-offset-2 ring-offset-[#1a1d27]"
                  style={{
                    backgroundColor: c.value,
                    ringColor: labelColor === c.value ? c.value : 'transparent',
                    // Outline viser hvilken farve der er valgt
                    outline: labelColor === c.value ? `2px solid ${c.value}` : '2px solid transparent',
                  }}
                  onClick={() => setLabelColor(c.value)}
                  title={c.name}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bundlinje: slet-knap til venstre (kun ved redigering), gem/annuller til højre */}
        <div className="flex items-center justify-between mt-6">
          {/* Slet-knap vises kun når vi redigerer et eksisterende kort (card?.id) */}
          {card?.id && (
            <button
              onClick={onDelete}
              className="text-xs text-red-400 hover:text-red-300 transition-colors"
            >
              Slet kort
            </button>
          )}
          <div className="flex gap-2 ml-auto">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors"
            >
              Annuller
            </button>
            {/* Gem-knap er deaktiveret hvis titlen er tom */}
            <button
              onClick={handleSave}
              disabled={!title.trim()}
              className="px-4 py-2 text-sm bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
            >
              Gem
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
