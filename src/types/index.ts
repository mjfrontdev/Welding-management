export type Role = 'employer' | 'contractor' | 'inspector'

export type ProjectStatus = 'draft' | 'active' | 'in_progress' | 'completed'

export type StageStatus = 'pending' | 'in_progress' | 'done' | 'approved' | 'rejected'

export type ReportStatus = 'pending' | 'approved' | 'rejected'

export interface ProjectStage {
  id: string
  title: string
  order: number
  status: StageStatus
  description?: string
  plannedStart?: string
  plannedEnd?: string
  responsible?: string
  expectedDurationDays?: number
  completedAt?: string
  contractorNote?: string
  inspectorNote?: string
}

export interface WeldReport {
  id: string
  projectId: string
  stageId: string
  description: string
  imageUrl?: string
  status: ReportStatus
  submittedAt: string
  inspectorNote?: string
  inspectedAt?: string
}

export interface Project {
  id: string
  title: string
  code: string
  type: 'welding' | 'gas' | 'industrial'
  status: ProjectStatus
  progress: number
  description?: string
  location?: string
  startDate?: string
  endDate?: string
  budgetAmount?: number
  budgetCurrency?: string
  contactName?: string
  contactPhone?: string
  contactEmail?: string
  stages: ProjectStage[]
  weldReports: WeldReport[]
  createdAt: string
  employerName: string
}

export interface UserSession {
  role: Role
  name: string
}
