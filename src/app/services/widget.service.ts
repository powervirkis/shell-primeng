import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Widget, InstrumentTemplate, InstrumentOption } from '../models/widget.model';

@Injectable({
  providedIn: 'root'
})
export class WidgetService {
  private widgetsSubject = new BehaviorSubject<Widget[]>([
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' }
  ]);
  
  widgets$ = this.widgetsSubject.asObservable();
  private nextWidgetId = 5;

  private instrumentTemplates: { [key: string]: InstrumentTemplate } = {
    'vessel-count': {
      title: 'Active Vessels',
      icon: 'pi pi-mobile',
      gradient: 'linear-gradient(45deg, #667eea, #764ba2)',
      value: '247',
      change: '+12.5% from last month',
      changeType: 'positive'
    },
    'system-alerts': {
      title: 'System Alerts',
      icon: 'pi pi-exclamation-triangle',
      gradient: 'linear-gradient(45deg, #f093fb, #f5576c)',
      value: '23',
      change: '-8.2% from last week',
      changeType: 'negative'
    },
    'fuel-efficiency': {
      title: 'Fuel Efficiency',
      icon: 'pi pi-chart-line',
      gradient: 'linear-gradient(45deg, #4facfe, #00f2fe)',
      value: '89.2%',
      change: '+3.1% from last week',
      changeType: 'positive'
    },
    'maintenance': {
      title: 'Maintenance Due',
      icon: 'pi pi-wrench',
      gradient: 'linear-gradient(45deg, #fa709a, #fee140)',
      value: '15',
      change: '+5 vessels this week',
      changeType: 'positive'
    },
    'cargo-capacity': {
      title: 'Cargo Capacity',
      icon: 'pi pi-box',
      gradient: 'linear-gradient(45deg, #a8edea, #fed6e3)',
      value: '78.5%',
      change: '+2.3% from last month',
      changeType: 'positive'
    },
    'weather-conditions': {
      title: 'Weather Alert',
      icon: 'pi pi-sun',
      gradient: 'linear-gradient(45deg, #ffecd2, #fcb69f)',
      value: 'Moderate',
      change: '3 weather warnings active',
      changeType: 'neutral'
    },
    'route-optimization': {
      title: 'Route Efficiency',
      icon: 'pi pi-directions',
      gradient: 'linear-gradient(45deg, #a18cd1, #fbc2eb)',
      value: '91.3%',
      change: '+1.8% optimization gain',
      changeType: 'positive'
    },
    'crew-status': {
      title: 'Crew Available',
      icon: 'pi pi-users',
      gradient: 'linear-gradient(45deg, #fad0c4, #ffd1ff)',
      value: '156',
      change: '12 certifications expiring',
      changeType: 'negative'
    }
  };

  getInstrumentOptions(): InstrumentOption[] {
    return Object.entries(this.instrumentTemplates).map(([key, template]) => ({
      key,
      name: template.title,
      description: this.getInstrumentDescription(key),
      icon: template.icon,
      template
    }));
  }

  private getInstrumentDescription(key: string): string {
    const descriptions: { [key: string]: string } = {
      'vessel-count': 'Monitor fleet vessel count and status',
      'system-alerts': 'Track active system alerts and warnings',
      'fuel-efficiency': 'Monitor overall fleet fuel efficiency',
      'maintenance': 'Track vessels requiring maintenance',
      'cargo-capacity': 'Monitor cargo load and capacity utilization',
      'weather-conditions': 'Current weather affecting fleet operations',
      'route-optimization': 'Track route efficiency and optimization',
      'crew-status': 'Monitor crew availability and certifications'
    };
    return descriptions[key] || '';
  }

  addInstrumentToWidget(widgetId: string, instrumentType: string): void {
    const template = this.instrumentTemplates[instrumentType];
    if (!template) return;

    const widgets = this.widgetsSubject.value;
    const updatedWidgets = widgets.map(widget => 
      widget.id === widgetId 
        ? { ...widget, instrumentType, template }
        : widget
    );
    
    this.widgetsSubject.next(updatedWidgets);
  }

  removeWidgetInstrument(widgetId: string): void {
    const widgets = this.widgetsSubject.value;
    const updatedWidgets = widgets.map(widget => 
      widget.id === widgetId 
        ? { id: widget.id }
        : widget
    );
    
    this.widgetsSubject.next(updatedWidgets);
  }

  addNewWidget(): void {
    const widgets = this.widgetsSubject.value;
    const newWidget: Widget = { id: this.nextWidgetId.toString() };
    this.nextWidgetId++;
    
    this.widgetsSubject.next([...widgets, newWidget]);
  }

  getWidgets(): Widget[] {
    return this.widgetsSubject.value;
  }
}
