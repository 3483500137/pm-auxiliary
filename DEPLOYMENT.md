# Vercel 部署指南

## 快速部署步骤

### 方法一：通过 Vercel 官网（最简单）

1. **准备 GitHub 仓库**
   ```bash
   # 初始化 Git 仓库（如果还没有）
   git init
   git add .
   git commit -m "Initial commit"
   
   # 推送到 GitHub
   git remote add origin https://github.com/yourusername/pm-auxiliary.git
   git push -u origin main
   ```

2. **部署到 Vercel**
   - 访问 [vercel.com](https://vercel.com)
   - 注册/登录账户
   - 点击 "Add New Project"
   - 选择 "Import Git Repository"
   - 选择 `pm-auxiliary` 仓库
   - 点击 "Deploy"
   - 等待构建完成（约 1-2 分钟）
   - 获得你的专属域名：`https://pm-auxiliary.vercel.app`

### 方法二：使用 Vercel CLI

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```

3. **部署项目**
   ```bash
   # 进入项目目录
   cd pm-auxiliary
   
   # 部署到预览环境
   vercel
   
   # 部署到生产环境
   vercel --prod
   ```

## 配置说明

### vercel.json 配置

项目已包含 `vercel.json` 配置文件，无需手动配置：

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

这个配置确保：
- 自动安装依赖
- 使用 Vite 构建项目
- 支持 SPA 路由（所有路由重定向到 index.html）

## 环境变量（可选）

如果需要集成第三方服务，在 Vercel 项目设置中添加：

1. 进入 Vercel 项目页面
2. 点击 "Settings" → "Environment Variables"
3. 添加以下变量：

```
VITE_TAPD_API_KEY=your_tapd_api_key
VITE_MIXPANEL_TOKEN=your_mixpanel_token
```

## 自定义域名

1. 在 Vercel 项目页面点击 "Settings"
2. 选择 "Domains"
3. 添加你的自定义域名
4. 按照提示配置 DNS 记录

## 自动部署

连接 GitHub 仓库后：
- 推送到 `main` 分支 → 自动部署到生产环境
- 推送到其他分支 → 自动创建预览部署
- 每次 Pull Request → 自动创建预览链接

## 构建优化

### 构建时间
正常构建时间：1-2 分钟

### 如果构建失败
检查以下几点：
1. 确保 `package.json` 中的依赖版本正确
2. 查看构建日志了解具体错误
3. 确认 `node_modules` 已添加到 `.gitignore`

## 访问应用

部署成功后，你可以通过以下方式访问：

1. **Vercel 默认域名**
   ```
   https://your-project-name.vercel.app
   ```

2. **自定义域名**（如果配置了）
   ```
   https://your-domain.com
   ```

3. **预览部署**（每次提交都会生成）
   ```
   https://your-project-name-git-branch-name.vercel.app
   ```

## 性能优化

Vercel 会自动为你优化：
- ✅ 全球 CDN 加速
- ✅ 自动 HTTPS
- ✅ 自动代码压缩
- ✅ 图片优化
- ✅ 缓存优化

## 监控与分析

在 Vercel 项目页面可以查看：
- 访问分析
- 性能指标
- 错误日志
- 部署历史

## 常见问题

### Q: 部署后页面空白？
A: 检查浏览器控制台是否有错误，通常是路由配置问题。项目已配置好 `vercel.json` 的 rewrites，应该不会出现此问题。

### Q: 刷新页面后 404？
A: 确保 `vercel.json` 中的 rewrites 配置正确，项目已包含此配置。

### Q: 如何更新部署？
A: 只需推送代码到 GitHub，Vercel 会自动重新部署。

### Q: 如何回滚到之前的版本？
A: 在 Vercel 项目页面的 "Deployments" 中找到之前的版本，点击 "Promote to Production"。

## 下一步

部署成功后：
1. 测试所有功能是否正常
2. 配置自定义域名（可选）
3. 设置环境变量（如需集成第三方服务）
4. 分享给团队成员使用
5. 定期导出数据备份

---

祝你部署顺利！🚀
