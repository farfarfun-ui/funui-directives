import {
  debounce,
  isArray,
  isFunction,
  isObject,
  throttle
} from "@farfarfun-ui/utils";
import type { Directive, DirectiveBinding } from "vue";

export interface OptimizeOptions {
  /** 事件名 */
  event: string;
  /** 事件触发的方法 */
  fn: (...params: any[]) => any;
  /** 是否立即执行 */
  immediate?: boolean;
  /** 防抖或节流的延迟时间（防抖默认 200ms、节流默认 1000ms） */
  timeout?: number;
  /** 传递的参数 */
  params?: any;
}

interface OptimizeEl extends HTMLElement {
  _optimizeCleanup?: () => void;
}

/** 防抖（v-optimize 或 v-optimize:debounce）、节流（v-optimize:throttle）指令 */
export const optimize: Directive<OptimizeEl, OptimizeOptions> = {
  mounted(el: OptimizeEl, binding: DirectiveBinding<OptimizeOptions>) {
    const { value } = binding;
    const optimizeType = binding.arg ?? "debounce";
    if (optimizeType !== "debounce" && optimizeType !== "throttle") {
      throw new Error(
        "[Directive: optimize]: only `debounce` and `throttle` are supported"
      );
    }
    if (!value || !value.event || !isFunction(value.fn)) {
      throw new Error(
        "[Directive: optimize]: `event` and `fn` are required, and `fn` must be a function"
      );
    }

    let params = value.params;
    if (params !== undefined) {
      if (isArray(params)) {
        // keep as array
      } else if (isObject(params)) {
        params = [params];
      } else {
        throw new Error(
          "[Directive: optimize]: `params` must be an array or object"
        );
      }
    }

    const wrapped =
      optimizeType === "debounce"
        ? debounce(
            params ? () => value.fn(...params) : value.fn,
            value.timeout ?? 200,
            value.immediate ?? false
          )
        : throttle(
            params ? () => value.fn(...params) : value.fn,
            value.timeout ?? 1000
          );

    el.addEventListener(value.event, wrapped as EventListener);
    el._optimizeCleanup = () => {
      el.removeEventListener(value.event, wrapped as EventListener);
    };
  },
  unmounted(el: OptimizeEl) {
    el._optimizeCleanup?.();
    delete el._optimizeCleanup;
  }
};
