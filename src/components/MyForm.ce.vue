<template>
	<form class="my-form" @submit="handleSubmit">
		<my-group :myTitle="myTitle" :small="small">
			<slot></slot>
		</my-group>
	</form>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { generateName } from "@/helpers/utils";

export interface IFormProps {
	name?: string;
	myTitle?: string;
	small?: boolean;
}

const props = defineProps<IFormProps>();

const emit = defineEmits<{
	"my-submit": [name: string];
}>();

const internalName = ref(generateName("my-form", props.name));

function handleSubmit(event: Event) {
	event.preventDefault();
	emit("my-submit", internalName.value);
}
</script>

<style lang="css">
@import "@/styles/my-form.css";
</style>
