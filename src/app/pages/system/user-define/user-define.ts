import { CommonModule, NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

interface User {
  userId: string;
  name: string;
  office: string;
  cellNo: string;
  accessType: string;
  userGroup: string;
  menuCodes: string[];
  validUpto: string;
  status: string;
  mainBank: string;
  branch: string;
  district: string;
  description: string;
}

interface MenuItem {
  menuID: number;
  menuName: string;
  parentID: number;
  selected: boolean;
  expanded?: boolean; // For parent menu toggle state
  children?: MenuItem[];
}

@Component({
  selector: 'app-user-define',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, NgClass],
  templateUrl: './user-define.html'
})
export class UserDefine {
  
  /* ---------------------------------- Form --------------------------------- */
  userForm!: FormGroup;
  
  /* -------------------------------- UI State ------------------------------- */
  isSubmitting = false;
  isSearching = false;
  searchPerformed = false;
  userFound = false;
  foundUser: User | null = null;
  
  /* ---------------------------- User Data ---------------------------- */
  readonly ACCESS_TYPES = [
    { code: '001', name: 'MOF' },
    { code: '002', name: 'FCGO' },
    { code: '003', name: 'PMO' },
    { code: '004', name: 'PRO' },
    { code: '005', name: 'DTCO' },
    { code: '006', name: 'Bank' },
    { code: '007', name: 'Pensioner' },
    { code: '008', name: 'Army Welfare' }
  ];

  readonly USER_GROUPS = ['Admin', 'User', 'Approver'];
  readonly STATUSES = ['ACTIVE', 'BLOCK'];

  readonly DISTRICTS = [
    'भोजपुर', 'काठमाडौं', 'ताप्लेजुङ', 'धनकुटा', 'इलाम', 'झापा', 'खोटाङ', 
    'मोरङ', 'ओखलढुङ्गा', 'पाँचथर', 'स‌ंखुवासभा', 'सप्तरी', 'सिराहा', 
    'सोलुखुम्बु', 'सुनसरी', 'तेह्रथुम', 'उदयपुर', 'बारा', 'भक्तपुर', 
    'चितवन', 'धादिङ्ग', 'धनुषा', 'दोलखा', 'काभ्रेपलात्र्चोक', 'ललितपुर', 
    'महोत्तरी', 'मकवानपुर', 'नुवाकोट', 'पर्सा', 'रामेछाप', 'रसुवा', 
    'रौतहट', 'सर्लाही', 'सिन्धुली', 'सिन्धुपाल्चोक', 'अर्घाखाँची', 
    'बाग्लुङ', 'गोरखा', 'गुल्मी', 'कपिलवस्तु', 'कास्की', 'लमजुङ्ग', 
    'मनाङ्ग', 'मुस्ताङ्ग', 'म्याग्दी', 'नवलपरासी', 'पाल्पा', 'पर्वत', 
    'रुपन्देही', 'स्याङ्जा', 'तनहुँ', 'बाँके', 'बर्दिया', 'दैलेख', 
    'दाङ्ग', 'डोल्पा', 'हुम्ला', 'जाजरकोट', 'जुम्ला', 'कालिकोट', 
    'मुगु', 'सल्यान', 'बैतडी', 'नवलपरासी बर्दघाट सुस्ता पुर्व', 
    'पुर्वी रुकुम', 'प्युठान', 'रोल्पा', 'रूकुम', 'सुर्खेत', 'अछाम', 
    'बझाङ्ग', 'बाजुरा', 'डडेलधुरा', 'दार्चुला', 'डोटी', 'कैलाली', 'कञ्चनपुर'
  ];

