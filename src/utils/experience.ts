import type { ExperienceItem } from '@/types/portfolio';

function parseYearMonth(ym: string, referenceDate: Date): number {
  if (ym === 'present') {
    return referenceDate.getFullYear() * 12 + referenceDate.getMonth();
  }
  const [yearStr, monthStr] = ym.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr) - 1;
  return year * 12 + month;
}

/**
 * Calculates total unique months of experience across employment entries
 * without double-counting overlapping months (for example, leaving one role
 * and joining another within the same calendar month).
 */
export function calculateNonOverlappingExperienceMonths(
  items: Pick<ExperienceItem, 'startYearMonth' | 'endYearMonth'>[],
  referenceDate: Date = new Date(),
): number {
  const uniqueMonthIndices = new Set<number>();

  for (const item of items) {
    const startIdx = parseYearMonth(item.startYearMonth, referenceDate);
    const endIdx = parseYearMonth(item.endYearMonth, referenceDate);
    if (Number.isNaN(startIdx) || Number.isNaN(endIdx) || endIdx < startIdx) {
      continue;
    }

    // Half-open monthly intervals [startIdx, endIdx) for past transitions,
    // including the active current month when endYearMonth === 'present'.
    const lastIncluded = item.endYearMonth === 'present' ? endIdx : Math.max(startIdx, endIdx - 1);
    for (let idx = startIdx; idx <= lastIncluded; idx += 1) {
      uniqueMonthIndices.add(idx);
    }
  }

  return uniqueMonthIndices.size;
}

export function formatExperienceDuration(totalMonths: number): string {
  if (totalMonths <= 0) return '0 months';
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const yearPart = years > 0 ? `${years} ${years === 1 ? 'yr' : 'yrs'}` : '';
  const monthPart = months > 0 ? `${months} ${months === 1 ? 'mo' : 'mos'}` : '';

  if (yearPart && monthPart) return `${yearPart} ${monthPart}`;
  return yearPart || monthPart;
}
