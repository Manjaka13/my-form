import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { resolve } from "path";
import dts from "unplugin-dts/vite";

export default defineConfig({
	plugins: [
		vue({
			customElement: /\.ce\.vue$/,
			template: {
				compilerOptions: {
					isCustomElement: (tag) => tag.startsWith("my-"),
				},
			},
		}),
		dts({
			tsconfigPath: "./tsconfig.app.json",
			include: ["src"],
			bundleTypes: true,
			insertTypesEntry: true,
		}),
	],

	resolve: {
		alias: {
			"@": resolve(import.meta.dirname, "src"),
		},
	},

	build: {
		lib: {
			entry: resolve(import.meta.dirname, "src/lib.ts"),
			name: "MyForm",
			formats: ["es", "umd"],
			fileName: (format) => `my-form.${format}.js`,
			cssFileName: "my-form",
		},
		copyPublicDir: false,
		rollupOptions: {
			external: ["vue"],
			output: { globals: { vue: "Vue" } },
		},
	},
});
