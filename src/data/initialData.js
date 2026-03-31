export const INITIAL_COLUMNS = [
  {
    id: 'todo',
    title: 'To Do',
    color: '#6366f1',
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    color: '#f59e0b',
  },
  {
    id: 'done',
    title: 'Done',
    color: '#10b981',
  },
]

export const INITIAL_CARDS = [
  {
    id: 'card-1',
    columnId: 'todo',
    title: 'Design system opsætning',
    description: 'Definér farvepalette, typografi og spacing-skala',
    label: 'Design',
    labelColor: '#8b5cf6',
    createdAt: Date.now(),
  },
  {
    id: 'card-2',
    columnId: 'todo',
    title: 'API integration',
    description: 'Sæt Supabase op og definér tabeller',
    label: 'Backend',
    labelColor: '#06b6d4',
    createdAt: Date.now(),
  },
  {
    id: 'card-3',
    columnId: 'in-progress',
    title: 'Kanban Board',
    description: 'Byg drag-and-drop board med React og dnd-kit',
    label: 'Frontend',
    labelColor: '#6366f1',
    createdAt: Date.now(),
  },
  {
    id: 'card-4',
    columnId: 'done',
    title: 'Portfolio setup',
    description: 'Vite + React + Tailwind konfigureret og deployed',
    label: 'DevOps',
    labelColor: '#10b981',
    createdAt: Date.now(),
  },
]
