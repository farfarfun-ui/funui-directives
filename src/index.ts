import type { App } from "vue";
import { createAuthDirective, type AuthChecker } from "./auth";
import {
  copy,
  createCopyDirective,
  type CreateCopyDirectiveOptions
} from "./copy";
import { longpress } from "./longpress";
import { optimize } from "./optimize";
import { Ripple, ripple } from "./ripple";

export {
  createAuthComponent,
  createAuthDirective,
  type AuthChecker,
  type AuthValue
} from "./auth";
export {
  copy,
  createCopyDirective,
  type CopyEl,
  type CreateCopyDirectiveOptions
} from "./copy";
export { longpress } from "./longpress";
export { optimize, type OptimizeOptions } from "./optimize";
export {
  Ripple,
  ripple,
  type RippleOptions,
  type RippleDirectiveBinding
} from "./ripple";

export interface DirectivesPluginOptions {
  hasAuth?: AuthChecker;
  copy?: CreateCopyDirectiveOptions;
}

export function installDirectives(
  app: App,
  options: DirectivesPluginOptions = {}
) {
  app.directive("copy", options.copy ? createCopyDirective(options.copy) : copy);
  app.directive("longpress", longpress);
  app.directive("optimize", optimize);
  app.directive("ripple", Ripple);
  if (options.hasAuth) {
    app.directive("auth", createAuthDirective(options.hasAuth));
  }
}

export default {
  install: installDirectives
};
