<script setup>
import { computed } from 'vue'
const props = defineProps({
	date: null,
	type: {
	    type: String,
		default: 'date'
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
		default: 'YYYY-MM-DD'
	},
	valueFormat: {
	    type: String,
		default: 'YYYY-MM-DD'
	},
	disabledDate: {
		type: Function,
		default: (time) => {
			return false
		}
	}
})
const emit = defineEmits(['update:date', 'change'])

const tempV = computed({
	get() {
		return props.date
	},
	set(v) {
	    emit('update:date', v)
	    emit('change', v)
	}
})
</script>
<template>
	<el-date-picker
		v-model="tempV"
		:type="props.type"
		:placeholder="props.placeholder"
		:clearable="props.clearable"
		:format="props.format"
		:value-format="props.valueFormat"
		:disabled-date="disabledDate"
	/>
</template>

<style scoped lang="less">

</style>
