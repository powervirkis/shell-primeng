import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenubarModule } from 'primeng/menubar';
import { ButtonModule } from 'primeng/button';
import { MenuItem } from 'primeng/api';
import { DeviceService } from '../../services/device.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, MenubarModule, ButtonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  collapsed = false;
  expandedItems: Set<string> = new Set();
  
  menuItems: MenuItem[] = [
    {
      label: 'Fleet Management',
      icon: 'pi pi-mobile',
      items: [
        { label: 'Manage ES', command: () => this.navigate('#') }
      ]
    },
    {
      label: 'Monitoring',
      icon: 'pi pi-chart-line',
      command: () => this.navigate('#')
    },
    {
      label: 'Alarms and Alerts',
      icon: 'pi pi-exclamation-triangle',
      items: [
        { 
          label: 'Alarm Configuration', 
          command: () => this.navigate('#')
        },
        { label: 'Alarm Event Generation', command: () => this.navigate('#') },
        { label: 'Alarm Query Interface', command: () => this.navigate('#') },
        { label: 'Automated Workflows', command: () => this.navigate('#') }
      ]
    },
    {
      label: 'Dashboards',
      icon: 'pi pi-th-large',
      items: [
        { label: 'Reports', command: () => this.navigate('#') },
        { label: 'Graphing Dashboards for APC', command: () => this.navigate('#') },
        { label: 'Tableau', command: () => this.navigate('#') },
        { label: 'Time Series Query', command: () => this.navigate('#') }
      ]
    },
    {
      label: 'Workflow Automation',
      icon: 'pi pi-cog',
      items: [
        { label: 'Jupyter-based Workbooks', command: () => this.navigate('#') },
        { label: 'Unified Workflow Engine', command: () => this.navigate('#') },
        { label: 'Log and Auditing', command: () => this.navigate('#') }
      ]
    },
    {
      label: 'Administration',
      icon: 'pi pi-user-edit',
      items: [
        { label: 'Users and Access', command: () => this.navigate('#') },
        { 
          label: 'SMU-web', 
          command: () => this.navigate('#')
        },
        { label: 'Firmware Management', command: () => this.navigate('#') },
        { label: 'CSIP Customer Enrollment', command: () => this.navigate('#') },
        { label: 'Telemetry Tag Management', command: () => this.navigate('#') }
      ]
    }
  ];

  constructor(private deviceService: DeviceService) {}

  toggleSidebar(): void {
    this.collapsed = !this.collapsed;
  }

  handleMenuClick(item: MenuItem, event: MouseEvent): void {
    event.preventDefault();
    
    // If item has subitems, toggle expansion
    if (item.items && item.items.length > 0) {
      this.toggleMenuExpansion(item.label!);
    } else if (item.command) {
      // Execute command for leaf items
      const commandEvent = {
        originalEvent: event,
        item: item
      };
      item.command(commandEvent);
    }
  }

  toggleMenuExpansion(itemLabel: string): void {
    if (this.expandedItems.has(itemLabel)) {
      this.expandedItems.delete(itemLabel);
    } else {
      this.expandedItems.add(itemLabel);
    }
  }

  isMenuExpanded(itemLabel: string): boolean {
    return this.expandedItems.has(itemLabel);
  }

  private navigate(url: string, external = false): void {
    if (external) {
      const contextUrl = this.deviceService.addDeviceContextToUrl(url);
      window.open(contextUrl, '_blank');
    } else {
      // Handle internal navigation
      console.log('Navigate to:', url);
    }
  }
}
