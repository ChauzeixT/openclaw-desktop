const { contextBridge, ipcRenderer } = require('electron');

// 暴露安全的 API 给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
    // 窗口控制
    minimize: () => ipcRenderer.send('window-minimize'),
    maximize: () => ipcRenderer.send('window-maximize'),
    close: () => ipcRenderer.send('window-close'),
    isMaximized: () => ipcRenderer.invoke('window-is-maximized'),
    
    // 退出程序
    quit: () => ipcRenderer.send('app-quit'),
    hideToTray: () => ipcRenderer.send('app-hide-to-tray'),
    
    // 置顶
    setAlwaysOnTop: (flag) => ipcRenderer.send('window-always-on-top', flag),
    
    // 外部链接
    openExternal: (url) => ipcRenderer.send('open-external', url),
    
    // 系统信息
    getAppVersion: () => process.env.npm_package_version,
    getPlatform: () => process.platform,
    
    // 监听关闭弹窗事件
    onShowCloseModal: (callback) => ipcRenderer.on('show-close-modal', callback)
});
