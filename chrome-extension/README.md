# YApi-X Chrome Extension

YApi-X 浏览器插件，支持 Manifest V3。

## 升级说明

### 从 Manifest V2 升级到 Manifest V3

#### 主要变化

1. **Manifest 版本升级**
   - 从 `manifest_version: 2` 升级到 `manifest_version: 3`

2. **权限系统重构**
   - 移除了 `webRequest` 和 `webRequestBlocking` 权限
   - 新增 `declarativeNetRequest` 权限用于网络请求拦截
   - 将主机权限分离到 `host_permissions`

3. **Background Script 变化**
   - 从 `background.scripts` 改为 `background.service_worker`
   - 移除了基于 `webRequest` 的请求拦截逻辑
   - 简化了消息传递机制

4. **Web Accessible Resources 格式更新**
   - 新的格式要求指定 `matches` 和 `resources`

5. **依赖版本升级**
   - TypeScript 升级到 5.3.0
   - Rollup 升级到 4.9.0
   - Chrome 类型定义升级到 0.0.254

#### 功能保持

- ✅ HTTP 请求代理功能
- ✅ 文件上传支持
- ✅ 跨域请求处理
- ✅ YApi 官方接口适配

#### 安装和构建

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build
```

#### 加载到 Chrome

1. 打开 Chrome 扩展程序页面 (`chrome://extensions/`)
2. 开启"开发者模式"
3. 点击"加载已解压的扩展程序"
4. 选择 `yapi-x-chrome-extension` 目录

## 技术架构

- **Background Service Worker**: 处理 HTTP 请求
- **Content Script**: 注入到网页中处理用户交互
- **Adapter**: 适配 YApi 官方接口
- **Declarative Net Request**: 处理网络请求规则

## 兼容性

- Chrome 88+ (支持 Manifest V3)
- 不支持旧版 Chrome 浏览器