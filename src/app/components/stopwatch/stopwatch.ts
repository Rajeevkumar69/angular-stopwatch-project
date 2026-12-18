import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnDestroy } from '@angular/core';

@Component({
    selector: 'app-stopwatch',
    templateUrl: './stopwatch.html',
    styleUrl: './stopwatch.scss',
    standalone: true,
    imports: [CommonModule],
})

export class Stopwatch implements OnDestroy {
    private intervalId: ReturnType<typeof setInterval> | undefined;

    public elapsedSeconds: number = 0;
    public isRunning: boolean = false;
    public laps: string[] = [];

    constructor(
        private cdr: ChangeDetectorRef
    ) { }

    get formattedTime(): string {
        const hours = Math.floor(this.elapsedSeconds / 3600);
        const minutes = Math.floor((this.elapsedSeconds % 3600) / 60);
        const seconds = this.elapsedSeconds % 60;

        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }

    public start() {
        if (this.isRunning) return;

        this.isRunning = true;

        this.intervalId = setInterval(() => {
            this.elapsedSeconds++;
            this.cdr.markForCheck();
        }, 1000);
    }

    public pause() {
        this.isRunning = false;
        clearInterval(this.intervalId);
        this.intervalId = undefined;
    }

    public reset() {
        this.pause();
        this.elapsedSeconds = 0;
        this.laps = [];
    }

    ngOnDestroy(): void {
        this.pause();
    }
}