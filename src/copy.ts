import { copyTextToClipboard } from "@farfarfun-ui/utils";
import type { Directive, DirectiveBinding } from "vue";

export interface CopyEl extends HTMLElement {
  copyValue?: string;
  _copyCleanup?: () => void;
}

export interface CreateCopyDirectiveOptions {
  onSuccess?: (value: string) => void;
  onError?: (value: string) => void;
}

/** 创建文本复制指令（默认双击复制，可通过 v-copy:click 指定事件） */
export function createCopyDirective(
  options: CreateCopyDirectiveOptions = {}
): Directive<CopyEl, string> {
  return {
    mounted(el: CopyEl, binding: DirectiveBinding<string>) {
      const { value } = binding;
      if (!value) return;
      el.copyValue = value;
      const eventName = binding.arg ?? "dblclick";
      const handler = () => {
        const current = el.copyValue ?? "";
        if (copyTextToClipboard(current)) {
          options.onSuccess?.(current);
        } else {
          options.onError?.(current);
        }
      };
      el.addEventListener(eventName, handler);
      el._copyCleanup = () => el.removeEventListener(eventName, handler);
    },
    updated(el: CopyEl, binding: DirectiveBinding<string>) {
      el.copyValue = binding.value;
    },
    unmounted(el: CopyEl) {
      el._copyCleanup?.();
      delete el._copyCleanup;
    }
  };
}

export const copy: Directive<CopyEl, string> = createCopyDirective();
