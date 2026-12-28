<template>
	<div :class="computedClasses">
		<!-- Input field -->
		<input
			ref="inputRef"
			class="my-input__field"
			:type="currentType"
			:id="internalName"
			:placeholder="placeholder"
			:value="internalValue"
			:required="required"
			:readonly="readonly"
			:disabled="disabled"
			@input="handleInput"
			@change="handleChange"
			@focus="(e) => handleFocus(e, true)"
			@blur="(e) => handleFocus(e, false)"
			@keydown.enter="handleEnter"
		/>

		<template v-if="props.type === 'password' && !disabled">
			<!-- Icon show password -->
			<svg
				v-if="showPassword"
				class="eye"
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 24 24"
				width="1em"
				height="1em"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
				@click="toggleVisibility"
			>
				<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
				<circle cx="12" cy="12" r="3" />
				<path d="M3 3l18 18" />
			</svg>

			<!-- Icon hide password -->
			<svg
				v-else
				class="eye"
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 24 24"
				width="1em"
				height="1em"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
				@click="toggleVisibility"
			>
				<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
				<circle cx="12" cy="12" r="3" />
			</svg>
		</template>

		<!-- Shows any error -->
		<p v-if="error" class="my-input__error">
			<svg
				class="warning"
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 24 24"
				width="1em"
				height="1em"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="M12 3 22 20H2Z" />
				<path d="M12 9v5" />
				<circle cx="12" cy="17" r="0.5" fill="currentColor" />
			</svg>
			{{ error }}
		</p>
	</div>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, onMounted, ref, useTemplateRef, watch } from "vue";
import { generateName } from "@/helpers/utils";
import type { ErrorType, InputType } from "@/helpers/types";
import valid from "@/helpers/validation";

/**
 * Input component
 */

export interface IInputProps {
	name?: string;
	error?: string;
	placeholder?: string;
	value?: string;
	type?: InputType;
	strongPassword?: boolean;
	required?: boolean;
	readonly?: boolean;
	small?: boolean;
	disabled?: boolean;
}

const props = withDefaults(defineProps<IInputProps>(), {
	placeholder: "Enter a value",
	type: "text",
	strongPassword: true,
	small: false,
	disabled: false
});

const emit = defineEmits<{
	"my-input": [name: string, value: string | undefined];
	"my-change": [name: string | undefined, value: string | undefined];
	"my-focus": [name: string];
	"my-blur": [name: string];
	"my-error": [name: string, error: ErrorType | boolean];
}>();

const computedClasses = computed(() => [
	"my-input",
	{
		"my-input--has-error": !!props.error,
		"my-input--disabled": !!props.disabled,
		"my-input--small": !!props.small,
	},
]);
const internalValue = computed(() => props.value ?? "");
const currentType = computed(() => props.type !== "password" ? props.type : showPassword.value ? "text" : "password");

const internalName = ref(generateName("my-input", props.name));
const showPassword = ref(false);
const inputRef = useTemplateRef<HTMLInputElement>("inputRef");
const instance = getCurrentInstance();
let internals: ElementInternals | null = null;

watch(internalValue, (val) => {
  internals?.setFormValue(val);
});

onMounted(() => {
  const host = getHostElement();
  if (host && "attachInternals" in host) {
    try {
      internals = host.attachInternals();
      internals.setFormValue(internalValue.value);
    } catch {
      internals = null;
    }
  }
});

function handleEnter(event: KeyboardEvent) {
  if (event.isComposing || props.disabled || props.readonly) return;
  // Optionnel : évitez de soumettre sur Entrée si type="textarea" (non applicable ici, mais bon réflexe)
  event.preventDefault();

  const host = getHostElement();
  const form =
    internals?.form ?? (host?.closest("form") as HTMLFormElement | null);
  if (!form) return;

  if (typeof form.requestSubmit === "function")
    form.requestSubmit();
  else {
    form.dispatchEvent(
      new Event("submit", { cancelable: true, bubbles: true }),
    );
  }
}

function handleInput(event: Event) {
	const target = event.target as HTMLInputElement;
	emit("my-input", internalName.value, target.value || "");
}

function getHostElement(): HTMLElement | null {
  const root = inputRef.value?.getRootNode();
  if (root instanceof ShadowRoot) return root.host as HTMLElement;
  return (instance?.proxy?.$el as HTMLElement | undefined) ?? null;
}

function handleChange(event: Event) {
	const target = event.target as HTMLInputElement;
	emit("my-change", internalName.value, target.value || "");
}

function handleFocus(e: Event, focused: boolean) {
	if (focused) emit("my-focus", internalName.value);
	else {
		emit("my-blur", internalName.value);
		const target = e.target as HTMLInputElement;
		const error = checkInternalError(target.value);
		if (error) emit("my-error", internalName.value, error);
	}
}

function checkInternalError(value: string | number | undefined | null): ErrorType | undefined {
	if (props.required) {
		const test = valid["required"](value);
		if (typeof test !== "boolean") return test;
	}

	if (props.type === "email") return valid["email"](value);
	else if (props.type === "password") {
		if (props.strongPassword) return valid["strongPassword"](value);
		else return valid["password"](value);
	} else if (props.type === "number") return valid["number"](value);
	else if (props.type === "tel") return valid["phone"](value);
	else if (props.type === "url") return valid["url"](value);
	else if (props.type === "date") return valid["date"](value);
}

function toggleVisibility() {
	showPassword.value = !showPassword.value;
}
</script>

<style lang="css">
@import "@/styles/my-input.css";
</style>
