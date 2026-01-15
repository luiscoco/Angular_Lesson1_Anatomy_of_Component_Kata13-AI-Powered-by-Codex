import { Injectable } from '@angular/core';

let nextId = 1;

@Injectable()
export class IdentityService {
  readonly id = nextId++;
}
