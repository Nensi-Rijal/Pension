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

export interface OfficeTypes{
id: number;
name: string;
description: string;
}

export interface DistrictList {
  code: string;
  name: string;
  id: number;
}

export interface officeData{
  officeTypeId: number,
  officeCode: string,
  officeNameNep: string;
    officeNameEng: string;
    districtCode:string;
    remarks: string;
    status: number
}