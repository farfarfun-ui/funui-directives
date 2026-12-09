# @farfarfun-ui/directives

Vue 3 常用交互与权限指令集（`copy`、`longpress`、`optimize`、`ripple`、`createAuthDirective`）。

## 安装

```bash
pnpm add @farfarfun-ui/directives
```

## 使用

```ts
import { createApp } from "vue";
import "@farfarfun-ui/directives/style.css";
import { installDirectives } from "@farfarfun-ui/directives";

const app = createApp(App);
installDirectives(app, {
  hasAuth: code => true,
  copy: { onSuccess: () => console.log("copied") }
});
```
