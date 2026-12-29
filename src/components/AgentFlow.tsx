import { useState } from 'react'

type Box = { x: number; y: number; w: number; h: number }
type Layout = { size: [number, number]; boxes: Record<string, Box>; edges: Record<string, string>; labels: { x: number; y: number; text: string; edge: string }[] }

const nodes: Record<string, { title: string; lines: string[]; kind: string }> = {
  page: { title: 'React chat page', lines: ['Sends the question'], kind: 'app' },
  checks: { title: 'FastAPI checks', lines: ['Saved answer?', 'Visitor limit, budget'], kind: 'app' },
  agent: { title: 'AI agent', lines: ['Reads the question', 'and picks a tool'], kind: 'agent' },
  db: { title: 'PostgreSQL', lines: ['5 query tools'], kind: 'db' },
  vector: { title: 'Qdrant', lines: ['Vector search'], kind: 'vector' },
  web: { title: 'Tavily', lines: ['Web search'], kind: 'web' },
  answer: { title: 'Answer', lines: ['Sources shown, then saved'], kind: 'app' },
}

const wide: Layout = {
  size: [1040, 410],
  boxes: {
    page: { x: 2, y: 92, w: 190, h: 100 },
    checks: { x: 275, y: 92, w: 215, h: 100 },
    agent: { x: 590, y: 92, w: 190, h: 100 },
    db: { x: 868, y: 2, w: 170, h: 80 },
    vector: { x: 868, y: 102, w: 170, h: 80 },
    web: { x: 868, y: 202, w: 170, h: 80 },
    answer: { x: 275, y: 310, w: 240, h: 84 },
  },
  edges: {
    ask: 'M192 142H275',
    fresh: 'M490 142H590',
    db: 'M780 132C826 132 822 42 868 42',
    vector: 'M780 142H868',
    web: 'M780 152C826 152 822 242 868 242',
    loop: 'M650 92C635 38 735 38 720 92',
    done: 'M685 192V352H515',
    saved: 'M382 192V310',
    back: 'M275 352H97V192',
  },
  labels: [
    { x: 540, y: 128, text: 'new', edge: 'fresh' },
    { x: 685, y: 38, text: 'repeats, up to 5 rounds', edge: 'loop' },
    { x: 448, y: 256, text: 'asked before', edge: 'saved' },
  ],
}

const narrow: Layout = {
  size: [340, 590],
  boxes: {
    page: { x: 45, y: 2, w: 250, h: 66 },
    checks: { x: 45, y: 106, w: 250, h: 86 },
    agent: { x: 45, y: 262, w: 250, h: 86 },
    db: { x: 22, y: 400, w: 96, h: 66 },
    vector: { x: 124, y: 400, w: 96, h: 66 },
    web: { x: 226, y: 400, w: 96, h: 66 },
    answer: { x: 45, y: 518, w: 250, h: 66 },
  },
  edges: {
    ask: 'M170 68V106',
    fresh: 'M170 192V262',
    db: 'M150 348C150 380 70 368 70 400',
    vector: 'M170 348V400',
    web: 'M190 348C190 380 274 368 274 400',
    done: 'M295 305H333V551H295',
    saved: 'M45 149H7V551H45',
  },
  labels: [
    { x: 194, y: 232, text: 'new', edge: 'fresh' },
    { x: 62, y: 232, text: 'asked before', edge: 'saved' },
  ],
}

const agentPath = ['page', 'checks', 'agent', 'answer', 'ask', 'fresh', 'loop', 'done', 'back']
const scenarios = [
  { ask: 'Who scored the most goals?', on: [...agentPath, 'db'], text: 'This needs an exact fact, so the agent calls one of five fixed database tools. It never writes its own SQL.' },
  { ask: 'Tell me about Spain’s route to the final', on: [...agentPath, 'vector'], text: 'This needs a story, so the agent searches match summaries by meaning, using vector embeddings.' },
  { ask: 'How does extra time work?', on: [...agentPath, 'web'], text: 'The tournament data doesn’t cover this, so the agent searches the web.' },
  { ask: 'A question asked before', on: ['page', 'checks', 'answer', 'ask', 'saved', 'back'], text: 'The saved answer comes straight back. No AI call is made, so it costs nothing.' },
]

function Diagram({ layout, on, name }: { layout: Layout; on: string[]; name: string }) {
  const [w, h] = layout.size
  return (
    <svg className={`flow-${name}`} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <defs>
        {['off', 'on'].map((state) => (
          <marker key={state} id={`${name}-${state}`} className={`tip-${state}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
            <path d="M0 0L8 4L0 8z" />
          </marker>
        ))}
      </defs>
      {Object.entries(layout.edges).map(([id, d]) => {
        const lit = on.includes(id)
        return <path key={id} className="edge" data-on={lit} d={d} markerEnd={`url(#${name}-${lit ? 'on' : 'off'})`} />
      })}
      {layout.labels.map((l) => (
        <text key={l.text} className="edge-label" data-on={on.includes(l.edge)} x={l.x} y={l.y} textAnchor="middle">{l.text}</text>
      ))}
      {Object.entries(layout.boxes).map(([id, b]) => {
        const node = nodes[id]
        const top = b.y + b.h / 2 - node.lines.length * 10 + 5
        return (
          <g key={id} className={`node ${node.kind}`} data-on={on.includes(id)}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="8" />
            <text x={b.x + b.w / 2} y={top} textAnchor="middle">
              <tspan className="node-title">{node.title}</tspan>
              {node.lines.map((line) => <tspan key={line} x={b.x + b.w / 2} dy="20">{line}</tspan>)}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function AgentFlow() {
  const [active, setActive] = useState(0)
  const { on, text } = scenarios[active]
  return (
    <div className="flow">
      <div className="flow-asks" role="group" aria-label="Choose a question to trace">
        {scenarios.map((s, i) => (
          <button key={s.ask} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{s.ask}</button>
        ))}
      </div>
      <Diagram layout={wide} on={on} name="wide" />
      <Diagram layout={narrow} on={on} name="narrow" />
      <p className="flow-text" aria-live="polite">{text}</p>
    </div>
  )
}
