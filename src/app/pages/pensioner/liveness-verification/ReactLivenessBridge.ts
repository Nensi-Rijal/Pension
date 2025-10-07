import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  Input,
  Output,
  EventEmitter,
  ElementRef,
} from '@angular/core';
import { createRoot, Root } from 'react-dom/client';
import { LivenessDetectorWrapper } from './liveness-detector-wrapper';
import React from 'react';

@Component({
  selector: 'app-react-liveness-bridge',
  standalone: true,
  template: '<div #container></div>',
  styles: [':host { display: block; width: 100%; }'],
})
export class ReactLivenessBridgeComponent
  implements OnInit, AfterViewInit, OnDestroy
{
  @Input() sessionId!: string;
  @Output() analysisComplete = new EventEmitter<any>();
  @Output() error = new EventEmitter<Error>();

  private root?: Root;

  constructor(private elementRef: ElementRef) {}

  ngOnInit() {
    console.log(
      'ReactLivenessBridge initialized with sessionId:',
      this.sessionId
    );
  }

  ngAfterViewInit() {
    this.renderReactComponent();
  }

  ngOnDestroy() {
    if (this.root) {
      this.root.unmount();
    }
  }

  private renderReactComponent() {
    const container =
      this.elementRef.nativeElement.querySelector('[\\#container]') ||
      this.elementRef.nativeElement.firstChild;

    if (!container) {
      console.error('Container not found for React component');
      return;
    }

    this.root = createRoot(container);

    const element = React.createElement(LivenessDetectorWrapper, {
      sessionId: this.sessionId,
      onAnalysisComplete: (results: any) => {
        console.log('Analysis complete:', results);
        this.analysisComplete.emit(results);
      },
      onError: (error: Error) => {
        console.error('Liveness error:', error);
        this.error.emit(error);
      },
    });

    this.root.render(element);
  }
}
