/**
 * Type definitions for CSV data and supplier rates
 * Supports dynamic number of suppliers
 */

export interface CSVRowData {
  itemCode: string;
  material: string;
  quantity: number;
  estimatedRate: number;
  // Dynamic supplier rates - key is supplier name, value is rate
  supplierRates: Record<string, number>;
  [key: string]: any;
}

export const REQUIRED_BASE_HEADERS = [
  'Item Code',
  'Material',
  'Quantity',
  'Estimated Rate',
] as const;

export interface CSVParseResult {
  data: CSVRowData[];
  errors: string[];
  supplierColumns: string[]; // List of supplier column names found in CSV
}
