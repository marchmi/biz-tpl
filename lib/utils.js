import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import spawn from 'cross-spawn';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function getVersion() {
  const packageJsonPath = path.resolve(__dirname, '..', 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  return packageJson.version || '1.0.0';
}

export async function copyTemplate(templateName, projectPath, answers) {
  const templatePath = path.resolve(__dirname, '..', 'templates', templateName);
  
  if (!fs.existsSync(templatePath)) {
    throw new Error(`模板 ${templateName} 不存在`);
  }

  await fs.copy(templatePath, projectPath);

  await fs.writeFile(
    path.join(projectPath, '.env.development'),
    generateEnvFile('development', answers)
  );
  
  await fs.writeFile(
    path.join(projectPath, '.env.production'),
    generateEnvFile('production', answers)
  );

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
    delete packageJson.devDependencies['@types/node'];
    delete packageJson.devDependencies['vue-tsc'];
  }
  
  if (answers.uiFramework === 'element-plus') {
    delete packageJson.devDependencies['@arco-design/webpack-plugin'];
    delete packageJson.devDependencies['@arco-design/arco-css'];
    delete packageJson.devDependencies['@arco-design/icon'];
  } else if (answers.uiFramework === 'arco-design') {
    delete packageJson.devDependencies['unplugin-auto-import'];
    delete packageJson.devDependencies['unplugin-vue-components'];
  }
  
  await fs.writeJson(packageJsonPath, packageJson, { spaces: 2 });

  if (answers.language === 'js') {
    const tsConfigPath = path.join(projectPath, 'tsconfig.json');
    if (fs.existsSync(tsConfigPath)) {
      fs.removeSync(tsConfigPath);
    }
    
    const viteConfigPath = path.join(projectPath, 'vite.config.js');
    if (fs.existsSync(viteConfigPath)) {
      const viteConfig = await fs.readFile(viteConfigPath, 'utf8');
      const newConfig = viteConfig
        .replace(/\.ts/g, '.js')
        .replace(/from ['"]@\/types['"]/g, '// @ts-ignore');
      await fs.writeFile(viteConfigPath, newConfig);
    }
  }

  const routerPath = path.join(projectPath, 'src', 'router');
  if (fs.existsSync(routerPath)) {
    const files = await fs.readdir(routerPath);
    for (const file of files) {
      const filePath = path.join(routerPath, file);
      if (file.endsWith('.ts') && answers.language === 'js') {
        const jsPath = filePath.replace('.ts', '.js');
        await fs.rename(filePath, jsPath);
      }
    }
  }

  const storesPath = path.join(projectPath, 'src', 'stores');
  if (fs.existsSync(storesPath)) {
    const files = await fs.readdir(storesPath);
    for (const file of files) {
      const filePath = path.join(storesPath, file);
      if (file.endsWith('.ts') && answers.language === 'js') {
        const jsPath = filePath.replace('.ts', '.js');
        await fs.rename(filePath, jsPath);
      }
    }
  }

  const utilsPath = path.join(projectPath, 'src', 'utils');
  if (fs.existsSync(utilsPath)) {
    const files = await fs.readdir(utilsPath);
    for (const file of files) {
      const filePath = path.join(utilsPath, file);
      if (file.endsWith('.ts') && answers.language === 'js') {
        const jsPath = filePath.replace('.ts', '.js');
        await fs.rename(filePath, jsPath);
      }
    }
  }

  const componentsPath = path.join(projectPath, 'src', 'components');
  if (fs.existsSync(componentsPath)) {
    const renameRecursive = async (dir) => {
      const files = await fs.readdir(dir);
      for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = await fs.stat(fullPath);
        
        if (stat.isDirectory()) {
          await renameRecursive(fullPath);
        } else if (file.endsWith('.ts') && answers.language === 'js') {
          const newPath = fullPath.replace('.ts', '.js');
          await fs.rename(fullPath, newPath);
        }
      }
    };
    await renameRecursive(componentsPath);
  }

  const viewsPath = path.join(projectPath, 'src', 'views');
  if (fs.existsSync(viewsPath)) {
    const renameRecursive = async (dir) => {
      const files = await fs.readdir(dir);
      for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = await fs.stat(fullPath);
        
        if (stat.isDirectory()) {
          await renameRecursive(fullPath);
        } else if (file.endsWith('.ts') && answers.language === 'js') {
          const newPath = fullPath.replace('.ts', '.js');
          await fs.rename(fullPath, newPath);
        }
      }
    };
    await renameRecursive(viewsPath);
  }
}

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

export async function installDependencies(projectPath) {
  return new Promise((resolve, reject) => {
    const child = spawn('npm', ['install'], {
      cwd: projectPath,
      stdio: 'inherit'
    });

    child.on('close', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`npm install 失败，退出码: ${code}`));
      }
    });

    child.on('error', (error) => {
      reject(error);
    });
  });
}

export async function initGit(projectPath) {
  return new Promise((resolve, reject) => {
    const child = spawn('git', ['init'], {
      cwd: projectPath,
      stdio: 'inherit'
    });

    child.on('close', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`git init 失败，退出码: ${code}`));
      }
    });

    child.on('error', (error) => {
      reject(error);
    });
  });
}
