import base from "./baseRequest";
import type * as interfaces from "./interfaces/staffInterfaces";
import type { GeneralResponse } from "./interfaces/generalResponseInterface";

const login = async (
  data: interfaces.LoginRequest,
): Promise<interfaces.LoginResponse> => {
  const path = "/staff/login";
  return await base.post(path, data);
};

const sendInvitation = async (
  data: interfaces.InvitationRequest,
): Promise<GeneralResponse> => {
  const path = "/staff/send_invitation";
  return await base.post(path, data);
};

const register = async (
  data: interfaces.RegistrationRequest,
): Promise<interfaces.StaffMember> => {
  const path = "/staff/register";
  return await base.post(path, data);
};

const list = async (
  page: number = 1,
  size: number = 10,
): Promise<interfaces.StaffMemberListResponse> => {
  const path = `/staff/list?page=${page}&size=${size}`;
  return await base.get(path);
};

const updateUserStatus = async (
  data: interfaces.UpdateStaffMemberStatusRequest,
): Promise<interfaces.StatusUpdateResponse> => {
  const path = "/staff/update_user_status";
  return await base.patch(path, data);
};

const departmentList = async (): Promise<interfaces.DepartmentListResponse> => {
  const path = "/staff/department_list";
  return await base.get(path);
};

const dingtalkAuth = async (id: string): Promise<interfaces.DingTalkURLResponse> => {
  const path = `/staff/dingtalk_auth/${id}`;
  return await base.get(path);
};

const dingtalkAccountDetail =
  async (): Promise<interfaces.DingTalkAccountDetailResponse> => {
    const path = "/staff/dingtalk_account_detail";
    return await base.get(path);
  };

const assignRecruitmentManager = async (
  data: interfaces.AssignDepartmentsRequest,
): Promise<GeneralResponse> => {
  const path = "/staff/assign_recruitment_manager";
  return await base.patch(path, data);
};

export default {
  login,
  sendInvitation,
  dingtalkAccountDetail,
  register,
  list,
  updateUserStatus,
  departmentList,
  dingtalkAuth,
  assignRecruitmentManager,
};
