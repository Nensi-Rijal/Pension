// import { Component, Input, OnInit, OnDestroy } from '@angular/core';
// import { Router, NavigationEnd } from '@angular/router';
// import { CommonModule } from '@angular/common';
// import { Subscription } from 'rxjs';
// import { filter } from 'rxjs/operators';
// import { UserInfo, UserRole } from '../../interfaces/user-roles.interface'; // IMPORTED SHARED INTERFACE
// import { RoleService } from '../../services/role.service';
// import { AuthService } from '../../services/auth.service'; // IMPORTED AUTH SERVICE

// // Enhanced interface for menu items with role support
// interface MenuItem {
//   label: string;
//   icon: string;
//   route: string;
//   roles: UserRole[];
//   requiredPermissions?: string[];
// }

// // Enhanced interface for menu sections with role support
// interface MenuSection {
//   title: string;
//   icon: string;
//   key: string;
//   items: MenuItem[];
//   roles: UserRole[];
// }

// @Component({
//   selector: 'app-sidebar',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './sidebar.html',
//   styleUrls: ['./sidebar.css']
// })
// export class Sidebar implements OnInit, OnDestroy {
//   // --- State Properties ---
//   @Input() isSidebarVisible: boolean = true;
//   activeDropdown: string | null = null;
//   activeRoute: string = '';
//   currentUserRole: UserRole = 'pensioner'; // Default role
//   currentUser?: UserInfo;
//   mobileSidebarOpen: boolean = false;
//   private routerSubscription!: Subscription;

//   constructor(
//     private router: Router,
//     private roleService: RoleService,
//     private authService: AuthService // ADDED
//   ) {
//     // Load real user data instead of mocking
//     this.loadCurrentUser();
//   }

//   /**
//    * Fetches user data from AuthService and populates component properties.
//    */
//   private loadCurrentUser(): void {
//     const user = this.authService.getCurrentUser();
//     if (user) {
//       const userRole = (user.role?.toLowerCase() || 'employee') as UserRole;
//       this.currentUser = {
//         id: user.id || user.userId || 'user',
//         name: user.fullName || user.name || 'User',
//         email: user.email || 'user@pension.com',
//         role: userRole,
//         permissions: this.roleService.getUserPermissions(userRole),
//         department: user.department || 'General',
//         userId: user.userId || user.id || 'user',
//         userType: userRole
//       };
//       // Update the role property used for filtering
//       this.currentUserRole = this.currentUser.role;
//     }
//   }

//   ngOnInit(): void {
//     this.routerSubscription = this.router.events.pipe(
//       filter(event => event instanceof NavigationEnd)
//     ).subscribe((event: any) => {
//       const url = event.urlAfterRedirects;
//       this.activeRoute = url.split('/').pop();
//       this.openDropdownForActiveRoute(this.activeRoute);
//     });
//   }

//   ngOnDestroy(): void {
//     if (this.routerSubscription) {
//       this.routerSubscription.unsubscribe();
//     }
//   }

//   // ===================================================================
//   // COMPREHENSIVE MENU CONFIGURATION (ALL ORIGINAL ITEMS INCLUDED)
//   // ===================================================================

//   private menuSections: MenuSection[] = [
//     // --- HOME SECTION ---
//     {
//       title: 'Home',
//       icon: 'bi bi-house',
//       key: 'home',
//       roles: ['admin', 'employee', 'pensioner'],
//       items: [
//         { label: 'Change Password', icon: 'bi bi-key', route: 'change-password', roles: ['admin', 'employee', 'pensioner'] },
//         { label: 'User Create', icon: 'bi bi-person-plus', route: 'user-create', roles: ['admin'] },
//         { label: 'Branch User Create', icon: 'bi bi-building', route: 'branch-user-create', roles: ['admin'] },
//         { label: 'Branch User Transfer', icon: 'bi bi-arrow-left-right', route: 'branch-user-transfer', roles: ['admin'] }
//       ]
//     },

