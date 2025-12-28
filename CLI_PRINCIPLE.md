# Vue3 脚手架工具原理详解

## 一、整体架构概述

本脚手架工具是一个基于 Node.js 的命令行界面（CLI）应用，用于快速生成 Vue3 项目。整体架构采用模块化设计，将不同功能分离到不同的文件中，便于维护和扩展。

### 1.1 目录结构

```
biz-tpl/
├── bin/
│   └── index.js          # CLI 入口文件，程序执行起点
├── lib/
│   ├── create.js         # 项目创建核心逻辑
│   ├── utils.js          # 工具函数集合
│   └── helpers.js        # 辅助函数集合
├── templates/            # 项目模板目录
│   ├── vite-ts-element-plus/
│   ├── vite-js-element-plus/
│   └── ...
├── package.json
└── README.md
```

### 1.2 执行流程

```
用户输入命令 (biz-tpl create xxx)
        ↓
bin/index.js 接收命令
        ↓
解析命令参数，调用 createProject()
        ↓
lib/create.js 执行交互式问答
        ↓
获取用户配置后，调用 copyTemplate()
        ↓
lib/utils.js 复制模板文件并处理配置
        ↓
调用 installDependencies() 安装依赖
        ↓
调用 initGit() 初始化 Git 仓库
        ↓
输出项目创建成功信息
```

---

## 二、bin/index.js 入口文件详解

### 2.1 文件作用

`bin/index.js` 是整个 CLI 工具的入口点，负责：
- 定义命令行程序的基本信息（名称、版本、描述）
- 注册可用的命令（create、list）
- 解析用户输入的命令并分发到对应的处理函数

### 2.2 核心代码解析

```javascript
#!/usr/bin/env node
```

这是 Node.js 的 shebang 声明，表示该文件使用 node 命令执行。在 package.json 中通过 `bin` 字段将此文件映射为可执行命令。

```javascript
import { Command } from 'commander';
import { createProject } from '../lib/create.js';
import { getVersion } from '../lib/utils.js';
```

- `Command` 来自 `commander` 包，用于构建 CLI 程序
- 从 `create.js` 导入项目创建函数
- 从 `utils.js` 导入获取版本号的函数

```javascript
const program = new Command();

program
  .name('biz-tpl')
  .description('Vue3项目脚手架生成器...')
  .version(getVersion(), '-v, --version');
```

- 创建 Command 实例
- 设置程序名称为 `biz-tpl`
- 添加版本号支持，用户可使用 `-v` 或 `--version` 查看版本

```javascript
program
  .command('create')
  .alias('init')
  .description('创建新的Vue3项目')
  .action(async () => {
    try {
      await createProject();
    } catch (error) {
      console.error(chalk.red('项目创建失败:'), error.message);
      process.exit(1);
    }
  });
```

- 注册 `create` 命令（可使用 `init` 别名）
- 执行 `createProject()` 函数处理项目创建逻辑
- 使用 try-catch 捕获错误并优雅退出

---

## 三、lib/create.js 核心创建逻辑详解

### 3.1 文件作用

`lib/create.js` 包含项目创建的核心逻辑：
- 使用 inquirer 显示交互式问答收集用户配置
- 根据用户选择确定使用的模板
- 协调其他模块完成项目创建流程

### 3.2 交互式问答配置

```javascript
const answers = await inquirer.prompt([
  {
    type: 'input',
    name: 'projectName',
    message: '请输入项目名称:',
    default: 'my-vue3-project',
    validate: (input) => {
      if (!input.trim()) return '项目名称不能为空';
      if (!/^[a-zA-Z0-9-_]+$/.test(input)) {
        return '项目名称只能包含字母、数字、中划线和下划线';
      }
      return true;
    }
  }
]);
```

- `type`: 输入类型（input、list、confirm 等）
- `name`: 存储答案的键名
- `message`: 提示信息
- `default`: 默认值
- `validate`: 输入验证函数

### 3.3 模板选择逻辑

```javascript
const templateName = `${answers.buildTool}-${answers.language}-${answers.uiFramework}`;
// 示例: vite-ts-element-plus, vite-js-arco-design
```

根据用户选择的构建工具、语言和 UI 框架组合成模板名称。

