/**
 * Heatmap Table component for displaying CSV data with supplier rate heatmap
 * Supports dynamic number of supplier columns
 */

import { useState, useMemo, useCallback, useEffect } from 'react';
import type { CSVRowData } from '@/types/csv';
import type { ColumnConfig, HeatmapCell } from '@/types/table';
import { useHeatmap } from '@/hooks/useHeatmap';
import { useTableSort } from '@/hooks/useTableSort';
import { TableHeaderCell } from './TableHeaderCell';
import { ColumnControls } from './ColumnControls';
import { formatPercentDiff } from '@/utils/heatmap';

interface HeatmapTableProps {
  data: CSVRowData[];
  supplierColumns: string[];
}

// Base columns that are always present
const BASE_COLUMNS: ColumnConfig[] = [
  { key: 'itemCode', label: 'Item Code', visible: true, frozen: false, sortable: true, type: 'text' },
  { key: 'material', label: 'Material', visible: true, frozen: false, sortable: true, type: 'text' },
  { key: 'quantity', label: 'Quantity', visible: true, frozen: false, sortable: true, type: 'number' },
  { key: 'estimatedRate', label: 'Estimated Rate', visible: true, frozen: false, sortable: true, type: 'number' },
];

export function HeatmapTable({ data, supplierColumns }: HeatmapTableProps) {
  const { getRowHeatmap } = useHeatmap();
  const { sortState, sortedData, handleSort } = useTableSort(data);
  
  // Generate columns dynamically based on supplier columns from CSV
  const allColumns = useMemo(() => {
    const supplierColumnConfigs: ColumnConfig[] = supplierColumns.map(col => ({
      key: col,
      label: col,
      visible: true,
      frozen: false,
      sortable: true,
      type: 'number' as const,
    }));
    
    return [...BASE_COLUMNS, ...supplierColumnConfigs];
  }, [supplierColumns]);

  const [columns, setColumns] = useState<ColumnConfig[]>(allColumns);

  // Update columns when supplier columns change
  useEffect(() => {
    setColumns(allColumns);
  }, [allColumns]);

  // Column width constants to ensure sticky positioning matches layout
  const getColWidth = (key: string) => {
    switch (key) {
      case 'itemCode': return 120;
      case 'material': return 250;
      case 'quantity': return 100;
      case 'estimatedRate': return 150;
      default: return 150; // Supplier columns
    }
  };

  // Calculate column positions for frozen columns
  const columnPositions = useMemo(() => {
    const positions: Record<string, number> = {};
    let currentPos = 0;

    columns.forEach(col => {
      if (col.visible && col.frozen) {
        positions[col.key] = currentPos;
        currentPos += getColWidth(col.key);
      }
    });

    return positions;
  }, [columns]);

  const handleToggleVisibility = useCallback((columnKey: string) => {
    setColumns(prev => prev.map(col =>
      col.key === columnKey ? { ...col, visible: !col.visible } : col
    ));
  }, []);

  const handleFreezeColumn = useCallback((columnKey: string) => {
    setColumns(prev => {
      const columnIndex = prev.findIndex(col => col.key === columnKey);
      
      return prev.map((col, index) => ({
        ...col,
        frozen: index <= columnIndex && col.visible,
      }));
    });
  }, []);

  const visibleColumns = columns.filter(col => col.visible);

  const renderCell = (
    row: CSVRowData, 
    column: ColumnConfig, 
    heatmapCell: HeatmapCell | null
  ) => {
    if (column.key.startsWith('Supplier')) {
      if (!heatmapCell) {
        return (
          <div className="flex items-center justify-center h-full min-h-[64px] text-gray-400 font-medium">
            -
          </div>
        );
      }

      const isNegative = heatmapCell.percentDiff < 0;
      const arrow = isNegative ? '↓' : '↑';
      const percentColor = isNegative ? 'text-green-800' : 'text-red-800';

      return (
        <div className="flex flex-col items-center justify-center h-full min-h-[64px] w-full p-2 space-y-0.5">
          <div className="font-bold text-gray-900 text-sm tracking-tight">
            ${heatmapCell.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className={`text-[11px] font-extrabold flex items-center gap-0.5 ${percentColor}`}>
            <span>{arrow}</span>
            <span>{formatPercentDiff(Math.abs(heatmapCell.percentDiff))}</span>
          </div>
        </div>
      );
    }

    // For non-supplier columns
    const value = row[column.key as keyof CSVRowData];
    let displayValue: string;
    
    if (typeof value === 'number') {
      displayValue = value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    } else if (typeof value === 'string') {
      displayValue = value;
    } else {
      displayValue = '-';
    }
    
    return (
      <div className="px-4 py-4 font-medium text-gray-700">
        {displayValue}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-900">
          Supplier Rate Heatmap ({sortedData.length} items, {supplierColumns.length} suppliers)
        </h2>
        <ColumnControls
          columns={columns}
          onToggleVisibility={handleToggleVisibility}
          onFreezeColumn={handleFreezeColumn}
        />
      </div>

      <div className="border border-gray-200 rounded-lg overflow-x-auto scrollbar-thin max-h-[600px]">
        <table className="min-w-full w-max border-collapse table-fixed">
          <colgroup>
            {visibleColumns.map(col => (
              <col key={col.key} style={{ width: `${getColWidth(col.key)}px` }} />
            ))}
          </colgroup>
          <thead className="sticky top-0 z-30">
            <tr>
              {visibleColumns.map((column, colIndex) => (
                <TableHeaderCell
                  key={column.key}
                  label={column.label}
                  sortable={column.sortable}
                  sortState={sortState}
                  columnKey={column.key}
                  onSort={() => handleSort(column.key, column.type)}
                  frozen={column.frozen}
                  isLastFrozen={column.frozen && (colIndex === visibleColumns.length - 1 || !visibleColumns[colIndex + 1].frozen)}
                  leftPosition={columnPositions[column.key]}
                  width={getColWidth(column.key)}
                />
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row, rowIndex) => {
              const rowData = row as CSVRowData;
              const heatmapResults = getRowHeatmap(rowData, supplierColumns);
              
              return (
                <tr key={rowIndex} className="group hover:bg-gray-50 transition-colors">
                  {visibleColumns.map((column, colIndex) => {
                    const isLastFrozen = column.frozen && (colIndex === visibleColumns.length - 1 || !visibleColumns[colIndex + 1].frozen);
                    const isSupplier = supplierColumns.includes(column.key);
                    
                    // Get heatmap data if this is a supplier column
                    let heatmapCell = null;
                    if (isSupplier) {
                      const supplierIndex = supplierColumns.indexOf(column.key);
                      heatmapCell = heatmapResults[supplierIndex];
                    }
                    
                    const baseClasses = `border-b border-r border-gray-200 text-sm overflow-hidden`;
                    const frozenClasses = column.frozen 
                      ? `sticky bg-white group-hover:bg-gray-50 z-10 ${isLastFrozen ? 'shadow-[4px_0_10px_-4px_rgba(0,0,0,0.15)]' : ''}` 
                      : '';
                    
                    const style = {
                      width: `${getColWidth(column.key)}px`,
                      minWidth: `${getColWidth(column.key)}px`,
                      height: '100%',
                      ...(column.frozen && columnPositions[column.key] !== undefined
                        ? { left: `${columnPositions[column.key]}px` }
                        : {}),
                      ...(isSupplier && heatmapCell ? { backgroundColor: heatmapCell.color } : {})
                    };

                    return (
                      <td
                        key={column.key}
                        className={`${baseClasses} ${frozenClasses} p-0 h-full`}
                        style={style}
                      >
                        {renderCell(rowData, column, heatmapCell)}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">
          Rate Distribution Legend
        </h3>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="flex items-center w-full max-w-md h-3 rounded-full overflow-hidden shadow-inner bg-gray-100">
            <div className="flex-1 h-full" style={{ backgroundColor: '#81C784' }}></div>
            <div className="flex-1 h-full" style={{ backgroundColor: '#C5E1A5' }}></div>
            <div className="flex-1 h-full" style={{ backgroundColor: '#FFF59D' }}></div>
            <div className="flex-1 h-full" style={{ backgroundColor: '#FFCC80' }}></div>
            <div className="flex-1 h-full" style={{ backgroundColor: '#FF8A80' }}></div>
          </div>
          
          <div className="flex justify-between w-full max-w-md text-[11px] font-bold text-gray-500 uppercase tracking-wider">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#81C784' }}></span>
              <span>Lowest Rate (Best)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#FF8A80' }}></span>
              <span>Highest Rate</span>
            </div>
          </div>
        </div>
        <p className="mt-4 text-xs text-gray-400 italic">
          * Heatmap is calculated row-by-row, relative to the minimum and maximum supplier rates for each specific item.
        </p>
      </div>
    </div>
  );
}
