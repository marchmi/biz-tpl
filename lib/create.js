import fs from 'fs-extra';
import path from 'path';
import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';
import { fileURLToPath } from 'url';
import { copyTemplate, installDependencies, initGit } from './utils.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function createProject() {
  console.log(chalk.blue('\n🚀 欢迎使用 Vue3 项目脚手架生成器\n'));
  console.log(chalk.gray('请根据提示选择项目配置...\n'));

  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'projectName',
      message: '请输入项目名称:',
      default: 'my-vue3-project',
      validate: (input) => {
        if (!input.trim()) {
          return '项目名称不能为空';
        }
        if (!/^[a-zA-Z0-9-_]+$/.test(input)) {
          return '项目名称只能包含字母、数字、中划线和下划线';
        }
        return true;
      }
    },
    {
      type: 'input',
      name: 'projectTitle',
      message: '请输入项目标题:',
      default: 'Vue3项目'
    },
    {
      type: 'list',
      name: 'buildTool',
      message: '请选择构建工具:',
      choices: [
        { name: '⚡ Vite (推荐，更快更轻量)', value: 'vite' },
        { name: '📦 Webpack (更成熟，生态丰富)', value: 'webpack' }
      ],
      default: 'vite'
    },
    {
      type: 'list',
      name: 'language',
      message: '请选择编程语言:',
      choices: [
        { name: '🔷 TypeScript (类型安全，推荐)', value: 'ts' },
        { name: '🔷 JavaScript (简单易用)', value: 'js' }
      ],
      default: 'ts'
    },
    {
      type: 'list',
      name: 'uiFramework',
      message: '请选择UI组件库:',
      choices: [
        { name: '🎨 Element Plus (饿了么出品，功能丰富)', value: 'element-plus' },
        { name: '🎨 Arco Design (字节跳动出品，设计美观)', value: 'arco-design' }
      ],
      default: 'element-plus'
    },
    {
      type: 'confirm',
      name: 'needPinia',
      message: '是否需要Pinia状态管理?',
      default: true
    },
    {
      type: 'confirm',
      name: 'needAxios',
      message: '是否需要Axios网络请求库(含封装)?',
      default: true
    },
    {
      type: 'confirm',
      name: 'needRouter',
      message: '是否需要Vue Router路由管理?',
      default: true
    },
    {
      type: 'confirm',
      name: 'needTabs',
      message: '是否需要标签页功能?',
      default: true
    },
    {
      type: 'confirm',
      name: 'needContextMenu',
      message: '是否需要右键菜单功能?',
      default: true
    },
    {
      type: 'confirm',
      name: 'npmInstall',
      message: '是否自动安装依赖?',
      default: true
    },
    {
      type: 'confirm',
      name: 'initGit',
      message: '是否初始化Git仓库?',
      default: true
    }
  ]);

  const projectPath = path.resolve(process.cwd(), answers.projectName);
  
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
    
    fs.removeSync(projectPath);
  }

  const templateName = `${answers.buildTool}-${answers.language}-${answers.uiFramework}`;
  console.log(chalk.blue(`\n📋 正在创建项目: ${answers.projectName}`));
  console.log(chalk.blue(`📋 模板配置: ${templateName}\n`));

  const copySpinner = ora('正在复制模板文件...').start();
  
  try {
    await copyTemplate(templateName, projectPath, answers);
    copySpinner.succeed('模板文件复制完成');
  } catch (error) {
    copySpinner.fail('模板文件复制失败');
    throw error;
  }

  if (answers.npmInstall) {
    const installSpinner = ora('正在安装依赖...').start();
    
    try {
      await installDependencies(projectPath);
      installSpinner.succeed('依赖安装完成');
    } catch (error) {
      installSpinner.fail('依赖安装失败');
      throw error;
    }
  }

  if (answers.initGit) {
    const gitSpinner = ora('正在初始化Git仓库...').start();
    
    try {
      await initGit(projectPath);
      gitSpinner.succeed('Git仓库初始化完成');
    } catch (error) {
      gitSpinner.warn('Git仓库初始化失败，请手动执行');
    }
  }

  console.log(chalk.green('\n✅ 项目创建成功!\n'));
  console.log(chalk.blue('📁 项目路径:', projectPath));
  console.log(chalk.blue('🛠️ 构建工具:', answers.buildTool));
  console.log(chalk.blue('📝 语言:', answers.language === 'ts' ? 'TypeScript' : 'JavaScript'));
  console.log(chalk.blue('🎨 UI框架:', answers.uiFramework));
  console.log(chalk.blue('📦 状态管理:', answers.needPinia ? 'Pinia' : '无'));
  console.log(chalk.blue('🌐 网络请求:', answers.needAxios ? 'Axios' : '无'));
  console.log(chalk.blue('🛤️ 路由管理:', answers.needRouter ? 'Vue Router' : '无'));
  console.log(chalk.blue('🏷️ 标签页:', answers.needTabs ? '支持' : '无'));
  console.log(chalk.blue('🖱️ 右键菜单:', answers.needContextMenu ? '支持' : '无'));
  
  console.log(chalk.gray('\n💡 启动项目:'));
  console.log(chalk.cyan(`  cd ${answers.projectName}`));
  console.log(chalk.cyan('  npm run dev\n'));
}
