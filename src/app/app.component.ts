import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./layout/header/header.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent],
  template: `
    <app-header class="z-10 relative"/>

    <div class="h-[calc(100% - 64px)] overflow-auto">
      <router-outlet />
    </div>
  `,
  styles: [],
})
export class AppComponent {
  title = 'ecommerce';
}
