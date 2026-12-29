import { useEffect, useRef, useState } from 'react'

// Lines from my own projects. Each column spells one of them from top to bottom.
const lines = [
  'async def run_agent(question: str, db: AsyncSession)',
  'for _ in range(MAX_TOOL_ITERATIONS):',
  'if response.stop_reason != "tool_use":',
  'chunks = await asyncio.to_thread(rag_retrieve, query, top_k)',
  'tools=TOOL_DEFINITIONS',
  'result = await _execute_tool(block.name, block.input, db)',
  'public virtual ICollection<COMPANION> COMPANIONs { get; set; }',
  'public partial class FormDoctorAndCompanions : Form',
  'from agents import Agent, Runner, function_tool',
  'def check_symptoms(symptoms: str, patient_age: Optional[int])',
  'def find_clinic(condition_type: str)',
  "app.post('/api/analyze-sketch', async (req, res) => {",
  'return Math.max(min, Math.min(max, val));',
  'await guardrails.record_tavily_spend(db, ENDPOINT_NAME)',
  'return AgentAnswer(answer=final_text, tool_calls=tool_calls)',
].map((line) => line.replaceAll(' ', ''))

const CELL = 20
const FRAME_MS = 55

type Column = { row: number; speed: number; length: number; line: string; strength: number }

function newColumn(rows: number, start: boolean): Column {
  const length = 14 + Math.floor(Math.random() * 22)
  return {
    row: start ? Math.random() * (rows + length) : -Math.random() * 12,
    speed: 0.35 + Math.random() * 0.5,
    length,
    line: lines[Math.floor(Math.random() * lines.length)],
    strength: 0.45 + Math.random() * 0.55,
  }
}

export function CodeRain() {
  const ref = useRef<HTMLCanvasElement>(null)
  const [moving, setMoving] = useState(true)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setMoving(false)
  }, [])

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let columns: Column[] = []
    let rows = 0
    let frame = 0
    let last = 0

    const draw = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      columns.forEach((col, x) => {
        const head = Math.floor(col.row)
        for (let i = 0; i < col.length; i++) {
          const y = head - i
          if (y < 0 || y > rows) continue
          const fade = (1 - i / col.length) * col.strength
          ctx.fillStyle = i === 0 ? `rgba(236,239,250,${col.strength})` : `rgba(140,154,255,${fade})`
          ctx.fillText(col.line[y % col.line.length], x * CELL + CELL / 2, y * CELL)
        }
      })
    }

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 1.5)
      canvas.width = innerWidth * ratio
      canvas.height = innerHeight * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.font = '500 16px "IBM Plex Mono", monospace'
      ctx.textAlign = 'center'
      rows = Math.ceil(innerHeight / CELL)
      const count = Math.ceil(innerWidth / CELL)
      columns = Array.from({ length: count }, (_, i) => columns[i] ?? newColumn(rows, true))
      draw()
    }

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      if (now - last < FRAME_MS) return
      last = now
      columns = columns.map((col) =>
        col.row - col.length > rows ? newColumn(rows, false) : { ...col, row: col.row + col.speed },
      )
      draw()
    }

    resize()
    document.fonts.load('500 16px "IBM Plex Mono"').then(resize)
    addEventListener('resize', resize)
    if (moving) frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('resize', resize)
    }
  }, [moving])

  return (
    <>
      <canvas className="rain" ref={ref} aria-hidden="true" />
      <button className="rain-toggle" type="button" onClick={() => setMoving(!moving)} aria-label={moving ? 'Pause background' : 'Play background'}>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d={moving ? 'M3 2h3v12H3zM10 2h3v12h-3z' : 'M4 2l10 6-10 6z'} fill="currentColor" />
        </svg>
      </button>
    </>
  )
}
