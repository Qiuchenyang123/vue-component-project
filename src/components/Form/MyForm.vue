<script setup>
import { computed, ref, unref } from 'vue'
import { get, set } from 'lodash-es'
import { findIndex } from '@/utils'
import Select from '@/components/Select/Select.vue'
import AreaSelect from '@/components/Select/AreaSelect.vue'
import TreeSelect from '@/components/Select/TreeSelect.vue'
import RangePicker from '@/components/DatePicker/Range.vue'
import DatePicker from '@/components/DatePicker/DatePicker.vue'

defineOptions({
	name: 'MyForm'
})

const props = defineProps({
	// 生成Form的布局结构数组
	schema: {
		type: Array,
		default: () => []
	},
	// 是否需要栅格布局
	isCol: {
		type: Boolean,
		default: true
	},
	// 表单数据对象
	model: {
		type: Object,
		default: () => ({})
	},
	// 是否自动设置placeholder
	autoSetPlaceholder: {
		type: Boolean,
		default: true
	},
	// 是否自定义内容
	isCustom: {
		type: Boolean,
		default: false
	},
	// 表单label宽度
	labelWidth: {
		type: [Number, String],
		default: 'auto'
	},
	// 表单label宽度
	controlWidth: {
		type: String,
		default: ''
	},
	rules: {
		type: Object,
		default: () => ({})
	},
	labelPosition: {
		type: String, // 'left', 'right', 'top'
		default: 'right'
	},
	labelSuffix: {
		type: String,
		default: ''
	},
	hideRequiredAsterisk: {
		type: Boolean,
		default: false
	},
	requireAsteriskPosition: {
		type: String, // 'left', 'right'
		default: 'left'
	},
	showMessage: {
		type: Boolean,
		default: true
	},
	inlineMessage: {
		type: Boolean,
		default: false
	},
	statusIcon: {
		type: Boolean,
		default: false
	},
	validateOnRuleChange: {
		type: Boolean,
		default: true
	},
	size: {
		type: String,
		default: undefined
	},
	disabled: {
		type: Boolean,
		default: false
	},
	scrollToError: {
		type: Boolean,
		default: false
	},
	scrollToErrorOffset: {
		type: [Boolean, Object],
		default: undefined
	}
	// onValidate: {
	//   type: Function as PropType<(prop: FormItemProp, isValid: boolean, message: string) => void>,
	//   default: () => {}
	// }
})

const mergeProps = ref({})
const formModel = ref(props.model)

const getProps = computed(() => {
	const propsObj = { ...props }

	Object.assign(propsObj, unref(mergeProps))
	return propsObj
})

const _schema = computed(() => {
	return unref(getProps).schema || []
})

const formBindFn = {
	// 过滤传入Form组件的属性
	getFormBindValue() {
		// 避免在标签上出现多余的属性
		const delKeys = ['schema', 'isCol', 'autoSetPlaceholder', 'isCustom', 'model']
		const props = { ...unref(getProps) }
		for (const key in props) {
			if (delKeys.indexOf(key) !== -1) {
				delete props[key]
			}
		}
		return props
	},
	delSchema(field) {
		const { schema } = unref(getProps)

		const index = findIndex(schema, (v) => v.field === field)
		if (index > -1) {
			schema.splice(index, 1)
		}
	},
	addSchema(formSchema, index) {
		const { schema } = unref(getProps)
		if (index !== void 0) {
			schema.splice(index, 0, formSchema)
			return
		}
		schema.push(formSchema)
	},
	setSchema(schemaProps) {
		const { schema } = unref(getProps)
		for (const v of schema) {
			for (const item of schemaProps) {
				if (v.field === item.field) {
					set(v, item.path, item.value)
				}
			}
		}
	}
}

const exportActions = {
	getFormModel() {
		return formModel.value
	}
}

defineExpose({
	...exportActions
})
</script>

