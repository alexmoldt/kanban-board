import Board from './components/Board'
import './App.css'

export default function App() {
  return (
    <div className="min-h-screen p-5">
      {/* Minimal header i Figma-stil */}
      <header className="mb-5 flex items-center gap-3">
        <div>
          <h1 className="text-sm font-semibold text-[#e6e6e6] tracking-tight">Project Board</h1>
          <p className="text-xs text-[#858585] mt-0.5">4 issues · updated just now</p>
        </div>
      </header>
      <Board />
    </div>
  )
}
