//////////////////////////////////// General ////////////////////////////////////

interface Department {
  id: string;
  name: string;
}

interface StaffMember {
  id: string;
  name: string;
  email: string;
  department: Department;
  status: string;
  is_superuser: boolean;
  is_hr: boolean;
  created_at: string;
}

interface DingTalkAccountDetail {
  nickname: string;
  union_id: string;
  open_id: string;
  tel: string;
  owner: StaffMember;
  id: string;
  created_at: string;
  updated_at: string;
}

//////////////////////////////////// Requests ////////////////////////////////////
interface LoginRequest {
  email: string;
  password: string;
}

interface InvitationRequest {
  email: string;
  department_id: string;
}

interface RegistrationRequest {
  email: string;
  invitation_code: string;
  name: string;
  password: string;
}

interface UpdateStaffMemberStatusRequest {
  staff_member_id: string;
  staff_member_status: string;
}

interface AssignDepartmentsRequest {
  staff_member_id: string;
  department_id: string;
}

//////////////////////////////////// Responses ////////////////////////////////////
interface LoginResponse {
  access_token: string;
  refresh_token: string;
  staff_member: StaffMember;
}

interface UpdateToken {
  access_token: string;
}

interface StaffMemberListResponse {
  staff_members: StaffMember[];
}

interface StatusUpdateResponse {
  staff_member_id: string;
  status: string;
}

interface DepartmentListResponse {
  departments: Department[];
}

interface DingTalkURLResponse {
  auth_url: string;
}

interface DingTalkAccountDetailResponse {
  account: DingTalkAccountDetail;
}

export type {
  Department,
  StaffMember,
  DingTalkAccountDetail,
  LoginRequest,
  InvitationRequest,
  RegistrationRequest,
  UpdateStaffMemberStatusRequest,
  AssignDepartmentsRequest,
  LoginResponse,
  UpdateToken,
  StaffMemberListResponse,
  StatusUpdateResponse,
  DepartmentListResponse,
  DingTalkURLResponse,
  DingTalkAccountDetailResponse,
};
