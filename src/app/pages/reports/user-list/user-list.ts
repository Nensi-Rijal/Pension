import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';

// --- INTERFACES ---
type AccessType = 'PMO' | 'DTCO' | 'Bank';
type UserType = 'Admin' | 'Approver' | 'User';
type Status = 'Active' | 'Inactive';

interface FilterOptions {
  userTypes: string[];
  statuses: string[];
}

interface SystemUser {
  userId: string;
  fullName: string;
  accessType: AccessType;
  userType: UserType;
  status: Status;
  lastLogin: string;
}

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DatePipe],
  templateUrl: './user-list.html',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('400ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class UserList implements OnInit {
  reportForm!: FormGroup;

  isLoading = false;
  reportGenerated = false;

  reportData: SystemUser[] = [];
  filterOptions: FilterOptions = {
    userTypes: ['All', 'Admin', 'Approver', 'User'],
    statuses: ['All', 'Active', 'Inactive']
  };

  private readonly ALL_USERS_DB: SystemUser[] = [
    { userId: 'admin01', fullName: 'Admin User PMO', accessType: 'PMO', userType: 'Admin', status: 'Active', lastLogin: '2024-07-28T10:00:00Z' },
    { userId: 'approver01', fullName: 'Approver One PMO', accessType: 'PMO', userType: 'Approver', status: 'Active', lastLogin: '2024-07-27T15:30:00Z' },
    { userId: 'user01', fullName: 'Data Entry User PMO', accessType: 'PMO', userType: 'User', status: 'Inactive', lastLogin: '2024-06-01T12:00:00Z' },
    { userId: 'dtco_admin', fullName: 'Admin User DTCO', accessType: 'DTCO', userType: 'Admin', status: 'Active', lastLogin: '2024-07-28T09:00:00Z' },
    { userId: 'dtco_user', fullName: 'Entry User DTCO', accessType: 'DTCO', userType: 'User', status: 'Active', lastLogin: '2024-07-25T11:00:00Z' },
    { userId: 'bank_user_nbl', fullName: 'NBL Bank User', accessType: 'Bank', userType: 'User', status: 'Active', lastLogin: '2024-07-28T14:00:00Z' },
    { userId: 'bank_user_rbb', fullName: 'RBB Bank User', accessType: 'Bank', userType: 'User', status: 'Inactive', lastLogin: '2024-05-20T08:00:00Z' },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.reportForm = this.fb.group({
      accessTypes: this.fb.group({
        pmo: [false],
        dtco: [false],
        bank: [false]
      }),
      userType: [this.filterOptions.userTypes[0]],
      status: [this.filterOptions.statuses[0]],
    });
  }
  
  toggleAllAccessTypes(event: any): void {
      const isChecked = event.target.checked;
      this.reportForm.get('accessTypes')?.patchValue({
          pmo: isChecked,
          dtco: isChecked,
          bank: isChecked
      });
  }

  onShow(): void {
    this.isLoading = true;
    this.reportGenerated = false;
    this.reportData = [];

    setTimeout(() => {
      const { accessTypes, userType, status } = this.reportForm.value;
      const selectedAccessTypes: string[] = [];
      if (accessTypes.pmo) selectedAccessTypes.push('PMO');
      if (accessTypes.dtco) selectedAccessTypes.push('DTCO');
      if (accessTypes.bank) selectedAccessTypes.push('Bank');

      this.reportData = this.ALL_USERS_DB.filter(user => {
        const accessMatch = selectedAccessTypes.length === 0 || selectedAccessTypes.includes(user.accessType);
        const userTypeMatch = userType === 'All' || user.userType === userType;
        const statusMatch = status === 'All' || user.status === status;
        return accessMatch && userTypeMatch && statusMatch;
      });

      this.reportGenerated = true;
      this.isLoading = false;
    }, 1000);
  }

  onDownload(): void {
    // This functionality can be added here, similar to previous components, if needed.
    alert('CSV download functionality can be implemented here.');
  }
}