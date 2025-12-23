# 五子棋游戏 (Gomoku Game)

一个使用TypeScript和Canvas开发的简单五子棋游戏。

## 功能特性

- 15x15标准棋盘
- 黑白双方对战
- 自动胜负判断
- 精美的UI设计
- 响应式布局

## 技术栈

- TypeScript
- HTML5 Canvas
- CSS3
- Vite（构建工具）

## 安装与运行

### 1. 安装依赖

如果遇到npm缓存权限问题，请先运行：

```bash
sudo chown -R $(whoami) ~/.npm
```

然后安装依赖：

```bash
cd gomoku-game
npm install
```

### 2. 开发模式

```bash
npm run dev
```

在浏览器中打开 `http://localhost:5173` 即可开始游戏。

### 3. 类型检查

```bash
npm run typecheck
```

### 4. 构建生产版本

```bash
npm run build
```

构建后的文件将在 `dist` 目录中。

### 5. 预览生产版本

```bash
npm run preview
```

## 游戏规则

1. 黑棋先行，双方轮流落子
2. 先将五个棋子连成一线（横、竖、斜）的一方获胜
3. 点击棋盘交叉点落子

## 项目结构

```
gomoku-game/
├── index.html          # 主HTML文件
├── src/
│   ├── main.ts        # 游戏主逻辑
│   └── styles.css     # 样式文件
├── package.json       # 项目配置
├── tsconfig.json      # TypeScript配置
└── README.md          # 项目说明
```

## 开发说明

- 使用ES模块（import/export）语法
- 代码中包含详细的中文注释
- 遵循TypeScript严格模式
