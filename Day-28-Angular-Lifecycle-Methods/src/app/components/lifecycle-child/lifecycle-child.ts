import {
  Component,
  Input,
  OnChanges,
  OnInit,
  DoCheck,
  AfterContentInit,
  AfterContentChecked,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy,
  SimpleChanges,
  signal
} from '@angular/core';

import { StudentInfo } from '../../models/student.model';

@Component({
  selector: 'app-lifecycle-child',
  standalone: true,
  imports: [],
  templateUrl: './lifecycle-child.html',
  styleUrl: './lifecycle-child.css'
})
export class LifecycleChild implements
  OnChanges,
  OnInit,
  DoCheck,
  AfterContentInit,
  AfterContentChecked,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy {

  @Input({ required: true })
  student!: StudentInfo;

  elapsedSeconds = signal(0);

  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    console.log('[Child] constructor: Component created');
  }

  ngOnChanges(changes: SimpleChanges): void {

    console.log('[Child] ngOnChanges: Input changed');

    if (changes['student']) {

      console.log(
        'Previous Student:',
        changes['student'].previousValue
      );

      console.log(
        'Current Student:',
        changes['student'].currentValue
      );

      console.log(
        'First Change:',
        changes['student'].firstChange
      );

    }

  }

  ngOnInit(): void {

    console.log('[Child] ngOnInit: Component initialized');

    this.timer = setInterval(() => {

      this.elapsedSeconds.update(value => value + 1);

    }, 1000);

    console.log('[Child] Timer started');

  }

  ngDoCheck(): void {

    console.log('[Child] ngDoCheck: Change detection');

  }

  ngAfterContentInit(): void {

    console.log(
      '[Child] ngAfterContentInit: Content initialized'
    );

  }

  ngAfterContentChecked(): void {

    console.log(
      '[Child] ngAfterContentChecked: Content checked'
    );

  }

  ngAfterViewInit(): void {

    console.log(
      '[Child] ngAfterViewInit: View initialized'
    );

  }

  ngAfterViewChecked(): void {

    console.log(
      '[Child] ngAfterViewChecked: View checked'
    );

  }

  ngOnDestroy(): void {

    if (this.timer !== undefined) {
      clearInterval(this.timer);
    }

    console.log('[Child] ngOnDestroy: Component destroyed');

    console.log('[Child] Timer stopped and resources released');

  }

}