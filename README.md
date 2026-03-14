# OpenClaw Desktop 🦐

> 桌面端控制面板 - 集成 AI 助手、本地模型、系统监控

[English](./README.md) | [中文](./README_zh.md)

## 功能特性

- 💬 **本地对话** - 直接与 Ollama 本地模型对话
- 📊 **系统监控** - 实时 CPU、内存、Gateway 状态
- 🖥️ **托盘运行** - 最小化到系统托盘，保持后台运行
- ⚡ **开机自启** - 自动启动，无需手动运行

## 快速开始

### 前置要求

- [Node.js](https://nodejs.org/) 18+
- [Ollama](https://ollama.ai/) (本地模型服务)
- Windows/macOS/Linux

### 安装

```bash
cd openclaw-desktop
npm install
```

### 运行

```bash
# 首次运行需要安装依赖
npm install

# 开发模式
npm run dev
```

### 后台运行

不需要保持终端窗口：

```cmd
D:\openclaw_DIY\openclaw-desktop> start "" npm run dev
```

这会新开一个窗口并后台运行。

### 开机自启

**方式1：Windows 任务计划（推荐）**
1. 打开"任务计划程序"
2. 创建基本任务
3. 名称：OpenClaw Desktop
4. 触发：计算机启动
5. 操作：启动程序
6. 程序：`cmd.exe`
7. 参数：`/c start "" npm run dev` (工作目录设为 `D:\openclaw_DIY\openclaw-desktop`)

**方式2：运行脚本（管理员）**
```cmd
D:\openclaw_DIY\openclaw-desktop\setup-autostart.bat
```

### 构建 .exe

```cmd
npm run build
```
构建后运行 `dist\win-unpacked\OpenClaw Desktop.exe`

## 项目结构

```
openclaw-desktop/
├── index.html      # 主界面 (Electron renderer)
├── main.js        # Electron 主进程
├── preload.js     # 预加载脚本 (安全桥接)
├── package.json  # 项目配置
├── src-tauri/    # Tauri 配置 (可选桌面打包)
└── dist/         # 构建输出
```

## 配置

### 修改 Ollama 模型

编辑 `index.html` 中的配置：

```javascript
const OLLAMA_URL = 'http://127.0.0.1:11434';
const OLLAMA_MODEL = 'qwen2.5:7b';
```

### 修改 Gateway 地址

编辑 `main.js`：

```javascript
const GATEWAY_URL = 'http://127.0.0.1:18789';
```

## 使用说明

### 聊天功能

1. 在输入框输入消息
2. 按 Enter 或点击发送按钮
3. 消息将通过 Ollama 本地模型处理

### 系统托盘

- 双击托盘图标打开面板
- 右键托盘图标查看菜单
- 可设置开机自启动

### 窗口控制

- 顶部按钮：最小化、最大化、关闭
- 拖拽顶部区域移动窗口

## 开发

### 热重载

```bash
npm run dev
```

修改代码后会自动刷新。

### 构建桌面应用

```bash
# Tauri 构建 (需要 Rust)
npm run tauri build

# 或使用 electron-builder
npm run build
```

## 常见问题

### Ollama 连接失败

确保 Ollama 已启动：

```bash
ollama serve
```

### 端口占用

如果 18789 端口被占用，修改 `main.js` 中的 `GATEWAY_URL`。

## 技术栈

- [Electron](https://www.electronjs.org/) - 桌面应用框架
- [Ollama](https://ollama.ai/) - 本地 LLM 运行时
- [OpenClaw Gateway](https://github.com/openclaw/openclaw) - AI 网关

## License

MIT License