  menuItems: MenuItem[] = [
    {
      menuID: 1, menuName: 'Home', parentID: 0, selected: false, expanded: false,
      children: [
        { menuID: 81, menuName: 'Change Password', parentID: 1, selected: false },
        { menuID: 122, menuName: 'User Create', parentID: 1, selected: false },
        { menuID: 143, menuName: 'Branch User Create', parentID: 1, selected: false },
        { menuID: 145, menuName: 'Branch User Transfer', parentID: 1, selected: false }
      ]
    },
    {
      menuID: 3, menuName: 'DTCO', parentID: 0, selected: false, expanded: false,
      children: [
        { menuID: 73, menuName: 'Sub Pensioner Registration', parentID: 3, selected: false },
        { menuID: 74, menuName: 'Voucher Calculation', parentID: 3, selected: false },
        { menuID: 75, menuName: 'Pensioner Ledger Adjustment', parentID: 3, selected: false },
        { menuID: 91, menuName: 'Voucher Print', parentID: 3, selected: false },
        { menuID: 92, menuName: 'Transaction Approve', parentID: 3, selected: false },
        { menuID: 103, menuName: 'Letter Print', parentID: 3, selected: false },
        { menuID: 115, menuName: 'Daily Transaction List', parentID: 3, selected: false },
        { menuID: 116, menuName: 'Empty Voucher', parentID: 3, selected: false },
        { menuID: 117, menuName: 'Voucher View', parentID: 3, selected: false },
        { menuID: 136, menuName: 'Pensioner Data Edit', parentID: 3, selected: false },
        { menuID: 144, menuName: 'District Trans Report', parentID: 3, selected: false }
      ]
    },
    {
      menuID: 6, menuName: 'PMO', parentID: 0, selected: false, expanded: false,
      children: [
        { menuID: 30, menuName: 'Main Pensioner Registration', parentID: 6, selected: false },
        { menuID: 31, menuName: 'Sub Pensioner Registration', parentID: 6, selected: false },
        { menuID: 36, menuName: 'Pension Transaction Deletion', parentID: 6, selected: false },
        { menuID: 37, menuName: 'Edit Calculation Date', parentID: 6, selected: false },
        { menuID: 57, menuName: 'Voucher Calculation', parentID: 6, selected: false },
        { menuID: 58, menuName: 'Pensioner Ledger Adjustment', parentID: 6, selected: false },
        { menuID: 66, menuName: 'Pensioner Bank Change', parentID: 6, selected: false },
        { menuID: 79, menuName: 'Voucher Print', parentID: 6, selected: false },
        { menuID: 80, menuName: 'Transaction Approve', parentID: 6, selected: false },
        { menuID: 102, menuName: 'Letter Print', parentID: 6, selected: false },
        { menuID: 112, menuName: 'Remaining Approved List', parentID: 6, selected: false },
        { menuID: 113, menuName: 'Daily Transaction List', parentID: 6, selected: false },
        { menuID: 127, menuName: 'Presence Approve', parentID: 6, selected: false },
        { menuID: 128, menuName: 'Pensioner Adjustment Transaction', parentID: 6, selected: false },
        { menuID: 129, menuName: 'Daily Pension Payment for Bank/TSA', parentID: 6, selected: false }
      ]
    },
    {
      menuID: 8, menuName: 'System', parentID: 0, selected: false, expanded: false,
      children: [
        { menuID: 9, menuName: 'Transaction Date', parentID: 8, selected: false },
        { menuID: 15, menuName: 'Pensioner Category Define', parentID: 8, selected: false },
        { menuID: 16, menuName: 'Pensioner Post Define', parentID: 8, selected: false },
        { menuID: 17, menuName: 'Pensioner Level Define', parentID: 8, selected: false },
        { menuID: 18, menuName: 'Pensioner Pension Scheme Define', parentID: 8, selected: false },
        { menuID: 19, menuName: 'Pensioner Relation Define', parentID: 8, selected: false },
        { menuID: 20, menuName: 'Bank Define', parentID: 8, selected: false },
        { menuID: 21, menuName: 'Bank Branch Define', parentID: 8, selected: false },
        { menuID: 22, menuName: 'Pensioner Status Define', parentID: 8, selected: false },
        { menuID: 23, menuName: 'Pensioner Increment Define', parentID: 8, selected: false },
        { menuID: 24, menuName: 'Service Charge Define', parentID: 8, selected: false },
        { menuID: 25, menuName: 'Tax Rate Define', parentID: 8, selected: false },
        { menuID: 26, menuName: 'User Define', parentID: 8, selected: false },
        { menuID: 32, menuName: 'Individual Pensioner Scheme', parentID: 8, selected: false },
        { menuID: 50, menuName: 'Monthly Pension Generate', parentID: 8, selected: false },
        { menuID: 53, menuName: 'Status Update', parentID: 8, selected: false },
        { menuID: 60, menuName: 'District', parentID: 8, selected: false },
        { menuID: 64, menuName: 'Death of Pensioner', parentID: 8, selected: false },
        { menuID: 72, menuName: 'Pensioner Account Block', parentID: 8, selected: false },
        { menuID: 97, menuName: 'Transaction Edit', parentID: 8, selected: false },
        { menuID: 109, menuName: 'Pensioner Type Define', parentID: 8, selected: false },
        { menuID: 111, menuName: 'Font Converter', parentID: 8, selected: false },
        { menuID: 139, menuName: 'Tax Payment List', parentID: 8, selected: false },
        { menuID: 140, menuName: 'Tax Payment', parentID: 8, selected: false }
      ]
    },
    {
      menuID: 10, menuName: 'Document', parentID: 0, selected: false, expanded: false,
      children: [
        { menuID: 56, menuName: 'Pensioner File Upload', parentID: 10, selected: false },
        { menuID: 67, menuName: 'Documents Upload', parentID: 10, selected: false },
        { menuID: 71, menuName: 'Documents View', parentID: 10, selected: false },
        { menuID: 94, menuName: 'Enquiry', parentID: 10, selected: false },
        { menuID: 95, menuName: 'Search', parentID: 10, selected: false },
        { menuID: 96, menuName: 'Data Varify', parentID: 10, selected: false },
        { menuID: 105, menuName: 'Voucher View', parentID: 10, selected: false },
        { menuID: 108, menuName: 'Empty Voucher', parentID: 10, selected: false },
        { menuID: 110, menuName: 'Pension Calculator', parentID: 10, selected: false },
        { menuID: 118, menuName: 'Panno, Citizenship & National ID', parentID: 10, selected: false },
        { menuID: 120, menuName: 'Pensioner Info', parentID: 10, selected: false },
        { menuID: 200, menuName: 'Pensioner Document View', parentID: 10, selected: false }
      ]
    },
    {
      menuID: 12, menuName: 'Government Pension', parentID: 0, selected: false, expanded: false,
      children: [
        { menuID: 34, menuName: 'Account No. Update', parentID: 12, selected: false },
        { menuID: 35, menuName: 'Account No. Approved', parentID: 12, selected: false },
        { menuID: 52, menuName: 'Pension Payment', parentID: 12, selected: false },
        { menuID: 61, menuName: 'Pension Payment Approved', parentID: 12, selected: false },
        { menuID: 62, menuName: 'Pensioner Presence', parentID: 12, selected: false },
        { menuID: 63, menuName: 'Panno, Citizenship & National ID', parentID: 12, selected: false },
        { menuID: 70, menuName: 'Bank Account Close', parentID: 12, selected: false },
        { menuID: 78, menuName: 'Pensioner Account Block', parentID: 12, selected: false },
        { menuID: 93, menuName: 'Documents View', parentID: 12, selected: false }
      ]
    },
    {
      menuID: 14, menuName: 'Reports', parentID: 0, selected: false, expanded: false,
      children: [
        { menuID: 51, menuName: 'Individual Pensioner Statement', parentID: 14, selected: false },
        { menuID: 77, menuName: 'Bank Additional Payment List', parentID: 14, selected: false },
        { menuID: 82, menuName: 'Bankwise Pensioner', parentID: 14, selected: false },
        { menuID: 83, menuName: 'Typewise Pensioner', parentID: 14, selected: false },
        { menuID: 84, menuName: 'Schemewise Pensioner', parentID: 14, selected: false },
        { menuID: 85, menuName: 'Genderwise Pensioner', parentID: 14, selected: false },
        { menuID: 86, menuName: 'Categorywize Pensioner', parentID: 14, selected: false },
        { menuID: 87, menuName: 'District', parentID: 14, selected: false },
        { menuID: 88, menuName: 'Statuswise Pensioner', parentID: 14, selected: false },
        { menuID: 89, menuName: 'User List', parentID: 14, selected: false },
        { menuID: 104, menuName: 'Individual Pensioner Statement', parentID: 14, selected: false },
        { menuID: 107, menuName: 'More Reports', parentID: 14, selected: false },
        { menuID: 114, menuName: 'Custom Report', parentID: 14, selected: false },
        { menuID: 121, menuName: 'Monthly Payment Summary', parentID: 14, selected: false },
        { menuID: 141, menuName: 'Tax Report', parentID: 14, selected: false },
        { menuID: 142, menuName: 'Monthly Payment', parentID: 14, selected: false }
      ]
    },
    {
      menuID: 98, menuName: 'Reimbursement', parentID: 0, selected: false, expanded: false,
      children: [
        { menuID: 11, menuName: 'Bank Reimbursement', parentID: 98, selected: false },
        { menuID: 99, menuName: 'Payment Entry', parentID: 98, selected: false },
        { menuID: 100, menuName: 'Reimbursement Bank Ledger', parentID: 98, selected: false },
        { menuID: 101, menuName: 'Additional Transfer', parentID: 98, selected: false },
        { menuID: 106, menuName: 'Reconcile', parentID: 98, selected: false },
        { menuID: 119, menuName: 'Reconcile Report', parentID: 98, selected: false }
      ]
    }
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.initializeForm();
  }

