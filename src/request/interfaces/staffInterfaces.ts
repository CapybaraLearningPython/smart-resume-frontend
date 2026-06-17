//////////////////////////////////// General ////////////////////////////////////

interface DepartmentSchema {
  id: string;
  name: string;
}

interface StaffMember {
  id: string;
  name: string;
  email: string;
  department: DepartmentSchema;
  status: string;
  is_superuser: boolean;
  is_hr: boolean;
  created_at: string;
}

export type { StaffMember };
