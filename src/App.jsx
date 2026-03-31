import Board from './components/Board'
import './App.css'

export default function App() {
  return (
    <div className="min-h-screen p-6">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-white tracking-tight">Kanban Board</h1>
        <p className="text-slate-400 text-sm mt-1">Drag og slip for at flytte kort</p>
      </header>
      <Board />
    </div>
  )
}
