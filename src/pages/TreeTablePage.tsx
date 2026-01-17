import { useNavigate } from 'react-router-dom';
import { TreeTable } from '@/components/tree-table/TreeTable';
import { Button } from '@/components/common/Button';
import type { TreeNode } from '@/types/tree';

/**
 * Recursively calculates totals for quantity and rate for parent nodes
 */
function calculateTotals(nodes: TreeNode[]): TreeNode[] {
  return nodes.map(node => {
    if (!node.children || node.children.length === 0) {
      return node;
    }

    const updatedChildren = calculateTotals(node.children);
    
    // Sum up children totals
    const totalQty = updatedChildren.reduce((sum, child) => {
      return sum + (child.data?.quantity || 0);
    }, 0);

    const totalRate = updatedChildren.reduce((sum, child) => {
      // For categories, rate is often the sum or weighted average, 
      // but here we'll sum it up as per user request (total rate)
      return sum + (child.data?.rate || 0);
    }, 0);

    return {
      ...node,
      children: updatedChildren,
      data: {
        ...node.data,
        itemCode: node.data?.itemCode || '',
        description: node.data?.description || '',
        quantity: totalQty,
        rate: totalRate,
      }
    };
  });
}

// Mock hierarchical data for Engineering/Aerospace/Automotive
const RAW_MOCK_DATA: TreeNode[] = [
  {
    id: 'eng-1',
    name: 'Aerospace Propulsion Systems',
    type: 'category',
    children: [
      {
        id: 'eng-1-sub-1',
        name: 'Turbine Assembly',
        type: 'subCategory1',
        children: [
          {
            id: 'item-1',
            name: 'Titanium Fan Blades',
            type: 'item',
            data: {
              itemCode: 'AS-TFB-01',
              description: 'Grade 5 Titanium, high-bypass ratio',
              quantity: 24,
              rate: 12500.00,
            },
          },
          {
            id: 'item-2',
            name: 'Combustion Chamber Liner',
            type: 'item',
            data: {
              itemCode: 'AS-CCL-05',
              description: 'Ceramic matrix composite (CMC)',
              quantity: 1,
              rate: 45000.00,
            },
          },
        ],
      },
      {
        id: 'eng-1-sub-2',
        name: 'Fuel Injection System',
        type: 'subCategory1',
        children: [
          {
            id: 'item-3',
            name: 'High-Pressure Fuel Pump',
            type: 'item',
            data: {
              itemCode: 'AS-HPP-09',
              description: 'Dual-stage centrifugal pump',
              quantity: 2,
              rate: 8500.00,
            },
          },
        ],
      },
    ],
  },
  {
    id: 'eng-2',
    name: 'Automotive Powertrain',
    type: 'category',
    children: [
      {
        id: 'eng-2-sub-1',
        name: 'V8 Engine Block Assembly',
        type: 'subCategory1',
        children: [
          {
            id: 'item-4',
            name: 'Forged Steel Crankshaft',
            type: 'item',
            data: {
              itemCode: 'AU-CRK-V8',
              description: '4340 Billet Steel, nitrided finish',
              quantity: 8,
              rate: 1200.00,
            },
          },
          {
            id: 'item-5',
            name: 'Alloy Pistons Set',
            type: 'item',
            data: {
              itemCode: 'AU-PST-V8',
              description: 'Hypereutectic aluminum alloy',
              quantity: 8,
              rate: 450.00,
            },
          },
        ],
      },
      {
        id: 'eng-2-sub-2',
        name: 'Transmission Control Unit',
        type: 'subCategory1',
        children: [
          {
            id: 'item-6',
            name: 'Electronic Valve Body',
            type: 'item',
            data: {
              itemCode: 'AU-EVB-7G',
              description: '7-speed mechatronic unit',
              quantity: 1,
              rate: 2200.00,
            },
          },
        ],
      },
    ],
  },
];

const MOCK_TREE_DATA = calculateTotals(RAW_MOCK_DATA);

export function TreeTablePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F9FAFB] py-12 px-4 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-10">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
                Engineering Parts Inventory
              </h1>
              <p className="text-lg text-gray-500 max-w-2xl leading-relaxed">
                Management of Aerospace and Automotive components. Categories show aggregated totals for Quantity and Valuation.
              </p>
            </div>
            <Button onClick={() => navigate('/')} variant="secondary" className="rounded-xl shadow-sm">
              ← Main Dashboard
            </Button>
          </div>

          <TreeTable data={MOCK_TREE_DATA} />
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Total Inventory Value</h3>
             <p className="text-2xl font-bold text-gray-900">
               ${MOCK_TREE_DATA.reduce((sum, n) => sum + (n.data?.rate || 0), 0).toLocaleString()}
             </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Aggregate Quantity</h3>
             <p className="text-2xl font-bold text-gray-900">
               {MOCK_TREE_DATA.reduce((sum, n) => sum + (n.data?.quantity || 0), 0)} Units
             </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Active Categories</h3>
             <p className="text-2xl font-bold text-gray-900">{MOCK_TREE_DATA.length} Sectors</p>
          </div>
        </div>
      </div>
    </div>
  );
}
