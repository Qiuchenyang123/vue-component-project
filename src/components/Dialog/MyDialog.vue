<script setup lang="ts">
import { ElDialog, ElScrollbar } from 'element-plus'
import { computed, useAttrs, ref, unref, useSlots, watch, nextTick } from 'vue'
import { isNumber } from '@/utils/is'

const slots = useSlots()

const props = defineProps({
	modelValue: {
		type: Boolean,
		default: false
	},
	title: {
		type: String,
		default: 'Dialog'
	},
	top: {
		type: String,
		default: '15vh'
	},
	showClose: {
		type: Boolean,
		default: true
	},
	fullscreen: {
		type: Boolean,
		default: true
	},
	maxHeight: {
		type: [String, Number],
		default: '400px'
	},
	footer: {
		type: Boolean,
		default: true
	},
	confirmFn: {
		type: Function,
		default: () => () => {}
	}
})

const emit = defineEmits(['update:modelValue'])

const getBindValue = computed(() => {
	const delArr = ['fullscreen', 'title', 'maxHeight']
	const attrs = useAttrs()
	const obj = { ...attrs, ...props }
	for (const key in obj) {
		if (delArr.indexOf(key) !== -1) {
			delete obj[key]
		}
	}
	return obj
})

const isFullscreen = ref(false)

const toggleFull = () => {
	isFullscreen.value = !unref(isFullscreen)
}

const dialogHeight = ref(isNumber(props.maxHeight) ? `${props.maxHeight}px` : props.maxHeight)

const actions = {
	confirm: () => {
		props.confirmFn()
		emit('update:modelValue', false)
	},
	close: () => {
		emit('update:modelValue', false)
	}
}

watch(
	() => isFullscreen.value,
	async(val) => {
		await nextTick()
		if (val) {
			const windowHeight = document.documentElement.offsetHeight
			dialogHeight.value = `${windowHeight - 55 - 60 - (slots.footer ? 63 : 0)}px`
		} else {
			dialogHeight.value = isNumber(props.maxHeight) ? `${props.maxHeight}px` : props.maxHeight
		}
	},
	{
		immediate: true
	}
)

watch(
	() => props.maxHeight,
	(val) => {
		dialogHeight.value = isNumber(val) ? `${val}px` : val
	}
)

const dialogStyle = computed(() => {
	return {
		height: unref(dialogHeight)
	}
})
</script>

<template>
	<ElDialog
		v-bind="getBindValue"
		:fullscreen="isFullscreen"
		destroy-on-close
		lock-scroll
		draggable
		:top="top"
		:close-on-click-modal="false"
		:show-close="showClose"
		class="my-common-dialog"
	>
		<template #header="{ close }">
			<div class="flex justify-between items-center h-54px pl-15px pr-15px relative">
				<slot name="title">
					{{ title }}
				</slot>
				<div
					class="h-54px flex justify-between items-center absolute top-[50%] right-15px translate-y-[-50%]"
				>
					<Icon
						v-if="fullscreen"
						class="cursor-pointer is-hover !h-54px mr-10px"
						:icon="isFullscreen ? 'vi-radix-icons:exit-full-screen' : 'vi-radix-icons:enter-full-screen'"
						color="var(--el-color-info)"
						hover-color="var(--el-color-primary)"
						@click="toggleFull"
					/>
					<Icon
						class="cursor-pointer is-hover !h-54px"
						icon="vi-ep:close"
						hover-color="var(--el-color-primary)"
						color="var(--el-color-info)"
						@click="close"
					/>
				</div>
			</div>
		</template>

		<ElScrollbar :style="dialogStyle">
			<slot />
		</ElScrollbar>

		<template #footer>
			<template v-if="footer">
				<el-button type="primary" @click="actions.confirm">确 定</el-button>
				<el-button @click="actions.close">关 闭</el-button>
			</template>
			<slot name="footer" />
		</template>
	</ElDialog>
</template>

<style lang="less">
.my-common-dialog {
	.el-overlay-dialog {
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.el-dialog {
		margin: 0 !important;

		&__header {
			height: 54px;
			padding: 0;
			margin-right: 0 !important;
			border-bottom: 1px solid var(--el-border-color);
		}

		&__body {
			padding: 15px !important;
		}

		&__footer {
			border-top: 1px solid var(--el-border-color);
		}

		&__headerbtn {
			top: 0;
		}
	}
}

</style>
