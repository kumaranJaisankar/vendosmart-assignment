/**
 * Custom hook for table sorting
 */

import { useState, useCallback, useMemo } from 'react';
import type { SortState } from '@/types/table';
import { sortByKey } from '@/utils/sort';

interface UseTableSortReturn<T> {
  sortState: SortState;
  sortedData: T[];
  handleSort: (column: string, type: 'text' | 'number') => void;
}

export function useTableSort<T extends Record<string, unknown>>(
  data: T[]
): UseTableSortReturn<T> {
  const [sortState, setSortState] = useState<SortState>({
    column: null,
    direction: null,
  });

  const handleSort = useCallback((column: string, _type: 'text' | 'number') => {
    setSortState(prevState => {
      // If clicking the same column, toggle direction
      if (prevState.column === column) {
        const newDirection = 
          prevState.direction === null ? 'asc' :
          prevState.direction === 'asc' ? 'desc' :
          null;

        return {
          column: newDirection === null ? null : column,
          direction: newDirection,
        };
      }

      // New column, start with ascending
      return {
        column,
        direction: 'asc',
      };
    });
  }, []);

  const sortedData = useMemo(() => {
    if (!sortState.column || !sortState.direction) {
      return data;
    }

    // Determine column type
    const firstValue = data[0]?.[sortState.column];
    const type = typeof firstValue === 'number' ? 'number' : 'text';

    return sortByKey(data, sortState.column, type, sortState.direction);
  }, [data, sortState]);

  return {
    sortState,
    sortedData,
    handleSort,
  };
}