### 3.4 目录存在性检查

```javascript
if (fs.existsSync(projectPath)) {
  const { overwrite } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'overwrite',
      message: `项目目录 ${answers.projectName} 已存在，是否覆盖?`,
      default: false
    }
  ]);
  
  if (!overwrite) {
    console.log(chalk.yellow('\n👋 已取消创建'));
    process.exit(0);
  }
  
  fs.removeSync(projectPath);  // 删除已存在的目录
}
```

检查目标目录是否存在，如果存在则询问是否覆盖。

### 3.5 流程控制

使用 `ora` 库显示加载动画：

```javascript
const copySpinner = ora('正在复制模板文件...').start();
try {
  await copyTemplate(templateName, projectPath, answers);
  copySpinner.succeed('模板文件复制完成');
} catch (error) {
  copySpinner.fail('模板文件复制失败');
  throw error;
}
```

---

## 四、lib/utils.js 工具函数详解

### 4.1 文件作用

`lib/utils.js` 包含项目创建过程中需要的所有工具函数：
- 模板复制与处理
- 依赖安装
- Git 初始化

### 4.2 getVersion() 函数

```javascript
export function getVersion() {
  const packageJsonPath = path.resolve(__dirname, '..', 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  return packageJson.version || '1.0.0';
}
```

- 读取项目根目录的 `package.json`
- 返回版本号，如果不存在则默认返回 `'1.0.0'`
- `__dirname` 在 ES Module 中需要通过 `fileURLToPath` 获取

### 4.3 copyTemplate() 核心函数

这是最复杂的函数，负责模板复制和配置处理：

```javascript
export async function copyTemplate(templateName, projectPath, answers) {
  const templatePath = path.resolve(__dirname, '..', 'templates', templateName);
  
  if (!fs.existsSync(templatePath)) {
    throw new Error(`模板 ${templateName} 不存在`);
  }

  await fs.copy(templatePath, projectPath);
```

- 确定模板源目录路径
- 检查模板是否存在
- 使用 `fs-extra` 的 `copy` 方法递归复制整个目录

### 4.4 生成环境变量文件

```javascript
await fs.writeFile(
  path.join(projectPath, '.env.development'),
  generateEnvFile('development', answers)
);

await fs.writeFile(
  path.join(projectPath, '.env.production'),
  generateEnvFile('production', answers)
);

function generateEnvFile(mode, answers) {
  const lines = [
    `# 环境: ${mode}`,
    `VITE_APP_TITLE=${answers.projectTitle}`,
    `VITE_APP_NAME=${answers.projectName}`,
    `VITE_BUILD_TOOL=${answers.buildTool}`,
    `VITE_UI_FRAMEWORK=${answers.uiFramework}`,
    `VITE_BASE_API=/api`,
    `VITE_TIMEOUT=30000`
  ];
  return lines.join('\n');
}
```

为开发环境和生产环境生成不同的 `.env` 文件，包含项目配置信息。

### 4.5 动态修改 package.json

```javascript
const packageJsonPath = path.join(projectPath, 'package.json');
const packageJson = await fs.readJson(packageJsonPath);

packageJson.name = answers.projectName;
packageJson.description = answers.projectTitle;

if (answers.buildTool === 'webpack') {
  delete packageJson.devDependencies['vite'];
  delete packageJson.devDependencies['vite-plugin-vue-devtools'];
  delete packageJson.devDependencies['sass'];
}

