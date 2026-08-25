import { describe, it, expect } from 'vitest';
import {
  parseInput,
  formatOutput,
  mmToPx,
  calculateGross,
  calculateNet,
} from './calculator';

describe('calculator utils', () => {
  describe('parseInput', () => {
    it('parses valid integer strings', () => {
      expect(parseInput('210')).toBe(210);
    });

    it('parses valid float strings with dot and comma', () => {
      expect(parseInput('210.5')).toBe(210.5);
      expect(parseInput('210,5')).toBe(210.5);
    });

    it('returns null for empty or invalid input', () => {
      expect(parseInput('')).toBeNull();
      expect(parseInput('   ')).toBeNull();
      expect(parseInput('abc')).toBeNull();
    });

    it('returns null for negative numbers', () => {
      expect(parseInput('-10')).toBeNull();
    });
  });

  describe('formatOutput', () => {
    it('rounds to integer', () => {
      expect(formatOutput(210.456)).toBe('210');
      expect(formatOutput(210.5)).toBe('211');
    });
  });

  describe('mmToPx', () => {
    it('converts mm to px correctly at 300 PPI', () => {
      // 25.4 mm = 1 inch = 300 px
      expect(mmToPx(25.4, 300)).toBe(300);
    });

    it('converts mm to px correctly at 72 PPI', () => {
      expect(mmToPx(25.4, 72)).toBe(72);
    });
  });

  describe('calculateGross and calculateNet', () => {
    it('calculates net pixels', () => {
      const { widthPx, heightPx } = calculateNet(25.4, 50.8, 300);
      expect(widthPx).toBe(300);
      expect(heightPx).toBe(600);
    });

    it('calculates gross pixels with bleed', () => {
      // width = 25.4 + 2.54 + 2.54 = 30.48 mm -> 360 px at 300 PPI
      const bleed = { top: 2.54, bottom: 2.54, inside: 2.54, outside: 2.54 };
      const { widthPx, heightPx } = calculateGross(25.4, 50.8, bleed, 300);
      expect(widthPx).toBeCloseTo(360);
      expect(heightPx).toBeCloseTo(660);
    });
  });
});
