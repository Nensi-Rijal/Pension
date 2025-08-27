import { Injectable } from '@angular/core';
import { UserRole, Permission, RoleLevel, RoleConfig, UserInfo } from '../interfaces/user-roles.interface';

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  
  // ===================================================================
  // ROLE CONFIGURATIONS - Easily expandable
  // ===================================================================
  
  private roleConfigurations: Record<UserRole, RoleConfig> = {
    // --- Current Active Roles ---
    admin: {
      role: 'admin',
      permissions: ['read', 'write', 'delete', 'update', 'manage_users', 'system_settings', 'view_audit_logs'],
      level: RoleLevel.ADMIN,
      displayName: 'System Administrator',
      description: 'Full system access and user management',
      showNotifications: true,
      showSearch: true,
      showQuickActions: true,
      canViewAdminPanel: true,
      canManageUsers: true,
      canViewReports: true,
      canProcessPayments: true,
      canValidateDocuments: true
    },
    
    employee: {
      role: 'employee',
      permissions: ['read', 'write', 'update'],
      level: RoleLevel.EMPLOYEE,
      displayName: 'Employee',
      description: 'Standard employee with operational access',
      showNotifications: true,
      showSearch: true,
      showQuickActions: true,
      canViewAdminPanel: false,
      canManageUsers: false,
      canViewReports: true,
      canProcessPayments: true,
      canValidateDocuments: true
    },
    
    pensioner: {
      role: 'pensioner',
      permissions: ['read'],
      level: RoleLevel.PENSIONER,
      displayName: 'Pensioner',
      description: 'Pensioner with view-only access to personal data',
      showNotifications: true,
      showSearch: false,
      showQuickActions: false,
      canViewAdminPanel: false,
      canManageUsers: false,
      canViewReports: false,
      canProcessPayments: false,
      canValidateDocuments: false
    }
    
    // Future Role Configurations (uncomment and configure as needed)
    /*
    super_admin: {
      role: 'super_admin',
      permissions: ['read', 'write', 'delete', 'update', 'manage_users', 'system_settings', 'view_audit_logs', 'super_admin_access', 'security_management', 'backup_restore'],
      level: RoleLevel.SUPER_ADMIN,
      displayName: 'Super Administrator',
      description: 'Highest level system access with all permissions',
      showNotifications: true,
      showSearch: true,
      showQuickActions: true,
      canViewAdminPanel: true,
      canManageUsers: true,
      canViewReports: true,
      canProcessPayments: true,
      canValidateDocuments: true
    },
    
    section_officer: {
      role: 'section_officer',
      permissions: ['read', 'write', 'update', 'approve_applications', 'validate_documents', 'generate_reports'],
      level: RoleLevel.SECTION_OFFICER,
      displayName: 'Section Officer',
      description: 'Government section officer with approval authority',
      showNotifications: true,
      showSearch: true,
      showQuickActions: true,
      canViewAdminPanel: false,
      canManageUsers: false,
      canViewReports: true,
      canProcessPayments: false,
      canValidateDocuments: true
    },
    
    validator: {
      role: 'validator',
      permissions: ['read', 'write', 'validate_documents', 'verify_identity', 'upload_documents'],
      level: RoleLevel.VALIDATOR,
      displayName: 'Document Validator',
      description: 'Validates documents and verifies identity',
      showNotifications: true,
      showSearch: true,
      showQuickActions: true,
      canViewAdminPanel: false,
      canManageUsers: false,
      canViewReports: false,
      canProcessPayments: false,
      canValidateDocuments: true
    },
    
    checker: {
      role: 'checker',
      permissions: ['read', 'write', 'verify_identity', 'validate_documents'],
      level: RoleLevel.CHECKER,
      displayName: 'Data Checker',
      description: 'Checks and verifies data accuracy',
      showNotifications: true,
      showSearch: true,
      showQuickActions: false,
      canViewAdminPanel: false,
      canManageUsers: false,
      canViewReports: false,
      canProcessPayments: false,
      canValidateDocuments: true
    },
    
    bank_admin: {
      role: 'bank_admin',
      permissions: ['read', 'write', 'update', 'manage_bank_accounts', 'process_payments', 'approve_payments'],
      level: RoleLevel.BANK_ADMIN,
      displayName: 'Bank Administrator',
      description: 'Bank administrator with payment processing authority',
      showNotifications: true,
      showSearch: true,
      showQuickActions: true,
      canViewAdminPanel: false,
      canManageUsers: false,
      canViewReports: true,
      canProcessPayments: true,
      canValidateDocuments: false
    },
    
    bank_officer: {
      role: 'bank_officer',
      permissions: ['read', 'write', 'process_payments', 'manage_bank_accounts'],
      level: RoleLevel.BANK_OFFICER,
      displayName: 'Bank Officer',
      description: 'Bank officer with payment processing capabilities',
      showNotifications: true,
      showSearch: true,
      showQuickActions: true,
      canViewAdminPanel: false,
      canManageUsers: false,
      canViewReports: false,
      canProcessPayments: true,
      canValidateDocuments: false
    },
    
    senior_employee: {
      role: 'senior_employee',
      permissions: ['read', 'write', 'update', 'validate_documents', 'generate_reports'],
      level: RoleLevel.SENIOR_EMPLOYEE,
      displayName: 'Senior Employee',
      description: 'Senior employee with enhanced permissions',
      showNotifications: true,
      showSearch: true,
      showQuickActions: true,
      canViewAdminPanel: false,
      canManageUsers: false,
      canViewReports: true,
      canProcessPayments: true,
      canValidateDocuments: true
    },
    
    manager: {
      role: 'manager',
      permissions: ['read', 'write', 'update', 'manage_users', 'approve_applications', 'generate_reports', 'approve_payments'],
      level: RoleLevel.MANAGER,
      displayName: 'Department Manager',
      description: 'Department manager with team management authority',
      showNotifications: true,
      showSearch: true,
      showQuickActions: true,
      canViewAdminPanel: false,
      canManageUsers: true,
      canViewReports: true,
      canProcessPayments: true,
      canValidateDocuments: true
    },
    
    auditor: {
      role: 'auditor',
      permissions: ['read', 'view_audit_logs', 'generate_reports', 'export_data'],
      level: RoleLevel.AUDITOR,
      displayName: 'System Auditor',
      description: 'Auditor with read-only access and audit capabilities',
      showNotifications: true,
      showSearch: true,
      showQuickActions: false,
      canViewAdminPanel: false,
      canManageUsers: false,
      canViewReports: true,
      canProcessPayments: false,
      canValidateDocuments: false
    },
    
    report_viewer: {
      role: 'report_viewer',
      permissions: ['read', 'view_financial_reports', 'export_data'],
      level: RoleLevel.REPORT_VIEWER,
      displayName: 'Report Viewer',
      description: 'Read-only access to reports and analytics',
      showNotifications: false,
      showSearch: true,
      showQuickActions: false,
      canViewAdminPanel: false,
      canManageUsers: false,
      canViewReports: true,
      canProcessPayments: false,
      canValidateDocuments: false
    }
    */
  };

  // ===================================================================
  // ROLE MANAGEMENT METHODS
  // ===================================================================

  getRoleConfig(role: UserRole): RoleConfig {
    return this.roleConfigurations[role];
  }

  getUserPermissions(role: UserRole): Permission[] {
    return this.getRoleConfig(role).permissions;
  }

  hasPermission(userRole: UserRole, permission: Permission): boolean {
    const config = this.getRoleConfig(userRole);
    return config.permissions.includes(permission);
  }

  hasAnyPermission(userRole: UserRole, permissions: Permission[]): boolean {
    return permissions.some(permission => this.hasPermission(userRole, permission));
  }

  hasAllPermissions(userRole: UserRole, permissions: Permission[]): boolean {
    return permissions.every(permission => this.hasPermission(userRole, permission));
  }

  getRoleLevel(role: UserRole): RoleLevel {
    return this.getRoleConfig(role).level;
  }

  isHigherRole(role1: UserRole, role2: UserRole): boolean {
    return this.getRoleLevel(role1) > this.getRoleLevel(role2);
  }

  canUserAccessRole(userRole: UserRole, targetRole: UserRole): boolean {
    return this.getRoleLevel(userRole) >= this.getRoleLevel(targetRole);
  }

  // Navigation & UI Helpers
  canShowAdminPanel(role: UserRole): boolean {
    return this.getRoleConfig(role).canViewAdminPanel;
  }

  canManageUsers(role: UserRole): boolean {
    return this.getRoleConfig(role).canManageUsers;
  }

  canViewReports(role: UserRole): boolean {
    return this.getRoleConfig(role).canViewReports;
  }

  canProcessPayments(role: UserRole): boolean {
    return this.getRoleConfig(role).canProcessPayments;
  }

  canValidateDocuments(role: UserRole): boolean {
    return this.getRoleConfig(role).canValidateDocuments;
  }

  // Get all available roles for dropdowns/selection
  getAllRoles(): UserRole[] {
    return Object.keys(this.roleConfigurations) as UserRole[];
  }

  // Get roles that a user can assign to others (based on hierarchy)
  getAssignableRoles(userRole: UserRole): UserRole[] {
    const userLevel = this.getRoleLevel(userRole);
    return this.getAllRoles().filter(role => 
      this.getRoleLevel(role) < userLevel
    );
  }

  // Future methods for advanced role management (uncomment as needed)
  /*
  // Temporary role assignment
  assignTemporaryRole(userId: string, role: UserRole, expiryDate: Date): void {
    // Implementation for temporary role assignment
  }

  // Role hierarchy validation
  validateRoleHierarchy(supervisorRole: UserRole, subordinateRole: UserRole): boolean {
    return this.getRoleLevel(supervisorRole) > this.getRoleLevel(subordinateRole);
  }

  // Get role-based menu items
  getRoleBasedMenuItems(role: UserRole): any[] {
    // Return menu items based on role
  }

  // Check workflow approval authority
  canApproveWorkflow(userRole: UserRole, workflowLevel: number): boolean {
    const config = this.getRoleConfig(userRole);
    return config.workflowApprovalLevel >= workflowLevel;
  }

  // Role delegation
  canDelegateRole(fromRole: UserRole, toRole: UserRole): boolean {
    // Check if role delegation is allowed
  }
  */
}
