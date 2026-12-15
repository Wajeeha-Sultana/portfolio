import { useState, useCallback } from 'react'

type Player = 'X' | 'O' | null
type Board  = Player[]

function calculateWinner(board: Board): { winner: Player; line: number[] } | null {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
    [0, 4, 8], [2, 4, 6],             // diags
  ]
  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] }
    }
  }
  return null
}

// ── Minimax AI ────────────────────────────────────────────────────────────────

function minimax(board: Board, isMaximising: boolean): number {
  const result = calculateWinner(board)
  if (result?.winner === 'O') return  10
  if (result?.winner === 'X') return -10
  if (board.every(Boolean))  return   0

  if (isMaximising) {
    let best = -Infinity
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = 'O'
        best = Math.max(best, minimax(board, false))
        board[i] = null
      }
    }
    return best
  } else {
    let best = Infinity
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = 'X'
        best = Math.min(best, minimax(board, true))
        board[i] = null
      }
    }
    return best
  }
}

function getBestMove(board: Board): number {
  let best = -Infinity
  let move = -1
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = 'O'
      const score = minimax(board, false)
      board[i] = null
      if (score > best) { best = score; move = i }
    }
  }
  return move
}

// ── Cell component ────────────────────────────────────────────────────────────

interface CellProps {
  value: Player
  index: number
  isWinning: boolean
  onClick: () => void
}

function Cell({ value, index, isWinning, onClick }: CellProps) {
  return (
    <button
      id={`ttt-cell-${index}`}
      onClick={onClick}
      aria-label={`Cell ${index + 1}: ${value ?? 'empty'}`}
      disabled={!!value}
      className={`
        aspect-square flex items-center justify-center
        border dark:border-white/10 border-lattice/60
        text-2xl font-display font-600 select-none
        transition-all duration-200
        ${value ? 'cursor-default' : 'cursor-pointer dark:hover:bg-signal/5 hover:bg-signal-dark/5'}
        ${isWinning ? 'dark:bg-signal/15 bg-signal-dark/10 dark:border-signal/30 border-signal-dark/30' : ''}
        rounded
      `}
      style={{
        color: value === 'X'
          ? 'var(--text-muted-dark)'
          : value === 'O'
          ? 'var(--color-signal)'
          : 'transparent',
      }}
    >
      {value ?? '·'}
    </button>
  )
}

// ── TicTacToe widget ──────────────────────────────────────────────────────────

export function TicTacToe() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)
  const [status, setStatus] = useState<'playing' | 'won' | 'draw'>('playing')

  const winResult = calculateWinner(board)
  const winningLine = winResult?.line ?? []

  const handleClick = useCallback((index: number) => {
    if (board[index] || status !== 'playing') return
    if (!xIsNext) return // AI's turn

    const next = [...board]
    next[index] = 'X'
    setBoard(next)

    const w = calculateWinner(next)
    if (w) { setStatus('won'); return }
    if (next.every(Boolean)) { setStatus('draw'); return }
    setXIsNext(false)

    // AI move (slight delay for UX)
    setTimeout(() => {
      const aiMove = getBestMove([...next])
      if (aiMove === -1) return
      next[aiMove] = 'O'
      setBoard([...next])

      const w2 = calculateWinner(next)
      if (w2) setStatus('won')
      else if (next.every(Boolean)) setStatus('draw')
      else setXIsNext(true)
    }, 220)
  }, [board, xIsNext, status])

  function reset() {
    setBoard(Array(9).fill(null))
    setXIsNext(true)
    setStatus('playing')
  }

  const statusText =
    status === 'won'
      ? winResult?.winner === 'X' ? 'You win.' : 'AI wins.'
      : status === 'draw'
      ? 'Draw.'
      : xIsNext ? 'Your move (X)' : 'AI thinking…'

  return (
    <div className="flex flex-col items-center gap-4 p-4 select-none">
      <div className="font-mono text-xs dark:text-white/50 text-text-dark/50 tracking-wide">
        {statusText}
      </div>

      <div
        className="grid grid-cols-3 gap-1.5 w-full max-w-[200px]"
        role="grid"
        aria-label="Tic-Tac-Toe board"
      >
        {board.map((cell, i) => (
          <Cell
            key={i}
            value={cell}
            index={i}
            isWinning={winningLine.includes(i)}
            onClick={() => handleClick(i)}
          />
        ))}
      </div>

      <button
        id="ttt-reset"
        onClick={reset}
        className="font-mono text-xs dark:text-white/35 text-text-dark/40 hover:dark:text-signal hover:text-signal-dark transition-colors tracking-wide"
        aria-label="Reset Tic-Tac-Toe game"
      >
        reset
      </button>
    </div>
  )
}
