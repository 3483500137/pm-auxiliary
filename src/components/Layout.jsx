import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { 
  DashboardOutlined, 
  FileTextOutlined, 
  ProjectOutlined, 
  ScheduleOutlined, 
  BarChartOutlined,
  SettingOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined
} from '@ant-design/icons'
import { useState } from 'react'
import { useAppStore } from '../store/useAppStore'
import './Layout.css'

function Layout() {
  const navigate = useNavigate()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const currentModule = useAppStore(state => state.currentModule)
  const setCurrentModule = useAppStore(state => state.setCurrentModule)

  const menuItems = [
    { key: 'dashboard', icon: <DashboardOutlined />, label: '工作台' },
    { key: 'requirements', icon: <FileTextOutlined />, label: '需求管理' },
    { key: 'prototypes', icon: <ProjectOutlined />, label: '原型管理' },
    { key: 'schedule', icon: <ScheduleOutlined />, label: '项目排期' },
    { key: 'analytics', icon: <BarChartOutlined />, label: '数据分析' },
    { key: 'settings', icon: <SettingOutlined />, label: '系统设置' }
  ]

  const handleMenuClick = (key) => {
    setCurrentModule(key)
    navigate(`/${key}`)
  }

  return (
    <div className="layout">
      <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
        <div className="logo">
          {!collapsed && <span>PM Auxiliary</span>}
        </div>
        <div className="menu">
          {menuItems.map(item => (
            <div
              key={item.key}
              className={`menu-item ${location.pathname.includes(item.key) ? 'active' : ''}`}
              onClick={() => handleMenuClick(item.key)}
            >
              <span className="menu-icon">{item.icon}</span>
              {!collapsed && <span className="menu-label">{item.label}</span>}
            </div>
          ))}
        </div>
      </div>
      <div className="main">
        <div className="header">
          <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </button>
          <div className="header-right">
            <span className="user-info">产品经理</span>
          </div>
        </div>
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Layout
