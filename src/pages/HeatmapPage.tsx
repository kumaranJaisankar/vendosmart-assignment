import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import type { CSVRowData } from '@/types/csv';
import { HeatmapTable } from '@/components/table/HeatmapTable';
import { Button } from '@/components/common/Button';

export function HeatmapPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as { data?: CSVRowData[]; supplierColumns?: string[] };
  const data = state?.data;
  const supplierColumns = state?.supplierColumns || [];

  useEffect(() => {
    // Redirect to upload if no data
    if (!data || data.length === 0) {
      navigate('/');
    }
  }, [data, navigate]);

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Supplier Rate Heatmap Analysis
              </h1>
              <p className="text-gray-600">
                Visual comparison of supplier rates against estimated rates
              </p>
            </div>
            <Button onClick={() => navigate('/')} variant="secondary">
              ← Upload New CSV
            </Button>
          </div>

          <HeatmapTable data={data} supplierColumns={supplierColumns} />
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/tree-table')}
            className="text-blue-600 hover:text-blue-800 font-medium text-sm underline"
          >
            View Tree Table Demo →
          </button>
        </div>
      </div>
    </div>
  );
}
