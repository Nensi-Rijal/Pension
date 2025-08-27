import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { PensionerMasterDataService, PensionerType, PensionerCategory, PensionerScheme, PensionerPost, PensionLevel } from '../../../services/pensioner-master-data.service';
import { PensionerIncrementService, PensionerIncrement } from '../../../services/pensioner-increment.service';

@Component({
  selector: 'app-pensioner-increment-define',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pensioner-increment-define.html',
})
export class PensionerIncrementDefine implements OnInit {
  incrementForm: FormGroup;
  isEditing = false;
  isSubmitting = false;
  editingId: number | null = null;

  types: PensionerType[] = [];
  categories: PensionerCategory[] = [];
  schemes: PensionerScheme[] = [];
  posts: PensionerPost[] = [];
  increments: PensionerIncrement[] = [];
  levels: PensionLevel[] = [];

  constructor(
    private fb: FormBuilder,
    private masterData: PensionerMasterDataService,
    private incrementService: PensionerIncrementService,
  ) {
    this.incrementForm = this.fb.group({
      typeCode: ['', Validators.required],
      categoryCode: ['', Validators.required],
      level: ['', Validators.required],
      schemeCode: ['', Validators.required],
      incrementDate: ['', Validators.required],
      postCode: ['', Validators.required],
      amount: ['', [Validators.required, Validators.pattern('^[0-9]+(\\.[0-9]{1,2})?$')]],
      isActive: [true],
    });
  }

  ngOnInit() {
    this.masterData.getTypes().subscribe(types => this.types = types);
    this.masterData.getCategories().subscribe(categories => this.categories = categories);
    this.masterData.getSchemes().subscribe(schemes => this.schemes = schemes);
    this.masterData.getPosts().subscribe(posts => this.posts = posts);
    this.incrementService.getIncrements().subscribe(increments => this.increments = increments);
    this.masterData.getLevels().subscribe(levels => this.levels = levels);

  }

  isFieldInvalid(field: string): boolean {
    const control = this.incrementForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit(): void {
    if (this.incrementForm.invalid) return;
    this.isSubmitting = true;
    const value = this.incrementForm.value;

    if (this.isEditing && this.editingId) {
      this.incrementService.updateIncrement(this.editingId, value).subscribe(() => {
        this.incrementService.getIncrements().subscribe(increments => this.increments = increments);
        this.resetForm();
        this.isSubmitting = false;
      });
    } else {
      this.incrementService.addIncrement(value).subscribe(() => {
        this.incrementService.getIncrements().subscribe(increments => this.increments = increments);
        this.resetForm();
        this.isSubmitting = false;
      });
    }
  }

  onEdit(inc: PensionerIncrement): void {
    this.isEditing = true;
    this.editingId = inc.id;
    this.incrementForm.patchValue(inc);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onDelete(inc: PensionerIncrement): void {
    if (confirm('Are you sure you want to delete this increment?')) {
      this.incrementService.deleteIncrement(inc.id).subscribe(() => {
        this.incrementService.getIncrements().subscribe(increments => this.increments = increments);
        if (this.editingId === inc.id) this.resetForm();
      });
    }
  }

  onDeleteSelected(): void {
    if (this.isEditing && this.editingId) {
      const inc = this.increments.find(i => i.id === this.editingId);
      if (inc) this.onDelete(inc);
    }
  }

  toggleStatus(inc: PensionerIncrement): void {
    this.incrementService.updateIncrement(inc.id, { ...inc, isActive: !inc.isActive }).subscribe(() => {
      this.incrementService.getIncrements().subscribe(increments => this.increments = increments);
    });
  }

  resetForm(): void {
    this.incrementForm.reset({
      typeCode: '',
      categoryCode: '',
      level: '',
      schemeCode: '',
      incrementDate: '',
      postCode: '',
      amount: '',
      isActive: true,
    });
    this.isEditing = false;
    this.editingId = null;
    this.isSubmitting = false;
  }

  onPrint(): void { window.print(); }
  onCancel(): void { /* navigation or cancel logic */ }
}