if (answers.language === 'js') {
  delete packageJson.devDependencies['typescript'];
  delete packageJson.devDependencies['vue-tsc'];
}
```

根据用户选择动态调整 package.json：
- 更新项目名称和描述
- 删除不需要的构建工具依赖
- 删除不需要的语言相关依赖

### 4.6 TypeScript 到 JavaScript 的转换

```javascript
if (answers.language === 'js') {
  // 1. 删除 tsconfig.json
  const tsConfigPath = path.join(projectPath, 'tsconfig.json');
  if (fs.existsSync(tsConfigPath)) {
    fs.removeSync(tsConfigPath);
  }
  
  // 2. 修改 vite.config.ts 为 vite.config.js
  const viteConfigPath = path.join(projectPath, 'vite.config.js');
  if (fs.existsSync(viteConfigPath)) {
    const viteConfig = await fs.readFile(viteConfigPath, 'utf8');
    const newConfig = viteConfig
      .replace(/\.ts/g, '.js')
      .replace(/from ['"]@\/types['"]/g, '// @ts-ignore');
    await fs.writeFile(viteConfigPath, newConfig);
  }
}
```

当用户选择 JavaScript 时：
- 删除 TypeScript 配置文件
- 将 `.ts` 扩展名替换为 `.js`
- 注释掉类型导入（使用 `@ts-ignore`）

### 4.7 递归重命名文件

```javascript
const renameRecursive = async (dir) => {
  const files = await fs.readdir(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = await fs.stat(fullPath);
    
    if (stat.isDirectory()) {
      await renameRecursive(fullPath);  // 递归处理子目录
    } else if (file.endsWith('.ts') && answers.language === 'js') {
      const newPath = fullPath.replace('.ts', '.js');
      await fs.rename(fullPath, newPath);  // 重命名 .ts 为 .js
    }
  }
};
```

递归遍历整个 `src` 目录，将所有 `.ts` 文件重命名为 `.js`。

### 4.8 installDependencies() 函数

```javascript
export async function installDependencies(projectPath) {
  return new Promise((resolve, reject) => {
    const child = spawn('npm', ['install'], {
      cwd: projectPath,
      stdio: 'inherit'
    });

    child.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`npm install 失败，退出码: ${code}`));
    });

    child.on('error', (error) => {
      reject(error);
    });
  });
}
```

- 使用 `cross-spawn` 跨平台执行 `npm install`
- `cwd` 设置子进程的工作目录为项目目录
- `stdio: 'inherit'` 让子进程继承父进程的输入输出
- 返回 Promise 以支持 async/await

### 4.9 initGit() 函数

```javascript
export async function initGit(projectPath) {
  return new Promise((resolve, reject) => {
    const child = spawn('git', ['init'], {
      cwd: projectPath,
      stdio: 'inherit'
    });

    child.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`git init 失败，退出码: ${code}`));
    });

    child.on('error', (error) => {
      reject(error);
    });
  });
}
```

初始化 Git 仓库，与 `installDependencies` 使用相同的模式。

---

## 五、lib/helpers.js 辅助函数详解

### 5.1 文件作用

`lib/helpers.js` 包含一些通用的辅助函数，用于字符串处理和格式化。

### 5.2 getVersion() 函数

```javascript
export function getVersion() {
  const packageJsonPath = path.resolve(__dirname, '..', 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  return packageJson.version || '1.0.0';
}
```

读取并返回项目版本号。

### 5.3 formatDate() 函数

```javascript
export function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
```

将 Date 对象格式化为 `YYYY-MM-DD` 格式：
- `padStart(2, '0')` 确保月份和日期始终为两位数
- 例如：`new Date()` 转换为 `'2025-12-28'`

### 5.4 toCamelCase() 函数

```javascript
export function toCamelCase(str) {
  return str.replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());
}
```

将中划线命名转换为驼峰命名：
- 输入：`'my-variable'` → 输出：`'myVariable'`
- 正则 `-([a-z])` 匹配中划线后的字母
- `letter.toUpperCase()` 将匹配的字母转为大写

### 5.5 toKebabCase() 函数

```javascript
export function toKebabCase(str) {
  return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}
```

将驼峰命名转换为中划线命名：
- 输入：`'myVariable'` → 输出：`'my-variable'`
- 正则 `([a-z])([A-Z])` 匹配小写字母后紧跟大写字母的位置
- `$1-$2` 在两者之间插入中划线

### 5.6 toPascalCase() 函数

```javascript
export function toPascalCase(str) {
  return str
    .split(/[-_]/)           // 按中划线或下划线分割
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');
}
```

将中划线或下划线命名转换为帕斯卡命名：
- 输入：`'my_variable'` → 输出：`'MyVariable'`
- `split(/[-_]/)` 按分隔符分割字符串
- `map()` 每个单词首字母大写，其余小写
- `join('')` 拼接成帕斯卡命名

---

## 六、关键技术点详解

### 6.1 ES Module 在 Node.js 中的使用

```javascript
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