//     // --- DTCO SECTION (ALL ORIGINAL ITEMS) ---
//     {
//       title: 'DTCO',
//       icon: 'bi bi-building',
//       key: 'dtco',
//       roles: ['admin', 'employee'],
//       items: [
//         { label: 'Sub Pensioner Registration', icon: 'bi bi-person-badge', route: 'sub-pensioner-registration', roles: ['admin', 'employee'] },
//         { label: 'Voucher Calculation', icon: 'bi bi-calculator', route: 'voucher-calculation', roles: ['admin', 'employee'] },
//         { label: 'Voucher Print', icon: 'bi bi-printer', route: 'voucher-print', roles: ['admin', 'employee'] },
//         { label: 'Transaction Approve', icon: 'bi bi-check-circle', route: 'transaction-approve', roles: ['admin'] },
//         { label: 'Letter Print', icon: 'bi bi-envelope', route: 'letter-print', roles: ['admin', 'employee'] },
//         { label: 'Daily Transaction List', icon: 'bi bi-list-ul', route: 'daily-transaction-list', roles: ['admin', 'employee'] },
//         { label: 'Voucher View', icon: 'bi bi-eye', route: 'voucher-view', roles: ['admin', 'employee'] },
//         { label: 'Pensioner Data Edit', icon: 'bi bi-pencil-square', route: 'pensioner-data-edit', roles: ['admin'] },
//         { label: 'District Trans Edit', icon: 'bi bi-geo-alt', route: 'district-trans-edit', roles: ['admin'] }
//       ]
//     },

//     // --- PENSION SECTION (ALL ORIGINAL ITEMS) ---
//     {
//       title: 'Pension',
//       icon: 'bi bi-wallet',
//       key: 'pension',
//       roles: ['admin', 'employee', 'pensioner'],
//       items: [
//         { label: 'Main Pensioner Registration', icon: 'bi bi-person-check', route: 'main-pensioner-registration', roles: ['admin', 'employee'] },
//         { label: 'Sub Pensioner Registration', icon: 'bi bi-person-badge', route: 'sub-pensioner-registration', roles: ['admin', 'employee'] },
//         { label: 'Pension Transaction Deletion', icon: 'bi bi-trash', route: 'pension-transaction-deletion', roles: ['admin'] },
//         { label: 'Voucher Calculation', icon: 'bi bi-calculator', route: 'voucher-calculation', roles: ['admin', 'employee', 'pensioner'] },
//         { label: 'Pensioner Bank Change', icon: 'bi bi-bank', route: 'pensioner-bank-change', roles: ['admin', 'employee'] },
//         { label: 'Voucher Print', icon: 'bi bi-printer', route: 'voucher-print', roles: ['admin', 'employee'] },
//         { label: 'Transaction Approve', icon: 'bi bi-check-circle', route: 'transaction-approve', roles: ['admin'] },
//         { label: 'Letter Print', icon: 'bi bi-envelope', route: 'letter-print', roles: ['admin', 'employee'] },
//         { label: 'Remaining Approved List', icon: 'bi bi-list-check', route: 'remaining-approved-list', roles: ['admin', 'employee'] },
//         { label: 'Daily Transaction List', icon: 'bi bi-list-ul', route: 'daily-transaction-list', roles: ['admin', 'employee'] },
//         { label: 'Pensioner Adjustment Transaction', icon: 'bi bi-sliders', route: 'pensioner-adjustment-transaction', roles: ['admin'] },
//         { label: 'Daily Pension Payment for Bank/TSA', icon: 'bi bi-credit-card', route: 'daily-pension-payment', roles: ['admin', 'employee'] }
//       ]
//     },

//     // --- SYSTEM SECTION (ALL ORIGINAL ITEMS) ---
//     {
//       title: 'System',
//       icon: 'bi bi-gear',
//       key: 'system',
//       roles: ['admin'],
//       items: [
//         { label: 'Transaction Date', icon: 'bi bi-calendar', route: 'transaction-date', roles: ['admin'] },
//         { label: 'Pensioner Category Define', icon: 'bi bi-tags', route: 'pensioner-category-define', roles: ['admin'] },
//         { label: 'Pensioner Post Define', icon: 'bi bi-briefcase', route: 'pensioner-post-define', roles: ['admin'] },
//         { label: 'Pensioner Level Define', icon: 'bi bi-diagram-3', route: 'pensioner-level-define', roles: ['admin'] },
//         { label: 'Pensioner Pension Scheme Define', icon: 'bi bi-diagram-2', route: 'pensioner-pension-scheme-define', roles: ['admin'] },
//         { label: 'Pensioner Relation Define', icon: 'bi bi-people', route: 'pensioner-relation-define', roles: ['admin'] },
//         { label: 'Bank Define', icon: 'bi bi-bank', route: 'bank-define', roles: ['admin'] },
//         { label: 'Bank Branch Define', icon: 'bi bi-building', route: 'bank-branch-define', roles: ['admin'] },
//         { label: 'Pensioner Status Define', icon: 'bi bi-circle-fill', route: 'pensioner-status-define', roles: ['admin'] },
//         { label: 'Pensioner Increment Define', icon: 'bi bi-graph-up', route: 'pensioner-increment-define', roles: ['admin'] },
//         { label: 'Service Charge Define', icon: 'bi bi-currency-dollar', route: 'service-charge-define', roles: ['admin'] },
//         { label: 'Tax Rate Define', icon: 'bi bi-percent', route: 'tax-rate-define', roles: ['admin'] },
//         { label: 'User Define', icon: 'bi bi-person-gear', route: 'user-define', roles: ['admin'] },
//         { label: 'Monthly Pension Generate', icon: 'bi bi-calendar-month', route: 'monthly-pension-generate', roles: ['admin'] },
//         { label: 'District', icon: 'bi bi-map', route: 'district', roles: ['admin'] },
//         { label: 'Transaction Edit', icon: 'bi bi-pencil', route: 'transaction-edit', roles: ['admin'] },
//         { label: 'Pensioner Type Define', icon: 'bi bi-person-lines-fill', route: 'pensioner-type-define', roles: ['admin'] }
//       ]
//     },

