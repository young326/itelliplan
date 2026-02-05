
const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');

// 处理安装/卸载时的快捷方式创建 (Windows)
try {
  if (require('electron-squirrel-startup')) {
    app.quit();
  }
} catch (e) {
  // 在非Windows平台上，electron-squirrel-startup模块可能不存在，忽略错误
  console.log('electron-squirrel-startup not found (expected on non-Windows platforms)');
}

const createWindow = () => {
  // 检查图标文件是否存在
  let iconPath = null;
  const potentialIconPath = path.join(__dirname, 'public/icon.png');
  if (fs.existsSync(potentialIconPath)) {
    iconPath = potentialIconPath;
  }
  
  // 创建浏览器窗口
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 768,
    title: 'IntelliPlan AI',
    icon: iconPath, // 如果图标不存在，使用默认图标
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false, 
      preload: path.join(__dirname, 'preload.js'),
    },
    // 隐藏默认菜单栏 (Windows/Linux)，Mac依然保留顶部菜单
    autoHideMenuBar: true, 
  });

  // 加载应用
  // 直接加载根目录下的 index.html
  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // 打开开发工具 (可选，发布时建议注释掉)
  // mainWindow.webContents.openDevTools();
};

// Electron 初始化完成
app.whenReady().then(() => {
  createWindow();

  // macOS 特性：点击 Dock 图标且无窗口打开时，重新创建窗口
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// 所有窗口关闭时退出应用 (Windows/Linux)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
