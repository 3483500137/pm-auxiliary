# 🚀 Netlify 部署指南

## ✅ 已创建 Netlify 配置

已创建 `netlify.toml` 文件，包含 SPA 路由重定向配置：

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

这个配置确保：
- ✅ 使用 `npm run build` 构建项目
- ✅ 发布 `dist` 目录
- ✅ 所有路由重定向到 `index.html`（解决 SPA 路由问题）

## 📤 推送到 GitHub

由于网络问题，请手动执行以下命令：

```bash
cd e:\trae-ai\pm-auxiliary
git add .
git commit -m "Add Netlify configuration for SPA routing"
git push origin main --force
```

**如果提示认证**，使用 GitHub Personal Access Token：
1. 访问 https://github.com/settings/tokens
2. 创建 token（勾选 `repo` 权限）
3. 粘贴作为密码

## 🌐 Netlify 部署步骤

### 方法一：连接 GitHub（推荐）

1. **访问 Netlify**
   - 前往 https://app.netlify.com

2. **添加新站点**
   - 点击 "Add new site"
   - 选择 "Import an existing project"

3. **连接 GitHub**
   - 点击 "Deploy with GitHub"
   - 授权 Netlify 访问 GitHub
   - 选择 `pm-auxiliary` 仓库

4. **构建设置**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - 其他保持默认

5. **部署**
   - 点击 "Deploy site"
   - 等待构建完成（约 2-3 分钟）

### 方法二：手动部署

1. **安装 Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **登录 Netlify**
   ```bash
   netlify login
   ```

3. **部署**
   ```bash
   netlify deploy --prod
   ```

## 🔧 页面空白问题排查

如果部署后仍然页面空白，请检查：

### 1. 浏览器控制台错误
打开浏览器开发者工具（F12），查看：
- Console 标签是否有错误
- Network 标签是否有失败的请求

### 2. 常见问题

**问题 A：React Router 路由错误**
```
Cannot GET /dashboard
```
✅ 解决：`netlify.toml` 已配置重定向规则

**问题 B：资源路径错误**
```
Failed to load resource: net::ERR_ABORTED
```
✅ 解决：Vite 默认配置已处理

**问题 C：JavaScript 执行错误**
```
Uncaught SyntaxError: Unexpected token '<'
```
✅ 解决：检查构建是否成功完成

### 3. 本地测试构建

在本地测试构建是否能成功：

```bash
npm install
npm run build
npm run preview
```

如果本地构建成功，说明代码没问题。

## ✅ 预期结果

部署成功后，访问你的 Netlify 域名应该看到：
- ✅ 现代化的产品管理工作台
- ✅ 左侧导航栏
- ✅ 数据统计卡片
- ✅ 可以切换到各个功能模块

## 📝 当前状态

- ✅ `netlify.toml` 已创建
- ✅ 路由重定向已配置
- ⚠️ 需要推送到 GitHub（网络问题）
- ⏳ 等待 Netlify 部署

---

**请手动推送到 GitHub，然后在 Netlify 重新部署！**
