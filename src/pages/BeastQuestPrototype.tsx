import { Link } from 'react-router-dom'
import { Game } from '../beast-quest-prototype/Game'

export function BeastQuestPrototype() {
  return (
    <div className="beast-quest">
      <div className="page-header">
        <Link to="/" className="back-link">← Back to Games</Link>
        <h1>Beast Quest Prototype: Ferno's Cave</h1>
      </div>
      <Game />
    </div>
  )
}
