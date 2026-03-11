import { useState } from 'react'
import { 
  PlusOutlined, 
  ImportOutlined, 
  ExportOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  SyncOutlined
} from '@ant-design/icons'
import { useAppStore } from '../store/useAppStore'
import * as XLSX from 'xlsx'

function Requirements() {
  const requirements = useAppStore(state => state.requirements)
  const addRequirement = useAppStore(state => state.addRequirement)
  const updateRequirement = useAppStore(state => state.updateRequirement)
  const deleteRequirement = useAppStore(state => state.deleteRequirement)
  const addLog = useAppStore(state => state.addLog)

  const [showModal, setShowModal] = useState(false)
  const [editingReq, setEditingReq] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'draft',
    module: '',
    version: '1.0.0'
  })

  const handleExport = () => {
    const data = requirements.map(req => ({
      '标题': req.title,
      '描述': req.description,
      '优先级': req.priority,
      '状态': req.status,
      '模块': req.module,
      '版本': req.version,
      '创建时间': new Date(req.createdAt).toLocaleDateString()
    }))

    const ws = XLSX.utils.json_to_sheet(data)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '需求列表')
    XLSX.writeFile(wb, `需求导出_${new Date().toISOString().split('T')[0]}.xlsx`)
    
    addLog({
      module: '需求管理',
      action: '导出需求列表',
      user: '产品经理'
    })
  }

  const handleImport = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const data = new Uint8Array(event.target.result)
      const workbook = XLSX.read(data, { type: 'array' })
      const sheet = workbook.Sheets[workbook.SheetNames[0]]
      const jsonData = XLSX.utils.sheet_to_json(sheet)

      jsonData.forEach(row => {
        addRequirement({
          title: row['标题'] || '未命名需求',
          description: row['描述'] || '',
          priority: row['优先级'] || 'medium',
          status: row['状态'] || 'draft',
          module: row['模块'] || '',
          version: row['版本'] || '1.0.0'
        })
      })

      addLog({
        module: '需求管理',
        action: `导入 ${jsonData.length} 条需求`,
        user: '产品经理'
      })
    }
    reader.readAsArrayBuffer(file)
  }

  const handleSubmit = () => {
    if (editingReq) {
      updateRequirement(editingReq.id, formData)
      addLog({
        module: '需求管理',
        action: `更新需求：${formData.title}`,
        user: '产品经理'
      })
    } else {
      addRequirement(formData)
      addLog({
        module: '需求管理',
        action: `创建需求：${formData.title}`,
        user: '产品经理'
      })
    }
    setShowModal(false)
    setEditingReq(null)
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      status: 'draft',
      module: '',
      version: '1.0.0'
    })
  }

  const handleEdit = (req) => {
    setEditingReq(req)
    setFormData(req)
    setShowModal(true)
  }

  const handleDelete = (id) => {
    deleteRequirement(id)
    addLog({
      module: '需求管理',
      action: '删除需求',
      user: '产品经理'
    })
  }

  const filteredReqs = filterStatus === 'all' 
    ? requirements 
    : requirements.filter(req => req.status === filterStatus)

  const getStatusClass = (status) => {
    const map = {
      draft: 'status-draft',
      review: 'status-review',
      approved: 'status-approved',
      dev: 'status-dev',
      done: 'status-done'
    }
    return map[status] || 'status-draft'
  }

  const getStatusText = (status) => {
    const map = {
      draft: '草稿',
      review: '评审中',
      approved: '已通过',
      dev: '开发中',
      done: '已完成'
    }
    return map[status] || '草稿'
  }

  const getPriorityText = (priority) => {
    const map = {
      high: '高',
      medium: '中',
      low: '低'
    }
    return map[priority] || '中'
  }

  return (
    <div className="requirements-page">
      <div className="toolbar">
        <div className="toolbar-title">需求管理</div>
        <div className="toolbar-actions">
          <button className="btn btn-default" onClick={() => setShowModal(true)}>
            <PlusOutlined /> 新建需求
          </button>
          <label className="btn btn-default">
            <ImportOutlined /> 导入 Excel
            <input type="file" accept=".xlsx,.xls" onChange={handleImport} style={{ display: 'none' }} />
          </label>
          <button className="btn btn-primary" onClick={handleExport}>
            <ExportOutlined /> 导出 Excel
          </button>
          <button className="btn btn-default">
            <SyncOutlined /> 同步 TAPD
          </button>
        </div>
      </div>

      <div className="filter-bar">
        <span className="filter-label">状态筛选：</span>
        <button 
          className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
          onClick={() => setFilterStatus('all')}
        >
          全部
        </button>
        <button 
          className={`filter-btn ${filterStatus === 'draft' ? 'active' : ''}`}
          onClick={() => setFilterStatus('draft')}
        >
          草稿
        </button>
        <button 
          className={`filter-btn ${filterStatus === 'review' ? 'active' : ''}`}
          onClick={() => setFilterStatus('review')}
        >
          评审中
        </button>
        <button 
          className={`filter-btn ${filterStatus === 'approved' ? 'active' : ''}`}
          onClick={() => setFilterStatus('approved')}
        >
          已通过
        </button>
        <button 
          className={`filter-btn ${filterStatus === 'dev' ? 'active' : ''}`}
          onClick={() => setFilterStatus('dev')}
        >
          开发中
        </button>
        <button 
          className={`filter-btn ${filterStatus === 'done' ? 'active' : ''}`}
          onClick={() => setFilterStatus('done')}
        >
          已完成
        </button>
      </div>

      <div className="requirements-list">
        {filteredReqs.map(req => (
          <div key={req.id} className="requirement-item">
            <div className="req-header">
              <div className="req-title">{req.title}</div>
              <div className="req-actions">
                <button className="icon-btn" onClick={() => handleEdit(req)}>
                  <EditOutlined />
                </button>
                <button className="icon-btn">
                  <EyeOutlined />
                </button>
                <button className="icon-btn" onClick={() => handleDelete(req.id)}>
                  <DeleteOutlined />
                </button>
              </div>
            </div>
            <div className="req-body">
              <div className="req-description">{req.description}</div>
              <div className="req-meta">
                <span className={`status-tag ${getStatusClass(req.status)}`}>
                  {getStatusText(req.status)}
                </span>
                <span className="priority-tag priority-{req.priority}">
                  优先级：{getPriorityText(req.priority)}
                </span>
                <span className="version-tag">版本：{req.version}</span>
                {req.module && <span className="module-tag">模块：{req.module}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingReq ? '编辑需求' : '新建需求'}</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>需求标题</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  placeholder="请输入需求标题"
                />
              </div>
              <div className="form-group">
                <label>需求描述</label>
                <textarea
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="请输入需求描述"
                  rows={4}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>优先级</label>
                  <select
                    value={formData.priority}
                    onChange={e => setFormData({ ...formData, priority: e.target.value })}
                  >
                    <option value="high">高</option>
                    <option value="medium">中</option>
                    <option value="low">低</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>状态</label>
                  <select
                    value={formData.status}
                    onChange={e => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="draft">草稿</option>
                    <option value="review">评审中</option>
                    <option value="approved">已通过</option>
                    <option value="dev">开发中</option>
                    <option value="done">已完成</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>所属模块</label>
                  <input
                    type="text"
                    value={formData.module}
                    onChange={e => setFormData({ ...formData, module: e.target.value })}
                    placeholder="请输入所属模块"
                  />
                </div>
                <div className="form-group">
                  <label>版本号</label>
                  <input
                    type="text"
                    value={formData.version}
                    onChange={e => setFormData({ ...formData, version: e.target.value })}
                    placeholder="请输入版本号"
                  />
                </div>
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

export default Requirements
