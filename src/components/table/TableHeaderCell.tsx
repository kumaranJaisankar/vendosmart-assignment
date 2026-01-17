import type { SortState } from '@/types/table';

interface TableHeaderCellProps {
  label: string;
  sortable: boolean;
  sortState: SortState;
  columnKey: string;
  onSort: () => void;
  frozen: boolean;
  isLastFrozen?: boolean;
  leftPosition?: number;
  width: number;
}

export function TableHeaderCell({
  label,
  sortable,
  sortState,
  columnKey,
  onSort,
  frozen,
  isLastFrozen,
  leftPosition,
  width,
}: TableHeaderCellProps) {
  const isSorted = sortState.column === columnKey;
  const sortDirection = isSorted ? sortState.direction : null;

  const getSortIcon = () => {
    if (!sortable) return null;
    
    if (!isSorted || sortDirection === null) {
      return (
        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
      );
    }
    
    if (sortDirection === 'asc') {
      return (
        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      );
    }
    
    return (
      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    );
  };

  const baseClasses = 'px-4 py-3 bg-gray-50 border-b border-r border-gray-200 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider';
  const frozenClasses = frozen 
    ? `sticky z-20 ${isLastFrozen ? 'shadow-[4px_0_8px_-4px_rgba(0,0,0,0.2)]' : ''}` 
    : '';
  const cursorClass = sortable ? 'cursor-pointer hover:bg-gray-100' : '';

  const style = {
    width: `${width}px`,
    minWidth: `${width}px`,
    ...(frozen && leftPosition !== undefined ? { left: `${leftPosition}px` } : {}),
  };

  return (
    <th
      className={`${baseClasses} ${frozenClasses} ${cursorClass}`}
      style={style}
      onClick={sortable ? onSort : undefined}
    >
      <div className="flex items-center justify-between gap-2">
        <span>{label}</span>
        {getSortIcon()}
      </div>
    </th>
  );
}
