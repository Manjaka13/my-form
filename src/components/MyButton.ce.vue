<template>
  <button
    ref="buttonRef"
    :type="type"
    :class="computedClasses"
    :disabled="disabled"
    :title="myTitle"
    @click="handleClick"
  >
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
import {
  computed,
  getCurrentInstance,
  onMounted,
  ref,
  useTemplateRef,
} from "vue";
import type { ColorType, ButtonType } from "@/helpers/types";
import { BUTTON_TYPES } from "@/helpers/const";
import { generateName } from "@/helpers/utils";

/**
 * Simple button
 */

export interface IButtonProps {
  name?: string;
  color?: ColorType;
  disabled?: boolean;
  type?: ButtonType;
  small?: boolean;
  fill?: boolean;
  myTitle?: string;
}

const props = withDefaults(defineProps<IButtonProps>(), {
  color: "theme",
  disabled: false,
  type: BUTTON_TYPES[0],
  small: false,
  fill: false,
});

const emit = defineEmits<{
  "my-click": [name: string];
}>();

const buttonRef = useTemplateRef<HTMLButtonElement>("buttonRef");
const instance = getCurrentInstance();
let internals: ElementInternals | null = null;

const computedClasses = computed(() => [
  "my-button",
  `my-button--${props.color}`,
  {
    "my-button--disabled": !!props.disabled,
    "my-button--small": !!props.small,
    "my-button--fill": !!props.fill,
  },
]);

const internalName = ref(generateName("my-button", props.name));

onMounted(() => {
  const host = instance?.proxy?.$el as HTMLElement | undefined;
  if (host && "attachInternals" in host) {
    try {
      internals = host.attachInternals();
    } catch {
      internals = null;
    }
  }
});

function handleClick(e: MouseEvent) {
  console.log("[my-button] raw click", {
    disabled: props.disabled,
    type: props.type,
    target: (e.target as HTMLElement)?.tagName,
  });
  if (props.disabled) return;
  emit("my-click", internalName.value);

  if (props.type === "submit") {
    const host = document.querySelector("my-button")?.shadowRoot?.host as
      | HTMLElement
      | undefined;
    const root = buttonRef.value?.getRootNode();
    const resolvedHost =
      root instanceof ShadowRoot
        ? (root.host as HTMLElement)
        : (host ?? buttonRef.value);
    const form = resolvedHost?.closest("form") as HTMLFormElement | null;
    console.log("[my-button] resolved form", form);
    form?.requestSubmit();
  }
}
</script>

<style lang="css">
@import "@/styles/my-button.css";
</style>
