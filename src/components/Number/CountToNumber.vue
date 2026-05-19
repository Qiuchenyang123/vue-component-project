<script setup>
import { CountTo } from 'vue3-count-to'
import { ref } from 'vue'
defineOptions({
	name: 'CountToNumber'
})

const props = defineProps({
	startVal: {
		type: [Number, String],
		required: true
	},
	endVal: {
		type: [Number, String],
		required: true
	},
	duration: {
		type: [Number, String],
		default: 3000
	},
	easing: {
		type: String,
		default: 'easeOutQuad'
	},
	autoplay: {
		type: Boolean,
		default: true
	},
	format: {
		type: Function,
		default: value => value ? Number(value) : 0
	},
	mountedCallback: {
		type: Function,
		default: () => {
		}
	}
})

const numberRef = ref(null)

const actions = {
	startCount() {
		numberRef.value.start()
	},
	pauseCount() {
		numberRef.value.pause()
	},
	resetCount() {
		numberRef.value.reset()
	}
}

defineExpose({
	...actions
})
</script>

<template>
	<div class="number-wrapper">
		<count-to ref="numberRef" :startVal="startVal" :endVal="endVal" :duration="Number(duration)" :autoplay="autoplay" :mountedCallback="mountedCallback" />
	</div>
</template>

<style scoped lang="less">

</style>
