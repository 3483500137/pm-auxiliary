import { useState } from 'react'
import { 
  SaveOutlined, 
  UploadOutlined, 
  DownloadOutlined,
  DeleteOutlined,
  ClockCircleOutlined,
  DatabaseOutlined,
  SettingOutlined,
  CheckCircleOutlined
} from '@ant-design/icons'
import { useAppStore } from '../store/useAppStore'

function Settings() {
  const backups = useAppStore(state => state.backups)
  const addBackup = useAppStore(state => state.addBackup)
  const logs = useAppStore(state => state.logs)
  const exportData = useAppStore(state => state.exportData)
  const importData = useAppStore(state => state.importData)
  const addLog = useAppStore(state => state.addLog)

  const [activeTab, setActiveTab] = useState('backup')
  const [settings, setSettings] = useState({
    autoBackup: true,
    backupFrequency: 'daily',
    logRetention: 90,
    tapdEnabled: false,
    tapdApiKey: '',
    mixpanelEnabled: false,
    mixpanelToken: '',
    notifications: true,
    darkMode: false
  })

  const handleBackup = () => {
    const data = exportData()
    const backup = {
      name: `备份_${new Date().toISOString().split('T')[0]}_${Date.now()}`,
      size: (JSON.stringify(data).length / 1024).toFixed(2) + ' KB',
      items: {
        requirements: data.requirements.length,
        prototypes: data.prototypes.length,
        projects: data.projects.length
      }
    }
    addBackup(backup)
    addLog({
      module: '系统设置',
      action: '创建数据备份',
      user: '产品经理'
    })
  }

  const handleExport = () => {
    const data = exportData()
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `pm_backup_${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
    addLog({
      module: '系统设置',
      action: '导出数据',
      user: '产品经理'
    })
  }

  const handleImport = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result)
        importData(data)
        addLog({
          module: '系统设置',
          action: '导入数据',
          user: '产品经理'
        })
        alert('数据导入成功！')
      } catch (error) {
        alert('数据导入失败：文件格式不正确')
      }
    }
    reader.readAsText(file)
  }

  const handleRestore = (backup) => {
    if (confirm(`确定要恢复到备份 "${backup.name}" 吗？当前数据将被覆盖。`)) {
      addLog({
        module: '系统设置',
        action: `恢复数据到备份：${backup.name}`,
        user: '产品经理'
      })
      alert('数据恢复功能演示 - 实际使用需要完整的备份数据')
    }
  }

  const handleDeleteBackup = (index) => {
    const newBackups = [...backups]
    newBackups.splice(index, 1)
    useAppStore.setState({ backups: newBackups })
    addLog({
      module: '系统设置',
      action: '删除备份',
      user: '产品经理'
    })
  }

  const handleSaveSettings = () => {
    addLog({
      module: '系统设置',
      action: '更新系统设置',
      user: '产品经理'
    })
    alert('设置已保存！')
  }

  const getLogIcon = (module) => {
    const colors = {
      '需求管理': '#667eea',
      '原型管理': '#4facfe',
      '项目排期': '#f093fb',
      '数据分析': '#fa709a',
      '系统设置': '#fee140'
    }
    return colors[module] || '#999'
  }

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>系统设置</h1>
        <p>管理系统配置、数据备份和操作日志</p>
      </div>

      <div className="settings-tabs">
        <button 
          className={`settings-tab ${activeTab === 'backup' ? 'active' : ''}`}
          onClick={() => setActiveTab('backup')}
        >
          <DatabaseOutlined /> 数据备份
        </button>
        <button 
          className={`settings-tab ${activeTab === 'logs' ? 'active' : ''}`}
          onClick={() => setActiveTab('logs')}
        >
          <ClockCircleOutlined /> 操作日志
        </button>
        <button 
          className={`settings-tab ${activeTab === 'integrations' ? 'active' : ''}`}
          onClick={() => setActiveTab('integrations')}
        >
          <SettingOutlined /> 集成设置
        </button>
      </div>

      {activeTab === 'backup' && (
        <div className="backup-section">
          <div className="backup-actions">
            <button className="btn btn-primary" onClick={handleBackup}>
              <SaveOutlined /> 立即备份
            </button>
            <button className="btn btn-default" onClick={handleExport}>
              <DownloadOutlined /> 导出数据
            </button>
            <label className="btn btn-default">
              <UploadOutlined /> 导入数据
              <input 
                type="file" 
                accept=".json" 
                onChange={handleImport} 
                style={{ display: 'none' }} 
              />
            </label>
          </div>

          <div className="backup-list">
            <h3>备份历史</h3>
            {backups.length === 0 ? (
              <div className="empty-state">
                <DatabaseOutlined style={{ fontSize: 48, color: '#ddd' }} />
                <p>暂无备份记录</p>
              </div>
            ) : (
              backups.map((backup, index) => (
                <div key={index} className="backup-item">
                  <div className="backup-info">
                    <div className="backup-icon">
                      <DatabaseOutlined />
                    </div>
                    <div className="backup-details">
                      <div className="backup-name">{backup.name}</div>
                      <div className="backup-meta">
                        大小：{backup.size} | 
                        需求：{backup.items?.requirements || 0} | 
                        原型：{backup.items?.prototypes || 0} | 
                        项目：{backup.items?.projects || 0}
                      </div>
                    </div>
                  </div>
                  <div className="backup-actions">
                    <button 
                      className="btn btn-sm btn-default"
                      onClick={() => handleRestore(backup)}
                    >
                      <UploadOutlined /> 恢复
                    </button>
                    <button 
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDeleteBackup(index)}
                    >
                      <DeleteOutlined /> 删除
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'logs' && (
        <div className="logs-section">
          <div className="logs-header">
            <h3>操作日志</h3>
            <div className="logs-actions">
              <span>保留天数：{settings.logRetention}天</span>
              <button className="btn btn-sm btn-default">
                <DownloadOutlined /> 导出日志
              </button>
            </div>
          </div>
          <div className="logs-list">
            {logs.length === 0 ? (
              <div className="empty-state">
                <ClockCircleOutlined style={{ fontSize: 48, color: '#ddd' }} />
                <p>暂无操作日志</p>
              </div>
            ) : (
              logs.map((log, index) => (
                <div key={index} className="log-entry">
                  <div className="log-time">
                    {new Date(log.timestamp).toLocaleString('zh-CN')}
                  </div>
                  <div className="log-user">{log.user}</div>
                  <div className="log-action">{log.action}</div>
                  <span 
                    className="log-module"
                    style={{ background: getLogIcon(log.module) + '20', color: getLogIcon(log.module) }}
                  >
                    {log.module}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'integrations' && (
        <div className="integrations-section">
          <div className="integration-card">
            <div className="integration-header">
              <div>
                <h3 className="integration-title">TAPD 集成</h3>
                <p className="integration-body">同步需求数据到 TAPD 平台，实现双向数据同步</p>
              </div>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={settings.tapdEnabled}
                  onChange={e => setSettings({ ...settings, tapdEnabled: e.target.checked })}
                />
                <span className={`slider ${settings.tapdEnabled ? 'on' : 'off'}`}></span>
              </label>
            </div>
            {settings.tapdEnabled && (
              <div className="integration-settings">
                <div className="form-group">
                  <label>API Key</label>
                  <input
                    type="text"
                    value={settings.tapdApiKey}
                    onChange={e => setSettings({ ...settings, tapdApiKey: e.target.value })}
                    placeholder="请输入 TAPD API Key"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="integration-card">
            <div className="integration-header">
              <div>
                <h3 className="integration-title">Mixpanel 集成</h3>
                <p className="integration-body">连接 Mixpanel 数据分析平台，实时监控用户行为</p>
              </div>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={settings.mixpanelEnabled}
                  onChange={e => setSettings({ ...settings, mixpanelEnabled: e.target.checked })}
                />
                <span className={`slider ${settings.mixpanelEnabled ? 'on' : 'off'}`}></span>
              </label>
            </div>
            {settings.mixpanelEnabled && (
              <div className="integration-settings">
                <div className="form-group">
                  <label>Project Token</label>
                  <input
                    type="text"
                    value={settings.mixpanelToken}
                    onChange={e => setSettings({ ...settings, mixpanelToken: e.target.value })}
                    placeholder="请输入 Mixpanel Project Token"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="integration-card">
            <div className="integration-header">
              <div>
                <h3 className="integration-title">自动备份</h3>
                <p className="integration-body">定期自动备份系统数据，防止数据丢失</p>
              </div>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={settings.autoBackup}
                  onChange={e => setSettings({ ...settings, autoBackup: e.target.checked })}
                />
                <span className={`slider ${settings.autoBackup ? 'on' : 'off'}`}></span>
              </label>
            </div>
            {settings.autoBackup && (
              <div className="integration-settings">
                <div className="form-group">
                  <label>备份频率</label>
                  <select
                    value={settings.backupFrequency}
                    onChange={e => setSettings({ ...settings, backupFrequency: e.target.value })}
                  >
                    <option value="hourly">每小时</option>
                    <option value="daily">每天</option>
                    <option value="weekly">每周</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          <div className="integration-card">
            <div className="integration-header">
              <div>
                <h3 className="integration-title">系统通知</h3>
                <p className="integration-body">接收系统更新和重要事件通知</p>
              </div>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={settings.notifications}
                  onChange={e => setSettings({ ...settings, notifications: e.target.checked })}
                />
                <span className={`slider ${settings.notifications ? 'on' : 'off'}`}></span>
              </label>
            </div>
          </div>

          <div className="save-section">
            <button className="btn btn-primary" onClick={handleSaveSettings}>
              <SaveOutlined /> 保存设置
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Settings
