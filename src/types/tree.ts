/**
 * Type definitions for hierarchical tree data
 */

export interface TreeNode {
  id: string;
  name: string;
  type: 'category' | 'subCategory1' | 'subCategory2' | 'item';
  children?: TreeNode[];
  data?: {
    itemCode: string;
    description: string;
    quantity: number;
    rate: number;
  };
}

export interface TreeState {
  expandedNodes: Set<string>;
}
