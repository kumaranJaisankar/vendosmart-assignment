/**
 * Type definitions for table functionality
 */

export type SortDirection = 'asc' | 'desc' | null;

export interface SortState {
  column: string | null;
  direction: SortDirection;
}

export interface ColumnConfig {
  key: string;
  label: string;
  visible: boolean;
  frozen: boolean;
  sortable: boolean;
  type: 'text' | 'number';
}

export interface HeatmapCell {
  value: number;
  color: string;
  percentDiff: number;
}
