import { Component, EventEmitter, Output, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserInfo, UserRole } from '../../interfaces/user-roles.interface';
import { RoleService } from '../../services/role.service';
import { AuthService } from '../../services/auth.service';

// Interfaces
interface NavigationLink { label: string; route: string; icon: string; visible: boolean; roles: UserRole[]; }
interface NotificationItem { id: string; title: string; time: string; icon: string; type: 'info' | 'warning' | 'success' | 'error'; read: boolean; }
interface QuickAction { label: string; action: string; icon: string; roles: UserRole[]; }
interface UserMenuItem { label: string; action: string; icon: string; roles: UserRole[]; }
interface Language { code: string; name: string; flag: string; }

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './navbar.html',
})
export class Navbar implements OnInit {
  @Output() toggleSidebar = new EventEmitter();
  @ViewChild('searchInput') searchInput!: ElementRef;

  // --- STATE & CONFIG PROPERTIES (RESTORED & COMPLETE) ---
  showSearchOverlay = false;
  showNotificationsModal = false;
  showNotificationsDropdown = false;
  showProfileDropdown = false;
  showMobileMenu = false;
  isNavbarExpanded = false;
  currentTheme: 'light' | 'dark' = 'light';
  currentLanguage = 'en';
  searchTerm = '';

  appConfig = { appName: 'Pension Management' };
  searchConfig = { placeholder: 'Search pensioners, files, reports...' };
  userConfig = { showSearch: true, showNotifications: true, showQuickActions: true };
  
  // FIXED: Changed back to userInfo to match the template
  userInfo: UserInfo = {
    id: 'loading', name: 'Loading...', email: 'loading@pension.com', role: 'pensioner',
    permissions: [], department: 'General', userId: 'loading', userType: 'pensioner'
  };

  constructor(
    private router: Router,
    private roleService: RoleService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCurrentUser();
  }
  
