import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarHorizontalPosition, MatSnackBarVerticalPosition } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { FormGroup } from '@angular/forms';
import { NepaliCalendarService } from './nepali-calendar.service';
import { first } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UtilsService {
  horizontalPosition: MatSnackBarHorizontalPosition = 'end';
  verticalPosition: MatSnackBarVerticalPosition = 'top';
  durationInSeconds = 2;

  constructor(
    private _snackBar: MatSnackBar,
    private dateService: NepaliCalendarService,
  ) {}

  handleError(error: HttpErrorResponse) {
    let errorMessage = '';

    if (error.status == 401) {
      errorMessage = 'Unauthorized';
    } else if (error.status == 400) {
      errorMessage = error.error.message ?? 'Bad Request';
    } else if (error.status == 403) {
      errorMessage = 'You do not have permission';
    } else if (error.status == 404) {
      errorMessage = error.error.Message ?? error.error.message ?? 'Error: Resource Not Found';
    } else if (error.status == 405) {
      errorMessage = 'Method Not Allowed';
    } else if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      errorMessage = 'कुनै समस्या देखिएको छ, कृपया धैर्य गर्नुहोस् |';
    }

    this.openSnackBar(errorMessage);
  }

  openSnackBar(message: string) {
    this._snackBar.open(message, 'Close', {
      horizontalPosition: this.horizontalPosition,
      verticalPosition: this.verticalPosition,
      duration: this.durationInSeconds * 2000,
    });
  }

  convertFormDataToJson(formData: FormData): any {
    const jsonObject: any = {};
    formData.forEach((value, key) => {
      jsonObject[key] = value;
    });
    return jsonObject;
  }

  // patchValue on formgroup patched even null values to controls, so we created a helper function
  patchFormValues(formGroup: FormGroup, data: any): void {
    const filteredData = Object.fromEntries(Object.entries(data).filter(([key, value]) => value !== null));
    formGroup.patchValue(filteredData);
  }

  // convertNepaliToEnglishDate(
  //   nepDate: any,
  //   dateInput: HTMLInputElement
  // ): string {
  //   this.validateNepaliDate(nepDate, dateInput);

  //   if (nepDate == '') return '';

  //   if (this.dateService.IsValidNepaliDate(nepDate)) {
  //     var engDate = this.dateService.ConvertNtoE(nepDate);
  //     return engDate;
  //   }
  //   return '';
  // }

  validateNepaliDate(input: HTMLInputElement) {
    const value = input.value;
    if (value) {
      if (value.match(/^[0-9-]+$/)) {
        if (value.length === 10) {
          if (!value.match(/^\d{4}-\d{2}-\d{2}/)) {
            input.focus();
            this.openSnackBar('Invalid Date Format, YYYY-MM-DD');
          } else if (value.match(/^\d{4}-\d{2}-\d{2}/)) {
            var isDateValid = this.dateService.IsValidNepaliDate(value);
            if (!isDateValid) {
              input.focus();
              this.openSnackBar('Invalid date');
            } else {
              input.blur();
            }
          } else {
            input.focus();
          }
        } else {
          input.focus();
        }
      } else {
        input.focus();
      }
    }
  }

  dateInput(input: HTMLInputElement, event: KeyboardEvent) {
    const allowedKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'Backspace', 'Tab', 'ArrowLeft', 'ArrowRight'];
    const dateValue = input.value;
    if (allowedKeys.includes(event.key)) {
      // auto fill - (hyphen)
      if ((dateValue.match(/^\d{4}$/) || dateValue.match(/^\d{4}-\d{2}$/)) && event.key !== 'Backspace') {
        input.value = `${dateValue}-`;
        return;
      }

      // remove hyphen when necessary
      if ((dateValue.match(/^\d{4}-\d{2}-$/) || dateValue.match(/^\d{4}-$/)) && event.key === 'Backspace') {
        input.value = dateValue.substring(0, dateValue.length - 1);
        return;
      }

      if (!dateValue.match(/^\d{4}-\d{2}-\d{2}$/)) {
        if (event.key === 'Tab' || event.key === 'Enter') {
          event.preventDefault();
          input.focus();
          this.openSnackBar('Invalid Date Format, YYYY-MM-DD');
          return;
        }
      }

      var isDateValid = this.dateService.IsValidNepaliDate(dateValue);
      if (!isDateValid) {
        if (event.key === 'Tab' || event.key === 'Enter') {
          event.preventDefault();
          input.focus();
          this.openSnackBar('Invalid date');
          return;
        }
      }
    } else {
      event.preventDefault();
      return;
    }
  }

  ninInput(input: HTMLInputElement, event: KeyboardEvent) {
    const allowedKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'Backspace', 'Tab', 'ArrowLeft', 'ArrowRight'];
    const ninValue = input.value;
    if (allowedKeys.includes(event.key)) {
      // auto fill - (hyphen)
      if (
        (ninValue.match(/^\d{3}$/) || ninValue.match(/^\d{3}-\d{3}$/) || ninValue.match(/^\d{3}-\d{3}-\d{3}$/)) &&
        event.key !== 'Backspace'
      ) {
        input.value = `${ninValue}-`;
        return;
      }

      // remove hyphen when necessary
      if (
        (ninValue.match(/^\d{3}-\d{3}-\d{3}-$/) || ninValue.match(/^\d{3}-\d{3}-$/) || ninValue.match(/^\d{3}-$/)) &&
        event.key === 'Backspace'
      ) {
        input.value = ninValue.substring(0, ninValue.length - 1);
        return;
      }

      if (!ninValue.match(/^\d{3}-\d{3}-\d{3}-\d{1}$/)) {
        if (event.key === 'Tab' || event.key === 'Enter') {
          event.preventDefault();
          input.focus();
          this.openSnackBar('Invalid NIN Format. Please use: NNN-NNN-NNN-N');
          return;
        }
      }
    } else {
      event.preventDefault();
      return;
    }
  }

  convertEnglishToNepaliDate(englishDate: string) {
    var nepDate = this.dateService.ConvertEngToNepDate(englishDate);
    return nepDate.toString();
  }

  convertNepaliToEnglishDate(nepaliDate: string) {
    var engDate = this.dateService.ConvertNtoE(nepaliDate);
    return engDate;
  }

  hasForwardPermission(stageCode: number, userIds: number[]): boolean {
    const userRole = sessionStorage.getItem('USER_ROLE');
    const userId = sessionStorage.getItem('USER_ID');

    const creatorInclusion = userIds.length == 0 || (userIds.length > 0 && userIds.includes(Number(userId)));

    if (!userId) return false;
    if (userRole == 'PMO_CREATOR' && stageCode == 1 && creatorInclusion) {
      return true;
    } else if (userRole == 'PMO_REVIEWER' && stageCode == 2 && userIds.includes(Number(userId))) {
      return true;
    } else if (userRole == 'BANK_CREATOR' && stageCode == 5 && creatorInclusion) {
      return true;
    } else if (userRole == 'BANK_REVIEWER' && stageCode == 6 && userIds.includes(Number(userId))) {
      return true;
    } else if (userRole == 'DTCO_CREATOR' && stageCode == 9 && creatorInclusion) {
      return true;
    } else if (userRole == 'DTCO_REVIEWER' && stageCode == 10 && userIds.includes(Number(userId))) {
      return true;
    } else {
      return false;
    }
  }

  hasBackwardPermission(stageCode: number, userIds: number[]) {
    const userRole = sessionStorage.getItem('USER_ROLE');
    const userId = sessionStorage.getItem('USER_ID');

    if (!userId) return false;

    if (userRole == 'PMO_REVIEWER' && stageCode == 2 && userIds.includes(Number(userId))) {
      return true;
    } else if (userRole == 'PMO_APPROVER' && stageCode == 3 && userIds.includes(Number(userId))) {
      return true;
    } else if (userRole == 'BANK_REVIEWER' && stageCode == 6 && userIds.includes(Number(userId))) {
      return true;
    } else if (userRole == 'BANK_APPROVER' && stageCode == 7 && userIds.includes(Number(userId))) {
      return true;
    } else if (userRole == 'DTCO_REVIEWER' && stageCode == 10 && userIds.includes(Number(userId))) {
      return true;
    } else if (userRole == 'DTCO_APPROVER' && stageCode == 11 && userIds.includes(Number(userId))) {
      return true;
    } else {
      return false;
    }
  }

  processReportContent(data: Blob, reportFormat: string) {
    if (reportFormat == 'pdf') {
      const blob = new Blob([data], { type: 'application/pdf' });
      const blobUrl = window.URL.createObjectURL(blob);
      window.open(blobUrl, '_blank');
    }
    if (reportFormat == 'xlsx' || reportFormat == 'docx') {
      const blob = new Blob([data], { type: 'application/octet-stream' });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = 'report' + '.' + reportFormat;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }
}
