<script setup>
import { reactive, watch } from 'vue'
import Select from '@/components/Select/Select.vue'
import AreaSelect from '@/components/Select/AreaSelect.vue'
import TreeSelect from '@/components/Select/TreeSelect.vue'
import RangePicker from '@/components/DatePicker/RangePicker.vue'

defineOptions({
	name: 'TableSearch'
})

const emit = defineEmits(['add', 'search', 'clear'])

const props = defineProps({
	searchColumns: {
		type: Array,
		required: true
	},
	labelWidth: {
		type: String,
		default: '100px'
	},
	search: {
		type: Boolean,
		default: true
	},
	clear: {
		type: Boolean,
		default: true
	},
	add: {
		type: Boolean,
		default: false
	}
})
let defaultValueMap = {}
const returnDeleteArray = [] // 在返回时删除

const form = reactive({})

const actions = {
	setForm(props = {}) {
		Object.assign(form, props)
	},
	setDefaultValue(item) {
		if (item.valueType === 'string') {
			defaultValueMap[item.prop] = item.defaultValue || ''
		} else if (item.valueType === 'boolean') {
			defaultValueMap[item.prop] = item.defaultValue
		} else if (item.valueType === 'number') {
			defaultValueMap[item.prop] = item.defaultValue
		} else if (item.valueType === 'array') {
			defaultValueMap[item.prop] = item.defaultValue || []
		}
	},
	handleSearch() {
		const res = { ...form }
		for (let i = 0; i < returnDeleteArray.length; i++) {
			delete res[returnDeleteArray[i]]
		}
		emit('search', res)
	},
	handleClear() {
		Object.assign(form, defaultValueMap)
		const res = { ...form }
		for (let i = 0; i < returnDeleteArray.length; i++) {
			delete res[returnDeleteArray[i]]
		}
		emit('clear', res)
	},
	handleAdd() {
		const res = { ...form }
		for (let i = 0; i < returnDeleteArray.length; i++) {
			delete res[returnDeleteArray[i]]
		}
		emit('add', res)
	},
	rangeChange(val, item) {
		if (val && val.length) { // 赋值
			for (let i = 0; i < item.arrayProps.length; i++) {
				const prop = item.arrayProps[i]
				form[prop] = val[i]
			}
		} else { // 清空
			for (let i = 0; i < item.arrayProps.length; i++) {
				const prop = item.arrayProps[i]
				form[prop] = ''
			}
		}
		!(typeof item.autoSearch === 'boolean' && !item.autoSearch) && actions.handleSearch()
	}
}

watch(() => props.searchColumns, () => {
	defaultValueMap = {}
	props.searchColumns.forEach((item) => {
		if (item.delete) {
			returnDeleteArray.push(item.prop)
		}
		actions.setDefaultValue(item)
		if (item.valueType === 'array') {
			for (let i = 0; i < item.arrayProps.length; i++) {
				const prop = item.arrayProps[i]
				const obj = {
					prop,
					valueType: item.arrayValueType,
					defaultValue: (item.defaultValue && item.defaultValue.length) ? item.defaultValue[i] : ''
				}
				actions.setDefaultValue(obj)
			}
		}
	})
	actions.setForm(defaultValueMap)
}, {
	immediate: true,
	deep: true
})

// actions.initControls()

defineExpose({
	setForm: actions.setForm
})
</script>

<template>
	<div class="search-form-wrap">
		<div class="search-controls-wrapper">
			<el-form-item v-for="item in searchColumns" :key="item.prop" :label="item.label" :label-width="item.labelWidth || labelWidth" class="inline-search-item">
				<!--type = select-->
				<Select
					v-if="item.type === 'select'"
					v-model="form[item.prop]"
					:type="item.selectType"
					:clearable="item.clearable"
					:placeholder="item.placeholder || '请选择'"
					:initDefault="item.initial"
					class="search-form-control"
					:style="{ width: item.width || '150px' }"
					@initial="(val) => { item.handleInitial && item.handleInitial(val) }"
					@change="(val) => { !(typeof item.autoSearch === 'boolean' && !item.autoSearch) && actions.handleSearch() }"
				/>

				<!--type = areaSelect-->
				<AreaSelect
					v-if="item.type === 'areaSelect'"
					v-model="form[item.prop]"
					:type="item.selectType"
					:clearable="item.clearable"
					:placeholder="item.placeholder || '请选择'"
					class="search-form-control"
					:style="{ width: item.width || '150px' }"
					@change="(val) => { !(typeof item.autoSearch === 'boolean' && !item.autoSearch) && actions.handleSearch() }"
				/>

				<!--type = treeSelect-->
				<TreeSelect
					v-if="item.type === 'treeSelect'"
					v-model="form[item.prop]"
					:type="item.selectType"
					:clearable="item.clearable"
					:placeholder="item.placeholder || '请选择'"
					class="search-form-control"
					:style="{ width: item.width || '150px' }"
					@change="(val) => { !(typeof item.autoSearch === 'boolean' && !item.autoSearch) && actions.handleSearch() }"
				/>

				<!--type = input-->
				<el-input
					v-if="item.type === 'input'"
					v-model="form[item.prop]"
					:placeholder="item.placeholder || '请输入'"
					class="search-form-control"
					:style="{ width: item.width || '150px' }"
				/>

				<!--type = inputNumber-->
				<el-input-number
					v-if="item.type === 'inputNumber'"
					v-model="form[item.prop]"
					:controls="item.numberControl"
					:step="item.step"
					:controls-position="item.controlsPosition"
					:placeholder="item.placeholder || '请输入'"
					class="search-form-control"
					:style="{ width: item.width || '150px' }"
				/>

				<!--type = switch-->
				<el-switch
					v-if="item.type === 'switch'"
					v-model="form[item.prop]"
				/>

				<!--type = range-->
				<RangePicker
					v-if="item.type === 'range'"
					v-model="form[item.prop]"
					:type="item.rangeType || 'daterange'"
					class="search-form-range-control"
					:style="{ width: item.width || '250px' }"
					@change="(val) => actions.rangeChange(val, item)"
				/>
			</el-form-item>
			<el-button v-if="search" type="primary" class="operate-btn" @click="actions.handleSearch">查询</el-button>
			<el-button v-if="clear" class="operate-btn" @click="actions.handleClear">清空</el-button>
		</div>
		<div class="btn-wrap">
			<el-button v-if="add" type="primary" @click="actions.handleAdd">新增</el-button>
		</div>
	</div>
</template>

<style scoped lang="less">
.search-form-wrap {
	margin-bottom: 16px;
}
@media screen and (max-width: 1820px) {

}
</style>