//     // --- DOCUMENT SECTION (ALL ORIGINAL ITEMS) ---
//     {
//       title: 'Document',
//       icon: 'bi bi-file-text',
//       key: 'document',
//       roles: ['admin', 'employee', 'pensioner'],
//       items: [
//         { label: 'Pensioner File Upload', icon: 'bi bi-upload', route: 'pensioner-file-upload', roles: ['admin', 'employee'] },
//         { label: 'Documents Upload', icon: 'bi bi-cloud-upload', route: 'documents-upload', roles: ['admin', 'employee'] },
//         { label: 'Documents View', icon: 'bi bi-eye', route: 'documents-view', roles: ['admin', 'employee', 'pensioner'] },
//         { label: 'Enquiry', icon: 'bi bi-question-circle', route: 'enquiry', roles: ['admin', 'employee', 'pensioner'] },
//         { label: 'Search', icon: 'bi bi-search', route: 'search', roles: ['admin', 'employee', 'pensioner'] },
//         { label: 'Data Verify', icon: 'bi bi-check-square', route: 'data-verify', roles: ['admin', 'employee'] },
//         { label: 'Voucher View', icon: 'bi bi-receipt', route: 'voucher-view', roles: ['admin', 'employee', 'pensioner'] },
//         { label: 'Pension Calculator', icon: 'bi bi-calculator', route: 'pension-calculator', roles: ['admin', 'employee', 'pensioner'] },
//         { label: 'Panno, Citizenship & National ID', icon: 'bi bi-card-text', route: 'panno-citizenship-national-id', roles: ['admin', 'employee', 'pensioner'] },
//         { label: 'Pensioner Info', icon: 'bi bi-info-circle', route: 'pensioner-info', roles: ['admin', 'employee', 'pensioner'] },
//         { label: 'Pensioner Document View', icon: 'bi bi-file-earmark-text', route: 'pensioner-document-view', roles: ['admin', 'employee', 'pensioner'] }
//       ]
//     },

//     // --- GOVERNMENT PENSION SECTION (ALL ORIGINAL ITEMS) ---
//     {
//       title: 'Government Pension',
//       icon: 'bi bi-bank',
//       key: 'government-pension',
//       roles: ['admin', 'employee'],
//       items: [
//         { label: 'Account No. Update', icon: 'bi bi-pencil-square', route: 'account-no-update', roles: ['admin', 'employee'] },
//         { label: 'Account No. Approved', icon: 'bi bi-check-circle', route: 'account-no-approved', roles: ['admin'] },
//         { label: 'Pension Payment', icon: 'bi bi-credit-card', route: 'pension-payment', roles: ['admin', 'employee'] },
//         { label: 'Pension Payment Approved', icon: 'bi bi-check-circle-fill', route: 'pension-payment-approved', roles: ['admin'] },
//         { label: 'Pensioner Presence', icon: 'bi bi-person-check', route: 'pensioner-presence', roles: ['admin', 'employee'] },
//         { label: 'Panno, Citizenship & National ID', icon: 'bi bi-card-text', route: 'panno-citizenship-national-id', roles: ['admin', 'employee'] },
//         { label: 'Bank Account Close', icon: 'bi bi-x-circle', route: 'bank-account-close', roles: ['admin'] },
//         { label: 'Pensioner Account Block', icon: 'bi bi-shield-x', route: 'pensioner-account-block', roles: ['admin'] },
//         { label: 'Documents View', icon: 'bi bi-eye', route: 'documents-view', roles: ['admin', 'employee'] }
//       ]
//     },

