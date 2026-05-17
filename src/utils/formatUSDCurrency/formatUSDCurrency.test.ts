import { describe, it, expect } from 'vitest';
import {formatUSDCurrency} from "./formatUSDCurrency.ts";


describe('formatUSDCurrency', () => {
    it('formats a standard positive number with commas', () => {
        expect(formatUSDCurrency(1234.56)).toBe('$1,234.56');
    });

    it('adds trailing zeros for whole numbers', () => {
        expect(formatUSDCurrency(100)).toBe('$100.00');
    });

    it('rounds to the nearest cent (up)', () => {
        // 1.235 should round to 1.24
        expect(formatUSDCurrency(1.235)).toBe('$1.24');
    });

    it('rounds to the nearest cent (down)', () => {
        expect(formatUSDCurrency(1.234)).toBe('$1.23');
    });

    it('handles zero correctly', () => {
        expect(formatUSDCurrency(0)).toBe('$0.00');
    });

    it('handles negative numbers', () => {
        expect(formatUSDCurrency(-50.5)).toBe('-$50.50');
    });

    it('handles large numbers (millions)', () => {
        expect(formatUSDCurrency(1000000)).toBe('$1,000,000.00');
    });

});