  initializeForm(): void {
    this.userForm = this.fb.group({
      userId: ['', [Validators.required]],
      accessType: ['', [Validators.required]],
      userGroup: ['', [Validators.required]],
      name: ['', [Validators.required]],
      office: ['', [Validators.required]],
      cellNo: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      validUpto: ['', [Validators.required]],
      status: ['ACTIVE', [Validators.required]],
      mainBank: [''],
      branch: [''],
      district: [''],
      description: ['']
    });
  }

  /* ---------------------------- Dummy Data ---------------------------- */
  private dummyUsers: User[] = [
    {
      userId: 'USER001',
      name: 'Admin User',
      office: 'Head Office',
      cellNo: '9841000001',
      accessType: '003',
      userGroup: 'Admin',
      menuCodes: ['1', '3', '8', '81', '122'],
      validUpto: '2025-12-31',
      status: 'ACTIVE',
      mainBank: 'NRB001',
      branch: 'Main Branch',
      district: 'काठमाडौं',
      description: 'System Administrator'
    },
    {
      userId: 'USER002',
      name: 'Approver User',
      office: 'Regional Office',
      cellNo: '9841000002',
      accessType: '005',
      userGroup: 'Approver',
      menuCodes: ['3', '6', '73', '74', '75'],
      validUpto: '2024-12-31',
      status: 'ACTIVE',
      mainBank: 'NBL001',
      branch: 'Thamel Branch',
      district: 'भक्तपुर',
      description: 'Regional Approver'
    },
    {
      userId: 'USER003',
      name: 'Regular User',
      office: 'District Office',
      cellNo: '9841000003',
      accessType: '006',
      userGroup: 'User',
      menuCodes: ['6', '30', '31', '57'],
      validUpto: '2024-06-30',
      status: 'ACTIVE',
      mainBank: 'RBB001',
      branch: 'Bhaktapur Branch',
      district: 'ललितपुर',
      description: 'District Officer'
    }
  ];

