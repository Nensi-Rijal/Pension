import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserInfo, UserRole } from '../../interfaces/user-roles.interface';
import { AuthService } from '../../services/auth.service';
import { RoleService } from '../../services/role.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard implements OnInit {
  sidebarVisible: boolean = true;

  currentUser: UserInfo = {
    id: 'loading',
    name: 'Loading...',
    email: 'loading@pension.com',
    role: 'employee', // default fallback
    permissions: [],
    department: 'Loading...',
    userId: 'loading',
    userType: 'employee',
  };

  constructor(
    private roleService: RoleService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCurrentUser();
    this.setupResponsiveLayout();
  }

  // --- NEW DATA LOADING LOGIC ---
  private loadCurrentUser(): void {
    const user = this.authService.getCurrentUser();

    if (user) {
      this.updateUserInfo(user);
      this.initializeLayoutForUser();
    } else {
      this.authService.refreshCurrentUser().subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.updateUserInfo(response.data);
          } else {
            this.setDefaultUser();
          }
          this.initializeLayoutForUser();
        },
        error: (error) => {
          console.error('Failed to get current user for dashboard', error);
          this.setDefaultUser();
          this.initializeLayoutForUser();
        },
      });
    }
  }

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
      userType: userRole,
    };
  }

  private setDefaultUser(): void {
    this.currentUser = {
      id: 'default',
      name: 'User',
      email: 'user@pension.com',
      role: 'employee',
      permissions: [],
      department: 'General',
      userId: 'default',
      userType: 'employee',
    };
  }

  private initializeLayoutForUser(): void {
    this.initializeRoleBasedLayout();
    this.configureSidebarForRole();
    console.log('Dashboard initialized for user:', this.currentUser.name);
  }

  // --- LAYOUT AND ROLE-BASED METHODS (RESTORED & COMPLETE) ---

  private configureSidebarForRole(): void {
    const width = window.innerWidth;
    switch (this.currentUser.role) {
      case 'pensioner':
        this.sidebarVisible = width >= 1024;
        break;
      case 'admin':
      case 'employee':
      default:
        this.sidebarVisible = width >= 768;
    }
  }

  private initializeRoleBasedLayout(): void {
    const bodyClasses = this.getRoleBasedBodyClasses();
    document.body.className = '';
    document.body.classList.add(...bodyClasses);
    const roleConfig = this.roleService.getRoleConfig(this.currentUser.role);
    document.title = `${roleConfig.displayName} - Pension Management System`;
  }

  private setupResponsiveLayout(): void {
    window.addEventListener('resize', () => this.handleWindowResize());
  }

  private handleWindowResize(): void {
    this.configureSidebarForRole();
  }

  private getRoleBasedBodyClasses(): string[] {
    const classes: string[] = [
      'dashboard-layout',
      `role-${this.currentUser.role}`,
    ];
    if (this.roleService.canShowAdminPanel(this.currentUser.role))
      classes.push('has-admin-access');
    if (this.roleService.canManageUsers(this.currentUser.role))
      classes.push('can-manage-users');
    if (this.roleService.canViewReports(this.currentUser.role))
      classes.push('can-view-reports');
    return classes;
  }

  toggleSidebar(): void {
    this.sidebarVisible = !this.sidebarVisible;
  }

  getLayoutConfiguration(): any {
    const roleConfig = this.roleService.getRoleConfig(this.currentUser.role);
    return {
      showNotifications: roleConfig.showNotifications,
      showSearch: roleConfig.showSearch,
      showQuickActions: roleConfig.showQuickActions,
      sidebarCollapsible: this.isSidebarCollapsible(),
      maxWidth: this.getMaxLayoutWidth(),
    };
  }

  // RESTORED: This method is required by your template
  isSimplifiedLayout(): boolean {
    // Example logic: A pensioner might have a simpler, centered layout
    return this.currentUser.role === 'pensioner';
  }

  private isSidebarCollapsible(): boolean {
    return this.currentUser.role !== 'pensioner';
  }

  private getMaxLayoutWidth(): string {
    return this.isSimplifiedLayout() ? '1200px' : '100%';
  }

  getRoleBasedCSSVariables(): { [key: string]: string } {
    return {
      '--sidebar-width': this.getSidebarWidth(),
      '--content-padding': this.getContentPadding(),
      '--role-color': this.getRoleColor(),
      '--layout-max-width': this.getMaxLayoutWidth(),
    };
  }

  getSidebarWidth(): string {
    switch (this.currentUser.role) {
      case 'admin':
        return '280px';
      case 'pensioner':
        return '240px';
      default:
        return '260px';
    }
  }

  getContentPadding(): string {
    return this.isSimplifiedLayout() ? '1rem' : '0.75rem';
  }

  private getRoleColor(): string {
    switch (this.currentUser.role) {
      case 'admin':
        return '#dc3545';
      case 'employee':
        return '#28a745';
      case 'pensioner':
        return '#007bff';
      default:
        return '#6c757d';
    }
  }

  isAdmin = (): boolean => this.currentUser.role === 'admin';
  isEmployee = (): boolean => this.currentUser.role === 'employee';
  isPensioner = (): boolean => this.currentUser.role === 'pensioner';
  getRoleClass = (): string => `role-${this.currentUser.role}`;
}
