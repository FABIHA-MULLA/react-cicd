import { test, expect } from 'vitest';
import { sum } from './sum';
test('adds numbers', () => { expect(sum(2, 3)).toBe(6); });