//     // --- REPORTS SECTION (ALL ORIGINAL ITEMS) ---
//     {
//       title: 'Reports',
//       icon: 'bi bi-bar-chart',
//       key: 'reports',
//       roles: ['admin', 'employee'],
//       items: [
//         { label: 'Individual Pensioner Statement', icon: 'bi bi-file-person', route: 'individual-pensioner-statement', roles: ['admin', 'employee'] },
//         { label: 'Bank Additional Payment List', icon: 'bi bi-bank2', route: 'bank-additional-payment-list', roles: ['admin', 'employee'] },
//         { label: 'Bankwise Pensioner', icon: 'bi bi-bank', route: 'bankwise-pensioner', roles: ['admin', 'employee'] },
//         { label: 'Typewise Pensioner', icon: 'bi bi-diagram-3', route: 'typewise-pensioner', roles: ['admin', 'employee'] },
//         { label: 'Schemewise Pensioner', icon: 'bi bi-diagram-2', route: 'schemewise-pensioner', roles: ['admin', 'employee'] },
//         { label: 'Genderwise Pensioner', icon: 'bi bi-gender-ambiguous', route: 'genderwise-pensioner', roles: ['admin', 'employee'] },
//         { label: 'Categorywise Pensioner', icon: 'bi bi-tags', route: 'categorywise-pensioner', roles: ['admin', 'employee'] },
//         { label: 'Statuswise Pensioner', icon: 'bi bi-circle-fill', route: 'statuswise-pensioner', roles: ['admin', 'employee'] },
//         { label: 'User List', icon: 'bi bi-people', route: 'user-list', roles: ['admin'] },
//         { label: 'More Reports', icon: 'bi bi-three-dots', route: 'more-reports', roles: ['admin', 'employee'] },
//         { label: 'Custom Report', icon: 'bi bi-sliders', route: 'custom-report', roles: ['admin'] },
//         { label: 'Monthly Payment Summary', icon: 'bi bi-calendar-month', route: 'monthly-payment-summary', roles: ['admin', 'employee'] },
//         { label: 'Tax Report', icon: 'bi bi-receipt', route: 'tax-report', roles: ['admin', 'employee'] },
//         { label: 'Monthly Payment', icon: 'bi bi-calendar-check', route: 'monthly-payment', roles: ['admin', 'employee'] }
//       ]
//     },

//     // --- REIMBURSEMENT SECTION ---
//     {
//       title: 'Reimbursement',
//       icon: 'bi bi-credit-card',
//       key: 'reimbursement',
//       roles: ['admin', 'employee'],
//       items: [
//         // Currently no items - you can add them later
//       ]
//     }
//   ];

//   // ===================================================================
//   // UI AND NAVIGATION METHODS
//   // ===================================================================

//   toggleDropdown(sectionKey: string) {
//     this.activeDropdown = this.activeDropdown === sectionKey ? null : sectionKey;
//   }

//   toggleMobileSidebar() {
//     this.mobileSidebarOpen = !this.mobileSidebarOpen;
//   }

//   navigateToPage(page: string, event: Event) {
//     event.preventDefault();
//     this.router.navigate([`/dashboard/${page}`]);
//     if (this.mobileSidebarOpen) {
//       this.mobileSidebarOpen = false;
//     }
//   }

//   getAvailableSections(): MenuSection[] {
//     return this.menuSections.filter(section =>
//       this.isRoleAuthorized(section.roles)
//     );
//   }

//   getAvailableItems(items: MenuItem[]): MenuItem[] {
//     return items.filter(item =>
//       this.isRoleAuthorized(item.roles) &&
//       this.hasRequiredPermissions(item.requiredPermissions)
//     );
//   }
  
//   private openDropdownForActiveRoute(route: string): void {
//     const currentSection = this.menuSections.find(s => s.key === this.activeDropdown);
//     if (currentSection && currentSection.items.some(item => item.route === route)) {
//       return; 
//     }

//     const sectionToOpen = this.menuSections.find(s =>
//       s.items.some(item => item.route === route)
//     );
//     if (sectionToOpen) {
//       this.activeDropdown = sectionToOpen.key;
//     }
//   }

//   setUserRole(role: UserRole) {
//     this.currentUserRole = role;
//     this.activeDropdown = null;
//     this.openDropdownForActiveRoute(this.activeRoute);
//   }