  /* ---------------------------- Helper Methods ---------------------------- */
  
  isFieldInvalid(field: string): boolean {
    const control = this.userForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  /* ---------------------------- Search User --------------------------- */
  
  onSearch(): void {
    if (this.userForm.get('userId')?.invalid) {
      this.userForm.get('userId')?.markAsTouched();
      return;
    }
    const userId = this.userForm.get('userId')?.value;

    this.isSearching = true;
    this.searchPerformed = true;
    
    setTimeout(() => {
      this.foundUser = this.dummyUsers.find(user => user.userId === userId) || null;
      this.userFound = !!this.foundUser;

      if (this.foundUser) {
        this.userForm.patchValue({
          name: this.foundUser.name,
          office: this.foundUser.office,
          cellNo: this.foundUser.cellNo,
          accessType: this.foundUser.accessType,
          userGroup: this.foundUser.userGroup,
          validUpto: this.foundUser.validUpto,
          status: this.foundUser.status,
          mainBank: this.foundUser.mainBank,
          branch: this.foundUser.branch,
          district: this.foundUser.district,
          description: this.foundUser.description
        });

        this.markSelectedMenus(this.foundUser.menuCodes);
      } else {
        // If user not found, clear the form except for the ID
        const currentUserId = this.userForm.get('userId')?.value;
        this.resetForm();
        this.userForm.get('userId')?.setValue(currentUserId);
      }

      this.isSearching = false;
    }, 800);
  }

  markSelectedMenus(menuCodes: string[]): void {
    this.menuItems.forEach(menu => {
      menu.selected = false; // Reset first
      if (menu.children) {
        let childSelected = false;
        menu.children.forEach(child => {
          child.selected = menuCodes.includes(child.menuID.toString());
          if (child.selected) childSelected = true;
        });
        // A parent is selected if it's directly in the codes OR if any of its children are
        menu.selected = menuCodes.includes(menu.menuID.toString()) || childSelected;
      } else {
        menu.selected = menuCodes.includes(menu.menuID.toString());
      }
    });
  }

  /* ------------------------- Menu Interaction Methods ------------------------ */
  
  toggleParentMenu(menu: MenuItem): void {
    if (menu.children && menu.children.length > 0) {
      menu.expanded = !menu.expanded;
    }
  }

  toggleMenuSelection(menu: MenuItem, event: Event): void {
    menu.selected = (event.target as HTMLInputElement).checked;

    // If a parent is toggled, toggle all its children to match
    if (menu.children) {
      menu.children.forEach(child => child.selected = menu.selected);
    } 
    // If a child is toggled, update its parent's state
    else if (menu.parentID) {
      const parent = this.menuItems.find(p => p.menuID === menu.parentID);
      if (parent && parent.children) {
        // If a child is checked, ensure the parent is checked
        if (menu.selected) {
          parent.selected = true;
        } 
        // If a child is unchecked, check if any other children are still checked
        else {
          const anyChildSelected = parent.children.some(c => c.selected);
          if (!anyChildSelected) {
            parent.selected = false;
          }
        }
      }
    }
    this.updateMenuCodes();
  }

  updateMenuCodes(): void {
    const selectedCodes: string[] = [];
    this.menuItems.forEach(menu => {
      // Only add parent if it is explicitly selected (not just because a child is selected)
      if (menu.selected) {
          selectedCodes.push(menu.menuID.toString());
      }
      if (menu.children) {
        menu.children.forEach(child => {
          if (child.selected) {
            selectedCodes.push(child.menuID.toString());
          }
        });
      }
    });
    // This is a good place to update the form model if you were storing menu codes there
    console.log('Selected Menu Codes:', Array.from(new Set(selectedCodes)));
  }

  /* ---------------------------- Form Submission --------------------------- */
  
  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    console.log('Form Submitted:', this.userForm.value);
    
    setTimeout(() => {
      console.log('Save successful!');
      this.isSubmitting = false;
      this.resetForm();
    }, 1500);
  }

  /* ----------------------------- Reset Form ------------------------------- */
  
  resetForm(): void {
    this.userForm.reset({
      status: 'ACTIVE',
      userId: ''
    });
    this.searchPerformed = false;
    this.userFound = false;
    this.foundUser = null;
    this.menuItems.forEach(menu => {
      menu.selected = false;
      menu.expanded = false;
      if (menu.children) {
        menu.children.forEach(child => child.selected = false);
      }
    });
  }

  /* ------------------------------ Navigation ---------------------------------- */
  
  onCancel(): void {
    this.router.navigate(['/system-admin']);
  }

  onPrint(): void {
    // Basic print functionality
    window.print();
  }
}