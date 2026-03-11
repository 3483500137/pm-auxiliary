import { useState } from 'react'
import { 
  PlusOutlined, 
  UploadOutlined, 
  EyeOutlined,
  DeleteOutlined,
  VersionOutlined,
  FileTextOutlined,
  CodeOutlined
} from '@ant-design/icons'
import { useAppStore } from '../store/useAppStore'

function Prototypes() {
  const prototypes = useAppStore(state => state.prototypes)
  const addPrototype = useAppStore(state => state.addPrototype)
  const deletePrototype = useAppStore(state => state.deletePrototype)
  const addLog = useAppStore(state => state.addLog)

  const [showModal, setShowModal] = useState(false)
  const [previewFile, setPreviewFile] = useState(null)
  const [filterType, setFilterType] = useState('all')
  const [formData, setFormData] = useState({
    name: '',
    type: 'axure',
    version: '1.0.0',
    description: '',
    link: ''
  })

  const handleUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const fileType = file.name.endsWith('.rp') ? 'axure' : 
                     file.name.endsWith('.html') ? 'html' : 'code'

    addPrototype({
      name: file.name,
      type: fileType,
      version: formData.version || '1.0.0',
      description: formData.description || '',
      size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
      link: URL.createObjectURL(file)
    })

    addLog({
      module: '原型管理',
      action: `上传文件：${file.name}`,
      user: '产品经理'
    })

    setShowModal(false)
    setFormData({
      name: '',
      type: 'axure',
      version: '1.0.0',
      description: '',
      link: ''
    })
  }

  const handleDelete = (id) => {
    deletePrototype(id)
    addLog({
      module: '原型管理',
      action: '删除原型文件',
      user: '产品经理'
    })
  }

  const handlePreview = (proto) => {
    setPreviewFile(proto)
  }

  const filteredProtos = filterType === 'all'
    ? prototypes
    : prototypes.filter(p => p.type === filterType)

  const getTypeIcon = (type) => {
    if (type === 'axure') return <FileTextOutlined />
    if (type === 'html') return <EyeOutlined />
    return <CodeOutlined />
  }

  const getTypeClass = (type) => {
    if (type === 'axure') return 'axure'
    if (type === 'html') return 'design'
    return 'code'
  }

  const getTypeText = (type) => {
    const map = {
      axure: 'Axure',
      html: 'HTML 原型',
      code: '代码文件'
    }
    return map[type] || type
  }

  return (
    <div className="prototypes-page">
      <div className="toolbar">
        <div className="toolbar-title">原型管理</div>
        <div className="toolbar-actions">
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <PlusOutlined /> 上传文件
          </button>
          <button className="btn btn-default">
            <VersionOutlined /> 版本对比
          </button>
        </div>
      </div>

      <div className="filter-bar">
        <span className="filter-label">文件类型：</span>
        <button 
          className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
          onClick={() => setFilterType('all')}
        >
          全部
        </button>
        <button 
          className={`filter-btn ${filterType === 'axure' ? 'active' : ''}`}
          onClick={() => setFilterType('axure')}
        >
          Axure
        </button>
        <button 
          className={`filter-btn ${filterType === 'html' ? 'active' : ''}`}
          onClick={() => setFilterType('html')}
        >
          HTML 原型
        </button>
        <button 
          className={`filter-btn ${filterType === 'code' ? 'active' : ''}`}
          onClick={() => setFilterType('code')}
        >
          代码文件
        </button>
      </div>

      <div className="file-list">
        {filteredProtos.map(proto => (
          <div key={proto.id} className="file-item">
            <div className={`file-icon ${getTypeClass(proto.type)}`}>
              {getTypeIcon(proto.type)}
            </div>
            <div className="file-info">
              <div className="file-name">{proto.name}</div>
              <div className="file-meta">
                类型：{getTypeText(proto.type)} | 
                版本：{proto.version} | 
                大小：{proto.size || 'N/A'} | 
                上传时间：{new Date(proto.uploadedAt).toLocaleString()}
              </div>
              {proto.description && (
                <div className="file-description">{proto.description}</div>
              )}
            </div>
            <div className="file-actions">
              <button className="btn btn-sm btn-default" onClick={() => handlePreview(proto)}>
                <EyeOutlined /> 预览
              </button>
              <a 
                className="btn btn-sm btn-primary" 
                href={proto.link} 
                download={proto.name}
              >
                <UploadOutlined /> 下载
              </a>
              <button className="btn btn-sm btn-danger" onClick={() => handleDelete(proto.id)}>
                <DeleteOutlined /> 删除
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>上传原型文件</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>文件类型</label>
                <select
                  value={formData.type}
                  onChange={e => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="axure">Axure RP (.rp)</option>
                  <option value="html">HTML 原型 (.html)</option>
                  <option value="code">代码文件 (.zip/.tar)</option>
                </select>
              </div>
              <div className="form-group">
                <label>版本号</label>
                <input
                  type="text"
                  value={formData.version}
                  onChange={e => setFormData({ ...formData, version: e.target.value })}
                  placeholder="例如：1.0.0"
                />
              </div>
              <div className="form-group">
                <label>描述</label>
                <textarea
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="请输入文件描述"
                  rows={3}
                />
              </div>
              <div className="form-group">
                <label>选择文件</label>
                <input
                  type="file"
                  accept={formData.type === 'axure' ? '.rp' : formData.type === 'html' ? '.html' : '.zip,.tar'}
                  onChange={handleUpload}
                  className="file-input"
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-default" onClick={() => setShowModal(false)}>取消</button>
            </div>
          </div>
        </div>
      )}

      {previewFile && (
        <div className="modal-overlay" onClick={() => setPreviewFile(null)}>
          <div className="modal modal-large" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>预览：{previewFile.name}</h3>
              <button className="close-btn" onClick={() => setPreviewFile(null)}>×</button>
            </div>
            <div className="modal-body">
              {previewFile.type === 'html' ? (
                <iframe 
                  src={previewFile.link} 
                  width="100%" 
                  height="500px"
                  title="preview"
                />
              ) : (
                <div className="preview-placeholder">
                  <FileTextOutlined style={{ fontSize: 64, color: '#667eea' }} />
                  <p>该文件类型不支持在线预览，请下载后查看</p>
                  <p className="preview-hint">
                    Axure 文件建议使用 Axure RP 打开，代码文件请解压后查看
                  </p>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn btn-default" onClick={() => setPreviewFile(null)}>关闭</button>
              <a className="btn btn-primary" href={previewFile.link} download={previewFile.name}>
                <UploadOutlined /> 下载
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Prototypes
