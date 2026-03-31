// Figma-inspirerede kolonnefarver: rolige, mættede toner der passer til mørk baggrund
export const INITIAL_COLUMNS = [
  { id: 'todo',        title: 'To Do',       color: '#858585' },
  { id: 'in-progress', title: 'In Progress',  color: '#ffcd29' },
  { id: 'done',        title: 'Done',         color: '#14ae5c' },
]

export const INITIAL_CARDS = [
  {
    id: 'card-1',
    columnId: 'todo',
    title: 'Design system opsætning',
    description: 'Definér farvepalette, typografi og spacing-skala',
    label: 'Design',
    labelColor: '#9747ff',
    createdAt: Date.now(),
  },
  {
    id: 'card-2',
    columnId: 'todo',
    title: 'API integration',
    description: 'Sæt Supabase op og definér tabeller',
    label: 'Backend',
    labelColor: '#1abcfe',
    createdAt: Date.now(),
  },
  {
    id: 'card-3',
    columnId: 'in-progress',
    title: 'Kanban Board',
    description: 'Byg drag-and-drop board med React og dnd-kit',
    label: 'Frontend',
    labelColor: '#0d99ff',
    createdAt: Date.now(),
  },
  {
    id: 'card-4',
    columnId: 'done',
    title: 'Portfolio setup',
    description: 'Vite + React + Tailwind konfigureret og deployed',
    label: 'DevOps',
    labelColor: '#14ae5c',
    createdAt: Date.now(),
  },
]
