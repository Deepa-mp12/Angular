import { Component } from '@angular/core';

import { Observable } from 'rxjs';
import { Counter } from '../counter';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-shared',
  imports: [CommonModule],
  templateUrl: './shared.html',
  styleUrl: './shared.css'
})
export class Shared {
  counter$:Observable<number> | undefined
  
    constructor(private counterService:Counter) {}
    ngOnInit(): void {
      
      this.counter$ =this.counterService.counter$;
    }
     increment() {this.counterService.increment();}
     decrement() {this.counterService.decrement();}
     reset() { this.counterService.reset();}
    }
  


