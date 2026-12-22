export type Task = 'agenda' | 'reminder'
export type Phase = 'idle' | 'routing' | 'blocked' | 'verified'
export type Machine = { task: Task; phase: Phase; privateNote: boolean; station: number; runs: number }
export type Action = { type: 'task'; task: Task } | { type: 'run' } | { type: 'arrive' } | { type: 'private'; value: boolean } | { type: 'repair' } | { type: 'station'; station: number }
export const initialMachine: Machine = { task: 'agenda', phase: 'idle', privateNote: false, station: 0, runs: 0 }
export function transition(state: Machine, action: Action): Machine {
  switch (action.type) {
    case 'task': return { ...initialMachine, task: action.task, runs: state.runs }
    case 'run': return { ...state, phase: 'routing', station: 1, runs: state.runs + 1 }
    case 'arrive': return state.phase === 'routing' ? { ...state, phase: state.privateNote ? 'blocked' : 'verified', station: 2 } : state
    case 'private': return { ...state, privateNote: action.value, phase: action.value ? 'blocked' : 'idle', station: 2 }
    case 'repair': return { ...state, privateNote: false, phase: 'verified', station: 3, runs: state.runs + 1 }
    case 'station': return { ...state, station: Math.max(0, Math.min(3, action.station)) }
  }
}
// Allowlisted, fictional outputs only. No note, prompt, network, or personal data enters the draft.
export function draft(state: Machine): string[] {
  if (state.phase !== 'verified' || state.privateNote) return []
  return state.task === 'agenda'
    ? ['Demo 01 · 18:00', 'Revisar calendario de prueba', 'Preparar materiales ficticios']
    : ['Demo 02 · 09:00', 'Recordatorio de prueba', 'Revisar antes de compartir']
}
