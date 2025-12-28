#!/usr/bin/env node

import { Command } from 'commander';
import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs-extra';
import spawn from 'cross-spawn';
import { createProject } from '../lib/create.js';
import { getVersion } from '../lib/utils.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const program = new Command();

program
  .name('biz-tpl')
  .description('Vue3项目脚手架生成器 - 支持Vite/Webpack + TS/JS + Element-Plus/Arco Design')
  .version(getVersion(), '-v, --version');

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

program
  .command('list')
  .description('列出所有可用的模板')
  .action(() => {
    console.log(chalk.blue('\n📦 可用模板列表:\n'));
    console.log('  • vite + ts + element-plus');
    console.log('  • vite + ts + arco-design');
    console.log('  • vite + js + element-plus');
    console.log('  • vite + js + arco-design');
    console.log('  • webpack + ts + element-plus');
    console.log('  • webpack + ts + arco-design');
    console.log('  • webpack + js + element-plus');
    console.log('  • webpack + js + arco-design\n');
  });

program.parse();
