import type { CSVRowData, CSVParseResult } from '@/types/csv';
import { REQUIRED_BASE_HEADERS } from '@/types/csv';

/**
 * Regular expression to match supplier columns: "Supplier X (Rate)"
 */
const SUPPLIER_COLUMN_REGEX = /^Supplier\s+\d+\s+\(Rate\)$/i;

/**
 * Checks if a header is a supplier column
 */
function isSupplierColumn(header: string): boolean {
  return SUPPLIER_COLUMN_REGEX.test(header.trim());
}

/**
 * Validates CSV headers - checks for required base headers
 */
export function validateHeaders(headers: string[]): { 
  valid: boolean; 
  errors: string[];
  supplierColumns: string[];
} {
  const errors: string[] = [];
  const normalizedHeaders = headers.map(h => h.trim());
  
  // Check required base headers
  for (const required of REQUIRED_BASE_HEADERS) {
    if (!normalizedHeaders.includes(required)) {
      errors.push(`Missing required header: "${required}"`);
    }
  }

  // Find all supplier columns
  const supplierColumns = normalizedHeaders.filter(h => isSupplierColumn(h));

  return { 
    valid: errors.length === 0, 
    errors,
    supplierColumns,
  };
}

/**
 * Safely parses a number from string, returns undefined if invalid
 */
function parseOptionalNumber(value: string | undefined): number | undefined {
  if (!value || value.trim() === '') return undefined;
  const num = parseFloat(value.trim());
  return isNaN(num) ? undefined : num;
}

/**
 * Safely parses a required number from string
 */
function parseRequiredNumber(value: string | undefined, fieldName: string): number {
  if (!value || value.trim() === '') {
    throw new Error(`${fieldName} is required but empty`);
  }
  const num = parseFloat(value.trim());
  if (isNaN(num)) {
    throw new Error(`${fieldName} must be a valid number, got: "${value}"`);
  }
  return num;
}

/**
 * Parses a CSV row into typed data
 */
function parseRow(
  row: Record<string, string>, 
  rowIndex: number,
  supplierColumns: string[]
): CSVRowData {
  try {
    const itemCode = row['Item Code']?.trim();
    const material = row['Material']?.trim();

    if (!itemCode) {
      throw new Error('Item Code is required');
    }
    if (!material) {
      throw new Error('Material is required');
    }

    // Parse supplier rates dynamically
    const supplierRates: Record<string, number> = {};
    for (const supplierCol of supplierColumns) {
      const rate = parseOptionalNumber(row[supplierCol]);
      if (rate !== undefined) {
        supplierRates[supplierCol] = rate;
      }
    }

    return {
      itemCode,
      material,
      quantity: parseRequiredNumber(row['Quantity'], 'Quantity'),
      estimatedRate: parseRequiredNumber(row['Estimated Rate'], 'Estimated Rate'),
      supplierRates,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    throw new Error(`Row ${rowIndex + 2}: ${message}`);
  }
}

/**
 * Parses CSV text content into structured data
 */
export function parseCSV(content: string): CSVParseResult {
  const errors: string[] = [];
  const data: CSVRowData[] = [];
  let supplierColumns: string[] = [];

  try {
    const lines = content.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    
    if (lines.length === 0) {
      return { data: [], errors: ['CSV file is empty'], supplierColumns: [] };
    }

    // Parse headers
    const headerLine = lines[0];
    const headers = headerLine.split(',').map(h => h.trim());
    
    const headerValidation = validateHeaders(headers);
    if (!headerValidation.valid) {
      return { data: [], errors: headerValidation.errors, supplierColumns: [] };
    }

    supplierColumns = headerValidation.supplierColumns;

    // Parse rows
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];
      const values = line.split(',');
      
      // Skip empty rows
      if (values.every(v => !v.trim())) {
        continue;
      }

      const row: Record<string, string> = {};
      headers.forEach((header, index) => {
        row[header] = values[index] || '';
      });

      try {
        const parsedRow = parseRow(row, i - 1, supplierColumns);
        data.push(parsedRow);
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        errors.push(message);
      }
    }

    if (data.length === 0 && errors.length === 0) {
      errors.push('No valid data rows found in CSV');
    }

  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    errors.push(`Failed to parse CSV: ${message}`);
  }

  return { data, errors, supplierColumns };
}

/**
 * Reads a file and returns its text content
 */
export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === 'string') {
        resolve(result);
      } else {
        reject(new Error('Failed to read file as text'));
      }
    };
    reader.onerror = () => reject(new Error('File reading failed'));
    reader.readAsText(file);
  });
}
