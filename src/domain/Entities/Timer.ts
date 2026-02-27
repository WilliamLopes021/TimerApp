import { ITimer } from "../contracts/ITimer";

class Timer implements ITimer {
  private intervalId?: NodeJS.Timeout;

  constructor(
    public hours: number,
    public minutes: number,
    public seconds: number,
  ) {}

  initialize(): void {
    if (this.intervalId) return;

    this.intervalId = setInterval(() => {
      this.subTime();

      if (this.isFinished()) {
        this.stop();
      }
    }, 1000);
  }

  subTime(): void {
    if (this.seconds > 0) {
      this.seconds--;
      return;
    }

    if (this.minutes > 0) {
      this.minutes--;
      this.seconds = 59;
      return;
    }

    if (this.hours > 0) {
      this.hours--;
      this.minutes = 59;
      this.seconds = 59;
    }
  }

  isFinished(): boolean {
    return this.hours === 0 && this.minutes === 0 && this.seconds === 0;
  }

  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = undefined;
    }
  }

  reset(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = undefined;
    }

    this.hours = 0;
    this.minutes = 0;
    this.seconds = 0;
  }
}

export default Timer;
