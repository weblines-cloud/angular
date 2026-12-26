import { Component, signal } from "@angular/core";

@Component({
  selector: "app-root",
  template: `
    <main>
      <h1>Angular on Weblines</h1>
      <p>Built once, served as static files by nginx.</p>
      <button type="button" (click)="count.set(count() + 1)">Clicked {{ count() }} times</button>
    </main>
  `,
})
export class App {
  protected readonly count = signal(0);
}
