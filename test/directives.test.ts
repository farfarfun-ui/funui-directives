import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent } from "vue";
import {
  createAuthComponent,
  createAuthDirective,
  createCopyDirective,
  longpress,
  optimize,
  Ripple
} from "../src";

describe("@farfarfun-ui/directives", () => {
  it("createAuthComponent conditionally renders default slot", () => {
    const Auth = createAuthComponent(v => v === "btn.allow");
    const w1 = mount(Auth, {
      props: { value: "btn.allow" },
      slots: { default: "<span>ok</span>" }
    });
    expect(w1.text()).toBe("ok");
    const w2 = mount(Auth, {
      props: { value: "btn.deny" },
      slots: { default: "<span>no</span>" }
    });
    expect(w2.text()).toBe("");
  });

  it("createAuthDirective removes unauthorized elements", () => {
    const auth = createAuthDirective(v => v === "btn.allow");
    const Comp = defineComponent({
      directives: { auth },
      template:
        '<div><button class="ok" v-auth="\'btn.allow\'">ok</button><button class="no" v-auth="\'btn.deny\'">no</button></div>'
    });
    const wrapper = mount(Comp);
    expect(wrapper.find(".ok").exists()).toBe(true);
    expect(wrapper.find(".no").exists()).toBe(false);
  });

  it("optimize debounces event handlers", () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const Comp = defineComponent({
      directives: { optimize },
      setup: () => ({ opts: { event: "click", fn, timeout: 100 } }),
      template: '<button v-optimize="opts">click</button>'
    });
    const wrapper = mount(Comp);
    wrapper.find("button").trigger("click");
    wrapper.find("button").trigger("click");
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(120);
    expect(fn).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it("longpress triggers callback after hold duration", () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const Comp = defineComponent({
      directives: { longpress },
      setup: () => ({ fn }),
      template: '<button v-longpress:200="fn">hold</button>'
    });
    const wrapper = mount(Comp);
    wrapper.find("button").trigger("pointerdown");
    vi.advanceTimersByTime(220);
    expect(fn).toHaveBeenCalledTimes(1);
    wrapper.find("button").trigger("pointerup");
    vi.useRealTimers();
  });

  it("createCopyDirective and Ripple mount cleanly", () => {
    const copyDir = createCopyDirective();
    const Comp = defineComponent({
      directives: { copy: copyDir, ripple: Ripple },
      template: '<button v-copy="\'hello\'" v-ripple>copy</button>'
    });
    const wrapper = mount(Comp);
    expect(wrapper.find("button").exists()).toBe(true);
    wrapper.unmount();
  });
});
