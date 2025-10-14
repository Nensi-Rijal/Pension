import { Component } from '@angular/core';
import { SharedModule } from '../../../shared/shared-module';

@Component({
  selector: 'app-pensioner-statement-report',
  imports: [SharedModule],
  templateUrl: './pensioner-statement-report.html',
  styleUrl: './pensioner-statement-report.css',
})
export class PensionerStatementReport {
  isLoading = false;
}
