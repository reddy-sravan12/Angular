import { Component, OnInit ,Input,EventEmitter, Output} from '@angular/core';
// import { EventEmitter } from 'stream';

@Component({
  selector: 'app-interaction',
  template: `
  <h1>Interaction Component child {{parentVal}}</h1>
  <button (click)="fireEvent()">send data to parent</button>
  `,
  styles: []
})
export class InteractionComponent implements OnInit {
  @Input() parentVal: string;

  // public childVal= new EventEmitter();

  @Output() childEvent=new EventEmitter();

  fireEvent(){
    this.childEvent.emit('Hello from child');
  }

  constructor() { }

  ngOnInit() {
  }

}
