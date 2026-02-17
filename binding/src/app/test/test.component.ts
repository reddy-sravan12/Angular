import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-test',
  template: `
  <input type="text" [value]="propertyBind">
  <input type="text" value="{{propertyBind}}">
  <input type="text" value="{{propertyBind1}}">
  <h1 [class]="classBind">This is class binding</h1>
  <h1 [class.text-success]="hasTrue">This is class binding</h1>
  <h1 [ngClass]="messageClasses">This is class binding</h1>

  <h1>style binding</h1>
  <h1 [style.color]="'blue'">This is style binding</h1>
  <h1 [style.color]="hasTrue?'green':'red'">This is style binding</h1>

  <h1>ngStyle</h1>
  <h1 [ngStyle]="{'color':hasTrue?'green':'red','font-style':'italic'}">This is style binding</h1>

  <h1 [ngStyle]="inlineStyle">This is style binding</h1>

  <button>Click me</button>
  <button (click)="onClick($event)">Click me</button>

  <input type='text' #sravan/>
  <button (click)="onClick(sravan.value)">Click sravan</button>
  `,
  styles: [`
    .text-success{
      color:green;
    }
      .text-danger{
        color:red;
      } 
        .text-special{
          font-style:italic;
        }
  `]
    
})
export class TestComponent implements OnInit {
  public propertyBind='sravan';
  public propertyBind1=false;

  public classBind='text-success';
  public hasTrue=true;

  public inlineStyle={'color':'blue','font-style':'italic'};


  public messageClasses={
    'text-success':this.hasTrue,
    'text-danger':!this.hasTrue,
    'text-special':true
  }

  onClick(value){
    console.log('button clicked',value);
    this.hasTrue=!this.hasTrue;
  }


  constructor() { 
    

  }

  ngOnInit() {
  }

}
