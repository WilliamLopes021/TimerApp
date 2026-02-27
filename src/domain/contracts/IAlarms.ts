export interface IAlarms {
  hours: number;
  minutes: number;
  days: number[];
  isActive: boolean;
  label: string;
  description?: string;
  date?: Date;
}
