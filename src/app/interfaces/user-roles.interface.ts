// ===================================================================
// COMPREHENSIVE USER ROLES & PERMISSIONS SYSTEM
// ===================================================================

// --- Core User Types ---
export type UserRole = 
  // Current Active Roles
  | 'admin' 
  | 'employee' 
  | 'pensioner'
  
  // Future Administrative Roles (uncomment as needed)
  // | 'super_admin'           // Highest level system access
  // | 'system_admin'          // System configuration & maintenance
  // | 'security_admin'        // Security & audit management
  
  // Future Government/Official Roles
  // | 'section_officer'       // Section-level government officer
  // | 'deputy_section_officer' // Deputy section officer
  // | 'under_secretary'       // Under secretary level
  // | 'joint_secretary'       // Joint secretary level
  // | 'secretary'             // Secretary level
  
  // Future Validation & Processing Roles
  // | 'validator'             // Document & data validator
  // | 'checker'               // Data checker/verifier
  // | 'approver'              // Transaction approver
  // | 'supervisor'            // Department supervisor
  // | 'manager'               // Department manager
  // | 'director'              // Department director
  
  // Future Bank-Related Roles
  // | 'bank_admin'            // Bank administrator
  // | 'bank_manager'          // Bank branch manager
  // | 'bank_officer'          // Bank officer
  // | 'bank_cashier'          // Bank cashier
  // | 'bank_teller'           // Bank teller
  
  // Future Employee Hierarchy
  // | 'senior_employee'       // Senior employee
  // | 'junior_employee'       // Junior employee
  // | 'intern'                // Intern/trainee
  // | 'consultant'            // External consultant
  
  // Future Specialized Roles
  // | 'auditor'               // Internal/external auditor
  // | 'accountant'            // Financial accountant
  // | 'legal_advisor'         // Legal advisor
  // | 'data_analyst'          // Data analyst
  // | 'report_viewer'         // Read-only report access
  // | 'guest'                 // Limited guest access
  ;

// --- Permission Types ---
export type Permission = 
  // Basic CRUD Permissions
  | 'read' 
  | 'write' 
  | 'delete' 
  | 'update'
  
  // Administrative Permissions
  | 'manage_users' 
  | 'system_settings'
  | 'view_audit_logs'
  
  // Future Advanced Permissions (uncomment as needed)
  // | 'super_admin_access'    // Full system control
  // | 'security_management'   // Security settings
  // | 'backup_restore'        // Database backup/restore
  // | 'system_maintenance'    // System maintenance mode
  
  // Financial Permissions
  // | 'approve_payments'      // Approve pension payments
  // | 'process_payments'      // Process payments
  // | 'view_financial_reports' // Financial reporting
  // | 'manage_bank_accounts'  // Bank account management
  // | 'approve_large_amounts' // Approve high-value transactions
  
  // Document & Validation Permissions
  // | 'validate_documents'    // Document validation
  // | 'approve_applications'  // Application approval
  // | 'verify_identity'       // Identity verification
  // | 'upload_documents'      // Document upload
  // | 'download_documents'    // Document download
  
  // Reporting Permissions
  // | 'generate_reports'      // Generate custom reports
  // | 'export_data'           // Export system data
  // | 'view_analytics'        // Analytics dashboard
  // | 'schedule_reports'      // Schedule automated reports
  
  // User Management Permissions
  // | 'create_users'          // Create new users
  // | 'modify_user_roles'     // Change user roles
  // | 'deactivate_users'      // Deactivate user accounts
  // | 'reset_passwords'       // Reset user passwords
  
  // Pensioner Management Permissions
  // | 'register_pensioners'   // Register new pensioners
  // | 'modify_pension_data'   // Modify pension information
  // | 'calculate_pension'     // Pension calculations
  // | 'approve_pension_changes' // Approve pension modifications
  
  // System Monitoring Permissions
  // | 'view_system_health'    // System health monitoring
  // | 'manage_notifications'  // Notification management
  // | 'configure_workflows'   // Workflow configuration
  // | 'access_api_logs'       // API access logs
  ;

