/**
 * Tree table component for hierarchical data display
 */

import type { TreeNode } from '@/types/tree';
import { useTreeState } from '@/hooks/useTreeState';
import { TreeTableRow } from './TreeTableRow';

interface TreeTableProps {
  data: TreeNode[];
}

export function TreeTable({ data }: TreeTableProps) {
  const { expandedNodes, toggleNode, collapseAll, isExpanded } = useTreeState();

  const renderTreeNode = (node: TreeNode, index: number) => {
    return (
      <TreeTableRow
        key={node.id}
        node={node}
        index={index}
        depth={0}
        isExpanded={isExpanded(node.id)}
        onToggle={toggleNode}
        isExpandedFn={isExpanded}
      />
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-gray-50/50 p-4 rounded-xl border border-gray-100">
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            Hierarchical Structure
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Toggle items to explore nested sub-categories
          </p>
        </div>
        <button
          onClick={collapseAll}
          className="px-6 py-2.5 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 rounded-xl text-sm font-semibold shadow-sm transition-all hover:shadow-md active:scale-95"
        >
          Collapse All
        </button>
      </div>

      <div className="overflow-hidden">
        <table className="w-full border-separate border-spacing-0">
          <thead>
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">
                Category / Item
              </th>
              <th className="px-4 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">
                Description
              </th>
              <th className="px-4 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">
                Qty
              </th>
              <th className="px-4 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">
                Rate
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((node, index) => renderTreeNode(node, index))}
          </tbody>
        </table>
      </div>

      <div className="text-sm text-gray-600">
        <p>Click on folder icons to expand/collapse nodes</p>
      </div>
    </div>
  );
}
