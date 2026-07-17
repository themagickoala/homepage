import { Link } from 'react-router-dom'
import { Game } from '../beast-quest/Game'

export function BeastQuest() {
  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      <Link
        to="/"
        style={{
          position: 'absolute',
          top: 12,
          left: 12,
          zIndex: 10,
          color: '#888',
          textDecoration: 'none',
          fontSize: '0.9rem',
        }}
      >
        ← Back to Games
      </Link>
      <Game />
    </div>
  )
}
