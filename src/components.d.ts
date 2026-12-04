/**
 * Type declarations for MyForm Web Components
 */

import type { IButtonProps } from "@/components/MyButton.ce.vue";
import type { IClampProps } from "@/components/MyClamp.ce.vue";
import type { IFormProps } from "@/components/MyForm.ce.vue";
import type { IGroupProps } from "@/components/MyGroup.ce.vue";
import type { IInputProps } from "@/components/MyInput.ce.vue";
import type { IInputWrapperProps } from "@/components/MyInputWrapper.ce.vue";
import type { ISelectProps } from "@/components/MySelect.ce.vue";
import type { ISpinnerProps } from "@/components/MySpinner.ce.vue";
import type { ISwitchProps } from "@/components/MySwitch.ce.vue";

export interface IButtonElement extends HTMLElement, IButtonProps {}
export interface IClampElement extends HTMLElement, IClampProps {}
export interface IFormElement extends HTMLElement, IFormProps {}
export interface IGroupElement extends HTMLElement, IGroupProps {}
export interface IInputElement extends HTMLElement, IInputProps {}
export interface IInputWrapperElement extends HTMLElement, IInputWrapperProps {}
export interface ISelectElement extends HTMLElement, ISelectProps {}
export interface ISpinnerElement extends HTMLElement, ISpinnerProps {}
export interface ISwitchElement extends HTMLElement, ISwitchProps {}

declare global {
	interface HTMLElementTagNameMap {
		"my-button": IButtonElement;
		"my-clamp": IClampElement;
		"my-form": IFormElement;
		"my-group": IGroupElement;
		"my-input": IInputElement;
		"my-input-wrapper": IInputWrapperElement;
		"my-select": ISelectElement;
		"my-spinner": ISpinnerElement;
		"my-switch": ISwitchElement;
	}
}

export {};
