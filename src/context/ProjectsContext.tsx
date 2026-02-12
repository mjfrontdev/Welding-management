import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { mockProjects } from '@/data/mock'
import type { Project, ProjectStage, ProjectStatus, ReportStatus } from '@/types'

interface ProjectsContextType {
  projects: Project[]
  addProject: (payload: {
    title: string
    code: string
    type: Project['type']
    status: ProjectStatus
    description?: string
    location?: string
    startDate?: string
    endDate?: string
    budgetAmount?: number
    budgetCurrency?: string
    contactName?: string
    contactPhone?: string
    contactEmail?: string
    employerName?: string
    stages?: ProjectStage[]
  }) => void
  addWeldReport: (projectId: string, stageId: string, description: string) => void
  updateReportStatus: (projectId: string, reportId: string, status: ReportStatus, inspectorNote?: string) => void
  updateProjectStages: (projectId: string, stages: ProjectStage[]) => void
  updateProjectDetails: (projectId: string, updates: Partial<Project>) => void
  getProjectById: (id: string) => Project | undefined
}

const ProjectsContext = createContext<ProjectsContextType | null>(null)

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(mockProjects)

  const addProject = useCallback((payload: {
    title: string
    code: string
    type: Project['type']
    status: ProjectStatus
    description?: string
    location?: string
    startDate?: string
    endDate?: string
    budgetAmount?: number
    budgetCurrency?: string
    contactName?: string
    contactPhone?: string
    contactEmail?: string
    employerName?: string
    stages?: ProjectStage[]
  }) => {
    const stages: ProjectStage[] = payload.stages?.length
      ? payload.stages
      : [
          { id: `s-${generateId()}`, title: 'مرحله ۱', order: 1, status: 'pending' as const },
          { id: `s-${generateId()}`, title: 'مرحله ۲', order: 2, status: 'pending' as const },
          { id: `s-${generateId()}`, title: 'مرحله ۳', order: 3, status: 'pending' as const },
        ]
    const newProject: Project = {
      id: generateId(),
      title: payload.title.trim(),
      code: payload.code.trim() || `PRJ-${Date.now().toString(36).toUpperCase()}`,
      type: payload.type,
      status: payload.status,
      progress: 0,
      description: payload.description,
      location: payload.location,
      startDate: payload.startDate,
      endDate: payload.endDate,
      budgetAmount: payload.budgetAmount,
      budgetCurrency: payload.budgetCurrency,
      contactName: payload.contactName,
      contactPhone: payload.contactPhone,
      contactEmail: payload.contactEmail,
      employerName: payload.employerName ?? 'کارفرما',
      createdAt: new Date().toLocaleDateString('fa-IR'),
      stages,
      weldReports: [],
    }
    setProjects((prev) => [newProject, ...prev])
  }, [])

  const addWeldReport = useCallback((projectId: string, stageId: string, description: string) => {
    const newReport = {
      id: `r-${generateId()}`,
      projectId,
      stageId,
      description,
      status: 'pending' as const,
      submittedAt: new Date().toLocaleDateString('fa-IR'),
    }
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, weldReports: [...p.weldReports, newReport] }
          : p
      )
    )
  }, [])

  const updateReportStatus = useCallback(
    (projectId: string, reportId: string, status: ReportStatus, inspectorNote?: string) => {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === projectId
            ? {
                ...p,
                weldReports: p.weldReports.map((r) =>
                  r.id === reportId
                    ? { ...r, status, inspectorNote, inspectedAt: new Date().toLocaleDateString('fa-IR') }
                    : r
                ),
              }
            : p
        )
      )
    },
    []
  )

  const updateProjectStages = useCallback((projectId: string, stages: ProjectStage[]) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, stages } : p))
    )
  }, [])

  const updateProjectDetails = useCallback((projectId: string, updates: Partial<Project>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, ...updates } : p))
    )
  }, [])

  const getProjectById = useCallback(
    (id: string) => projects.find((p) => p.id === id),
    [projects]
  )

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        addProject,
        addWeldReport,
        updateReportStatus,
        updateProjectStages,
        updateProjectDetails,
        getProjectById,
      }}
    >
      {children}
    </ProjectsContext.Provider>
  )
}

export function useProjects() {
  const ctx = useContext(ProjectsContext)
  if (!ctx) throw new Error('useProjects must be used within ProjectsProvider')
  return ctx
}
