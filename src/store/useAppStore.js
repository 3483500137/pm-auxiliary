import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'

export const useAppStore = create((set, get) => ({
  // 当前模块
  currentModule: 'dashboard',
  
  // 需求管理
  requirements: [],
  addRequirement: (requirement) => set((state) => ({
    requirements: [...state.requirements, { ...requirement, id: uuidv4(), createdAt: new Date().toISOString() }]
  })),
  updateRequirement: (id, updates) => set((state) => ({
    requirements: state.requirements.map(req => req.id === id ? { ...req, ...updates } : req)
  })),
  deleteRequirement: (id) => set((state) => ({
    requirements: state.requirements.filter(req => req.id !== id)
  })),
  
  // 原型管理
  prototypes: [],
  addPrototype: (prototype) => set((state) => ({
    prototypes: [...state.prototypes, { ...prototype, id: uuidv4(), uploadedAt: new Date().toISOString() }]
  })),
  updatePrototype: (id, updates) => set((state) => ({
    prototypes: state.prototypes.map(proto => proto.id === id ? { ...proto, ...updates } : proto)
  })),
  deletePrototype: (id) => set((state) => ({
    prototypes: state.prototypes.filter(proto => proto.id !== id)
  })),
  
  // 项目排期
  projects: [],
  addProject: (project) => set((state) => ({
    projects: [...state.projects, { ...project, id: uuidv4(), createdAt: new Date().toISOString() }]
  })),
  updateProject: (id, updates) => set((state) => ({
    projects: state.projects.map(proj => proj.id === id ? { ...proj, ...updates } : proj)
  })),
  deleteProject: (id) => set((state) => ({
    projects: state.projects.filter(proj => proj.id !== id)
  })),
  
  // 数据分析
  analytics: {
    dau: 0,
    mau: 0,
    retention: 0,
    sessions: []
  },
  updateAnalytics: (analytics) => set({ analytics }),
  
  // 操作日志
  logs: [],
  addLog: (log) => set((state) => ({
    logs: [{ ...log, id: uuidv4(), timestamp: new Date().toISOString() }, ...state.logs].slice(0, 1000)
  })),
  
  // 备份数据
  backups: [],
  addBackup: (backup) => set((state) => ({
    backups: [{ ...backup, id: uuidv4(), createdAt: new Date().toISOString() }, ...state.backups]
  })),
  
  // 设置当前模块
  setCurrentModule: (module) => set({ currentModule: module }),
  
  // 导出数据
  exportData: () => {
    const state = get()
    return {
      requirements: state.requirements,
      prototypes: state.prototypes,
      projects: state.projects,
      analytics: state.analytics,
      exportedAt: new Date().toISOString()
    }
  },
  
  // 导入数据
  importData: (data) => set({
    requirements: data.requirements || [],
    prototypes: data.prototypes || [],
    projects: data.projects || [],
    analytics: data.analytics || { dau: 0, mau: 0, retention: 0, sessions: [] }
  })
}))
