import type { Department } from "./staffInterfaces";
//////////////////////////////////// General ////////////////////////////////////

interface Position {
  id: string | null;
  recruiter_id: string | null;
  department_id: string;
  title: string;
  description: string;
  requirements: string;
  salary_min: number;
  salary_max: number;
  required_education: string;
  years_of_working: number;
  department: Department;
}

//////////////////////////////////// Requests ////////////////////////////////////
interface CreatePositionRequest {
  position: Partial<Position>;
}

//////////////////////////////////// Responses ////////////////////////////////////
interface CreatePositionResponse {
  position: Position;
}

export type { Position, CreatePositionRequest, CreatePositionResponse };
