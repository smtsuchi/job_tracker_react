import { describe, it, expect } from 'vitest';
import { convertToReadable, convertDateToYYMMDD, convertYYYMMDDtoDate } from './times';

describe('times', () => {
    it('formats a Date as MM/DD/YYYY', () => {
        expect(convertToReadable(new Date(2023, 3, 5))).toBe('04/05/2023');
    });

    it('formats a YYYY-MM-DD string without drifting a day via UTC', () => {
        expect(convertToReadable('2023-04-05')).toBe('04/05/2023');
    });

    it('formats a Date back to YYYY-MM-DD', () => {
        expect(convertDateToYYMMDD(new Date(2023, 11, 31))).toBe('2023-12-31');
    });

    it('returns null for empty input', () => {
        expect(convertToReadable(null)).toBeNull();
        expect(convertDateToYYMMDD('')).toBeNull();
        expect(convertYYYMMDDtoDate(undefined)).toBeNull();
    });
});
