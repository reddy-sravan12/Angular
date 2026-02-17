import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-directives',
  template:`

  <ng-template #thenblock>
    <h1>show me</h1>
  </ng-template>

  <h1 *ngIf="showMe; then thenblock; else elseBlock">show me</h1>

  <ng-template #elseBlock>
    <h1>show me else block</h1>
  </ng-template>

  <div [ngSwitch]="color">
    <div *ngSwitchCase="'blue'" [style.color]="'blue'">blue</div>
    <div *ngSwitchCase="'red'" [style.color]="'red'">red</div>
    <div *ngSwitchDefault [style.color]="'black'">default</div>
  </div>

  <div *ngFor="let color of colors; index as i">
    <h1>{{i}} {{color}}</h1>
  </div>

  `,
  styles: []
})
export class DirectivesComponent implements OnInit {
  public showMe=true;
  color='blue';
  colors=['red','blue','green'];

  constructor() { }

  ngOnInit() {
  }

}
