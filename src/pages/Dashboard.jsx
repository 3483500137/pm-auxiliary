import { 
  FileTextOutlined, 
  ProjectOutlined, 
  ScheduleOutlined, 
  BarChartOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

function Dashboard() {
  const navigate = useNavigate()
  const requirements = useAppStore(state => state.requirements)
  const projects = useAppStore(state => state.projects)
  const prototypes = useAppStore(state => state.prototypes)
  const analytics = useAppStore(state => state.analytics)

  const stats = {
    requirements: requirements.length,
    activeProjects: projects.filter(p => p.status === 'active').length,
    prototypes: prototypes.length,
    dau: analytics.dau || 12580,
    mau: analytics.mau || 45230,
    retention: analytics.retention || 68.5
  }

  const chartData = [
    { name: '周一', requirements: 12, tasks: 8 },
    { name: '周二', requirements: 19, tasks: 12 },
    { name: '周三', requirements: 15, tasks: 15 },
    { name: '周四', requirements: 22, tasks: 18 },
    { name: '周五', requirements: 28, tasks: 22 },
    { name: '周六', requirements: 18, tasks: 14 },
    { name: '周日', requirements: 14, tasks: 10 }
  ]

  const modules = [
    {
      key: 'requirements',
      icon: <FileTextOutlined />,
      iconClass: 'primary',
      title: '需求管理',
      description: '管理产品需求，支持 TAPD 集成和 Excel 导入导出',
      count: stats.requirements
    },
    {
      key: 'prototypes',
      icon: <ProjectOutlined />,
      iconClass: 'success',
      title: '原型管理',
      description: 'Axure 文件管理和代码版本控制',
      count: stats.prototypes
    },
    {
      key: 'schedule',
      icon: <ScheduleOutlined />,
      iconClass: 'warning',
      title: '项目排期',
      description: '任务分解、资源分配和进度跟踪',
      count: stats.activeProjects
    },
    {
      key: 'analytics',
      icon: <BarChartOutlined />,
      iconClass: 'danger',
      title: '数据分析',
      description: 'Mixpanel 集成和关键指标监控',
      count: `${stats.dau} DAU`
    }
  ]

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>工作台</h1>
        <p>欢迎使用产品管理工作流系统</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon primary">
            <FileTextOutlined />
          </div>
          <div className="stat-number">{stats.requirements}</div>
          <div className="stat-label">总需求数</div>
          <div className="stat-trend up">
            <ArrowUpOutlined /> 较上周 +12%
          </div>
        </div>

        <div className="stat-card secondary">
          <div className="stat-icon">
            <ProjectOutlined />
          </div>
          <div className="stat-number">{stats.activeProjects}</div>
          <div className="stat-label">进行中项目</div>
          <div className="stat-trend up">
            <ArrowUpOutlined /> 较上周 +5%
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">
            <ScheduleOutlined />
          </div>
          <div className="stat-number">{stats.prototypes}</div>
          <div className="stat-label">原型版本</div>
          <div className="stat-trend up">
            <ArrowUpOutlined /> 较上周 +8%
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">
            <BarChartOutlined />
          </div>
          <div className="stat-number">{stats.dau.toLocaleString()}</div>
          <div className="stat-label">日活跃用户</div>
          <div className="stat-trend down">
            <ArrowDownOutlined /> 较昨日 -2%
          </div>
        </div>
      </div>

      <div className="module-grid">
        {modules.map(module => (
          <div 
            key={module.key} 
            className="module-card"
            onClick={() => navigate(`/${module.key}`)}
          >
            <div className={`module-icon ${module.iconClass}`}>
              {module.icon}
            </div>
            <div className="module-title">{module.title}</div>
            <div className="module-description">{module.description}</div>
            <div className="module-count">{module.count}</div>
          </div>
        ))}
      </div>

      <div className="charts-section">
        <div className="chart-card">
          <h3>本周需求和任务趋势</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="requirements" fill="#667eea" name="需求数" />
              <Bar dataKey="tasks" fill="#f5576c" name="任务数" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>用户活跃度趋势</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="requirements" stroke="#667eea" strokeWidth={2} name="活跃用户" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
