import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarModule } from 'primeng/sidebar';
import { TreeModule } from 'primeng/tree';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { TreeNode } from 'primeng/api';
import { Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';
import { DeviceService } from '../../services/device.service';
import { TreeNode as DeviceTreeNode } from '../../models/device.model';

@Component({
  selector: 'app-device-panel',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    SidebarModule, 
    TreeModule, 
    InputTextModule, 
    ButtonModule,
    TooltipModule
  ],
  templateUrl: './device-panel.component.html',
  styleUrls: ['./device-panel.component.scss']
})
export class DevicePanelComponent implements OnInit, OnDestroy {
  visible = false;
  searchTerm = '';
  treeNodes: TreeNode[] = [];
  selectedNode: TreeNode | null = null;
  
  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();

  constructor(private deviceService: DeviceService) {
    // Setup search debouncing
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(searchTerm => {
      this.updateTreeNodes(searchTerm);
    });
  }

  ngOnInit(): void {
    this.loadDeviceTree();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  togglePanel(): void {
    this.visible = !this.visible;
    if (this.visible && this.treeNodes.length === 0) {
      this.loadDeviceTree();
    }
  }

  closePanel(): void {
    this.visible = false;
  }

  onSearchChange(): void {
    this.searchSubject.next(this.searchTerm);
  }

  onNodeSelect(event: any): void {
    const node: TreeNode = event.node;
    
    if (node.selectable && node.data?.id) {
      const devicePath = this.buildDevicePath(node);
      this.deviceService.selectDevice({
        id: node.data.id,
        path: devicePath
      });
      this.closePanel();
    }
  }

  private loadDeviceTree(): void {
    this.treeNodes = this.convertToTreeNodes(this.deviceService.getDeviceTree());
  }

  private updateTreeNodes(searchTerm: string): void {
    const searchResults = this.deviceService.searchDevices(searchTerm);
    this.treeNodes = this.convertToTreeNodes(searchResults);
  }

  private convertToTreeNodes(nodes: DeviceTreeNode[]): TreeNode[] {
    return nodes.map(node => ({
      key: node.key,
      label: node.label,
      icon: node.icon,
      data: node.data,
      selectable: node.selectable || false,
      expanded: node.expanded || (node.children && node.children.length > 0), // Expand nodes with children by default
      children: node.children ? this.convertToTreeNodes(node.children) : undefined
    }));
  }

  private buildDevicePath(node: TreeNode): string {
    const path: string[] = [];
    let current: TreeNode | null = node;
    
    // Build path by traversing up the tree
    while (current) {
      if (current.label) {
        path.unshift(current.label);
      }
      current = this.findParentNode(current, this.treeNodes);
    }
    
    return path.join(' > ');
  }

  private findParentNode(targetNode: TreeNode, nodes: TreeNode[], parent?: TreeNode): TreeNode | null {
    for (const node of nodes) {
      if (node.children) {
        if (node.children.includes(targetNode)) {
          return node;
        }
        const found = this.findParentNode(targetNode, node.children, node);
        if (found) return found;
      }
    }
    return null;
  }
}
