import { Component, OnInit } from '@angular/core';

@Component({
  selector: '[app-test]',
  template: `<div class="test-div">This is a test component</div>`,
  styles: [`
    div{background-color: lightblue; padding: 10px; border: 1px solid blue;}
    `
  ]
})
export class TestComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
