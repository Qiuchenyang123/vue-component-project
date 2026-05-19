<script setup>
import { computed } from 'vue'

const props = defineProps({
	name: {
		type: String,
		default: 'basicMng'
	},
	color: {
		type: String,
		default: '#333'
	},
	size: {
		type: [String, Number],
		default: '20'
	}
})

const svgStyle = computed(() => ({
	color: props.color,
	fontSize: (typeof props.fontSize === 'string' && props.width.indexOf('px') > -1) ? props.fontSize : `${props.fontSize}px`,
	width: (typeof props.width === 'string' && props.width.indexOf('px') > -1) ? props.width : `${props.width}px`,
	height: (typeof props.height === 'string' && props.height.indexOf('px') > -1) ? props.height : `${props.height}px`
}))
</script>
<template>
	<el-icon :color="color" :size="size">
		<svg class="svg-icon" aria-hidden="true">
			<use :href="`#${name}`" />
		</svg>
	</el-icon>
</template>

<style scoped lang="less">
.svg-icon {
}
</style>
