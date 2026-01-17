/**
 * Custom hook for managing tree expansion state
 */

import { useState, useCallback } from 'react';

interface UseTreeStateReturn {
  expandedNodes: Set<string>;
  toggleNode: (nodeId: string) => void;
  expandAll: () => void;
  collapseAll: () => void;
  isExpanded: (nodeId: string) => boolean;
}

export function useTreeState(initialExpandedIds: string[] = []): UseTreeStateReturn {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(
    new Set(initialExpandedIds)
  );

  const toggleNode = useCallback((nodeId: string) => {
    setExpandedNodes(prev => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  }, []);

  const expandAll = useCallback(() => {
    // This would need all node IDs - implement when needed
    console.warn('expandAll not implemented');
  }, []);

  const collapseAll = useCallback(() => {
    setExpandedNodes(new Set());
  }, []);

  const isExpanded = useCallback((nodeId: string) => {
    return expandedNodes.has(nodeId);
  }, [expandedNodes]);

  return {
    expandedNodes,
    toggleNode,
    expandAll,
    collapseAll,
    isExpanded,
  };
}
