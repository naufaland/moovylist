import { describe, it, expect } from 'vitest'
import { cn } from './utils'

describe('cn', () => {
    it('menggabungkan class dan menyelesaikan konflik Tailwind', () => {
        expect(cn('p-2', 'p-4')).toBe('p-4')
    })
})