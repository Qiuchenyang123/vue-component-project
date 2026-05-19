<template>
	<el-cascader
		:options="Data.options"
		:show-all-levels="false"
		v-if="all"
		@change="change"
		:model-value="modelValue"
		:filterable="filterable"
		:clearable="clearable"
		:noDataText="noDataText"
		:props="Data.props" />
	<el-select
		:model-value="modelValue"
		:placeholder="placeholder"
		@change="change"
		:filterable="filterable"
		:clearable="clearable"
		:noDataText="noDataText"
		:loading="Data.loading"
		v-else
	>
		<el-option
			v-for="item in Data.options"
			:key="item.code"
			:label="item.name"
			:value="item.code"
		/>
	</el-select>
</template>

<script setup>
import { onMounted, reactive } from 'vue'
// import { Saas } from '@/api/index.js'

defineOptions({
	name: 'AreaSelect',
	inheritAttrs: true
})

const Props = defineProps({
	clearable: {
		type: Boolean,
		default: false
	},
	filterable: {
		type: Boolean,
		default: true
	},
	placeholder: {
		type: String,
		default: '请选择'
	},
	parentCode: {
		type: String,
		default: '330723000000'
	},
	modelValue: [Number, String, Array],
	all: {
		// 是否显示所有子节点数据
		type: Boolean,
		default: false
	},
	noDataText: {
		type: String,
		default: '暂无数据'
	}
})

const Data = reactive({
	options: [],
	props: {
		value: 'code',
		label: 'name',
		children: 'childrens'
	},
	loading: false
})

const Emits = defineEmits(['change', 'update:modelValue'])

onMounted(() => {
	getData()
})

const change = (e) => {
	Emits('update:modelValue', e)
	Emits('change', e)
}

const getData = () => {
	Data.loading = true
	Data.options = []
	Data.loading = false
	/* Saas.Area.areaTreeByParentCode(Props.parentCode, Props.all, null)
		.then(({ data }) => {
			if (Props.all) {
				if (data && data.length) {
					Data.options = data[0].childrens
				} else {
					Data.options = []
				}
			} else {
				Data.options = data
			}
		})
		.finally(_ => {
			Data.loading = false
		}) */
}

</script>

<style scoped>

</style>
