import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { AvatarModule } from 'primeng/avatar';
import { TooltipModule } from 'primeng/tooltip';
import { Subject, takeUntil } from 'rxjs';
import { ThemeService, Theme } from '../../services/theme.service';
import { DeviceService } from '../../services/device.service';
import { SelectedDevice } from '../../models/device.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    InputTextModule, 
    ButtonModule, 
    ChipModule, 
    AvatarModule,
    TooltipModule
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  searchTerm = '';
  currentTheme: Theme = 'light';
  selectedDevice: SelectedDevice | null = null;
  
  private destroy$ = new Subject<void>();

  constructor(
    private themeService: ThemeService,
    private deviceService: DeviceService
  ) {}

  ngOnInit(): void {
    // Subscribe to theme changes
    this.themeService.theme$
      .pipe(takeUntil(this.destroy$))
      .subscribe(theme => {
        this.currentTheme = theme;
      });

    // Subscribe to device selection changes
    this.deviceService.selectedDevice$
      .pipe(takeUntil(this.destroy$))
      .subscribe(device => {
        this.selectedDevice = device;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  getThemeIcon(): string {
    return this.currentTheme === 'dark' ? 'pi pi-sun' : 'pi pi-moon';
  }

  getThemeTooltip(): string {
    return this.currentTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }

  clearSelectedDevice(): void {
    this.deviceService.clearSelection();
  }

  onSearch(): void {
    // Implement global search functionality if needed
    console.log('Search:', this.searchTerm);
  }
}
