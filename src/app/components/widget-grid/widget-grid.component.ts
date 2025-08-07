import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { TooltipModule } from 'primeng/tooltip';
import { Subject, takeUntil } from 'rxjs';
import { WidgetService } from '../../services/widget.service';
import { Widget, InstrumentOption } from '../../models/widget.model';

@Component({
  selector: 'app-widget-grid',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule, DialogModule, TooltipModule],
  templateUrl: './widget-grid.component.html',
  styleUrls: ['./widget-grid.component.scss']
})
export class WidgetGridComponent implements OnInit, OnDestroy {
  widgets: Widget[] = [];
  instrumentOptions: InstrumentOption[] = [];
  showInstrumentModal = false;
  currentWidgetId: string | null = null;
  
  private destroy$ = new Subject<void>();

  constructor(private widgetService: WidgetService) {}

  ngOnInit(): void {
    this.loadWidgets();
    this.instrumentOptions = this.widgetService.getInstrumentOptions();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadWidgets(): void {
    this.widgetService.widgets$
      .pipe(takeUntil(this.destroy$))
      .subscribe(widgets => {
        this.widgets = widgets;
      });
  }

  onAddInstrument(widgetId: string): void {
    this.currentWidgetId = widgetId;
    this.showInstrumentModal = true;
  }

  onEditWidget(widgetId: string): void {
    this.currentWidgetId = widgetId;
    this.showInstrumentModal = true;
  }

  onRemoveWidget(widgetId: string): void {
    if (confirm('Are you sure you want to remove this widget?')) {
      this.widgetService.removeWidgetInstrument(widgetId);
    }
  }

  onSelectInstrument(instrumentKey: string): void {
    if (this.currentWidgetId) {
      this.widgetService.addInstrumentToWidget(this.currentWidgetId, instrumentKey);
    }
    this.closeInstrumentModal();
  }

  onAddNewWidget(): void {
    this.widgetService.addNewWidget();
  }

  closeInstrumentModal(): void {
    this.showInstrumentModal = false;
    this.currentWidgetId = null;
  }

  getChangeIcon(changeType: string): string {
    switch (changeType) {
      case 'positive': return 'pi pi-arrow-up';
      case 'negative': return 'pi pi-arrow-down';
      default: return 'pi pi-arrow-right';
    }
  }

  getChangeClass(changeType: string): string {
    return `change-${changeType}`;
  }
}
