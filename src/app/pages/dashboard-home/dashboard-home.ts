import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserInfo, UserRole } from '../../interfaces/user-roles.interface';
import { RoleService } from '../../services/role.service';
import { AuthService } from '../../services/auth.service';

// Interfaces
interface SummaryCard { title: string; description: string; button: string; bg: string; icon: string; roles: UserRole[]; }
interface Activity { date: string; type: string; user: string; amount: string; status: string; pensionId?: string; }
interface QuickStat { label: string; value: string; trend?: 'up' | 'down'; progress?: number; roles: UserRole[]; }

@Component({
  selector: 'app-dashboard-home',
  imports: [CommonModule],
  templateUrl: './dashboard-home.html',
  styleUrl: './dashboard-home.css'
})
export class DashboardHome implements OnInit {

  currentUser: UserInfo = {
    id: 'loading', name: 'Loading...', email: 'loading@pension.com', role: 'employee',
    permissions: [], department: 'Loading...', userId: 'loading', userType: 'employee'
  };

  constructor(
    private roleService: RoleService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.loadCurrentUser();
  }

  // --- NEW DATA LOADING LOGIC ---
  private loadCurrentUser(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.updateUserInfo(user);
    } else {
      this.authService.refreshCurrentUser().subscribe({
        next: (response) => this.updateUserInfo(response.success ? response.data : null),
        error: (err) => { console.error('Failed to load user for dashboard home', err); this.setDefaultUser(); }
      });
    }
  }

  private updateUserInfo(user: any): void {
    if (!user) {
      this.setDefaultUser();
      return;
    }
    const userRole = (user.role?.toLowerCase() || 'employee') as UserRole;
    this.currentUser = {
      id: user.id || user.userId || 'user', name: user.fullName || user.name || 'User', email: user.email || 'user@pension.com',
      role: userRole, permissions: this.roleService.getUserPermissions(userRole), department: user.department || 'General',
      userId: user.userId || user.id || 'user', userType: userRole
    };
    console.log('Dashboard Home initialized for user:', this.currentUser.name);
  }

  private setDefaultUser(): void {
    this.currentUser = {
      id: 'default', name: 'User', email: 'user@pension.com', role: 'employee',
      permissions: [], department: 'General', userId: 'default', userType: 'employee'
    };
  }

  // ===================================================================
  // DATA PROPERTIES (RESTORED & COMPLETE)
  // ===================================================================

  systemStats = { totalUsers: 1247, activeSessions: 89, systemUptime: '99.8%' };
  summaryCards: SummaryCard[] = [
    { title: 'Pensioner Management', description: 'Manage pensioner records & profiles', button: 'Manage', bg: 'bg-primary', icon: 'fa-users', roles: ['admin', 'employee'] },
    { title: 'Payment Processing', description: 'Process pension payments', button: 'Process', bg: 'bg-success', icon: 'fa-credit-card', roles: ['admin', 'employee'] },
    { title: 'Reports & Analytics', description: 'Generate comprehensive reports', button: 'Generate', bg: 'bg-info', icon: 'fa-chart-bar', roles: ['admin', 'employee'] },
    { title: 'Document Management', description: 'Manage pension documents', button: 'Manage', bg: 'bg-warning', icon: 'fa-file-alt', roles: ['admin', 'employee'] },
    { title: 'My Pension', description: 'View your pension details', button: 'View', bg: 'bg-primary', icon: 'fa-user', roles: ['pensioner'] },
    { title: 'Payment History', description: 'View payment history', button: 'View', bg: 'bg-success', icon: 'fa-history', roles: ['pensioner'] },
    { title: 'Documents', description: 'Access your documents', button: 'Access', bg: 'bg-info', icon: 'fa-folder', roles: ['pensioner'] },
    { title: 'Support', description: 'Get help and support', button: 'Contact', bg: 'bg-secondary', icon: 'fa-headset', roles: ['pensioner'] }
  ];
  recentActivities: Activity[] = [
    { date: '2025-07-08', type: 'Pension Payment Processed', user: 'Ram Bahadur Thapa', amount: 'Rs. 25,000', status: 'Completed', pensionId: 'PEN001234' },
    { date: '2025-07-08', type: 'New Pensioner Registration', user: 'Sita Devi Sharma', amount: 'Rs. 30,000', status: 'Pending', pensionId: 'PEN001235' },
    { date: '2025-07-07', type: 'Document Verification', user: 'Hari Prasad Oli', amount: 'Rs. 28,500', status: 'Completed', pensionId: 'PEN001236' },
  ];
  quickStats: QuickStat[] = [
    { label: 'Total Pensioners', value: '12,345', trend: 'up', progress: 85, roles: ['admin', 'employee'] },
    { label: 'Active Cases', value: '8,567', trend: 'up', progress: 70, roles: ['admin', 'employee'] },
    { label: 'Pending Approvals', value: '320', trend: 'down', progress: 25, roles: ['admin', 'employee'] },
    { label: 'Monthly Disbursement', value: 'Rs. 2.98 Cr', trend: 'up', progress: 90, roles: ['admin', 'employee'] },
    { label: 'My Pension Amount', value: 'Rs. 25,000', roles: ['pensioner'] },
    { label: 'Next Payment', value: 'August 1, 2025', roles: ['pensioner'] }
  ];
  financialData = { thisMonth: 29845670, lastMonth: 28234560, growth: 5.7 };
  pensionCategories = [
    { name: 'Government Employees', count: 5420, percentage: 44, color: 'bg-primary' },
    { name: 'Military Personnel', count: 3210, percentage: 26, color: 'bg-success' },
    { name: 'Teachers', count: 2890, percentage: 23, color: 'bg-info' }
  ];
  latestNews = [
    { category: 'Policy', title: 'New Pension Increment Policy 2025', summary: 'Government announces 8% increment in pension amounts effective from July 2025.', date: '2025-07-08' },
    { category: 'System', title: 'Online Verification System Launch', summary: 'New biometric verification system for pensioners launched nationwide.', date: '2025-07-07' },
  ];
  importantAlerts = [
    { type: 'alert-warning', title: 'System Maintenance', message: 'Scheduled maintenance on July 15, 2025 from 2:00 AM to 4:00 AM.', date: '2025-07-08' },
    { type: 'alert-info', title: 'Document Submission Deadline', message: 'Annual life certificate submission deadline: July 31, 2025.', date: '2025-07-07' }
  ];
  adminTools = [
    { name: 'User Management', icon: 'fa-users-cog', action: 'Manage' }, { name: 'System Settings', icon: 'fa-cogs', action: 'Configure' },
    { name: 'Database Backup', icon: 'fa-database', action: 'Backup' }, { name: 'Audit Logs', icon: 'fa-clipboard-list', action: 'View' },
  ];
  personalInfo = {
    pensionId: 'PEN001234', panNo: '123456789', bankAccount: 'XXXX-XXXX-5678', monthlyAmount: 25000,
    lastPayment: 'July 1, 2025', nextPayment: 'August 1, 2025',
    recentPayments: [ { date: '2025-07-01', amount: 25000, status: 'Paid' }, { date: '2025-06-01', amount: 25000, status: 'Paid' } ]
  };

  // ===================================================================
  // ROLE-BASED FILTERING & HELPER METHODS
  // ===================================================================

  private hasRoleAccess = (roles: UserRole[]): boolean => roles.includes(this.currentUser.role);
  getFilteredSummaryCards = (): SummaryCard[] => this.summaryCards.filter(c => this.hasRoleAccess(c.roles));
  getFilteredQuickStats = (): QuickStat[] => this.quickStats.filter(s => this.hasRoleAccess(s.roles));

  getFilteredActivities(): Activity[] {
    if (this.currentUser.role === 'admin') return this.recentActivities;
    if (this.currentUser.role === 'employee') return this.recentActivities.filter(a => a.type !== 'System Backup Completed');
    return this.recentActivities.filter(a => a.pensionId === this.personalInfo.pensionId);
  }

  canAccessAdminFeatures = (): boolean => this.roleService.canShowAdminPanel(this.currentUser.role);
  getRoleWelcomeMessage = (): string => `Welcome back, ${this.roleService.getRoleConfig(this.currentUser.role).displayName}`;
}