export interface LoginRequest {
  username: string;
  password: string;
  roleId: number;
  deviceFingerprint?: string;
  deviceName?: string;
  browserInfo?: string;
  ipAddress?: string;
}

export interface LoginUserRoleRequest {
  username: string;
  password: string;
}

export interface LoginResponseData {
  accessToken?: string;
  message: string;
  refreshToken?: string;
  newDevice?: boolean;
}

export interface Role  {
  id: number;
  roleNameEng: string;
  roleNameNep: string;
}

export interface OtpVerificationRequest {
  otpCode: string;
  username: string;
  deviceFingerprint?: string;
  roleId: number
}