  // --- NEW DATA LOADING LOGIC ---
  private loadCurrentUser(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.updateUserInfo(user);
      this.initializeNavForUser();
    } else {
      this.authService.refreshCurrentUser().subscribe({
        next: (response) => {
          this.updateUserInfo(response.success ? response.data : null);
          this.initializeNavForUser();
        },
        error: (err) => { console.error('Failed to load user for navbar', err); this.setDefaultUser(); this.initializeNavForUser(); }
      });
    }
  }

  private updateUserInfo(user: any): void {
    if (!user) { this.setDefaultUser(); return; }
    const userRole = (user.role?.toLowerCase() || 'employee') as UserRole;
    // FIXED: Populating the 'userInfo' property
    this.userInfo = {
      id: user.id || user.userId || 'user', name: user.fullName || user.name || 'User', email: user.email || 'user@pension.com',
      role: userRole, permissions: this.roleService.getUserPermissions(userRole), department: user.department || 'General',
      userId: user.userId || user.id || 'user', userType: userRole
    };
  }
  
  private setDefaultUser(): void {
    this.userInfo = {
      id: 'default', name: 'User', email: 'user@pension.com', role: 'employee',
      permissions: [], department: 'General', userId: 'default', userType: 'employee'
    };
  }

  private initializeNavForUser(): void {
    this.initializeUserConfig();
    this.filterNavigationLinks();
    this.loadUserTheme();
  }

  // --- DATA & CONFIG (RESTORED & COMPLETE) ---
  
  navigationLinks: NavigationLink[] = [
    { label: 'Dashboard', route: '/dashboard', icon: 'bi bi-speedometer2', visible: true, roles: ['admin', 'employee', 'pensioner'] },
    { label: 'Applications', route: '/applications', icon: 'bi bi-file-earmark-text', visible: true, roles: ['admin', 'employee', 'pensioner']},
    { label: 'Reports', route: '/reports', icon: 'bi bi-bar-chart', visible: true, roles: ['admin', 'employee'] }
  ];
  userMenuItems: UserMenuItem[] = [
    { label: 'My Profile', action: 'profile', icon: 'bi bi-person-circle', roles: ['admin', 'employee', 'pensioner'] },
    { label: 'Account Settings', action: 'settings', icon: 'bi bi-gear', roles: ['admin', 'employee', 'pensioner']},
    { label: 'Activity Log', action: 'activityLog', icon: 'bi bi-clock-history', roles: ['admin', 'employee']}
  ];
  quickActions: QuickAction[] = [
    { label: 'New Application', action: 'newApplication', icon: 'bi bi-plus-circle', roles: ['admin', 'employee']},
    { label: 'Generate Report', action: 'generateReport', icon: 'bi bi-file-earmark-bar-graph', roles: ['admin', 'employee']},
    { label: 'Add Pensioner', action: 'addPensioner', icon: 'bi bi-person-plus', roles: ['admin', 'employee']}
  ];
  availableLanguages: Language[] = [ { code: 'en', name: 'English', flag: '🇺🇸' }, { code: 'ne', name: 'नेपाली', flag: '🇳🇵' } ];
  notifications = {
    unreadCount: 3,
    recent: [
      { id: '1', title: 'New pension application #P2024-051 submitted.', time: '5m ago', icon: 'bi bi-file-earmark-plus text-success', type: 'info' as const, read: false },
      { id: '2', title: 'Document verification required for Ram Thapa.', time: '1h ago', icon: 'bi bi-exclamation-triangle-fill text-warning', type: 'warning' as const, read: false },
      { id: '3', title: 'Monthly report for April 2024 generated.', time: '4h ago', icon: 'bi bi-check-circle-fill text-info', type: 'success' as const, read: false },
    ]
  };

  // --- ROLE-BASED METHODS ---

  private initializeUserConfig(): void {
    const roleConfig = this.roleService.getRoleConfig(this.userInfo.role);
    this.userConfig = {
      showSearch: roleConfig.showSearch,
      showNotifications: roleConfig.showNotifications,
      showQuickActions: roleConfig.showQuickActions
    };
    const userType = this.userInfo.userType as 'admin' | 'pensioner';
    if (userType === 'admin') this.addAdminMenuItems();
    if (userType === 'pensioner') this.addPensionerMenuItems();
  }

  // FIXED: Method signature corrected
  private addAdminMenuItems(): void {
    this.userMenuItems.push({ label: 'Admin Panel', action: 'admin', icon: 'bi bi-shield-lock', roles: ['admin'] });
  }
  // FIXED: Method signature corrected
  private addPensionerMenuItems(): void {
    this.userMenuItems = [
      { label: 'My Profile', action: 'profile', icon: 'bi bi-person-circle', roles: ['pensioner'] },
      { label: 'My Pension', action: 'pension', icon: 'bi bi-wallet2', roles: ['pensioner'] }
    ];
  }

  private filterNavigationLinks(): void { this.navigationLinks = this.navigationLinks.filter(l => l.visible && this.hasRoleAccess(l.roles)); }
  private hasRoleAccess(roles: UserRole[]): boolean { return roles.includes(this.userInfo.role); }
  getFilteredQuickActions(): QuickAction[] { return this.quickActions.filter(a => this.hasRoleAccess(a.roles)); }
  getFilteredUserMenuItems(): UserMenuItem[] { return this.userMenuItems.filter(i => this.hasRoleAccess(i.roles)); }
  getUserRoleDisplayName(): string { return this.roleService.getRoleConfig(this.userInfo.role).displayName; }

  // --- UI, NAVIGATION, & ACTION HANDLERS (RESTORED & COMPLETE) ---

  toggleMobileMenu(): void { this.showMobileMenu = !this.showMobileMenu; this.closeOtherDropdowns('mobile'); }
  toggleNotificationsDropdown(): void { this.showNotificationsDropdown = !this.showNotificationsDropdown; this.closeOtherDropdowns('notifications'); }
  toggleProfileDropdown(): void { this.showProfileDropdown = !this.showProfileDropdown; this.closeOtherDropdowns('profile'); }
  
  private closeOtherDropdowns(current: string): void {
    if (current !== 'mobile') this.showMobileMenu = false;
    if (current !== 'notifications') this.showNotificationsDropdown = false;
    if (current !== 'profile') this.showProfileDropdown = false;
  };

  navigateToRoute(route: string, event: Event): void { event.preventDefault(); this.router.navigate([route]); this.closeOtherDropdowns(''); }
  navigateToHome(event: Event): void { this.navigateToRoute('/dashboard', event); }
  isActiveRoute(route: string): boolean { return this.router.url === route; }

  toggleSearch(): void { this.showSearchOverlay = !this.showSearchOverlay; }
  closeSearch(): void { this.showSearchOverlay = false; }
  onSearchOverlayClick(event: Event): void { if (event.target === event.currentTarget) this.closeSearch(); }
  performSearch(): void { if (this.searchTerm.trim()) { this.router.navigate(['/search'], { queryParams: { q: this.searchTerm } }); this.closeSearch(); } }

  getRecentNotifications(): NotificationItem[] { return this.notifications.recent.slice(0, 4); }
  markAsRead(notification: NotificationItem): void { if (!notification.read) { notification.read = true; this.notifications.unreadCount--; } this.closeOtherDropdowns(''); }
  openNotificationsModal(): void { this.showNotificationsModal = true; this.closeOtherDropdowns(''); }
  closeNotificationsModal(): void { this.showNotificationsModal = false; }

  performQuickAction(action: string): void { this.closeOtherDropdowns(''); this.router.navigate([`/quick/${action}`]); }
  handleUserMenuAction(action: string): void { this.closeOtherDropdowns(''); this.router.navigate([`/user/${action}`]); }

  changeLanguage(code: string): void { this.currentLanguage = code; this.closeOtherDropdowns(''); }
  toggleTheme(): void { this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light'; this.applyTheme(); }
  private loadUserTheme(): void { this.currentTheme = (localStorage.getItem('theme') as 'light' | 'dark') || 'light'; this.applyTheme(); }
  private applyTheme(): void { document.documentElement.setAttribute('data-bs-theme', this.currentTheme); }
  toggleFullscreen(): void { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
  
  // FIXED: Method signature corrected
  logout(): void {
    this.authService.logout();
  }
}