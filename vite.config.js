import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		vue(),
		vueDevTools(),
		createSvgIconsPlugin({
			// 指定需要缓存的图标文件夹
			iconDirs: [fileURLToPath(new URL('./src/assets/svg', import.meta.url))],
			// 指定symbolId格式
			symbolId: '[name]'
		})
	],
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url))
		}
	},
	css: {
		// css预处理器
		preprocessorOptions: {
			less: {
				charset: false,
				additionalData: '@import "./src/assets/css/theme.less";',
				alias: {
					'@': fileURLToPath(new URL('./src', import.meta.url))
				}
			}
		},
		'compilerOptions': {
			'baseUrl': './',
			'paths': {
				'@/*': ['src/*']
			}
		}
	},
	server: {
		port: 13133
	},
	build: {
		outDir: 'dist',
		sourcemap: false,
		minify: 'terser',
		assetsDir: './',
		terserOptions: {
			compress: {
				drop_console: true,
				drop_debugger: true
			}
		},
		rollupOptions: {
			output: {
				manualChunks: undefined
			}
		}
	}
})
