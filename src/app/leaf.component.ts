import { Component, Input } from '@angular/core';
import { IdentityService } from './identity.service';
import { ScopeBadgeComponent } from './scope-badge.component';

@Component({
  selector: 'app-leaf',
  standalone: true,
  imports: [ScopeBadgeComponent],
  template: `
    <div class="leaf">
      <app-scope-badge [label]="label"></app-scope-badge>
      <span class="badge">local #{{ identity.id }}</span>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      .leaf {
        align-items: center;
        border: 1px solid #ccd7e0;
        border-radius: 10px;
        display: flex;
        gap: 0.5rem;
        padding: 0.5rem 0.75rem;
      }

      .badge {
        background: #f9c74f;
        border-radius: 6px;
        color: #3a2f0b;
        font-size: 0.75rem;
        padding: 0.15rem 0.4rem;
      }
    `,
  ],
  providers: [IdentityService],
})
export class LeafComponent {
  @Input({ required: true }) label = '';

  constructor(readonly identity: IdentityService) {}
}
