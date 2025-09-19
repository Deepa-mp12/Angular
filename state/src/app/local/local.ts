import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-local',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './local.html',
  styleUrl: './local.css'
})
export class Local {
    counter: number =0

    increment(){
      this.counter++
    }

    decrement(){
       this.counter--
    }
}