// --- Role Hierarchy Levels ---
export enum RoleLevel {
  // Current Levels
  ADMIN = 100,
  EMPLOYEE = 50,
  PENSIONER = 10,
  
  // Future Administrative Levels (uncomment as needed)
  // SUPER_ADMIN = 1000,
  // SYSTEM_ADMIN = 900,
  // SECURITY_ADMIN = 850,
  
  // Government Hierarchy Levels
  // SECRETARY = 800,
  // JOINT_SECRETARY = 750,
  // UNDER_SECRETARY = 700,
  // SECTION_OFFICER = 650,
  // DEPUTY_SECTION_OFFICER = 600,
  
  // Management Levels
  // DIRECTOR = 550,
  // MANAGER = 500,
  // SUPERVISOR = 450,
  // APPROVER = 400,
  
  // Processing Levels
  // VALIDATOR = 350,
  // CHECKER = 300,
  // SENIOR_EMPLOYEE = 250,
  // JUNIOR_EMPLOYEE = 200,
  
  // Bank Hierarchy
  // BANK_ADMIN = 180,
  // BANK_MANAGER = 160,
  // BANK_OFFICER = 140,
  // BANK_CASHIER = 120,
  // BANK_TELLER = 100,
  
  // Specialized Roles
  // AUDITOR = 80,
  // ACCOUNTANT = 70,
  // LEGAL_ADVISOR = 60,
  // DATA_ANALYST = 40,
  // CONSULTANT = 30,
  // INTERN = 20,
  // REPORT_VIEWER = 15,
  // GUEST = 5
}

// --- User Information Interface ---
export interface UserInfo {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  permissions: Permission[];
  department: string;
  userId: string;
  userType: UserRole; // Alias for role for backward compatibility
  
  // Future User Properties (uncomment as needed)
  // hierarchyLevel: RoleLevel;
  // reportingTo?: string;       // User ID of supervisor
  // managedUsers?: string[];    // Array of user IDs they manage
  // branch?: string;            // Bank branch or office branch
  // region?: string;            // Geographic region
  // clearanceLevel?: number;    // Security clearance level
  // temporaryRole?: UserRole;   // Temporary role assignment
  // roleExpiryDate?: Date;      // Role expiry for temporary assignments
  // lastLogin?: Date;           // Last login timestamp
  // accountStatus: 'active' | 'inactive' | 'suspended' | 'pending';
  // twoFactorEnabled: boolean;  // 2FA status
  // deviceTrust: boolean;       // Device trust status
  // profilePicture?: string;    // Profile image URL
  // phoneNumber?: string;       // Contact number
  // address?: string;           // Physical address
  // emergencyContact?: string;  // Emergency contact
}

// --- Role Configuration ---
export interface RoleConfig {
  role: UserRole;
  permissions: Permission[];
  level: RoleLevel;
  displayName: string;
  description: string;
  
  // Navigation & UI Config
  showNotifications: boolean;
  showSearch: boolean;
  showQuickActions: boolean;
  canViewAdminPanel: boolean;
  
  // Feature Access
  canManageUsers: boolean;
  canViewReports: boolean;
  canProcessPayments: boolean;
  canValidateDocuments: boolean;
  
  // Future Configuration Options (uncomment as needed)
  // maxTransactionAmount?: number;     // Maximum transaction they can approve
  // sessionTimeout?: number;           // Session timeout in minutes
  // requiresTwoFactor: boolean;        // Mandatory 2FA
  // allowedLoginHours?: string;        // Allowed login time window
  // maxSimultaneousSessions?: number;  // Max concurrent sessions
  // canDelegatePermissions: boolean;   // Can delegate permissions to others
  // canViewAuditLogs: boolean;         // Audit log access
  // canExportData: boolean;            // Data export permissions
  // workflowApprovalLevel?: number;    // Workflow approval level
  // restrictedFeatures?: string[];     // Features this role cannot access
  // allowedModules?: string[];         // Modules this role can access
}
