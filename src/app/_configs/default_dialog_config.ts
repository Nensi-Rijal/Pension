import { MatDialogConfig } from '@angular/material/dialog';

export const defaultDialogConfig: MatDialogConfig = {
  width: '1100px',
  maxWidth: '90vw',
  maxHeight: '90vh',
  enterAnimationDuration: 500,
  exitAnimationDuration: 500,
  disableClose: true,
  autoFocus: true,
  direction: 'ltr',
  hasBackdrop: true,
};
