
const fs = require('fs');

// 检查图标文件是否存在
const hasIcon = fs.existsSync('./public/icon.png') || fs.existsSync('./public/icon.icns');

module.exports = {
  packagerConfig: {
    name: 'IntelliPlan AI',
    executableName: 'IntelliPlan',
    ...(hasIcon && { icon: './public/icon' }), // 只有当图标存在时才设置
  },
  rebuildConfig: {},
  makers: [
    // Windows 安装包 (Squirrel)
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        name: 'intelliplan_ai',
        authors: 'IntelliPlan Team',
        exe: 'IntelliPlan.exe',
        description: 'IntelliPlan AI - 智能工程进度管理系统',
      },
    },
    // macOS 安装包 (DMG)
    {
      name: '@electron-forge/maker-dmg',
      config: {
        format: 'ULFO',
        ...(fs.existsSync('./public/dmg-background.png') && { background: './public/dmg-background.png' }),
        ...(fs.existsSync('./public/icon.icns') && { icon: './public/icon.icns' }),
      },
    },
    // macOS 通用 Zip (备用)
    {
      name: '@electron-forge/maker-zip',
      platforms: ['darwin'],
    },
    // Linux (可选)
    {
      name: '@electron-forge/maker-deb',
      config: {},
    },
    {
      name: '@electron-forge/maker-rpm',
      config: {},
    },
  ],
};
