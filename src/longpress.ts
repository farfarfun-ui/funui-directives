import type { Directive, DirectiveBinding } from "vue";
import { isFunction, subAfter, subBefore } from "@farfarfun-ui/utils";

interface LongpressEl extends HTMLElement {
  _longpressCleanup?: () => void;
}

export const longpress: Directive<LongpressEl, () => void> = {
  mounted(el: LongpressEl, binding: DirectiveBinding<() => void>) {
    const cb = binding.value;
    if (!cb || !isFunction(cb)) {
      throw new Error(
        '[Directive: longpress]: need callback and callback must be a function! Like v-longpress="callback"'
      );
    }

    let timer: ReturnType<typeof setTimeout> | null = null;
    let interTimer: ReturnType<typeof setInterval> | null = null;
    let num = 500;
    let interNum = 0;
    const isInter = binding.arg?.includes(":") ?? false;

    if (isInter && binding.arg) {
      num = Number(subBefore(binding.arg, ":"));
      interNum = Number(subAfter(binding.arg, ":"));
    } else if (binding.arg) {
      num = Number(binding.arg);
    }

    const clear = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      if (interTimer) {
        clearInterval(interTimer);
        interTimer = null;
      }
    };

    const onDownInter = (ev: PointerEvent) => {
      ev.preventDefault();
      if (interTimer === null) {
        interTimer = setInterval(() => cb(), interNum);
      }
    };

    const onDown = (ev: PointerEvent) => {
      clear();
      ev.preventDefault();
      if (timer === null) {
        timer = isInter
          ? setTimeout(() => {
              cb();
              onDownInter(ev);
            }, num)
          : setTimeout(() => cb(), num);
      }
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", clear);
    el.addEventListener("pointerleave", clear);
    el._longpressCleanup = () => {
      clear();
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", clear);
      el.removeEventListener("pointerleave", clear);
    };
  },
  unmounted(el: LongpressEl) {
    el._longpressCleanup?.();
    delete el._longpressCleanup;
  }
};