//   logout() {
//     this.router.navigate(['/login']);
//   }

//   // ===================================================================
//   // ROLE-BASED ACCESS CONTROL
//   // ===================================================================
  
//   private isRoleAuthorized(allowedRoles: UserRole[]): boolean {
//     return allowedRoles.includes(this.currentUserRole);
//   }
  
//   private hasRequiredPermissions(requiredPermissions?: string[]): boolean {
//     if (!requiredPermissions || requiredPermissions.length === 0) {
//       return true;
//     }
//     return true; // Future: Replace with real permission check
//   }
// }


import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { UserInfo, UserRole } from '../../interfaces/user-roles.interface';
import { RoleService } from '../../services/role.service';
import { AuthService } from '../../services/auth.service';

// Enhanced interface for menu items with role support
interface MenuItem {
  label: string;
  icon: string;
  route: string;
  roles: UserRole[];
  requiredPermissions?: string[];
}

// Enhanced interface for menu sections with role support
interface MenuSection {
  title: string;
  icon: string;
  key: string;
  items: MenuItem[];
  roles: UserRole[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class Sidebar implements OnInit, OnDestroy {
  // --- State Properties ---
  @Input() isSidebarVisible: boolean = true;
  activeDropdown: string | null = null;
  activeRoute: string = '';
  // This property is now derived from the main currentUser object
  // but can be kept for direct use in the template if needed.
  currentUserRole: UserRole = 'pensioner'; 
  currentUser?: UserInfo;
  mobileSidebarOpen: boolean = false;
  private routerSubscription!: Subscription;

  constructor(
    private router: Router,
    private roleService: RoleService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCurrentUser();
    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.activeRoute = event.urlAfterRedirects.split('/').pop();
      this.openDropdownForActiveRoute(this.activeRoute);
    });
  }

  ngOnDestroy(): void {
    this.routerSubscription?.unsubscribe();
  }

  // --- NEW DATA LOADING LOGIC ---

