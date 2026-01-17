/**
 * Custom hook for CSV parsing
 */

import { useState, useCallback } from 'react';
import type { CSVRowData, CSVParseResult } from '@/types/csv';
import { parseCSV, readFileAsText } from '@/utils/csvParser';

interface UseCsvParserReturn {
  data: CSVRowData[];
  errors: string[];
  supplierColumns: string[];
  isLoading: boolean;
  parseFile: (file: File) => Promise<void>;
  clearData: () => void;
}

export function useCsvParser(): UseCsvParserReturn {
  const [data, setData] = useState<CSVRowData[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [supplierColumns, setSupplierColumns] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const parseFile = useCallback(async (file: File) => {
    setIsLoading(true);
    setErrors([]);

    try {
      // Validate file type
      if (!file.name.toLowerCase().endsWith('.csv')) {
        setErrors(['Please select a CSV file']);
        setData([]);
        setSupplierColumns([]);
        return;
      }

      // Read and parse file
      const content = await readFileAsText(file);
      const result: CSVParseResult = parseCSV(content);

      setData(result.data);
      setErrors(result.errors);
      setSupplierColumns(result.supplierColumns);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error occurred';
      setErrors([`Failed to parse CSV: ${message}`]);
      setData([]);
      setSupplierColumns([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearData = useCallback(() => {
    setData([]);
    setErrors([]);
    setSupplierColumns([]);
  }, []);

  return {
    data,
    errors,
    supplierColumns,
    isLoading,
    parseFile,
    clearData,
  };
}