在 ES Module 中：
- `__dirname` 不再可用，需要通过 `fileURLToPath(import.meta.url)` 获取当前模块的文件路径
- 然后使用 `path.dirname()` 获取目录路径

### 6.2 cross-spawn 跨平台命令执行

```javascript
import spawn from 'cross-spawn';

const child = spawn('npm', ['install'], {
  cwd: projectPath,
  stdio: 'inherit'
});
```

`cross-spawn` 确保命令在不同操作系统上都能正确执行：
- Windows 使用 `npm.cmd`
- Linux/macOS 使用 `npm`

### 6.3 fs-extra 增强的文件系统操作

```javascript
import fs from 'fs-extra';

await fs.copy(src, dest);           // 递归复制目录
await fs.readJson(filePath);        // 读取 JSON 文件
await fs.writeJson(filePath, data); // 写入 JSON 文件
await fs.remove(path);              // 删除目录（递归）
```

`fs-extra` 是 `fs` 模块的增强版，提供更便捷的 API。

### 6.4 ora 加载动画

```javascript
import ora from 'ora';

const spinner = ora('正在复制模板文件...').start();
spinner.succeed('模板文件复制完成');  // 绿色成功
spinner.fail('模板文件复制失败');     // 红色失败
spinner.warn('Git初始化失败');       // 黄色警告
```

提供美观的终端加载动画，提升用户体验。

### 6.5 chalk 终端着色

```javascript
import chalk from 'chalk';

console.log(chalk.blue('蓝色文本'));
console.log(chalk.red('红色错误'));
console.log(chalk.green('绿色成功'));
console.log(chalk.cyan('青色信息'));
console.log(chalk.gray('灰色提示'));
```

为终端输出添加颜色，使信息更易区分。

---

## 七、模板处理流程图

```
模板目录 (templates/vite-ts-element-plus)
        ↓
复制到目标目录 (my-vue3-project)
        ↓
生成 .env 文件
        ↓
修改 package.json
        ↓
[如果选择 JS]
  ├─ 删除 tsconfig.json
  ├─ 重命名 .ts → .js
  ├─ 修改 vite.config.ts 内容
  └─ 删除 TypeScript 相关依赖
        ↓
完成
```

---

## 八、扩展开发指南

### 8.1 添加新的问答选项

在 `lib/create.js` 的 `inquirer.prompt` 数组中添加新的问题配置：

```javascript
{
  type: 'list',
  name: 'newFeature',
  message: '是否需要新功能?',
  choices: [
    { name: '是', value: true },
    { name: '否', value: false }
  ],
  default: false
}
```

### 8.2 添加新的模板

1. 在 `templates/` 目录下创建新的模板文件夹
2. 遵循现有模板的目录结构
3. 在 `lib/create.js` 的模板选择列表中添加新选项

### 8.3 自定义模板处理逻辑

在 `lib/utils.js` 的 `copyTemplate` 函数中添加自定义处理：

```javascript
if (answers.newFeature) {
  // 执行新功能的处理逻辑
}
```

---

## 九、常见问题排查

### 9.1 模块找不到错误

确保使用正确的导入路径：
```javascript
// 正确：相对于当前文件
import { createProject } from '../lib/create.js';

// 错误：绝对路径或错误路径
import { createProject } from './lib/create.js';
```

### 9.2 __dirname 未定义

在 ES Module 中使用：
```javascript
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

### 9.3 模板复制失败

检查模板路径是否正确：
```javascript
const templatePath = path.resolve(__dirname, '..', 'templates', templateName);
if (!fs.existsSync(templatePath)) {
  throw new Error(`模板 ${templateName} 不存在`);
}
```

---

## 十、总结

本脚手架工具采用模块化设计，职责分离清晰：

| 文件 | 职责 |
|------|------|
| `bin/index.js` | 命令行入口，参数解析 |
| `lib/create.js` | 用户交互，流程控制 |
| `lib/utils.js` | 文件操作，模板处理 |
| `lib/helpers.js` | 字符串处理，辅助函数 |

通过这种方式，代码易于维护和扩展，同时提供了良好的用户体验。
