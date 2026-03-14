const { app, BrowserWindow, Tray, Menu, nativeImage, ipcMain, shell } = require('electron');
const path = require('path');

let mainWindow = null;
let tray = null;
let isQuitting = false;
const GATEWAY_URL = 'http://127.0.0.1:18789';

// 创建毛玻璃托盘图标
function createTrayIcon() {
    const size = 16;
    const canvas = Buffer.alloc(size * size * 4);
    
    // 渐变蓝色图标
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const i = (y * size + x) * 4;
            const gradient = (x + y) / (size * 2);
            canvas[i] = Math.floor(0x00 + gradient * 20);     // R
            canvas[i + 1] = Math.floor(0xd4 - gradient * 50); // G  
            canvas[i + 2] = 0xff;                             // B
            canvas[i + 3] = 0xff;                             // A
        }
    }
    
    return nativeImage.createFromBuffer(canvas, { width: size, height: size });
}

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        minWidth: 900,
        minHeight: 600,
        frame: false,  // 无边框窗口
        transparent: false,
        backgroundColor: '#1a1a2e',
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js')
        },
        show: false,
        icon: path.join(__dirname, 'icon.png')
    });

    // 加载本地 HTML
    mainWindow.loadFile('index.html');

    mainWindow.once('ready-to-show', () => {
        mainWindow.show();
        console.log('[OpenClaw] Desktop started');
    });

    // 关闭时最小化到托盘（默认行为）
    mainWindow.on('close', (event) => {
        if (!isQuitting) {
            event.preventDefault();
            mainWindow.hide();
        }
    });

    // 打开外部链接用默认浏览器
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
        if (url.startsWith('http')) {
            shell.openExternal(url);
        }
        return { action: 'deny' };
    });
}

function createTray() {
    const trayIcon = createTrayIcon();
    tray = new Tray(trayIcon);

    const contextMenu = Menu.buildFromTemplate([
        {
            label: '🦐 打开面板',
            click: () => {
                mainWindow.show();
                mainWindow.focus();
            }
        },
        {
            label: '🖥️ 控制面板',
            click: () => {
                shell.openExternal(GATEWAY_URL);
            }
        },
        { type: 'separator' },
        {
            label: '📌 置顶窗口',
            type: 'checkbox',
            checked: false,
            click: (menuItem) => {
                mainWindow.setAlwaysOnTop(menuItem.checked);
            }
        },
        {
            label: '🔄 开机自启动',
            type: 'checkbox',
            checked: app.getLoginItemSettings().openAtLogin,
            click: (menuItem) => {
                app.setLoginItemSettings({
                    openAtLogin: menuItem.checked,
                    path: app.getPath('exe')
                });
            }
        },
        { type: 'separator' },
        {
            label: '❌ 退出',
            click: () => {
                app.isQuitting = true;
                app.quit();
            }
        }
    ]);

    tray.setToolTip('OpenClaw Desktop 🦐');
    tray.setContextMenu(contextMenu);

    tray.on('double-click', () => {
        mainWindow.show();
        mainWindow.focus();
    });
    
    // 点击托盘图标显示窗口
    tray.on('click', () => {
        mainWindow.show();
        mainWindow.focus();
    });
}

// IPC 处理
function setupIPC() {
    // 窗口控制
    ipcMain.on('window-minimize', () => {
        mainWindow.minimize();
    });

    ipcMain.on('window-maximize', () => {
        if (mainWindow.isMaximized()) {
            mainWindow.unmaximize();
        } else {
            mainWindow.maximize();
        }
    });

    ipcMain.on('window-close', () => {
        // 弹出选择对话框
        mainWindow.webContents.send('show-close-modal');
    });

    ipcMain.on('app-quit', () => {
        console.log('[OpenClaw] 退出程序');
        // 真正退出程序
        isQuitting = true;
        app.quit();
    });

    ipcMain.on('app-hide-to-tray', () => {
        // 最小化到托盘
        mainWindow.hide();
    });

    ipcMain.handle('window-is-maximized', () => {
        return mainWindow.isMaximized();
    });

    // 置顶
    ipcMain.on('window-always-on-top', (event, flag) => {
        mainWindow.setAlwaysOnTop(flag);
    });

    // 打开外部链接
    ipcMain.on('open-external', (event, url) => {
        shell.openExternal(url);
    });
}

app.whenReady().then(() => {
    // 启用开机自启动
    app.setLoginItemSettings({
        openAtLogin: true,
        path: app.getPath('exe')
    });
    
    setupIPC();
    createWindow();
    createTray();
});

app.on('window-all-closed', () => {
    // 不退出，保持托盘
});

app.on('activate', () => {
    if (mainWindow === null) {
        createWindow();
    } else {
        mainWindow.show();
    }
});
