/**
 * Column controls for table visibility and freeze
 */

import { useState } from 'react';
import type { ColumnConfig } from '@/types/table';

interface ColumnControlsProps {
  columns: ColumnConfig[];
  onToggleVisibility: (columnKey: string) => void;
  onFreezeColumn: (columnKey: string) => void;
}

export function ColumnControls({ columns, onToggleVisibility, onFreezeColumn }: ColumnControlsProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
      >
        Column Controls
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-40">
            <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
              <h3 className="font-semibold text-sm text-gray-900 mb-2">
                Column Visibility
              </h3>
              {columns.map(column => (
                <div key={column.key} className="space-y-2">
                  <label className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">{column.label}</span>
                    <input
                      type="checkbox"
                      checked={column.visible}
                      onChange={() => onToggleVisibility(column.key)}
                      className="ml-2 rounded text-blue-600 focus:ring-blue-500"
                    />
                  </label>
                  {column.visible && (
                    <button
                      onClick={() => onFreezeColumn(column.key)}
                      className={`w-full text-left px-2 py-1 text-xs rounded transition-colors ${
                        column.frozen
                          ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                          : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {column.frozen ? '❄️ Frozen' : 'Freeze up to here'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
