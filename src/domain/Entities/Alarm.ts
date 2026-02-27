import { IAlarms } from "../contracts/IAlarms";

class Alarm implements IAlarms {
  constructor(
    public id: string,
    public hours: number,
    public minutes: number,
    public days: number[],
    public isActive: boolean,
    public label: string,
    public description?: string,
    private _date?: Date,
  ) {}

  set date(value: Date | undefined) {
    if(this._date && value && value < new Date()) {
      throw new Error("Date must be in the future");
    }
  }

  toggle(): void {
    this.isActive = !this.isActive;
  }

  shouldTrigger(): boolean {
    const now = new Date();
    const currentDay = now.getDay();
    const currentHours = now.getHours();
    const currentMinutes = now.getMinutes();
    const isDateTrigger = this.date ? now >= this.date : true;

    if (
      (this.days.includes(currentDay) &&
        this.isActive &&
        this.hours === currentHours &&
        this.minutes === currentMinutes) ||
      isDateTrigger
    ) {
      return true;
    }
    return false;
  }

  updateTimer(options: IAlarms): void {
    options.days && (this.days = options.days);
    options.isActive && (this.isActive = options.isActive);
    options.label && (this.label = options.label);
    options.description && (this.description = options.description);
    options.date && (this.date = options.date);
  }
}

export default Alarm;
