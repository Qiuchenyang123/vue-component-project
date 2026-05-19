<script setup>
import { ElImageViewer } from 'element-plus'
import { computed } from 'vue'

const props = defineProps({
	urlList: {
		type: Array,
		default: () => []
	},
	zIndex: {
		type: Number,
		default: 200
	},
	initialIndex: {
		type: Number,
		default: 0
	},
	infinite: {
		type: Boolean,
		default: true
	},
	hideOnClickModal: {
		type: Boolean,
		default: false
	},
	teleported: {
		type: Boolean,
		default: false
	},
	show: {
		type: Boolean,
		default: false
	}
})

const emit = defineEmits(['update:show', 'close'])

const getBindValue = computed(() => {
	const propsData = { ...props }
	delete propsData.show
	return propsData
})

const show = computed({
	get() {
		return props.show
	},
	set(value) {
		emit('update:show', value)
	}
})

const close = () => {
	emit('update:show', false)
	emit('close')
}
</script>

<template>
	<ElImageViewer v-if="show" v-bind="getBindValue" @close="close" />
</template>
