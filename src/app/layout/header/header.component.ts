import { Component } from '@angular/core';
import { MatToolbar } from "@angular/material/toolbar"
import { HeaderActionsComponent } from "../header-actions/header-actions.component";

@Component({
  selector: 'app-header',
  imports: [MatToolbar, HeaderActionsComponent],
  template: `
    <mat-toolbar class="w-full elevated py-2">
      <div class="max-w-[1200px] mx-auto w-full flex items-center justify-between">
        <span>Modern Store</span>
        <app-header-actions></app-header-actions>
      </div>
    </mat-toolbar>
  `,
  styles: ``
})
export class HeaderComponent {

}
