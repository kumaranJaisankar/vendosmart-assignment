/**
 * Tree table row component with recursive rendering and visual connectors
 * Matches the redesigned style with vertical lines and hierarchical numbering
 */

import React from 'react';
import type { TreeNode } from '@/types/tree';

interface TreeTableRowProps {
  node: TreeNode;
  index: number;
  depth: number;
  isExpanded: boolean;
  onToggle: (nodeId: string) => void;
  isExpandedFn: (id: string) => boolean;
  isLast?: boolean;
}

/**
 * Generates the hierarchical label (1, a, i etc)
 */
const getIndexLabel = (index: number, depth: number) => {
  if (depth === 0) return `${index + 1}.`;
  
  if (depth === 1) {
    // a, b, c...
    return `${String.fromCharCode(97 + index)}.`;
  }
  
  // 1., 2., 3... for deep levels
  return `${index + 1}.`;
};

export function TreeTableRow({ 
  node, 
  index, 
  depth, 
  isExpanded, 
  onToggle, 
  isExpandedFn,
  isLast = false
}: TreeTableRowProps) {
  const hasChildren = node.children && node.children.length > 0;

  const ExpandToggle = () => {
    if (!hasChildren) return <div className="w-5 h-5" />;
    
    return (
      <button
        onClick={() => onToggle(node.id)}
        className="w-5 h-5 flex items-center justify-center hover:bg-gray-100 rounded transition-all"
      >
        <svg 
          className={`w-3 h-3 text-gray-400 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    );
  };

  return (
    <>
      <tr className="hover:bg-blue-50/20 transition-colors border-b border-gray-100 group">
        <td className="relative py-4 pr-4">
          {/* Connecting Lines */}
          {depth > 0 && (
            <div className="absolute top-0 bottom-0" style={{ left: `${(depth - 1) * 32 + 25}px` }}>
               {/* Vertical line */}
               {!isLast && <div className="absolute top-0 bottom-0 left-0 border-l border-gray-300" />}
               {isLast && <div className="absolute top-0 h-1/2 left-0 border-l border-gray-300" />}
               
               {/* Horizontal branch */}
               <div className="absolute top-1/2 left-0 w-4 border-t border-gray-300" />
            </div>
          )}

          <div 
            className="flex items-center gap-2" 
            style={{ paddingLeft: `${depth * 32 + 16}px` }}
          >
            <ExpandToggle />
            <span className="text-sm font-bold text-gray-400 min-w-[20px] text-center">
              {getIndexLabel(index, depth)}
            </span>
            <span className={`${depth === 0 ? 'text-base font-bold' : 'text-sm font-medium'} text-gray-800`}>
              {node.name}
            </span>
          </div>
        </td>
        <td className="px-4 py-4 text-sm text-gray-500 italic max-w-xs truncate">
          {node.data?.description || '-'}
        </td>
        <td className="px-4 py-4 text-sm text-right text-gray-600">
          <span className={`px-2 py-1 rounded text-xs font-mono ${hasChildren ? 'font-bold text-gray-900 bg-gray-50' : ''}`}>
            {node.data?.quantity !== undefined ? node.data.quantity : '-'}
          </span>
        </td>
        <td className="px-4 py-4 text-sm text-right font-medium">
          <span className={`${hasChildren ? 'text-gray-900 font-bold' : 'text-blue-600'}`}>
            {node.data?.rate !== undefined ? `$${node.data.rate.toLocaleString()}` : '-'}
          </span>
        </td>
      </tr>

      {isExpanded && hasChildren && node.children!.map((childNode, childIndex) => (
        <TreeTableRow
          key={childNode.id}
          node={childNode}
          index={childIndex}
          depth={depth + 1}
          isExpanded={isExpandedFn(childNode.id)}
          onToggle={onToggle}
          isExpandedFn={isExpandedFn}
          isLast={childIndex === node.children!.length - 1}
        />
      ))}
    </>
  );
}
