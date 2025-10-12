import { Injectable } from '@angular/core';
import {
  MatSnackBar,
  MatSnackBarHorizontalPosition,
  MatSnackBarVerticalPosition,
} from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { FormGroup } from '@angular/forms';
import { NepaliCalendarService } from './nepali-calendar.service';

@Injectable({
  providedIn: 'root',
})
export class UtilsService {
  horizontalPosition: MatSnackBarHorizontalPosition = 'end';
  verticalPosition: MatSnackBarVerticalPosition = 'top';
  durationInSeconds = 2;

  constructor(
    private _snackBar: MatSnackBar,
    private dateService: NepaliCalendarService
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
      errorMessage =
        error.error.Message ??
        error.error.message ??
        'Error: Resource Not Found';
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
    const filteredData = Object.fromEntries(
      Object.entries(data).filter(([key, value]) => value !== null)
    );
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

  // validateNepaliDate(value: any, dateInput: HTMLInputElement) {
  //   if (value) {
  //     if (value.match(/^[0-9-]+$/)) {
  //       if (value.length === 10) {
  //         if (!value.match(/^\d{4}-\d{2}-\d{2}/)) {
  //           dateInput.focus();
  //           this.openSnackBar('Invalid Date Format, YYYY-MM-DD');
  //         } else if (value.match(/^\d{4}-\d{2}-\d{2}/)) {
  //           var isDateValid = this.dateService.IsValidNepaliDate(value);
  //           if (!isDateValid) {
  //             dateInput.focus();
  //             this.openSnackBar('Invalid date');
  //           } else {
  //             dateInput.blur();
  //           }
  //         } else {
  //           dateInput.focus();
  //         }
  //       } else {
  //         dateInput.focus();
  //       }
  //     } else {
  //       dateInput.focus();
  //     }
  //   }
  // }

  // keyboardCheck(value: any, dateInput: HTMLInputElement, event: KeyboardEvent) {
  //   const allowedKeys = [
  //     '0',
  //     '1',
  //     '2',
  //     '3',
  //     '4',
  //     '5',
  //     '6',
  //     '7',
  //     '8',
  //     '9',
  //     '-',
  //     'Backspace',
  //     'Tab',
  //     'ArrowLeft',
  //     'ArrowRight',
  //   ];
  //   if (allowedKeys.includes(event.key)) {
  //     if (value) {
  //       if (!value.match(/^\d{4}-\d{2}-\d{2}$/)) {
  //         if (event.key === 'Tab' || event.key === 'Enter') {
  //           event.preventDefault();
  //           dateInput.focus();
  //           this.openSnackBar('Invalid Date Format, YYYY-MM-DD');
  //           return;
  //         }
  //       }

  //       if (value.length !== 10) {
  //         if (event.key === 'Tab' || event.key === 'Enter') {
  //           event.preventDefault();
  //           dateInput.focus();
  //           return;
  //         }
  //       }

  //       var isDateValid = this.dateService.IsValidNepaliDate(value);
  //       if (!isDateValid) {
  //         if (event.key === 'Tab' || event.key === 'Enter') {
  //           event.preventDefault();
  //           dateInput.focus();
  //           this.openSnackBar('Invalid date');
  //           return;
  //         }
  //       }
  //     }
  //   } else {
  //     event.preventDefault();
  //     return;
  //   }
  // }

  convertEnglishToNepaliDate(englishDate: string) {
    var nepDate = this.dateService.ConvertEngToNepDate(englishDate);
    return nepDate.toString();
  }

  hasForwardPermission(stageCode: number, userIds: number[]): boolean {
    const userRole = sessionStorage.getItem('USER_ROLE');
    const userId = sessionStorage.getItem('USER_ID');

    if (!userId) return false;
    if (userRole == 'Creator' && stageCode == 1 && userIds.length == 0) {
      return true;
    } else if (userRole == 'Creator' && stageCode == 1 && userIds.length > 0) {
      if (userIds.includes(Number(userId))) return true;
      return false;
    } else if (
      userRole == 'Reviewer' &&
      stageCode == 2 &&
      userIds.includes(Number(userId))
    ) {
      return true;
    } else if (
      userRole == 'Accountant' &&
      stageCode == 3 &&
      userIds.includes(Number(userId))
    ) {
      return true;
    } else {
      return false;
    }
  }

  hasBackwardPermission(stageCode: number, userIds: number[]) {
    const userRole = sessionStorage.getItem('USER_ROLE');
    const userId = sessionStorage.getItem('USER_ID');

    if (!userId) return false;
    if (
      userRole == 'Reviewer' &&
      stageCode == 2 &&
      userIds.includes(Number(userId))
    ) {
      return true;
    } else if (
      userRole == 'Accountant' &&
      stageCode == 3 &&
      userIds.includes(Number(userId))
    ) {
      return true;
    } else if (
      userRole == 'Approver' &&
      stageCode == 6 &&
      userIds.includes(Number(userId))
    ) {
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

  // unlimiteNepaliDate = {
  //   placeholder: 'Select Nepali Date',
  //   dateFormat: 'YYYY-MM-DD',
  //   closeOnDateSelect: true,
  //   maxDate: { year: 2099, month: 12, day: 29 },
  // };
}
