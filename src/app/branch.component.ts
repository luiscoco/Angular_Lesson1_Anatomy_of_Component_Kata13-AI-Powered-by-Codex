import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';
import { IdentityService } from './identity.service';
import { LeafComponent } from './leaf.component';
import { ScopeBadgeComponent } from './scope-badge.component';

@Component({
  selector: 'app-branch',
  standalone: true,
  imports: [NgFor, LeafComponent, ScopeBadgeComponent],
  template: `
    <section class="branch">
      <header class="branch-header">
        <app-scope-badge [label]="name"></app-scope-badge>
        <span class="meta">branch #{{ identity.id }}</span>
      </header>
      <div class="branch-children">
        <app-leaf *ngFor="let leaf of leaves" [label]="leaf"></app-leaf>
      </div>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      .branch {
        border: 1px solid #6c7a89;
        border-radius: 16px;
        padding: 1rem;
      }

      .branch-header {
        align-items: center;
        display: flex;
        gap: 0.75rem;
        margin-bottom: 0.75rem;
      }

      .meta {
        color: #52606d;
        font-size: 0.85rem;
      }

      .branch-children {
        display: grid;
        gap: 0.5rem;
      }
    `,
  ],
  providers: [IdentityService],
})
export class BranchComponent {
  @Input({ required: true }) name = '';
  @Input({ required: true }) leaves: string[] = [];

  constructor(readonly identity: IdentityService) {}
}
