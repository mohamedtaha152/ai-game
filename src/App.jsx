import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { calculateRoundScore } from './gameLogic'

const cardDeck = [
  { id: 1, name: 'Pulse Surge', effect: '+20 score', bonus: 20, color: 'from-cyan-500 to-sky-600' },
  { id: 2, name: 'Shield Loop', effect: 'Reduce damage', bonus: 0, shield: true, color: 'from-violet-500 to-fuchsia-600' },
  { id: 3, name: 'Nova Drift', effect: '+35 score', bonus: 35, color: 'from-emerald-500 to-lime-600' },
]

const aiNames = ['Cipher', 'Vector', 'Nova']

function App() {
  const [round, setRound] = useState(1)
  const [score, setScore] = useState(0)
  const [aiScore, setAiScore] = useState(0)
  const [selectedCard, setSelectedCard] = useState(null)
  const [puzzleAnswer, setPuzzleAnswer] = useState('')
  const [message, setMessage] = useState('Solve the cipher to gain points and play a card.')
  const [shieldActive, setShieldActive] = useState(false)
  const [roundWon, setRoundWon] = useState(false)

  const puzzle = useMemo(() => {
    const clues = [
      { prompt: 'What comes next in the sequence: 2, 4, 8, 16, ?', answer: '32' },
      { prompt: 'Which word completes the cipher: N E O N -> ?', answer: 'NEON' },
      { prompt: 'What is 7 + 9?', answer: '16' },
    ]
    return clues[(round - 1) % clues.length]
  }, [round])

  const handleSubmit = (e) => {
    e.preventDefault()
    const normalized = puzzleAnswer.trim().toUpperCase()
    const expected = puzzle.answer.toUpperCase()

    if (normalized === expected) {
      const points = calculateRoundScore(80, selectedCard?.bonus ?? 0, shieldActive)
      setScore((prev) => prev + points)
      setAiScore((prev) => prev + Math.floor(Math.random() * 40) + 25)
      setRoundWon(true)
      setMessage(`Cipher cracked! +${points} points.`)
      setPuzzleAnswer('')
    } else {
      setMessage('The signal is scrambled. Try again.')
    }
  }

  const playCard = (card) => {
    setSelectedCard(card)
    if (card.shield) {
      setShieldActive(true)
      setMessage('Shield Loop engaged. Your next win is protected.')
    } else {
      setShieldActive(false)
      setMessage(`${card.name} loaded. Next round gets a boost.`)
    }
  }

  const nextRound = () => {
    setRound((prev) => prev + 1)
    setRoundWon(false)
    setSelectedCard(null)
    setShieldActive(false)
    setMessage('New cipher incoming...')
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.2),_transparent_40%),linear-gradient(135deg,_#020617,_#111827)] px-4 py-8 text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-cyan-500/20 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-500/10 backdrop-blur"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Neon Cipher Arena</p>
              <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">Fast, polished puzzle duels with glowing card strategy.</h1>
            </div>
            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-100">
              <p>Round {round}</p>
              <p className="font-semibold">AI rival: {aiNames[(round - 1) % aiNames.length]}</p>
            </div>
          </div>
        </motion.header>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Puzzle chamber</p>
                <h2 className="mt-1 text-2xl font-semibold">Decode the signal</h2>
              </div>
              <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-200">
                {message}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-cyan-500/20 bg-slate-950/70 p-5">
              <p className="text-lg text-slate-300">{puzzle.prompt}</p>
              <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
                <input
                  value={puzzleAnswer}
                  onChange={(e) => setPuzzleAnswer(e.target.value)}
                  className="flex-1 rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none ring-0 transition focus:border-cyan-400"
                  placeholder="Enter your answer"
                />
                <button
                  type="submit"
                  className="rounded-2xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  Submit
                </button>
              </form>
            </div>

            <AnimatePresence mode="wait">
              {roundWon ? (
                <motion.div
                  key="won"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="mt-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-200"
                >
                  <p className="font-semibold">Round complete.</p>
                  <button
                    onClick={nextRound}
                    className="mt-3 rounded-2xl border border-emerald-400/30 px-3 py-2 text-sm transition hover:bg-emerald-400/20"
                  >
                    Continue to next cipher
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="ready"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="mt-5 text-sm text-slate-400"
                >
                  Play a card before solving to amplify your score. The AI reacts too.
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Scoreboard</p>
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between rounded-2xl bg-slate-950/70 px-4 py-3">
                  <span className="text-slate-300">You</span>
                  <span className="text-2xl font-semibold text-cyan-300">{score}</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-slate-950/70 px-4 py-3">
                  <span className="text-slate-300">{aiNames[(round - 1) % aiNames.length]}</span>
                  <span className="text-2xl font-semibold text-fuchsia-300">{aiScore}</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Card deck</p>
              <div className="mt-4 grid gap-3">
                {cardDeck.map((card) => (
                  <motion.button
                    key={card.id}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => playCard(card)}
                    className={`rounded-2xl bg-gradient-to-r ${card.color} p-[1px] text-left transition`}
                  >
                    <div className="rounded-[15px] bg-slate-950/90 p-4">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">{card.name}</span>
                        <span className="text-xs uppercase tracking-[0.25em] text-slate-400">{card.shield ? 'Defence' : 'Offence'}</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-300">{card.effect}</p>
                    </div>
                  </motion.button>
                ))}
              </div>
              {selectedCard && (
                <div className="mt-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-3 text-sm text-cyan-100">
                  Active card: <span className="font-semibold">{selectedCard.name}</span>
                </div>
              )}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  )
}

export default App
