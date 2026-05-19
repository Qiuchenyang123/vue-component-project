<script setup>
import { computed, ref, watch } from 'vue'
const props = defineProps({
	date: null,
	type: {
	    type: String,
		default: 'daterange' // ['daterange', 'monthrange', 'yearrange']
	},
	placeholder: {
	    type: String,
		default: '请选择'
	},
	clearable: {
	    type: Boolean,
		default: true
	},
	format: {
	    type: String,
		default: ''
	},
	valueFormat: {
	    type: String,
		default: ''
	},
	startPlaceholder: {
		type: String,
		default: '开始时间'
	},
	endPlaceholder: {
		type: String,
		default: '结束时间'
	},
	disabledDate: {
		type: Function,
		default: (time) => {
			return false
		}
	}
})
const emit = defineEmits(['update:date', 'change'])

const timeFormat = ref(props.format)
const timeValueFormat = ref(props.valueFormat)

const tempV = computed({
	get() {
		return props.date
	},
	set(v) {
	    emit('update:date', v)
	    emit('change', v)
	}
})

watch(() => props.type, () => {
	if (props.type === 'daterange') {
		timeFormat.value = 'YYYY-MM-DD'
		timeValueFormat.value = 'YYYY-MM-DD'
	} else if (props.type === 'monthrange') {
		timeFormat.value = 'YYYY-MM'
		timeValueFormat.value = 'YYYY-MM'
	} else if (props.type === 'yearrange') {
		timeFormat.value = 'YYYY'
		timeValueFormat.value = 'YYYY'
	}
}, { immediate: true })
</script>
<template>
	<el-date-picker
		v-model="tempV"
		:type="props.type"
		:placeholder="props.placeholder"
		:clearable="props.clearable"
		:format="props.format || timeFormat"
		:value-format="props.valueFormat || timeValueFormat"
		:start-placeholder="props.startPlaceholder"
		:end-placeholder="props.endPlaceholder"
		:disabled-date="disabledDate"
	/>
</template>

<style scoped lang="less">

</style>
