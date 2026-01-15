import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { BranchComponent } from './branch.component';

@Component({
  selector: 'app-root',
  imports: [NgFor, BranchComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly branches = [
    { name: 'Identity', leaves: ['component', 'provider'] },
    { name: 'Encapsulation', leaves: ['styles', 'instances'] },
    { name: 'Composition', leaves: ['tree', 'inputs'] }
  ];
}
