import type { StaffMember } from "./staffInterfaces";
import type { Position } from "./positionInterfaces";

//////////////////////////////////// General ////////////////////////////////////
interface OrganizingResume {
  name: string;
  gender: string;
  birthday: string | null;
  email: string;
  tel: string | null;
  work_experience: Record<string, any>[] | null;
  project_experience: Record<string, any>[] | null;
  skills: Record<string, any>[] | null;
  self_evaluation: string | null;
  other_information: string | null;
  education_background: string;
}

interface FormOrganizedResume {
  name: string;
  gender: string;
  birthday: string | null;
  email: string;
  tel: string | null;
  work_experience: string[] | Record<string, any>[] | null;
  project_experience: string[] | Record<string, any>[] | null;
  skills: string[] | Record<string, any>[] | null;
  self_evaluation: string | Record<string, any>[] | null;
  other_information: string | Record<string, any>[] | null;
  education_background: string;
}

interface ScoringOutput {
  work_experience_score: number;
  technical_skills_score: number;
  soft_skills_score: number;
  education_background_score: number;
  project_experience_score: number;
  overall_score: number;
  summary: string;
  strengths: string;
  weaknesses: string;
}

//////////////////////////////////// Requests ////////////////////////////////////
interface ParseResumeRequest {
  resume_id: string;
}

interface CreateCandidateRequest {
  position_id: string;
  resume_id: string;
  resume_data: FormOrganizedResume;
}

interface OrganizeResumeRequest {
  raw_resume: string;
  resume_id: string;
}

interface HandleApplicationRequest {
  candidate_id: string;
}

interface SetInterviewResultRequest {
  candidate_id: string;
  interview_id: string;
  feedback: string;
  result: string;
}

interface UpdateCandidateStatusRequest {
  candidate_id: string;
  status: string;
}

//////////////////////////////////// Responses ////////////////////////////////////
interface SaveResumeResponse {
  id: string;
  uploader: StaffMember;
}

interface ParseResumeResponse {
  task_id: string;
}

interface GetResumeListResponse {
  resumes: SaveResumeResponse[] | null;
}

interface CreateCandidateResponse extends OrganizingResume {
  id: string;
  recruiter_id: string;
  position_id: string;
  position: Position;
  score: GetScoreResponse;
  status: string;
}

interface GetOrganizedResumeResponse extends OrganizingResume {}

interface GetCandidateListResponse {
  candidates: CreateCandidateResponse[] | null;
}

interface GetScoreResponse extends ScoringOutput {
  id: string;
}

interface GetInterviewResponse {
  id: string;
  scheduled_at: string;
  interviewer_id: string;
  feedback: string | null;
  result: string | null;
  interviewer: StaffMember;
}

interface GetParsedResumeResponse {
  task_id: string;
  resume_id: string;
  status: "pending" | "done" | "failed";
  result: string | null;
}

export type {
  UpdateCandidateStatusRequest,
  SetInterviewResultRequest,
  GetResumeListResponse,
  OrganizingResume,
  ParseResumeRequest,
  CreateCandidateRequest,
  OrganizeResumeRequest,
  HandleApplicationRequest,
  SaveResumeResponse,
  ParseResumeResponse,
  CreateCandidateResponse,
  GetOrganizedResumeResponse,
  GetCandidateListResponse,
  GetScoreResponse,
  GetInterviewResponse,
  GetParsedResumeResponse,
};