  private loadCurrentUser(): void {
    // First try to get cached user from AuthService
    const user = this.authService.getCurrentUser();
    
    if (user) {
      this.updateUserInfo(user);
    } else {
      // If no cached user, fetch from the backend as a fallback
      this.authService.refreshCurrentUser().subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.updateUserInfo(response.data);
          } else {
            // If backend fails or returns no data, set a safe default
            this.setDefaultUser();
          }
        },
        error: (error) => {
          console.error('Failed to get current user for sidebar', error);
          this.setDefaultUser();
        }
      });
    }
  }

  /**
   * Helper method to populate user information from a data object.
   */
  private updateUserInfo(user: any): void {
    const userRole = (user.role?.toLowerCase() || 'employee') as UserRole;
    this.currentUser = {
      id: user.id || user.userId || 'user',
      name: user.fullName || user.name || 'User',
      email: user.email || 'user@pension.com',
      role: userRole,
      permissions: this.roleService.getUserPermissions(userRole),
      department: user.department || 'General',
      userId: user.userId || user.id || 'user',
      userType: userRole
    };
    // Update the role property used for direct filtering in the template
    this.currentUserRole = userRole;
  }

  /**
   * Helper method to set a fallback user object on error.
   */
  private setDefaultUser(): void {
    this.currentUser = {
      id: 'default',
      name: 'User',
      email: 'user@pension.com',
      role: 'employee',
      permissions: [],
      department: 'General',
      userId: 'default',
      userType: 'employee'
    };
    this.currentUserRole = 'employee';
  }

  // ===================================================================
  // COMPREHENSIVE MENU CONFIGURATION (Your full menu structure)
  // ===================================================================

  private menuSections: MenuSection[] = [
    // --- HOME SECTION ---
    {
      title: 'Home',
      icon: 'bi bi-house',
      key: 'home',
      roles: ['admin', 'employee', 'pensioner'],
      items: [
        { label: 'Change Password', icon: 'bi bi-key', route: 'change-password', roles: ['admin', 'employee', 'pensioner'] },
        { label: 'User Create', icon: 'bi bi-person-plus', route: 'user-create', roles: ['admin'] },
        { label: 'Branch User Create', icon: 'bi bi-building', route: 'branch-user-create', roles: ['admin'] },
        { label: 'Branch User Transfer', icon: 'bi bi-arrow-left-right', route: 'branch-user-transfer', roles: ['admin'] }
      ]
    },
    // --- DTCO SECTION ---
    {
      title: 'DTCO',
      icon: 'bi bi-building',
      key: 'dtco',
      roles: ['admin', 'employee'],
      items: [
        { label: 'Sub Pensioner Registration', icon: 'bi bi-person-badge', route: 'sub-pensioner-registration', roles: ['admin', 'employee'] },
        { label: 'Voucher Calculation', icon: 'bi bi-calculator', route: 'voucher-calculation', roles: ['admin', 'employee'] },
        { label: 'Voucher Print', icon: 'bi bi-printer', route: 'voucher-print', roles: ['admin', 'employee'] },
        { label: 'Transaction Approve', icon: 'bi bi-check-circle', route: 'transaction-approve', roles: ['admin'] },
        { label: 'Letter Print', icon: 'bi bi-envelope', route: 'letter-print', roles: ['admin', 'employee'] },
        { label: 'Daily Transaction List', icon: 'bi bi-list-ul', route: 'daily-transaction-list', roles: ['admin', 'employee'] },
        { label: 'Voucher View', icon: 'bi bi-eye', route: 'voucher-view', roles: ['admin', 'employee'] },
        { label: 'Pensioner Data Edit', icon: 'bi bi-pencil-square', route: 'pensioner-data-edit', roles: ['admin'] },
        { label: 'District Trans Edit', icon: 'bi bi-geo-alt', route: 'district-trans-edit', roles: ['admin'] }
      ]
    },
    // --- PENSION SECTION ---
    {
      title: 'Pension',
      icon: 'bi bi-wallet',
      key: 'pension',
      roles: ['admin', 'employee', 'pensioner'],
      items: [
        { label: 'Main Pensioner Registration', icon: 'bi bi-person-check', route: 'main-pensioner-registration', roles: ['admin', 'employee'] },
        { label: 'Sub Pensioner Registration', icon: 'bi bi-person-badge', route: 'sub-pensioner-registration', roles: ['admin', 'employee'] },
        { label: 'Pension Transaction Deletion', icon: 'bi bi-trash', route: 'pension-transaction-deletion', roles: ['admin'] },
        { label: 'Voucher Calculation', icon: 'bi bi-calculator', route: 'voucher-calculation', roles: ['admin', 'employee', 'pensioner'] },
        { label: 'Pensioner Bank Change', icon: 'bi bi-bank', route: 'pensioner-bank-change', roles: ['admin', 'employee'] },
        { label: 'Voucher Print', icon: 'bi bi-printer', route: 'voucher-print', roles: ['admin', 'employee'] },
        { label: 'Transaction Approve', icon: 'bi bi-check-circle', route: 'transaction-approve', roles: ['admin'] },
        { label: 'Letter Print', icon: 'bi bi-envelope', route: 'letter-print', roles: ['admin', 'employee'] },
        { label: 'Remaining Approved List', icon: 'bi bi-list-check', route: 'remaining-approved-list', roles: ['admin', 'employee'] },
        { label: 'Daily Transaction List', icon: 'bi bi-list-ul', route: 'daily-transaction-list', roles: ['admin', 'employee'] },
        { label: 'Pensioner Adjustment Transaction', icon: 'bi bi-sliders', route: 'pensioner-adjustment-transaction', roles: ['admin'] },
        { label: 'Daily Pension Payment for Bank/TSA', icon: 'bi bi-credit-card', route: 'daily-pension-payment', roles: ['admin', 'employee'] }
      ]
    },
    // --- SYSTEM SECTION ---
    {
      title: 'System',
      icon: 'bi bi-gear',
      key: 'system',
      roles: ['admin'],
      items: [
        { label: 'Transaction Date', icon: 'bi bi-calendar', route: 'transaction-date', roles: ['admin'] },
        { label: 'Pensioner Category Define', icon: 'bi bi-tags', route: 'pensioner-category-define', roles: ['admin'] },
        { label: 'Pensioner Post Define', icon: 'bi bi-briefcase', route: 'pensioner-post-define', roles: ['admin'] },
        { label: 'Pensioner Level Define', icon: 'bi bi-diagram-3', route: 'pensioner-level-define', roles: ['admin'] },
        { label: 'Pensioner Pension Scheme Define', icon: 'bi bi-diagram-2', route: 'pensioner-pension-scheme-define', roles: ['admin'] },
        { label: 'Pensioner Relation Define', icon: 'bi bi-people', route: 'pensioner-relation-define', roles: ['admin'] },
        { label: 'Bank Define', icon: 'bi bi-bank', route: 'bank-define', roles: ['admin'] },
        { label: 'Bank Branch Define', icon: 'bi bi-building', route: 'bank-branch-define', roles: ['admin'] },
        { label: 'Pensioner Status Define', icon: 'bi bi-circle-fill', route: 'pensioner-status-define', roles: ['admin'] },
        { label: 'Pensioner Increment Define', icon: 'bi bi-graph-up', route: 'pensioner-increment-define', roles: ['admin'] },
        { label: 'Service Charge Define', icon: 'bi bi-currency-dollar', route: 'service-charge-define', roles: ['admin'] },
        { label: 'Tax Rate Define', icon: 'bi bi-percent', route: 'tax-rate-define', roles: ['admin'] },
        { label: 'User Define', icon: 'bi bi-person-gear', route: 'user-define', roles: ['admin'] },
        { label: 'Monthly Pension Generate', icon: 'bi bi-calendar-month', route: 'monthly-pension-generate', roles: ['admin'] },
        { label: 'District', icon: 'bi bi-map', route: 'district', roles: ['admin'] },
        { label: 'Transaction Edit', icon: 'bi bi-pencil', route: 'transaction-edit', roles: ['admin'] },
        { label: 'Pensioner Type Define', icon: 'bi bi-person-lines-fill', route: 'pensioner-type-define', roles: ['admin'] }
      ]
    },
    // --- DOCUMENT SECTION ---
    {
      title: 'Document',
      icon: 'bi bi-file-text',
      key: 'document',
      roles: ['admin', 'employee', 'pensioner'],
      items: [
        { label: 'Pensioner File Upload', icon: 'bi bi-upload', route: 'pensioner-file-upload', roles: ['admin', 'employee'] },
        { label: 'Documents Upload', icon: 'bi bi-cloud-upload', route: 'documents-upload', roles: ['admin', 'employee'] },
        { label: 'Documents View', icon: 'bi bi-eye', route: 'documents-view', roles: ['admin', 'employee', 'pensioner'] },
        { label: 'Enquiry', icon: 'bi bi-question-circle', route: 'enquiry', roles: ['admin', 'employee', 'pensioner'] },
        { label: 'Search', icon: 'bi bi-search', route: 'search', roles: ['admin', 'employee', 'pensioner'] },
        { label: 'Data Verify', icon: 'bi bi-check-square', route: 'data-verify', roles: ['admin', 'employee'] },
        { label: 'Voucher View', icon: 'bi bi-receipt', route: 'voucher-view', roles: ['admin', 'employee', 'pensioner'] },
        { label: 'Pension Calculator', icon: 'bi bi-calculator', route: 'pension-calculator', roles: ['admin', 'employee', 'pensioner'] },
        { label: 'Panno, Citizenship & National ID', icon: 'bi bi-card-text', route: 'panno-citizenship-national-id', roles: ['admin', 'employee', 'pensioner'] },
        { label: 'Pensioner Info', icon: 'bi bi-info-circle', route: 'pensioner-info', roles: ['admin', 'employee', 'pensioner'] },
        { label: 'Pensioner Document View', icon: 'bi bi-file-earmark-text', route: 'pensioner-document-view', roles: ['admin', 'employee', 'pensioner'] }
      ]
    },
    // --- GOVERNMENT PENSION SECTION ---
    {
      title: 'Government Pension',
      icon: 'bi bi-bank',
      key: 'government-pension',
      roles: ['admin', 'employee'],
      items: [
        { label: 'Account No. Update', icon: 'bi bi-pencil-square', route: 'account-no-update', roles: ['admin', 'employee'] },
        { label: 'Account No. Approved', icon: 'bi bi-check-circle', route: 'account-no-approved', roles: ['admin'] },
        { label: 'Pension Payment', icon: 'bi bi-credit-card', route: 'pension-payment', roles: ['admin', 'employee'] },
        { label: 'Pension Payment Approved', icon: 'bi bi-check-circle-fill', route: 'pension-payment-approved', roles: ['admin'] },
        { label: 'Pensioner Presence', icon: 'bi bi-person-check', route: 'pensioner-presence', roles: ['admin', 'employee'] },
        { label: 'Panno, Citizenship & National ID', icon: 'bi bi-card-text', route: 'panno-citizenship-national-id', roles: ['admin', 'employee'] },
        { label: 'Bank Account Close', icon: 'bi bi-x-circle', route: 'bank-account-close', roles: ['admin'] },
        { label: 'Pensioner Account Block', icon: 'bi bi-shield-x', route: 'pensioner-account-block', roles: ['admin'] },
        { label: 'Documents View', icon: 'bi bi-eye', route: 'documents-view', roles: ['admin', 'employee'] }
      ]
    },
    // --- REPORTS SECTION ---
    {
      title: 'Reports',
      icon: 'bi bi-bar-chart',
      key: 'reports',
      roles: ['admin', 'employee'],
      items: [
        { label: 'Individual Pensioner Statement', icon: 'bi bi-file-person', route: 'individual-pensioner-statement', roles: ['admin', 'employee'] },
        { label: 'Bank Additional Payment List', icon: 'bi bi-bank2', route: 'bank-additional-payment-list', roles: ['admin', 'employee'] },
        { label: 'Bankwise Pensioner', icon: 'bi bi-bank', route: 'bankwise-pensioner', roles: ['admin', 'employee'] },
        { label: 'Typewise Pensioner', icon: 'bi bi-diagram-3', route: 'typewise-pensioner', roles: ['admin', 'employee'] },
        { label: 'Schemewise Pensioner', icon: 'bi bi-diagram-2', route: 'schemewise-pensioner', roles: ['admin', 'employee'] },
        { label: 'Genderwise Pensioner', icon: 'bi bi-gender-ambiguous', route: 'genderwise-pensioner', roles: ['admin', 'employee'] },
        { label: 'Categorywise Pensioner', icon: 'bi bi-tags', route: 'categorywise-pensioner', roles: ['admin', 'employee'] },
        { label: 'Statuswise Pensioner', icon: 'bi bi-circle-fill', route: 'statuswise-pensioner', roles: ['admin', 'employee'] },
        { label: 'User List', icon: 'bi bi-people', route: 'user-list', roles: ['admin'] },
        { label: 'More Reports', icon: 'bi bi-three-dots', route: 'more-reports', roles: ['admin', 'employee'] },
        { label: 'Custom Report', icon: 'bi bi-sliders', route: 'custom-report', roles: ['admin'] },
        { label: 'Monthly Payment Summary', icon: 'bi bi-calendar-month', route: 'monthly-payment-summary', roles: ['admin', 'employee'] },
        { label: 'Tax Report', icon: 'bi bi-receipt', route: 'tax-report', roles: ['admin', 'employee'] },
        { label: 'Monthly Payment', icon: 'bi bi-calendar-check', route: 'monthly-payment', roles: ['admin', 'employee'] }
      ]
    },
    // --- REIMBURSEMENT SECTION ---
    {
      title: 'Reimbursement',
      icon: 'bi bi-credit-card',
      key: 'reimbursement',
      roles: ['admin', 'employee'],
      items: [
        // No items currently
      ]
    }
  ];

  // ===================================================================
  // UI, NAVIGATION, AND ROLE-BASED ACCESS METHODS
  // ===================================================================

  toggleDropdown(sectionKey: string) {
    this.activeDropdown = this.activeDropdown === sectionKey ? null : sectionKey;
  }

  toggleMobileSidebar() {
    this.mobileSidebarOpen = !this.mobileSidebarOpen;
  }

  navigateToPage(page: string, event: Event) {
    event.preventDefault();
    this.router.navigate([`/dashboard/${page}`]);
    if (this.mobileSidebarOpen) {
      this.mobileSidebarOpen = false;
    }
  }

  getAvailableSections(): MenuSection[] {
    return this.menuSections.filter(section =>
      this.isRoleAuthorized(section.roles)
    );
  }

  getAvailableItems(items: MenuItem[]): MenuItem[] {
    return items.filter(item =>
      this.isRoleAuthorized(item.roles) &&
      this.hasRequiredPermissions(item.requiredPermissions)
    );
  }
  
  private openDropdownForActiveRoute(route: string): void {
    const currentSection = this.menuSections.find(s => s.key === this.activeDropdown);
    if (currentSection && currentSection.items.some(item => item.route === route)) {
      return; 
    }
    const sectionToOpen = this.menuSections.find(s =>
      s.items.some(item => item.route === route)
    );
    if (sectionToOpen) {
      this.activeDropdown = sectionToOpen.key;
    }
  }

  logout(): void {
    this.authService.logout();
  }
  
  private isRoleAuthorized(allowedRoles: UserRole[]): boolean {
    // Use the role from the main currentUser object for filtering
    return this.currentUser ? allowedRoles.includes(this.currentUser.role) : false;
  }
  
  private hasRequiredPermissions(requiredPermissions?: string[]): boolean {
    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }
    // Future: Implement a proper permission check against this.currentUser.permissions
    return true; 
  }
}