<template>
	<div class="form-wrap">
		<el-form
			ref="elFormRef"
			:model="unref(getProps).isCustom ? unref(getProps).model : formModel"
			v-bind="formBindFn.getFormBindValue()"
			:onSubmit="(e) => {
				e.preventDefault()
			}"
		>
			<template v-for="(item, index) in _schema">
				<el-divider v-if="item.type === 'divider'" :key="item.prop || index"/>
				<el-form-item
					v-else
					:key="item.prop || index"
					v-bind="item"
					:prop="item.prop"
					:label="item.label"
					:label-width="item.labelWidth || unref(getProps).labelWidth"
					:label-position="item.labelPosition || unref(getProps).labelPosition"
					:label-suffix="item.labelSuffix || unref(getProps).labelSuffix">
					<!--type = select-->
					<Select
						v-if="item.type === 'select'"
						v-model="formModel[item.prop]"
						:type="item.selectType"
						:clearable="item.clearable"
						:placeholder="item.placeholder || '请选择'"
						:initDefault="item.initial"
						class="search-form-control"
						:style="{ width: item.width || props.controlWidth || '100%' }"
						@initial="(val) => { item.handleInitial && item.handleInitial(val) }"
						@change="(val) => { item.handleSearch && item.handleSearch(val) }"
					/>

					<!--type = areaSelect-->
					<AreaSelect
						v-if="item.type === 'areaSelect'"
						v-model="formModel[item.prop]"
						:type="item.selectType"
						:clearable="item.clearable"
						:placeholder="item.placeholder || '请选择'"
						class="search-form-control"
						:style="{ width: item.width || props.controlWidth || '100%' }"
						@change="(val) => { item.handleSearch && item.handleSearch(val) }"
					/>

					<!--type = treeSelect-->
					<TreeSelect
						v-if="item.type === 'treeSelect'"
						v-model="formModel[item.prop]"
						:type="item.selectType"
						:clearable="item.clearable"
						:placeholder="item.placeholder || '请选择'"
						class="search-form-control"
						:style="{ width: item.width || props.controlWidth || '100%' }"
						@change="(val) => { item.handleSearch && item.handleSearch(val) }"
					/>

					<!--type = input-->
					<el-input
						v-if="item.type === 'input'"
						v-model="formModel[item.prop]"
						:placeholder="item.placeholder || '请输入'"
						class="search-form-control"
						:style="{ width: item.width || props.controlWidth || '100%' }"
					/>

					<!--type = inputNumber-->
					<el-input-number
						v-if="item.type === 'inputNumber'"
						v-model="formModel[item.prop]"
						:controls="item.numberControl"
						:step="item.step"
						:controls-position="item.controlsPosition"
						:placeholder="item.placeholder || '请输入'"
						class="search-form-control"
						:style="{ width: item.width || props.controlWidth || '100%' }"
					/>

					<!--type = switch-->
					<el-switch
						v-if="item.type === 'switch'"
						v-model="formModel[item.prop]"
					/>

					<!--type = range-->
					<RangePicker
						v-if="item.type === 'range'"
						v-model="formModel[item.prop]"
						:type="item.rangeType || 'daterange'"
						class="search-form-range-control"
						:style="{ width: item.width || props.controlWidth || '100%' }"
						@change="(val) => { item.handleSearch && item.handleSearch(val) }"
					/>

					<!--type = datePicker-->
					<DatePicker
						v-if="item.type === 'datePicker' && item.dateType === 'date'"
						v-model="formModel[item.prop]"
						type="date"
						class="common-search-control"
						:style="{ width: item.width || props.controlWidth || '250px' }"
					/>
					<!--type = monthPicker-->
					<DatePicker
						v-if="item.type === 'datePicker' && item.dateType === 'month'"
						v-model="formModel[item.prop]"
						type="month"
						class="common-search-control"
						:style="{ width: item.width || props.controlWidth || '250px' }"
					/>
					<!--type = yearPicker-->
					<DatePicker
						v-if="item.type === 'datePicker' && item.dateType === 'year'"
						v-model="formModel[item.prop]"
						type="year"
						class="common-search-control"
						:style="{ width: item.width || props.controlWidth || '250px' }"
					/>

					<!--type = files-->
					<!--<BtnUploader
						v-if="item.type === 'files'"
						v-model="formModel[item.prop]"
						:text="item.text"
						:tip="item.tip"
						:accept="item.accept"
						:size="item.size"
						:multiple="item.multiple"
					/>-->
				</el-form-item>
			</template>
		</el-form>
	</div>
</template>

<style scoped lang="less">

</style>
