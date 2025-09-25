import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { NgSelectModule } from '@ng-select/ng-select';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { ReactiveFormsModule } from '@angular/forms';
import { MatMenuModule } from '@angular/material/menu';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinner,
    MatFormFieldModule,
    MatTableModule,
    MatSortModule,
    MatSelectModule,
    NgSelectModule,
    MatDialogModule,
    MatDividerModule,
    MatMenuModule,
    DragDropModule,
    MatPaginatorModule,
    MatCheckboxModule,
  ],
  exports: [
    CommonModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinner,
    MatFormFieldModule,
    MatTableModule,
    MatSortModule,
    MatSelectModule,
    NgSelectModule,
    MatDialogModule,
    MatDividerModule,
    MatMenuModule,
    DragDropModule,
    MatPaginatorModule,
    MatCheckboxModule,
  ],
})
export class SharedModule { }
