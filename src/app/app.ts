import { Component, signal } from '@angular/core';
import { Stopwatch } from './components/stopwatch/stopwatch';
@Component({
    imports: [Stopwatch],
    selector: 'app-root',
    styleUrl: './app.scss',
    templateUrl: './app.html',
})
export class App {
}