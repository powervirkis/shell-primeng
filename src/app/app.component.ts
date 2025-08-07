import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { HeaderComponent } from './components/header/header.component';
import { WidgetGridComponent } from './components/widget-grid/widget-grid.component';
import { DevicePanelComponent } from './components/device-panel/device-panel.component';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    ButtonModule,
    TooltipModule,
    SidebarComponent,
    HeaderComponent,
    WidgetGridComponent,
    DevicePanelComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Fleet Management Dashboard';
  sidebarCollapsed = false;

  @ViewChild('sidebar') sidebar!: SidebarComponent;

  constructor(private themeService: ThemeService) {}

  ngOnInit(): void {
    // Theme service is initialized in constructor
    // This ensures the saved theme is applied on app start
  }

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
    this.sidebar.toggleSidebar();
  }
}
