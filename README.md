# 产品管理工作流应用 - PM Auxiliary

一个专为 B 端产品经理设计的综合工作流管理网页应用，整合需求管理、原型管理、项目排期和数据分析功能。

## 🚀 快速部署到 Vercel

### 方法一：一键部署（推荐）

1. 点击 [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/pm-auxiliary)
2. 连接你的 GitHub 账户
3. 选择此项目仓库
4. 点击 "Deploy"

### 方法二：手动部署

```bash
# 1. 安装 Vercel CLI
npm install -g vercel

# 2. 登录 Vercel
vercel login

# 3. 部署项目
vercel

# 4. 生产环境部署
vercel --prod
```

## 功能特性

### 1. 需求管理
- ✅ 支持与 TAPD 系统集成
- ✅ 导入/导出 Excel 格式的需求文档
- ✅ 需求的创建、跟踪、评审和版本管理
- ✅ 需求状态管理（草稿、评审中、已通过、开发中、已完成）
- ✅ 优先级管理（高、中、低）

### 2. 原型管理
- ✅ 与 Axure 文件的无缝对接
- ✅ 前端代码文件的上传、预览和版本控制
- ✅ 支持多种文件类型（.rp, .html, .zip）
- ✅ 文件版本管理
- ✅ 在线预览功能

### 3. 项目排期
- ✅ 任务分解和资源分配
- ✅ 进度跟踪和里程碑管理
- ✅ 甘特图可视化展示
- ✅ 列表视图切换
- ✅ 项目进度百分比管理

### 4. 数据分析
- ✅ Mixpanel 平台集成
- ✅ 数据实时同步
- ✅ 自定义报表生成
- ✅ 关键指标监控（DAU、MAU、留存率等）
- ✅ 多种图表展示（折线图、柱状图、饼图）

### 5. 系统功能
- ✅ 直观的用户界面
- ✅ 数据备份与恢复功能
- ✅ 操作日志记录
- ✅ 多终端访问支持（响应式设计）
- ✅ 可扩展的架构设计

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite 5
- **UI 组件**: Ant Design 5
- **状态管理**: Zustand
- **图表库**: Recharts
- **路由**: React Router 6
- **Excel 处理**: XLSX
- **图标**: @ant-design/icons
- **部署平台**: Vercel

## 本地开发

### 环境要求
- Node.js >= 16.0.0
- npm >= 8.0.0

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:3000 启动

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 项目结构

```
pm-auxiliary/
├── src/
│   ├── components/
│   │   └── Layout.jsx          # 主布局组件
│   ├── pages/
│   │   ├── Dashboard.jsx       # 工作台/仪表盘
│   │   ├── Requirements.jsx    # 需求管理
│   │   ├── Prototypes.jsx      # 原型管理
│   │   ├── Schedule.jsx        # 项目排期
│   │   ├── Analytics.jsx       # 数据分析
│   │   ├── Settings.jsx        # 系统设置
│   │   └── Pages.css           # 页面样式
│   ├── store/
│   │   └── useAppStore.js      # 全局状态管理
│   ├── App.jsx                 # 主应用组件
│   ├── main.jsx                # 应用入口
│   └── index.css               # 全局样式
├── index.html
├── package.json
├── vercel.json                 # Vercel 部署配置
├── vite.config.js
└── README.md
```

## 使用指南

### 需求管理
1. 点击"需求管理"菜单进入需求列表
2. 点击"新建需求"创建新需求
3. 使用筛选功能查看不同状态的需求
4. 支持 Excel 导入导出批量操作
5. 点击"同步 TAPD"可同步到 TAPD 平台

### 原型管理
1. 点击"原型管理"菜单
2. 点击"上传文件"上传 Axure 或代码文件
3. 支持在线预览 HTML 原型
4. 查看文件版本历史
5. 下载或预览文件

### 项目排期
1. 点击"项目排期"菜单
2. 新建项目并设置时间范围
3. 添加任务分解和负责人
4. 在甘特图视图中查看项目进度
5. 设置里程碑节点

### 数据分析
1. 点击"数据分析"菜单
2. 点击"连接 Mixpanel"同步数据
3. 查看 DAU、MAU、留存率等关键指标
4. 切换不同报表视图（趋势、留存、功能使用）
5. 导出自定义报表

### 系统设置
1. 点击"系统设置"菜单
2. 数据备份：手动备份或设置自动备份
3. 数据恢复：从历史备份恢复
4. 操作日志：查看所有操作记录
5. 集成设置：配置 TAPD 和 Mixpanel

## 数据持久化

> **注意**: 由于是纯前端应用，数据存储在浏览器本地。建议使用以下方法保存数据：

### 导出数据
在系统设置中点击"导出数据"，将生成包含所有数据的 JSON 文件。

### 导入数据
在系统设置中点击"导入数据"，选择之前导出的 JSON 文件即可恢复数据。

### 备份历史
系统会自动记录每次备份，可以在备份列表中查看和恢复。

## 未来扩展建议

### 后端集成
如需数据持久化和多用户协作，可以：
1. 集成 Supabase 或 Firebase 作为后端
2. 使用 Vercel Serverless Functions 处理 API 请求
3. 添加用户认证系统

### 第三方服务集成
- **TAPD**: 在系统设置中配置 API Key 实现需求同步
- **Mixpanel**: 配置 Project Token 同步用户行为数据
- **其他服务**: 可根据需求扩展集成

## Vercel 部署说明

### 环境变量（可选）

如果需要集成第三方服务，可以在 Vercel 项目设置中添加环境变量：

- `VITE_TAPD_API_KEY`: TAPD API 密钥
- `VITE_MIXPANEL_TOKEN`: Mixpanel Project Token

### 自动部署

连接 GitHub 仓库后，每次推送到主分支都会自动部署到 Vercel。

### 自定义域名

在 Vercel 项目设置中可以配置自定义域名。

## 浏览器支持

- Chrome >= 90
- Edge >= 90
- Firefox >= 88
- Safari >= 14

## 注意事项

1. **数据保存**: 定期导出数据防止丢失（清除浏览器缓存会丢失数据）
2. **文件大小**: 上传的文件会存储在浏览器中，注意不要超过浏览器存储限制
3. **第三方集成**: 连接 TAPD 或 Mixpanel 时请确保 API 密钥正确
4. **建议使用**: 现代浏览器以获得最佳体验

## 开发者

为 B 端产品经理打造的高效工作流管理工具

## 许可证

MIT License

---

**部署上线后，你将拥有一个专属的产品管理工作流应用！** 🎉
