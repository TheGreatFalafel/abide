import { describe, expect, it } from 'vitest'
import { dropIndex, moveItem } from './useDragReorder'

describe('drag reordering', () => {
  it('moves an item and shifts the rest', () => {
    expect(moveItem(['a', 'b', 'c', 'd'], 0, 2)).toEqual(['b', 'c', 'a', 'd'])
    expect(moveItem(['a', 'b', 'c', 'd'], 3, 0)).toEqual(['d', 'a', 'b', 'c'])
    expect(moveItem(['a', 'b'], 0, -1)).toEqual(['a', 'b'])
  })

  it('finds the slot under the dragged row', () => {
    const mids = [50, 150, 250, 350]
    expect(dropIndex(mids, 1, 40)).toBe(1)
    expect(dropIndex(mids, 1, 120)).toBe(2)
    expect(dropIndex(mids, 1, 900)).toBe(3)
    expect(dropIndex(mids, 2, -900)).toBe(0)
  })
})
