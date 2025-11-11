import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

export interface FingerprintCommand {
  command: 'start_scan' | 'get_device_info';
}

export interface FingerprintResponse {
  status: 'success' | 'error' | 'device_not_found';
  message: string;
  data?: any;
}

@Injectable({ providedIn: 'root' })
export class FingerprintService {
  private socket: WebSocket | null = null;
  private messages$ = new Subject<FingerprintResponse>();
  private readonly WEBSOCKET_URL = 'ws://localhost:11100';

  constructor() {
    // this.socket = new WebSocket(this.WEBSOCKET_URL);
  }

  public connect(): Observable<FingerprintResponse> {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
      this.socket = new WebSocket(this.WEBSOCKET_URL);

      this.socket.onopen = () => {
        console.log('Connected to fingerprint agent.');
        // You could request device info upon connection
        // this.sendCommand({ command: 'get_device_info' });
      };

      this.socket.onmessage = (event) => {
        try {
          const response: FingerprintResponse = JSON.parse(event.data);
          this.messages$.next(response);
        } catch (error) {
          console.error('Failed to parse message from agent:', event.data);
          this.messages$.next({
            status: 'error',
            message: 'Invalid response from agent.',
          });
        }
      };

      this.socket.onerror = (error) => {
        console.error('Fingerprint agent connection error:', error);
        this.messages$.next({
          status: 'error',
          message: 'Could not connect to the fingerprint agent. Is it running?',
        });
      };

      this.socket.onclose = () => {
        console.log('Disconnected from fingerprint agent.');
      };
    }
    return this.messages$.asObservable();
  }

  public sendCommand(command: FingerprintCommand): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(command));
    } else {
      console.error('Cannot send command. WebSocket is not connected.');
      this.messages$.next({
        status: 'error',
        message: 'Not connected to the fingerprint agent.',
      });
    }
  }

  public disconnect(): void {
    if (this.socket) {
      this.socket.close();
    }
  }
}
