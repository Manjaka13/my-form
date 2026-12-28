/**
 * MyForm – Registration of all Web Components
 */

import "@/styles/vars.css";
import { defineCustomElement } from "vue";

import MyButton from "@/components/MyButton.ce.vue";
import MySpinner from "@/components/MySpinner.ce.vue";
import MySwitch from "@/components/MySwitch.ce.vue";
import MyClamp from "@/components/MyClamp.ce.vue";
import MyGroup from "@/components/MyGroup.ce.vue";
import MyForm from "@/components/MyForm.ce.vue";
import MyInputWrapper from "@/components/MyInputWrapper.ce.vue";
import MyInput from "@/components/MyInput.ce.vue";
import MySelect from "@/components/MySelect.ce.vue";

const components = {
  "my-button": MyButton,
  "my-spinner": MySpinner,
  "my-switch": MySwitch,
  "my-clamp": MyClamp,
  "my-group": MyGroup,
  "my-form": MyForm,
  "my-input-wrapper": MyInputWrapper,
  "my-input": MyInput,
  "my-select": MySelect,
} as const;

Object.entries(components).forEach(([tag, component]) => {
  if (!customElements.get(tag)) {
    const ElementConstructor = defineCustomElement(component, {
      shadowRoot: true,
    });

    if (tag === "my-button" || tag === "my-input" || tag === "my-select") {
      (
        ElementConstructor as unknown as { formAssociated?: boolean }
      ).formAssociated = true;
    }

    customElements.define(tag, ElementConstructor);
  }
});
