/**
 * Sorting utilities for table data
 */

/**
 * Generic comparison function for sorting
 */
export function compareValues<T>(
  a: T,
  b: T,
  type: 'text' | 'number',
  direction: 'asc' | 'desc'
): number {
  // Handle null/undefined
  if (a === null || a === undefined) return direction === 'asc' ? 1 : -1;
  if (b === null || b === undefined) return direction === 'asc' ? -1 : 1;

  let comparison = 0;

  if (type === 'number') {
    const numA = typeof a === 'number' ? a : parseFloat(String(a));
    const numB = typeof b === 'number' ? b : parseFloat(String(b));
    comparison = numA - numB;
  } else {
    const strA = String(a).toLowerCase();
    const strB = String(b).toLowerCase();
    comparison = strA.localeCompare(strB);
  }

  return direction === 'asc' ? comparison : -comparison;
}

/**
 * Sorts array of objects by a specific key
 */
export function sortByKey<T extends Record<string, unknown>>(
  data: T[],
  key: keyof T,
  type: 'text' | 'number',
  direction: 'asc' | 'desc'
): T[] {
  return [...data].sort((a, b) => 
    compareValues(a[key], b[key], type, direction)
  );
}
