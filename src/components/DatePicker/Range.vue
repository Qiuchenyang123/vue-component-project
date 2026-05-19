<script setup>
import { computed } from 'vue'
defineOptions({
	inheritAttrs: true
})
const props = defineProps({
	modelValue: null,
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
		default: 'YYYY-MM-DD'
	},
	valueFormat: {
	    type: String,
		default: 'YYYY-MM-DD'
	},
	startPlaceholder: {
	    type: String,
		default: '开始时间'
	},
	endPlaceholder: {
	    type: String,
		default: '结束时间'
	},
	shortcuts: Array
})
const emit = defineEmits(['update:modelValue', 'change'])

const tempV = computed({
	get() {
		return props.modelValue
	},
	set(v) {
	    emit('update:modelValue', v)
	    emit('change', v)
	}
})
</script>
<template>
	<el-date-picker
		v-model="tempV"
		type="daterange"
		:placeholder="props.placeholder"
		:format="props.format"
		:valueFormat="props.valueFormat"
		:clearable="props.clearable"
		:start-placeholder="props.startPlaceholder"
		:end-placeholder="props.endPlaceholder"
		:shortcuts="shortcuts"
	/>
</template>

<style scoped lang="less">

</style>
