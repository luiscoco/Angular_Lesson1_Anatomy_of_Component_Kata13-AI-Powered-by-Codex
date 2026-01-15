import { Component, Input } from '@angular/core';
import { IdentityService } from './identity.service';

@Component({
  selector: 'app-scope-badge',
  standalone: true,
  template: `<span class="badge">{{ label }} #{{ identity.id }}</span>`,
  styles: [
    `
      :host {
        display: inline-block;
      }

      .badge {
        border: 1px solid #1f2933;
        border-radius: 999px;
        color: #1f2933;
        font-size: 0.75rem;
        letter-spacing: 0.04em;
        padding: 0.2rem 0.6rem;
        text-transform: uppercase;
      }
    `,
  ],
  providers: [IdentityService],
})
export class ScopeBadgeComponent {
  @Input({ required: true }) label = '';

  constructor(readonly identity: IdentityService) {}
}
