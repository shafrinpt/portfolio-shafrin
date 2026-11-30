import { describe, expect, it } from 'vitest';
import { experienceData } from '@/data/experience';
import {
  calculateNonOverlappingExperienceMonths,
  formatExperienceDuration,
} from '@/utils/experience';

describe('experience duration calculations', () => {
  it('does not double-count overlapping transition months', () => {
    const refDate = new Date(2026, 10, 1); // November 2026
    // Intuisyz: Dec 2022 – Jul 2023 -> Dec,Jan,Feb,Mar,Apr,May,Jun (7 months)
    // ShawzTech: Jul 2025 – Jan 2026 -> Jul,Aug,Sep,Oct,Nov,Dec (6 months)
    // Lilac Infotech: Jan 2026 – Nov 2026 (present) -> Jan..Nov (11 months)
    // Total unique months = 24
    const months = calculateNonOverlappingExperienceMonths(experienceData, refDate);
    expect(months).toBe(24);
    expect(formatExperienceDuration(months)).toBe('2 yrs');
  });

  it('merges overlapping periods accurately without double counting', () => {
    const months = calculateNonOverlappingExperienceMonths([
      { startYearMonth: '2025-01', endYearMonth: '2025-07' },
      { startYearMonth: '2025-04', endYearMonth: '2025-10' },
    ]);
    // Jan..Sep inclusive = 9 months
    expect(months).toBe(9);
    expect(formatExperienceDuration(months)).toBe('9 mos');
  });
});
