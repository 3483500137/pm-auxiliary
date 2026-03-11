import { useState, useEffect } from 'react'
import { 
  SyncOutlined, 
  DashboardOutlined,
  UserOutlined,
  EyeOutlined,
  DownloadOutlined
} from '@ant-design/icons'
import { useAppStore } from '../store/useAppStore'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Sector } from 'recharts'

function Analytics() {
  const analytics = useAppStore(state => state.analytics)
  const updateAnalytics = useAppStore(state => state.updateAnalytics)
  const addLog = useAppStore(state => state.addLog)

  const [isConnected, setIsConnected] = useState(false)
  const [selectedReport, setSelectedReport] = useState('overview')
  const [dateRange, setDateRange] = useState('7d')

  const mockData = {
    overview: [
      { date: '2024-01-01', dau: 12580, mau: 45230, newUsers: 1250 },
      { date: '2024-01-02', dau: 13200, mau: 45890, newUsers: 1380 },
      { date: '2024-01-03', dau: 11800, mau: 46120, newUsers: 1150 },
      { date: '2024-01-04', dau: 14500, mau: 46780, newUsers: 1520 },
      { date: '2024-01-05', dau: 15200, mau: 47350, newUsers: 1680 },
      { date: '2024-01-06', dau: 13800, mau: 47820, newUsers: 1420 },
      { date: '2024-01-07', dau: 12900, mau: 48150, newUsers: 1350 }
    ],
    retention: [
      { day: '次日留存', value: 68.5, users: 32890 },
      { day: '7 日留存', value: 45.2, users: 21780 },
      { day: '14 日留存', value: 38.7, users: 18650 },
      { day: '30 日留存', value: 32.4, users: 15620 }
    ],
    features: [
      { name: '需求管理', value: 35, color: '#667eea' },
      { name: '原型管理', value: 25, color: '#4facfe' },
      { name: '项目排期', value: 20, color: '#f093fb' },
      { name: '数据分析', value: 15, color: '#fa709a' },
      { name: '系统设置', value: 5, color: '#fee140' }
    ]
  }

  const handleConnectMixpanel = () => {
    setIsConnected(!isConnected)
    if (!isConnected) {
      updateAnalytics({
        dau: 12580,
        mau: 48150,
        retention: 68.5,
        sessions: mockData.overview
      })
      addLog({
        module: '数据分析',
        action: '连接 Mixpanel 成功',
        user: '产品经理'
      })
    } else {
      addLog({
        module: '数据分析',
        action: '断开 Mixpanel 连接',
        user: '产品经理'
      })
    }
  }

  const handleExportReport = () => {
    addLog({
      module: '数据分析',
      action: `导出报表：${selectedReport}`,
      user: '产品经理'
    })
  }

  const metrics = [
    {
      title: '日活跃用户 (DAU)',
      value: analytics.dau.toLocaleString(),
      trend: '+12.5%',
      trendUp: true,
      icon: <UserOutlined />
    },
    {
      title: '月活跃用户 (MAU)',
      value: analytics.mau.toLocaleString(),
      trend: '+8.3%',
      trendUp: true,
      icon: <DashboardOutlined />
    },
    {
      title: '次日留存率',
      value: `${analytics.retention}%`,
      trend: '+2.1%',
      trendUp: true,
      icon: <EyeOutlined />
    },
    {
      title: '新增用户',
      value: '1,350',
      trend: '-5.2%',
      trendUp: false,
      icon: <UserOutlined />
    }
  ]

  return (
    <div className="analytics-page">
      <div className="toolbar">
        <div className="toolbar-title">数据分析</div>
        <div className="toolbar-actions">
          <select 
            className="date-range-select"
            value={dateRange}
            onChange={e => setDateRange(e.target.value)}
          >
            <option value="7d">最近 7 天</option>
            <option value="30d">最近 30 天</option>
            <option value="90d">最近 90 天</option>
          </select>
          <button 
            className={`btn ${isConnected ? 'btn-success' : 'btn-primary'}`}
            onClick={handleConnectMixpanel}
          >
            <SyncOutlined /> {isConnected ? '已连接 Mixpanel' : '连接 Mixpanel'}
          </button>
          <button className="btn btn-default" onClick={handleExportReport}>
            <DownloadOutlined /> 导出报表
          </button>
        </div>
      </div>

      {!isConnected ? (
        <div className="connect-prompt">
          <div className="prompt-card">
            <DashboardOutlined style={{ fontSize: 64, color: '#667eea', marginBottom: 24 }} />
            <h2>连接 Mixpanel 数据分析平台</h2>
            <p>连接后可实时同步用户行为数据，生成自定义报表和关键指标监控</p>
            <button className="btn btn-primary btn-large" onClick={handleConnectMixpanel}>
              <SyncOutlined /> 立即连接
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="metrics-grid">
            {metrics.map((metric, index) => (
              <div key={index} className="metric-card">
                <div className="metric-icon">{metric.icon}</div>
                <div className="metric-content">
                  <div className="metric-title">{metric.title}</div>
                  <div className="metric-value">{metric.value}</div>
                  <div className={`metric-trend ${metric.trendUp ? 'up' : 'down'}`}>
                    {metric.trendUp ? '↑' : '↓'} {metric.trend}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="reports-section">
            <div className="report-tabs">
              <button 
                className={`report-tab ${selectedReport === 'overview' ? 'active' : ''}`}
                onClick={() => setSelectedReport('overview')}
              >
                趋势分析
              </button>
              <button 
                className={`report-tab ${selectedReport === 'retention' ? 'active' : ''}`}
                onClick={() => setSelectedReport('retention')}
              >
                留存分析
              </button>
              <button 
                className={`report-tab ${selectedReport === 'features' ? 'active' : ''}`}
                onClick={() => setSelectedReport('features')}
              >
                功能使用
              </button>
            </div>

            <div className="report-content">
              {selectedReport === 'overview' && (
                <>
                  <div className="chart-card">
                    <h3>用户活跃度趋势</h3>
                    <ResponsiveContainer width="100%" height={350}>
                      <LineChart data={mockData.overview}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="dau" stroke="#667eea" strokeWidth={2} name="DAU" />
                        <Line type="monotone" dataKey="mau" stroke="#4facfe" strokeWidth={2} name="MAU" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="chart-card">
                    <h3>新增用户趋势</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={mockData.overview}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="newUsers" fill="#f093fb" name="新增用户" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </>
              )}

              {selectedReport === 'retention' && (
                <div className="chart-card">
                  <h3>用户留存分析</h3>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={mockData.retention} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="day" type="category" width={100} />
                      <Tooltip />
                      <Bar dataKey="value" fill="#667eea" name="留存率" />
                    </BarChart>
                  </ResponsiveContainer>
                  <div className="retention-details">
                    {mockData.retention.map((item, index) => (
                      <div key={index} className="retention-item">
                        <span className="retention-label">{item.day}</span>
                        <span className="retention-value">{item.value}%</span>
                        <span className="retention-users">{item.users.toLocaleString()} 用户</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedReport === 'features' && (
                <div className="chart-card">
                  <h3>功能模块使用情况</h3>
                  <ResponsiveContainer width="100%" height={400}>
                    <PieChart>
                      <Pie
                        data={mockData.features}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={150}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {mockData.features.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>

          <div className="custom-reports">
            <h3>自定义报表</h3>
            <div className="reports-list">
              <div className="report-item">
                <div className="report-info">
                  <div className="report-name">产品功能使用周报</div>
                  <div className="report-meta">更新时间：2024-01-07 23:59</div>
                </div>
                <button className="btn btn-sm btn-default">
                  <EyeOutlined /> 查看
                </button>
              </div>
              <div className="report-item">
                <div className="report-info">
                  <div className="report-name">用户行为分析月报</div>
                  <div className="report-meta">更新时间：2024-01-01 00:00</div>
                </div>
                <button className="btn btn-sm btn-default">
                  <EyeOutlined /> 查看
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Analytics
