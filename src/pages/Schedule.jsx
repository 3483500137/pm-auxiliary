import { useState } from 'react'
import { 
  PlusOutlined, 
  CalendarOutlined,
  DeleteOutlined,
  EditOutlined,
  CheckCircleOutlined
} from '@ant-design/icons'
import { useAppStore } from '../store/useAppStore'

function Schedule() {
  const projects = useAppStore(state => state.projects)
  const addProject = useAppStore(state => state.addProject)
  const updateProject = useAppStore(state => state.updateProject)
  const deleteProject = useAppStore(state => state.deleteProject)
  const addLog = useAppStore(state => state.addLog)

  const [showModal, setShowModal] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [viewMode, setViewMode] = useState('gantt')
  const [formData, setFormData] = useState({
    name: '',
    startDate: '',
    endDate: '',
    progress: 0,
    status: 'active',
    tasks: [],
    owner: ''
  })

  const handleSubmit = () => {
    if (editingProject) {
      updateProject(editingProject.id, formData)
      addLog({
        module: '项目排期',
        action: `更新项目：${formData.name}`,
        user: '产品经理'
      })
    } else {
      addProject(formData)
      addLog({
        module: '项目排期',
        action: `创建项目：${formData.name}`,
        user: '产品经理'
      })
    }
    setShowModal(false)
    setEditingProject(null)
    setFormData({
      name: '',
      startDate: '',
      endDate: '',
      progress: 0,
      status: 'active',
      tasks: [],
      owner: ''
    })
  }

  const handleEdit = (project) => {
    setEditingProject(project)
    setFormData(project)
    setShowModal(true)
  }

  const handleDelete = (id) => {
    deleteProject(id)
    addLog({
      module: '项目排期',
      action: '删除项目',
      user: '产品经理'
    })
  }

  const addTask = () => {
    setFormData({
      ...formData,
      tasks: [...(formData.tasks || []), { 
        id: Date.now(), 
        name: '新任务', 
        startDate: formData.startDate,
        endDate: formData.endDate,
        progress: 0,
        owner: ''
      }]
    })
  }

  const updateTask = (taskId, updates) => {
    setFormData({
      ...formData,
      tasks: formData.tasks.map(task => 
        task.id === taskId ? { ...task, ...updates } : task
      )
    })
  }

  const deleteTask = (taskId) => {
    setFormData({
      ...formData,
      tasks: formData.tasks.filter(task => task.id !== taskId)
    })
  }

  // 计算甘特图时间轴
  const getTimelineDays = () => {
    if (!projects.length) return []
    
    const dates = projects.flatMap(p => [
      new Date(p.startDate),
      new Date(p.endDate)
    ])
    const minDate = new Date(Math.min(...dates))
    const maxDate = new Date(Math.max(...dates))
    
    const days = []
    const current = new Date(minDate)
    while (current <= maxDate) {
      days.push(new Date(current))
      current.setDate(current.getDate() + 1)
    }
    return days
  }

  const getBarPosition = (startDate, endDate, totalDays) => {
    const start = new Date(startDate)
    const end = new Date(endDate)
    const projectStart = new Date(projects[0]?.startDate || start)
    const projectEnd = new Date(projects[projects.length - 1]?.endDate || end)
    
    const totalDuration = projectEnd - projectStart
    const startOffset = start - projectStart
    const duration = end - start
    
    const left = (startOffset / totalDuration) * 100
    const width = (duration / totalDuration) * 100
    
    return { left: `${left}%`, width: `${Math.max(width, 2)}%` }
  }

  const timelineDays = getTimelineDays()

  return (
    <div className="schedule-page">
      <div className="toolbar">
        <div className="toolbar-title">项目排期</div>
        <div className="toolbar-actions">
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <PlusOutlined /> 新建项目
          </button>
          <button className="btn btn-default" onClick={() => setViewMode('gantt')}>
            <CalendarOutlined /> 甘特图
          </button>
          <button className="btn btn-default" onClick={() => setViewMode('list')}>
            列表视图
          </button>
        </div>
      </div>

      {viewMode === 'gantt' ? (
        <div className="gantt-chart">
          <div className="gantt-header">
            <div className="gantt-task-name">项目名称</div>
            <div className="gantt-timeline">
              <div className="gantt-dates">
                {timelineDays.map((day, i) => (
                  <div key={i} className="gantt-date">
                    {day.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {projects.map(project => {
            const barStyle = projects.length > 0 ? getBarPosition(project.startDate, project.endDate, timelineDays.length) : {}
            return (
              <div key={project.id} className="gantt-row">
                <div className="gantt-task-name">
                  <div className="task-name">{project.name}</div>
                  <div className="task-owner">{project.owner}</div>
                </div>
                <div className="gantt-timeline">
                  <div 
                    className="gantt-bar"
                    style={barStyle}
                    title={`${project.name} - ${project.progress}%`}
                  >
                    {project.progress}%
                    {project.status === 'milestone' && (
                      <div className="milestone" />
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="project-list">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <div className="project-name">{project.name}</div>
                <div className="project-actions">
                  <button className="icon-btn" onClick={() => handleEdit(project)}>
                    <EditOutlined />
                  </button>
                  <button className="icon-btn" onClick={() => handleDelete(project.id)}>
                    <DeleteOutlined />
                  </button>
                </div>
              </div>
              <div className="project-body">
                <div className="project-info">
                  <span>负责人：{project.owner}</span>
                  <span>开始：{new Date(project.startDate).toLocaleDateString()}</span>
                  <span>结束：{new Date(project.endDate).toLocaleDateString()}</span>
                </div>
                <div className="project-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <span className="progress-text">{project.progress}%</span>
                </div>
                {project.tasks && project.tasks.length > 0 && (
                  <div className="project-tasks">
                    <div className="tasks-title">任务列表 ({project.tasks.length})</div>
                    {project.tasks.map(task => (
                      <div key={task.id} className="task-item">
                        <span className="task-item-name">{task.name}</span>
                        <span className="task-item-progress">{task.progress}%</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal modal-large" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingProject ? '编辑项目' : '新建项目'}</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>项目名称</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="请输入项目名称"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>开始日期</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={e => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>结束日期</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={e => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>负责人</label>
                  <input
                    type="text"
                    value={formData.owner}
                    onChange={e => setFormData({ ...formData, owner: e.target.value })}
                    placeholder="请输入负责人"
                  />
                </div>
                <div className="form-group">
                  <label>状态</label>
                  <select
                    value={formData.status}
                    onChange={e => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="active">进行中</option>
                    <option value="planning">计划中</option>
                    <option value="completed">已完成</option>
                    <option value="milestone">里程碑</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>整体进度：{formData.progress}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formData.progress}
                  onChange={e => setFormData({ ...formData, progress: parseInt(e.target.value) })}
                  className="progress-slider"
                />
              </div>

              <div className="tasks-section">
                <div className="section-header">
                  <h4>任务分解</h4>
                  <button className="btn btn-sm btn-default" onClick={addTask}>
                    <PlusOutlined /> 添加任务
                  </button>
                </div>
                {formData.tasks && formData.tasks.map(task => (
                  <div key={task.id} className="task-edit-item">
                    <div className="task-edit-row">
                      <input
                        type="text"
                        value={task.name}
                        onChange={e => updateTask(task.id, { name: e.target.value })}
                        placeholder="任务名称"
                        className="task-name-input"
                      />
                      <input
                        type="text"
                        value={task.owner}
                        onChange={e => updateTask(task.id, { owner: e.target.value })}
                        placeholder="负责人"
                        className="task-owner-input"
                      />
                      <button 
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteTask(task.id)}
                      >
                        <DeleteOutlined />
                      </button>
                    </div>
                    <div className="task-edit-row">
                      <input
                        type="date"
                        value={task.startDate}
                        onChange={e => updateTask(task.id, { startDate: e.target.value })}
                      />
                      <input
                        type="date"
                        value={task.endDate}
                        onChange={e => updateTask(task.id, { endDate: e.target.value })}
                      />
                      <div className="task-progress-edit">
                        <span>进度：{task.progress}%</span>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={task.progress}
                          onChange={e => updateTask(task.id, { progress: parseInt(e.target.value) })}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-default" onClick={() => setShowModal(false)}>取消</button>
              <button className="btn btn-primary" onClick={handleSubmit}>确定</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Schedule
