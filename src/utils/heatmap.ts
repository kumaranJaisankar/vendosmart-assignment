/**
 * Heatmap color calculation utilities
 * Generates colors for supplier rates based on min/max values per row
 */

import type { HeatmapCell } from '@/types/table';

/**
 * Converts HSL to hex color
 */
function hslToHex(h: number, s: number, l: number): string {
  l /= 100;
  const a = s * Math.min(l, 1 - l) / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

/**
 * Interpolates a color based on value position between min and max
 * Follows the mockup: Vibrant Green (Min) → Yellow → Orange → Red (Max)
 */
export function interpolateColor(value: number, min: number, max: number): string {
  // Handle edge cases
  if (min === max) return '#81C784'; // Soft Green
  
  // Normalize value to 0-1 range
  const normalized = (value - min) / (max - min);
  
  if (normalized === 0) return '#81C784'; // Min (Green)
  if (normalized <= 0.25) return '#C5E1A5'; // Lower-mid (Light Green)
  if (normalized <= 0.5) return '#FFF59D'; // Mid (Yellow)
  if (normalized <= 0.75) return '#FFCC80'; // Upper-mid (Orange)
  return '#FF8A80'; // Max (Red)
}

/**
 * Calculates percentage difference from estimated rate
 */
export function calculatePercentDiff(supplierRate: number, estimatedRate: number): number {
  if (estimatedRate === 0) {
    return supplierRate === 0 ? 0 : Infinity;
  }
  return ((supplierRate - estimatedRate) / estimatedRate) * 100;
}

/**
 * Formats percentage difference for display
 */
export function formatPercentDiff(percentDiff: number): string {
  if (!isFinite(percentDiff)) {
    return 'N/A';
  }
  const sign = percentDiff > 0 ? '+' : '';
  return `${sign}${percentDiff.toFixed(2)}%`;
}

/**
 * Computes heatmap data for a row of supplier rates
 */
export function computeRowHeatmap(
  supplierRates: (number | undefined)[],
  estimatedRate: number
): (HeatmapCell | null)[] {
  // Extract valid supplier rates
  const validRates = supplierRates.filter((rate): rate is number => 
    rate !== undefined && !isNaN(rate)
  );

  // If no valid rates, return nulls
  if (validRates.length === 0) {
    return supplierRates.map(() => null);
  }

  // Calculate min and max for color interpolation
  const min = Math.min(...validRates);
  const max = Math.max(...validRates);

  // Generate heatmap cells
  return supplierRates.map(rate => {
    if (rate === undefined || isNaN(rate)) {
      return null;
    }

    return {
      value: rate,
      color: interpolateColor(rate, min, max),
      percentDiff: calculatePercentDiff(rate, estimatedRate),
    };
  });
}
