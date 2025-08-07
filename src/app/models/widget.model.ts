export interface InstrumentTemplate {
  title: string;
  icon: string;
  gradient: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
}

export interface Widget {
  id: string;
  instrumentType?: string;
  template?: InstrumentTemplate;
}

export interface InstrumentOption {
  key: string;
  name: string;
  description: string;
  icon: string;
  template: InstrumentTemplate;
}
