import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCsvParser } from '@/hooks/useCsvParser';
import { Button } from '@/components/common/Button';
import { ErrorDisplay } from '@/components/common/ErrorDisplay';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

export function CsvUploadPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { data, errors, supplierColumns, isLoading, parseFile, clearData } = useCsvParser();

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      await parseFile(file);
    }
  };

  const handleNavigateToHeatmap = () => {
    if (data.length > 0) {
      navigate('/heatmap', { state: { data, supplierColumns } });
    }
  };

  const handleReset = () => {
    clearData();
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            CSV Upload & Analysis
          </h1>
          <p className="text-gray-600 mb-8">
            Upload a CSV file containing supplier rate data to generate a heatmap visualization
          </p>

          <div className="space-y-6">
            {/* File Upload Section */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                onChange={handleFileSelect}
                className="hidden"
                id="csv-upload"
              />
              <label
                htmlFor="csv-upload"
                className="cursor-pointer flex flex-col items-center gap-3"
              >
                <svg
                  className="w-16 h-16 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                <div>
                  <p className="text-lg font-medium text-gray-900">
                    Click to upload CSV file
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    or drag and drop
                  </p>
                </div>
              </label>
            </div>

            {/* Expected Format */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">Expected CSV Format:</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Item Code (required)</li>
                <li>• Material (required)</li>
                <li>• Quantity (required, numeric)</li>
                <li>• Estimated Rate (required, numeric)</li>
                <li>• Supplier X (Rate) - any number of suppliers (optional, numeric)</li>
              </ul>
            </div>

            {/* Loading State */}
            {isLoading && <LoadingSpinner />}

            {/* Errors */}
            {errors.length > 0 && (
              <ErrorDisplay errors={errors} onClose={handleReset} />
            )}

            {/* Success State */}
            {data.length > 0 && errors.length === 0 && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-semibold text-green-900 mb-2">
                  ✓ Successfully parsed {data.length} rows with {supplierColumns.length} supplier{supplierColumns.length !== 1 ? 's' : ''}
                </h3>
                <p className="text-sm text-green-800 mb-4">
                  Your data is ready to be visualized
                </p>
                <div className="flex gap-3">
                  <Button onClick={handleNavigateToHeatmap} variant="primary">
                    View Heatmap Table →
                  </Button>
                  <Button onClick={handleReset} variant="secondary">
                    Upload Another File
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sample Data Link */}
        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/tree-table')}
            className="text-blue-600 hover:text-blue-800 font-medium text-sm underline"
          >
            Or view the Tree Table Demo →
          </button>
        </div>
      </div>
    </div>
  );
}
