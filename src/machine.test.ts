import { test } from 'node:test'
import assert from 'node:assert/strict'
import { draft, initialMachine, transition } from './machine.ts'
import type { Action, Machine } from './machine.ts'

test('private notes never reach a draft, across every action sequence up to length 6', () => {
  const actions: Action[] = [{ type: 'run' }, { type: 'arrive' }, { type: 'private', value: true }, { type: 'private', value: false }, { type: 'repair' }, { type: 'task', task: 'reminder' }]
  let states: Machine[] = [initialMachine]
  for (let depth = 0; depth < 6; depth++) {
    const next: Machine[] = []
    for (const state of states) for (const action of actions) {
      const result = transition(state, action)
      if (result.privateNote || result.phase !== 'verified') assert.deepEqual(draft(result), [])
      else assert.equal(draft(result).length, 3)
      assert.equal(result.privateNote && result.phase === 'verified', false)
      next.push(result)
    }
    states = next
  }
})
test('a note added after verification immediately revokes the old draft', () => {
  const verified = transition(initialMachine, { type: 'repair' })
  assert.equal(draft(verified).length, 3)
  const blocked = transition(verified, { type: 'private', value: true })
  assert.equal(blocked.phase, 'blocked')
  assert.deepEqual(draft(blocked), [])
})
test('an old arrival cannot undo the private-note block or task reset', () => {
  const running = transition(initialMachine, { type: 'run' })
  const blocked = transition(running, { type: 'private', value: true })
  assert.equal(transition(blocked, { type: 'arrive' }).phase, 'blocked')
  const reset = transition(running, { type: 'task', task: 'reminder' })
  assert.equal(transition(reset, { type: 'arrive' }).phase, 'idle')
})
test('station inspection cannot authorize a draft', () => {
  const state = transition(transition(initialMachine, { type: 'private', value: true }), { type: 'station', station: 99 })
  assert.equal(state.station, 3)
  assert.deepEqual(draft(state), [])
})
