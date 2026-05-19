<script setup>
import QRCode from 'qrcode'
import { onMounted, nextTick, computed } from 'vue'
defineOptions({
	name: 'QRCode'
})

const props = defineProps({
	value: {
		type: String,
		default: ''
	},
	width: {
		type: Number,
		default: 200
	},
	height: {
		type: Number,
		default: 200
	},
	margin: {
		type: Number,
		default: 4
	},
	container: {
		type: String,
		default: '_qrcode_container'
	}
})

const rect = computed(() => {
	return {
		width: props.width + 'px',
		height: props.height + 'px'
	}
})

const actions = {
	initCode() {
		const { width, height, margin } = props
		QRCode.toCanvas(props.value, { errorCorrectionLevel: 'H', width, height, margin }, function(err, canvas) {
			if (err) throw err

			const container = document.getElementById(props.container)
			container.appendChild(canvas)
		})
	}
}

onMounted(() => {
	nextTick(() => {
		actions.initCode()
	})
})
</script>

<template>
	<div :id="container" class="qr-code-wrap"/>
</template>

<style scoped lang="less">
.qr-code-wrap {
	width: v-bind('rect.width');
	height: v-bind('rect.height');
}
</style>
