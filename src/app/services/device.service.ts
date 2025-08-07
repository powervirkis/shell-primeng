import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { DeviceNode, SelectedDevice, TreeNode } from '../models/device.model';

@Injectable({
  providedIn: 'root'
})
export class DeviceService {
  private readonly SELECTED_DEVICE_KEY = 'selectedDevice';
  private selectedDeviceSubject = new BehaviorSubject<SelectedDevice | null>(null);
  
  selectedDevice$ = this.selectedDeviceSubject.asObservable();

  private readonly deviceHierarchy: { [key: string]: DeviceNode } = {
    "North America": {
      type: "region",
      icon: "pi pi-globe",
      children: {
        "Atlantic Fleet": {
          type: "fleet",
          icon: "pi pi-map",
          children: {
            "Vessel Group Alpha": {
              type: "group",
              icon: "pi pi-objects-column",
              children: {
                "MV Horizon": {
                  type: "vessel",
                  icon: "pi pi-mobile",
                  children: {
                    "Engine Room": { type: "device", icon: "pi pi-cog", id: "mv-horizon-engine", selectable: true },
                    "Navigation": { type: "device", icon: "pi pi-compass", id: "mv-horizon-nav", selectable: true },
                    "Communication": { type: "device", icon: "pi pi-wifi", id: "mv-horizon-comm", selectable: true }
                  }
                },
                "MV Explorer": {
                  type: "vessel",
                  icon: "pi pi-mobile",
                  children: {
                    "Engine Room": { type: "device", icon: "pi pi-cog", id: "mv-explorer-engine", selectable: true },
                    "Navigation": { type: "device", icon: "pi pi-compass", id: "mv-explorer-nav", selectable: true },
                    "Cargo Hold": { type: "device", icon: "pi pi-box", id: "mv-explorer-cargo", selectable: true }
                  }
                }
              }
            },
            "Vessel Group Beta": {
              type: "group",
              icon: "pi pi-objects-column",
              children: {
                "MV Guardian": {
                  type: "vessel",
                  icon: "pi pi-mobile",
                  children: {
                    "Engine Room": { type: "device", icon: "pi pi-cog", id: "mv-guardian-engine", selectable: true },
                    "Bridge": { type: "device", icon: "pi pi-compass", id: "mv-guardian-bridge", selectable: true },
                    "HVAC System": { type: "device", icon: "pi pi-sun", id: "mv-guardian-hvac", selectable: true }
                  }
                }
              }
            }
          }
        },
        "Pacific Fleet": {
          type: "fleet",
          icon: "pi pi-map",
          children: {
            "Coastal Operations": {
              type: "group",
              icon: "pi pi-objects-column",
              children: {
                "MV Pacific Star": {
                  type: "vessel",
                  icon: "pi pi-mobile",
                  children: {
                    "Main Engine": { type: "device", icon: "pi pi-cog", id: "mv-pacific-engine", selectable: true },
                    "Radar System": { type: "device", icon: "pi pi-eye", id: "mv-pacific-radar", selectable: true },
                    "Fuel Management": { type: "device", icon: "pi pi-filter", id: "mv-pacific-fuel", selectable: true }
                  }
                },
                "MV Ocean Pioneer": {
                  type: "vessel",
                  icon: "pi pi-mobile",
                  children: {
                    "Propulsion": { type: "device", icon: "pi pi-cog", id: "mv-pioneer-prop", selectable: true },
                    "Generator": { type: "device", icon: "pi pi-bolt", id: "mv-pioneer-gen", selectable: true },
                    "Fire Suppression": { type: "device", icon: "pi pi-shield", id: "mv-pioneer-fire", selectable: true }
                  }
                }
              }
            }
          }
        }
      }
    },
    "Europe": {
      type: "region",
      icon: "pi pi-globe",
      children: {
        "Mediterranean Fleet": {
          type: "fleet",
          icon: "pi pi-map",
          children: {
            "Port Operations": {
              type: "group",
              icon: "pi pi-objects-column",
              children: {
                "MV Mediterranean": {
                  type: "vessel",
                  icon: "pi pi-mobile",
                  children: {
                    "Main Engine": { type: "device", icon: "pi pi-cog", id: "mv-med-engine", selectable: true },
                    "Navigation": { type: "device", icon: "pi pi-compass", id: "mv-med-nav", selectable: true },
                    "Safety Systems": { type: "device", icon: "pi pi-shield", id: "mv-med-safety", selectable: true }
                  }
                }
              }
            }
          }
        }
      }
    }
  };

