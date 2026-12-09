import type { Directive, DirectiveBinding } from "vue";

export type AuthValue = string | Array<string>;
export type AuthChecker = (value: AuthValue) => boolean;

/** 创建权限指令工厂：当 hasAuth(value) 为 false 时移除宿主 DOM */
export function createAuthDirective(
  hasAuth: AuthChecker
): Directive<HTMLElement, AuthValue> {
  return {
    mounted(el: HTMLElement, binding: DirectiveBinding<AuthValue>) {
      const { value } = binding;
      if (!value) {
        throw new Error(
          "[Directive: auth]: need auths! Like v-auth=\"['btn.add','btn.edit']\""
        );
      }
      if (!hasAuth(value)) {
        el.parentNode?.removeChild(el);
      }
    }
  };
}
