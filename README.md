# Biz-Tpl Vue3 项目脚手架生成器

一个功能强大的 Vue3 项目脚手架生成器，支持多种配置组合，帮助开发者快速搭建规范化、可扩展的 Vue3 项目。

## 功能特点

- **多构建工具支持**：Vite 和 Webpack 两种构建方式可选
- **多语言支持**：TypeScript 和 JavaScript 两种编程语言可选
- **多 UI 框架**：Element Plus 和 Arco Design 两种 UI 组件库可选
- **开箱即用**：集成 Pinia、Vue Router、Axios 等常用库
- **规范代码**：内置 ESLint、Prettier 代码规范配置
- **权限系统**：完整的动态路由和权限控制方案
- **标签页**：多标签页导航支持
- **右键菜单**：自定义右键菜单功能

## 环境要求

- Node.js 版本 >= 16.0
- npm 版本 >= 7.0 或 yarn 版本 >= 1.22

## 本地测试

### 方式一：使用命令行工具

1. 全局链接脚手架：

```bash
cd biz-tpl
npm link
```

2. 创建测试项目：

```bash
biz-tpl create my-test-project
```

3. 进入项目目录并运行：

```bash
cd my-test-project
npm install
npm run dev
```

### 方式二：直接复制模板测试

1. 复制模板目录：

```bash
cd biz-tpl
cp -r templates/vite-ts-element-plus ../test-project
cd ../test-project
```

2. 安装依赖并运行：

```bash
npm install
npm run dev
```

### 测试项目功能

项目启动后，您可以通过以下方式验证各项功能：

- **登录功能**：访问 `/login`，使用任意账号登录
- **仪表盘**：登录后默认跳转到仪表盘页面
- **标签页**：点击左侧菜单，顶部标签栏会记录访问过的页面
- **右键菜单**：在页面空白处右键可查看自定义菜单
- **系统管理**：用户管理、角色管理、菜单管理、字典管理等页面
- **组件示例**：表单组件、表格组件、弹窗组件、上传组件等示例

## 使用方法

### 安装脚手架

```bash
# 从 npm 安装
npm install -g biz-tpl
```

### 创建项目

运行创建命令并根据提示选择配置：

```bash
biz-tpl create
```

### 命令行参数

脚手架支持以下命令：

```bash
# 创建项目（默认交互式引导）
biz-tpl create

# 创建项目（使用别名）
biz-tpl init

# 列出所有可用模板
biz-tpl list

# 查看版本
biz-tpl --version
biz-tpl -v
```

### 配置选项

创建项目时，您可以选择的配置项包括：

| 配置项 | 选项 | 说明 |
|--------|------|------|
| 项目名称 | 自定义 | 项目目录名称，仅支持字母、数字、中划线和下划线 |
| 项目标题 | 自定义 | 项目显示标题，会显示在页面标题和布局中 |
| 构建工具 | Vite / Webpack | Vite 更快更轻量，Webapck 更成熟生态丰富 |
| 编程语言 | TypeScript / JavaScript | TypeScript 提供类型安全，JavaScript 简单易用 |
| UI 组件库 | Element Plus / Arco Design | Element Plus 功能丰富，Arco Design 设计美观 |
| 状态管理 | Pinia | Vue3 官方推荐的状态管理库 |
| 网络请求 | Axios | 流行的 HTTP 请求库，已封装拦截器 |
| 路由管理 | Vue Router | Vue3 官方路由库 |
| 标签页 | 支持 | 多标签页导航功能 |
| 右键菜单 | 支持 | 自定义右键菜单功能 |

### 可用模板列表

运行 `biz-tpl list` 可查看当前支持的模板：

- vite + ts + element-plus
- vite + ts + arco-design
- vite + js + element-plus
- vite + js + arco-design
- webpack + ts + element-plus
- webpack + ts + arco-design
- webpack + js + element-plus
- webpack + js + arco-design

## 发布到 npm

### 准备工作

