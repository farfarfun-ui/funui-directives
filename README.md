# @farfarfun-ui/directives

面向 Vue 3 的常用交互指令与权限控制集合，内置剪贴板复制、长按、防抖/节流、水波纹与可注入鉴权逻辑的 `v-auth` / `<Auth>` 组件工厂。

## 安装

```bash
pnpm add @farfarfun-ui/directives
```

## 核心功能

| 能力 | 导出 | 说明 |
| --- | --- | --- |
| **文本复制** | `copy`、`createCopyDirective(opts)` | 默认双击复制（`v-copy="text"`），可指定触发事件（`v-copy:click="text"`），支持注入 `onSuccess` / `onError` 回调 |
| **长按触发** | `longpress` | 支持延时单次触发（`v-longpress:500="fn"`）与持续间隔触发（`v-longpress:500:100="fn"`） |
| **事件防抖 / 节流** | `optimize` | 声明式防抖（`v-optimize` / `v-optimize:debounce`）与节流（`v-optimize:throttle`），自动随卸载清理监听器 |
| **水波纹反馈** | `Ripple` / `ripple` | Material 风格点击水波纹，支持 `.center` / `.circle` 修饰符与自定义颜色类 |
| **权限控制** | `createAuthDirective(hasAuth)`、`createAuthComponent(hasAuth)` | 由宿主注入权限判定函数 `hasAuth`，无权限时自动移除 DOM 或跳过插槽渲染 |

## 使用方法

### 1. 一键安装到 Vue 应用

```ts
import { createApp } from "vue";
import "@farfarfun-ui/directives/style.css"; // Ripple 水波纹样式
import { createAuthComponent, installDirectives } from "@farfarfun-ui/directives";
import App from "./App.vue";

const hasAuth = (code: string | string[]) => {
  // 接入你自己的权限列表判断逻辑
  return true;
};

const app = createApp(App);

installDirectives(app, {
  hasAuth,
  copy: {
    onSuccess: () => console.log("复制成功"),
    onError: () => console.warn("复制失败")
  }
});

// 可选：同步注册 <Auth> 包装组件
app.component("Auth", createAuthComponent(hasAuth));

app.mount("#app");
```

### 2. 在模板中使用各指令

```vue
<template>
  <!-- 权限控制：指令或组件两种写法 -->
  <el-button v-auth="'user:create'">新建用户</el-button>
  <Auth :value="['user:delete']">
    <el-button type="danger">删除</el-button>
  </Auth>

  <!-- 复制文本：默认双击复制，:click 改为单击复制 -->
  <span v-copy="shareLink">双击复制链接</span>
  <el-button v-copy:click="shareLink">点击复制</el-button>

  <!-- 长按：按住 500ms 后每 100ms 持续触发 -->
  <el-button v-longpress:500:100="onZoomIn">长按放大</el-button>

  <!-- 防抖与节流 -->
  <el-button v-optimize="{ event: 'click', fn: onSubmit, timeout: 300 }">
    防抖提交
  </el-button>
  <el-button v-optimize:throttle="{ event: 'click', fn: onRefresh, timeout: 1000 }">
    节流刷新
  </el-button>

  <!-- 点击水波纹 -->
  <div v-ripple="{ class: 'text-gray-300' }">点击出现水波纹</div>
</template>
```

## 开发与校验

```bash
pnpm run build      # vite build + vue-tsc 类型声明
pnpm run typecheck  # vue-tsc --noEmit
pnpm run test       # vitest run -c test/vitest.config.ts
```

## License

MIT
