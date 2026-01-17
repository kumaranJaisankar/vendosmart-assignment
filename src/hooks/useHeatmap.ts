/**
 * Custom hook for heatmap calculations
 */

import { useMemo } from 'react';
import type { CSVRowData } from '@/types/csv';
import type { HeatmapCell } from '@/types/table';
import { computeRowHeatmap } from '@/utils/heatmap';

interface UseHeatmapReturn {
  getRowHeatmap: (row: CSVRowData, supplierColumns: string[]) => (HeatmapCell | null)[];
}

export function useHeatmap(): UseHeatmapReturn {
  const getRowHeatmap = useMemo(() => {
    return (row: CSVRowData, supplierColumns: string[]): (HeatmapCell | null)[] => {
      // Extract supplier rates in the order of supplier columns
      const supplierRates = supplierColumns.map(col => row.supplierRates[col]);

      return computeRowHeatmap(supplierRates, row.estimatedRate);
    };
  }, []);

  return { getRowHeatmap };
}
