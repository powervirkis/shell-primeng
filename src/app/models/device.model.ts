export interface DeviceNode {
  type: 'region' | 'fleet' | 'group' | 'vessel' | 'device';
  icon: string;
  children?: { [key: string]: DeviceNode };
  id?: string;
  selectable?: boolean;
  path?: string;
}

export interface SelectedDevice {
  id: string;
  path: string;
}

export interface TreeNode {
  key: string;
  label: string;
  icon: string;
  children?: TreeNode[];
  data?: DeviceNode;
  selectable?: boolean;
  expanded?: boolean;
}
