import "./register";
import "./components.d.ts";

export * from "@/helpers/const";
export * from "@/helpers/types";

export type {
	IButtonElement,
	IClampElement,
	IFormElement,
	IGroupElement,
	IInputElement,
	IInputWrapperElement,
	ISelectElement,
	ISpinnerElement,
	ISwitchElement,
} from "./components.d.ts";

export type { IButtonProps } from "@/components/MyButton.ce.vue";
export type { IClampProps } from "@/components/MyClamp.ce.vue";
export type { IFormProps } from "@/components/MyForm.ce.vue";
export type { IGroupProps } from "@/components/MyGroup.ce.vue";
export type { IInputProps } from "@/components/MyInput.ce.vue";
export type { IInputWrapperProps } from "@/components/MyInputWrapper.ce.vue";
export type { ISelectProps } from "@/components/MySelect.ce.vue";
export type { ISpinnerProps } from "@/components/MySpinner.ce.vue";
export type { ISwitchProps } from "@/components/MySwitch.ce.vue";