1. 注册 npm 账号：访问 [npm 官网](https://www.npmjs.com/) 注册账号
2. 验证邮箱：确保邮箱已验证
3. 登录 npm：

```bash
npm login
```

### 发布流程

1. 更新版本号：

在 `package.json` 中修改版本号，遵循语义化版本规范：

- `patch`：修复 bug
- `minor`：新增功能（向后兼容）
- `major`：重大变更（不向后兼容）

```bash
# 更新补丁版本
npm version patch

# 更新次要版本
npm version minor

# 更新主版本
npm version major
```

2. 构建打包：

```bash
npm run build
```

3. 发布到 npm：

```bash
npm publish
```

4. 验证发布：

访问 `https://www.npmjs.com/package/biz-tpl` 确认包已发布

### 发布注意事项

- 包名不能与已有包重复
- 每次发布必须更新版本号
- 私有包需要设置 `private: true`
- 首次发布需要验证邮箱

### 发布到私有仓库

如果需要发布到私有 npm 仓库：

```bash
# 设置仓库地址
npm config set registry https://your-private-registry.com

# 登录私有仓库
npm login

# 发布
npm publish
```

## 项目结构

```
biz-tpl/
├── bin/
│   └── index.js              # CLI 入口文件
├── lib/
│   ├── create.js             # 项目创建逻辑
│   ├── helpers.js            # 辅助函数
│   └── utils.js              # 工具函数
├── templates/                # 项目模板
│   └── vite-ts-element-plus/ # Vite + TypeScript + Element Plus 模板
├── package.json              # 脚手架配置
└── README.md                 # 说明文档
```

## 模板目录结构

每个模板的目录结构如下：

```
vite-ts-element-plus/
├── src/
│   ├── api/                  # API 接口封装
│   ├── components/           # 公共组件
│   ├── layout/               # 布局组件
│   ├── router/               # 路由配置
│   ├── stores/               # Pinia 状态管理
│   ├── styles/               # 全局样式
│   ├── types/                # TypeScript 类型定义
│   ├── utils/                # 工具函数
│   └── views/                # 页面组件
├── .env                      # 环境变量配置
├── index.html                # HTML 入口
├── package.json              # 项目依赖配置
├── tsconfig.json             # TypeScript 配置
├── vite.config.ts            # Vite 配置
└── tsconfig.node.json        # Node 环境 TypeScript 配置
```

## 常见问题

### 问题一：创建项目时提示项目名称无效

**解决方法**：项目名称只能包含字母、数字、中划线和下划线，不能包含中文和其他特殊字符。

### 问题二：依赖安装失败

**解决方法**：

1. 检查网络连接
2. 清除 npm 缓存：`npm cache clean --force`
3. 使用淘宝镜像（仅限国内用户）：

```bash
npm config set registry https://registry.npmmirror.com
```

### 问题三：项目启动后页面空白

**解决方法**：

1. 检查控制台是否有报错
2. 确保已运行 `npm install` 安装所有依赖
3. 检查端口是否被占用，Vite 默认使用 3000 端口

### 问题四：模板文件修改后不生效

**解决方法**：如果是通过脚手架创建的项目，修改模板不会影响已创建的项目。如需更新，请重新创建项目或将修改后的模板文件手动复制到项目中。

### 问题五：如何添加新的模板

**解决方法**：

1. 在 `templates/` 目录下创建新的模板文件夹
2. 按照现有模板的结构编写代码
3. 在 `lib/create.js` 中添加模板选择选项
4. 在 `bin/index.js` 中更新模板列表显示

## 更新日志

### v1.0.0（当前版本）

- 初始版本发布
- 支持 Vite 和 Webpack 两种构建工具
- 支持 TypeScript 和 JavaScript 两种语言
- 支持 Element Plus 和 Arco Design 两种 UI 框架
- 集成 Pinia 状态管理
- 集成 Axios 网络请求封装
- 集成 Vue Router 路由管理
- 支持标签页功能
- 支持右键菜单功能
- 内置多种示例页面

## 许可证

MIT License

## 贡献指南

欢迎提交 Issue 和 Pull Request 来帮助改进本项目。

## 联系方式

- 项目地址：https://github.com/your-username/biz-tpl
- 问题反馈：https://github.com/your-username/biz-tpl/issues
