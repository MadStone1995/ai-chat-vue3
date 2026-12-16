# ai-chat-vue3

AI 聊天应用（Vue 3 版）——「前端转 AI 应用开发」6 个月计划里的作品 1。
目标是做出一个可演示的 AI 对话应用：会话管理、流式输出、Markdown 渲染、虚拟列表、暗色模式、移动端适配。

## 技术栈

| 用途 | 选型 | 版本 |
|---|---|---|
| 框架 | Vue 3（Composition API + `<script setup>`） | 3.5.47 |
| 语言 | TypeScript | 6.0.3 |
| 构建 | Vite | 8.4.3 |
| 状态管理 | Pinia | 4.1.0 |
| 路由 | Vue Router | 5.7.1 |
| 组件库 | Element Plus + @element-plus/icons-vue | 2.14.9 |
| 包管理 | pnpm | 12.29.0 |
| 运行环境 | Node.js | v25.2.1（Vite 8 要求 ≥ 20.19 或 22.12） |

## 创建过程

环境：Node v25.2.1（nvm 管理）、pnpm 12.29.0、create-vite 9.4.1。

**1. 生成 vue-ts 模板**

仓库里已经有 README，所以先生成到临时目录，再合并进仓库根目录（保留原 README）：

```bash
pnpm create vite@latest .scaffold --template vue-ts
rsync -a --exclude README.md .scaffold/ ./
rm -rf .scaffold
```

**2. 安装依赖**

```bash
pnpm install
pnpm add pinia vue-router element-plus @element-plus/icons-vue
```

**3. 调整配置与入口**

- `package.json`：`name` 改为 `ai-chat-vue3`
- `index.html`：`lang` 改为 `zh-CN`，标题改为「AI Chat · Vue3」
- `tsconfig.app.json`：`types` 增加 `element-plus/global`，让模板里的 `el-*` 组件有类型提示
- `src/main.ts`：依次挂载 Pinia、Vue Router、Element Plus，并引入 `element-plus/dist/index.css`
- `src/App.vue`：改为只渲染 `<router-view />`
- 删除模板自带的 `HelloWorld.vue` 与演示图片

**4. 补齐目录与基础代码**

新建 `src/api`、`src/composables`、`src/stores`、`src/types`、`src/router`、`src/views`，并写入最小可运行代码（类型定义、会话 store、路由表、聊天页）。

**5. 验证**

- `pnpm build`：`vue-tsc` 类型检查 + `vite build` 打包通过
- 本地预览：页面渲染正常、控制台无报错；「新建对话」能创建会话并出现在侧栏，选中后右侧显示标题

**6. 提交并推送**

```bash
git add -A
git commit -m "搭建 Vue3 + TS 骨架：Pinia、Vue Router、Element Plus 与目录结构"
git push
```

## 目录结构

```
ai-chat-vue3/
├── index.html              # 入口 HTML
├── package.json            # 依赖与脚本
├── pnpm-lock.yaml          # 锁定依赖版本
├── tsconfig.json           # TS 工程引用（app + node）
├── tsconfig.app.json       # 前端代码的 TS 配置
├── tsconfig.node.json      # vite.config.ts 的 TS 配置
├── vite.config.ts          # Vite 配置
├── public/                 # 静态资源（不参与打包）
└── src/
    ├── api/                # 与后端通信的请求函数（占位）
    ├── components/         # 可复用展示组件（占位）
    ├── composables/        # 组合式函数：流式解析、滚动等（占位）
    ├── router/
    │   └── index.ts        # 路由表
    ├── stores/
    │   └── conversation.ts # 会话状态（Pinia）
    ├── types/
    │   └── chat.ts         # Conversation / Message / Role 类型
    ├── views/
    │   └── ChatView.vue    # 聊天页（Element Plus 布局）
    ├── App.vue             # 根组件，渲染 router-view
    ├── main.ts             # 应用入口，挂载 Pinia / Router / Element Plus
    └── style.css           # 全局样式
```

## 目录职责约定

- `api/`：只放请求函数和请求相关的类型，不放业务状态。
- `stores/`：只放跨组件共享的状态与修改它的方法。
- `composables/`：放可复用的逻辑（如 SSE 流式解析、滚动控制），不依赖具体页面。
- `components/`：放展示组件，尽量不持有业务状态，通过 props / emits 通信。
- `views/`：放路由页面，负责把 store、composables、components 组装起来。
- `types/`：放跨模块共享的类型定义。

## 常用命令

```bash
pnpm dev        # 启动开发服务器
pnpm build      # 类型检查 + 生产打包
pnpm preview    # 本地预览打包结果
pnpm add xxx    # 添加依赖
```

## 后续迭代

- [ ] 接入后端 SSE 流式对话（fetch + ReadableStream）
- [ ] Markdown 渲染与代码高亮
- [ ] 消息虚拟列表
- [ ] 暗色模式
- [ ] 移动端适配
- [ ] Element Plus 改为按需引入，减小打包体积（当前全量引入，JS 约 1 MB）
