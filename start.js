#!/usr/bin/env node
const { spawn, execSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

const isWindows = os.platform() === 'win32';
const isMac = os.platform() === 'darwin';

const colors = {
  reset: '\x1b[0m', green: '\x1b[32m', yellow: '\x1b[33m',
  red: '\x1b[31m', blue: '\x1b[34m', cyan: '\x1b[36m',
};

function log(msg, color = 'reset') {
  console.log(`${colors[color]}${msg}${colors.reset}`);
}

function checkMongoDB() {
  return new Promise((resolve) => {
    const check = spawn('mongosh', ['--eval', 'db.adminCommand({ ping: 1 })'], { stdio: 'pipe', shell: true });
    let out = '';
    check.stdout.on('data', (d) => { out += d; });
    check.stderr.on('data', (d) => { out += d; });
    check.on('close', (code) => resolve(code === 0));
    setTimeout(() => { check.kill(); resolve(false); }, 3000);
  });
}

function startMongoDB() {
  return new Promise((resolve, reject) => {
    log('正在启动 MongoDB...', 'yellow');
    let cmd = isMac ? 'brew services start mongodb-community' : isWindows ? 'net start MongoDB' : 'sudo systemctl start mongod';
    const s = spawn(cmd, { stdio: 'inherit', shell: true });
    s.on('close', (code) => {
      if (code === 0 || code === null) { log('MongoDB 启动命令已执行', 'green'); setTimeout(resolve, 3000); }
      else reject(new Error('MongoDB 启动失败'));
    });
  });
}

function startBackend() {
  return new Promise((resolve, reject) => {
    log('正在启动后端...', 'blue');
    const dir = path.join(__dirname, 'server');
    const envPath = path.join(dir, '.env');
    if (!fs.existsSync(envPath)) {
      log('正在创建 .env...', 'yellow');
      fs.writeFileSync(envPath, 'PORT=5000\nMONGODB_URI=mongodb://localhost:27017/psychology-test\nJWT_SECRET=psych-test-secret-2024\n');
    }
    if (!fs.existsSync(path.join(dir, 'node_modules'))) {
      log('正在安装后端依赖...', 'yellow');
      try { execSync('npm install', { cwd: dir, stdio: 'inherit' }); } catch { reject(new Error('后端依赖安装失败')); return; }
    }
    const proc = spawn('node', ['server.js'], { cwd: dir, stdio: 'pipe', shell: true });
    proc.stdout.on('data', (d) => {
      const s = d.toString();
      if (s.includes('服务器运行在端口')) { log('后端启动成功: http://localhost:5000', 'green'); resolve(proc); }
      process.stdout.write(colors.cyan + '[后端] ' + colors.reset + s);
    });
    proc.stderr.on('data', (d) => process.stderr.write(colors.cyan + '[后端] ' + colors.reset + d));
    proc.on('error', reject);
    setTimeout(() => { if (!proc.exitCode) { log('后端启动超时，可能仍在运行', 'yellow'); resolve(proc); } }, 10000);
  });
}

function startFrontend() {
  return new Promise((resolve, reject) => {
    log('正在启动前端...', 'blue');
    const dir = path.join(__dirname, 'client');
    if (!fs.existsSync(path.join(dir, 'node_modules'))) {
      log('正在安装前端依赖...', 'yellow');
      try { execSync('npm install', { cwd: dir, stdio: 'inherit' }); } catch { reject(new Error('前端依赖安装失败')); return; }
    }
    const proc = spawn('npx', ['vite', '--open'], { cwd: dir, stdio: 'pipe', shell: true });
    proc.stdout.on('data', (d) => {
      const s = d.toString();
      process.stdout.write(colors.yellow + '[前端] ' + colors.reset + s);
      const m = s.match(/Local:\s+(http:\/\/localhost:\d+)/);
      if (m) { log('前端启动成功: ' + m[1], 'green'); resolve({ proc, url: m[1] }); }
    });
    proc.stderr.on('data', (d) => process.stderr.write(colors.yellow + '[前端] ' + colors.reset + d));
    proc.on('error', reject);
    setTimeout(() => { if (!proc.exitCode) { log('前端启动超时，可能仍在运行', 'yellow'); resolve({ proc, url: 'http://localhost:5173' }); } }, 15000);
  });
}

async function main() {
  log('=================================', 'green');
  log('  心理测试网站 - 一键启动', 'green');
  log('=================================', 'green');
  console.log();

  let bp = null, fp = null;
  process.on('SIGINT', () => { log('\n正在关闭...', 'yellow'); if (bp) bp.kill(); if (fp) fp.kill(); process.exit(0); });

  try {
    log('检查 MongoDB...', 'blue');
    if (!(await checkMongoDB())) {
      log('MongoDB 未运行，尝试启动...', 'yellow');
      try {
        await startMongoDB();
      } catch (err) {
        log('MongoDB 启动失败，但继续启动前后端...', 'yellow');
        log('测试题目可以正常查看，但注册/登录/保存结果功能不可用', 'cyan');
        log('需要完整功能请修复 MongoDB 或使用云数据库', 'cyan');
        console.log();
      }
    } else { log('MongoDB 已运行', 'green'); }

    bp = await startBackend();
    const { proc, url } = await startFrontend();
    fp = proc;

    console.log();
    log('=================================', 'green');
    log('  访问地址: ' + url, 'cyan');
    log('  按 Ctrl+C 停止', 'yellow');
    log('=================================', 'green');
  } catch (err) {
    log('启动失败: ' + err.message, 'red');
    if (bp) bp.kill(); if (fp) fp.kill();
    process.exit(1);
  }
}

main();