  constructor() {
    // Load saved device selection
    const savedDevice = localStorage.getItem(this.SELECTED_DEVICE_KEY);
    if (savedDevice) {
      try {
        const device = JSON.parse(savedDevice) as SelectedDevice;
        this.selectedDeviceSubject.next(device);
      } catch (e) {
        console.warn('Failed to load saved device selection');
      }
    }
  }

  get currentSelectedDevice(): SelectedDevice | null {
    return this.selectedDeviceSubject.value;
  }

  selectDevice(device: SelectedDevice): void {
    this.selectedDeviceSubject.next(device);
    localStorage.setItem(this.SELECTED_DEVICE_KEY, JSON.stringify(device));
  }

  clearSelection(): void {
    this.selectedDeviceSubject.next(null);
    localStorage.removeItem(this.SELECTED_DEVICE_KEY);
  }

  getDeviceTree(): TreeNode[] {
    return this.convertToTreeNodes(this.deviceHierarchy);
  }

  searchDevices(searchTerm: string): TreeNode[] {
    if (!searchTerm.trim()) {
      return this.getDeviceTree();
    }
    
    return this.convertToTreeNodes(this.deviceHierarchy, searchTerm.toLowerCase());
  }

  private convertToTreeNodes(
    devices: { [key: string]: DeviceNode }, 
    searchTerm?: string,
    parentPath: string = ''
  ): TreeNode[] {
    const result: TreeNode[] = [];

    for (const [name, device] of Object.entries(devices)) {
      const currentPath = parentPath ? `${parentPath} > ${name}` : name;
      
      // Check if this node or any children match search
      const matchesSearch = !searchTerm || 
        name.toLowerCase().includes(searchTerm) ||
        (device.children && this.hasMatchingChildren(device.children, searchTerm));

      if (searchTerm && !matchesSearch) {
        continue;
      }

      const treeNode: TreeNode = {
        key: device.id || name.replace(/\s+/g, '-').toLowerCase(),
        label: name,
        icon: device.icon,
        data: device,
        selectable: device.selectable || false
      };

      // Add children if they exist
      if (device.children) {
        const children = this.convertToTreeNodes(device.children, searchTerm, currentPath);
        if (children.length > 0) {
          treeNode.children = children;
          treeNode.expanded = !!searchTerm; // Auto-expand when searching
        }
      }

      // Store the full path for selectable devices
      if (device.selectable && device.id) {
        treeNode.data = { ...device, path: currentPath };
      }

      result.push(treeNode);
    }

    return result;
  }

  private hasMatchingChildren(children: { [key: string]: DeviceNode }, searchTerm: string): boolean {
    for (const [name, device] of Object.entries(children)) {
      if (name.toLowerCase().includes(searchTerm)) {
        return true;
      }
      if (device.children && this.hasMatchingChildren(device.children, searchTerm)) {
        return true;
      }
    }
    return false;
  }

  addDeviceContextToUrl(url: string): string {
    const selectedDevice = this.currentSelectedDevice;
    if (!selectedDevice) return url;

    try {
      const urlObj = new URL(url);
      urlObj.searchParams.set('device', selectedDevice.id);
      urlObj.searchParams.set('context', selectedDevice.path);
      return urlObj.toString();
    } catch (e) {
      return url;
    }
  }
}
