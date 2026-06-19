import base from "./baseRequest";
import type * as interfaces from "./interfaces/candidateInterfaces";
import type { GeneralResponse } from "./interfaces/generalResponseInterface";

const uploadResume = async (
  file: FormData,
): Promise<interfaces.SaveResumeResponse> => {
  const path = "/candidate/upload_resume";
  return await base.post(path, file);
};

const parseResume = async (
  data: interfaces.ParseResumeRequest,
): Promise<interfaces.ParseResumeResponse> => {
  const path = "/candidate/parse_resume";
  return await base.post(path, data);
};

const getParsedResume = async (
  resume_id: string,
): Promise<interfaces.GetParsedResumeResponse | GeneralResponse> => {
  const path = `/candidate/get_parsed_resume/${resume_id}`;
  return await base.get(path);
};

const organizeResume = async (
  data: interfaces.OrganizeResumeRequest,
): Promise<GeneralResponse> => {
  const path = "/candidate/organize_resume";
  return await base.post(path, data);
};

const getOrganizedResume = async (
  resume_id: string,
): Promise<interfaces.GetOrganizedResumeResponse | GeneralResponse> => {
  const path = `/candidate/get_organized_resume/${resume_id}`;
  return await base.get(path);
};

const createCandidate = async (
  data: interfaces.CreateCandidateRequest,
): Promise<interfaces.CreateCandidateResponse> => {
  const path = "/candidate/create_candidate";
  return await base.post(path, data);
};

const getCandidateList = async (
  page: number = 1,
  size: number = 10,
): Promise<interfaces.GetCandidateListResponse> => {
  const path = `/candidate/list?page=${page}&size=${size}`;
  return await base.get(path);
};

const handleApplicationWithAI = async (
  data: interfaces.HandleApplicationRequest,
): Promise<GeneralResponse> => {
  const path = "/candidate/handle_application_with_ai";
  return await base.post(path, data);
};

const getScore = async (
  candidate_id: string,
): Promise<interfaces.GetScoreResponse | GeneralResponse> => {
  const path = `/candidate/get_score/${candidate_id}`;
  return await base.get(path);
};

const getInterview = async (
  candidate_id: string,
): Promise<interfaces.GetInterviewResponse | GeneralResponse> => {
  const path = `/candidate/get_interview/${candidate_id}`;
  return await base.get(path);
};

const getResuemeList = async (
  page: number = 1,
  size: number = 10,
): Promise<interfaces.GetResumeListResponse> => {
  const path = `/candidate/resume_list?page=${page}&size=${size}`;
  return await base.get(path);
};

const setInterviewResult = async (
  data: interfaces.SetInterviewResultRequest,
): Promise<GeneralResponse> => {
  const path = "/candidate/set_interview_result";
  return await base.patch(path, data);
};

const updateCandidateStatus = async (
  data: interfaces.UpdateCandidateStatusRequest,
): Promise<GeneralResponse> => {
  const path = "/candidate/update_status";
  return await base.patch(path, data);
};

export default {
  updateCandidateStatus,
  setInterviewResult,
  getResuemeList,
  uploadResume,
  parseResume,
  getParsedResume,
  organizeResume,
  getOrganizedResume,
  createCandidate,
  getCandidateList,
  handleApplicationWithAI,
  getScore,
  getInterview,
};
