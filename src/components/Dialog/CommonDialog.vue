<script setup>
import { ElDialog, ElScrollbar } from 'element-plus'
import { computed, useAttrs, ref, unref, useSlots, watch, nextTick, reactive, inject } from 'vue'
import { isNumber } from '@/utils/is'
import { set } from 'lodash-es'
import Select from '@/components/Select/Select.vue'
import TreeSelect from '@/components/Select/TreeSelect.vue'
import DatePicker from '@/components/DatePicker/DatePicker.vue'
import BtnUploader from '@/components/Uploader/BtnUploader.vue'
import AreaSelect from '@/components/Select/AreaSelect.vue'

defineOptions({
	name: 'CommonDialog'
})
const slots = useSlots()

const props = defineProps({
	modelValue: {
		type: Boolean,
		default: false
	},
	title: {
		type: String,
		default: '信息'
	},
	top: {
		type: String,
		default: '15vh'
	},
	showClose: {
		type: Boolean,
		default: true
	},
	fullscreen: {
		type: Boolean,
		default: true
	},
	maxHeight: {
		type: [String, Number],
		default: '400px'
	},
	footer: {
		type: Boolean,
		default: true
	},
	confirmFn: {
		type: Function,
		default: () => () => {}
	},
	labelWidth: {
		type: String,
		default: '120px'
	},
	model: {
		type: Object,
		default: () => ({})
	},
	formColumns: { // Form表单控件数组
		type: Array,
		default: () => []
	},
	/* schema: { // 生成Form的布局结构数组
	 type: Array,
	 default: () => []
	 }, */
	rules: {
		type: Object,
		default: () => ({})
	},
	selectedRow: {
		type: Object,
		default: () => ({})
	},
	infoApi: {
		type: Function,
		default: null
	},
	saveApi: {
		type: Function,
		default: null
	},
	type: { // 弹窗类型
		type: String,
		default: 'add' // ['add', 'edit', 'info']
	},
	paramsFormat: { // 点击确定回调函数的参数整理方法
		type: Function,
		default: null
	},
	infoResFormat: { // 处理详情回调的方法
		type: Function,
		default: null
	},
	controlWidth: {
		type: String,
		default: '100%'
	},
	itemWidth: {
		type: String,
		default: '100%'
	}
})

const $message = inject('$message')

const emit = defineEmits(['update:modelValue', 'confirmSuccess'])

const tempV = computed({
	get() {
		return props.modelValue
	},
	set(val) {
		emit('update:modelValue', val)
	}
})
const getBindValue = computed(() => {
	const delArr = ['fullscreen', 'title', 'maxHeight', 'modelValue']
	const attrs = useAttrs()
	const obj = { ...attrs, ...props }
	for (const key in obj) {
		if (delArr.indexOf(key) !== -1) {
			delete obj[key]
		}
	}
	return obj
})

const source = reactive({
	loading: false
})

const commonDialogForm = ref(null)

const defaultValueMap = { ...unref(props.model) }
const form = reactive({
	...unref(props.model)
})
const isFullscreen = ref(false)

const initModel = (formModel) => {
	const model = { ...formModel }
	props.formColumns.map(v => {
		set(model, v.prop, v.defaultValue)
		set(defaultValueMap, v.prop, v.defaultValue)
	})
	// 如果 schema 对应的 prop 不存在，则删除 model 中的对应的 field
	/* for (let i = 0; i < schema.length; i++) {
	 const key = schema[i].field
	 if (!Object.prototype.hasOwnProperty.call(model, key)) {
	 delete model[key]
	 }
	 } */
	return model
}

const toggleFull = () => {
	isFullscreen.value = !unref(isFullscreen)
}

const dialogHeight = ref(isNumber(props.maxHeight) ? `${props.maxHeight}px` : props.maxHeight)

const actions = {
	resetFields() {
		commonDialogForm.value && commonDialogForm.value.resetFields()
		Object.assign(form, defaultValueMap)
	},
	getInfo() {
		source.loading = true
		if (props.infoApi) {
			const params = {
				code: props.selectedRow.code
			}
			props.infoApi(params)
				.then(res => {
					if (props.infoResFormat) {
						const resData = props.infoResFormat(res.data)
						Object.assign(form, resData)
					} else {
						Object.assign(form, res.data)
					}
				})
				.catch(err => {
					console.error(err)
				})
				.finally(() => {
					source.loading = false
				})
		}
	},
	confirm: async(formEl) => {
		if (!formEl) return false
		await formEl.validate((valid, fields) => {
			if (valid) {
				source.loading = true
				if (props.saveApi) {
					const params = props.paramsFormat ? props.paramsFormat(form) : {
						...form
					}
					if (props.selectedRow.code) {
						params.code = props.selectedRow.code
					} else {
						params.code = ''
					}
					props.saveApi(params)
						.then(res => {
							const message = res.message || '操作成功'
							$message.success(message)
							emit('update:modelValue', false)
							emit('confirmSuccess')
						})
						.catch(err => {
							console.error(err)
						})
						.finally(_ => {
							source.loading = false
						})
				}
			}
		})
	},
	close: () => {
		emit('update:modelValue', false)
	}
}

watch(
	() => isFullscreen.value,
	async(val) => {
		await nextTick()
		if (val) {
			const windowHeight = document.documentElement.offsetHeight
			dialogHeight.value = `${windowHeight - 55 - 60 - (slots.footer ? 63 : 0)}px`
		} else {
			dialogHeight.value = isNumber(props.maxHeight) ? `${props.maxHeight}px` : props.maxHeight
		}
	},
	{
		immediate: true
	}
)

watch(
	() => props.maxHeight,
	(val) => {
		dialogHeight.value = isNumber(val) ? `${val}px` : val
	}
)

watch(
	() => props.model,
	(val) => {
		const model = initModel(val)
		Object.assign(form, model)
	},
	{
		immediate: true,
		deep: true
	}
)

watch(() => props.modelValue, (value) => {
	if (value && props.selectedRow && props.selectedRow.code) {
		actions.getInfo()
	} else {
		actions.resetFields()
	}
})

const dialogStyle = computed(() => {
	return {
		height: unref(dialogHeight)
	}
})
</script>

<template>
	<ElDialog
		v-model="tempV"
		v-bind="getBindValue"
		:fullscreen="isFullscreen"
		destroy-on-close
		lock-scroll
		draggable
		:top="top"
		:close-on-click-modal="false"
		:show-close="showClose"
		class="my-common-dialog"
	>
		<template #header="{ close }">
			<div class="dialog-title-wrap">
				<slot name="title">
					{{ (selectedRow.code ? '编辑' : '新增') + title }}
				</slot>
				<div
					class="dialog-operation-icon-wrapper"
				>
					<SvgIcon
						v-if="fullscreen"
						:name="isFullscreen ? 'exit-full-screen' : 'enter-full-screen'"
						:size="18"
						class="cursor-pointer"
						@click="toggleFull"
					/>
					<SvgIcon
						class="cursor-pointer"
						name="close"
						@click="close"
					/>
				</div>
			</div>
		</template>

		<ElScrollbar v-loading="source.loading" :style="dialogStyle">
			<el-form ref="commonDialogForm" :model="form" :rules="rules" label-width="80px" class="common-dialog-form">
				<el-form-item v-for="item in formColumns" :key="item.prop" :label="item.label" :prop="item.prop" :label-width="item.labelWidth || labelWidth" class="common-search-item" :style="{width: item.itemWidth || props.itemWidth || '100%'}">
					<!--type = select-->
					<Select v-if="item.type === 'select'" v-model="form[item.prop]" :type="item.selectType" :multiple="item.multiple" :filterable="item.filterable" :placeholder="item.placeholder || '请选择'" class="common-search-control" :style="{ width: item.controlWidth || props.controlWidth || '250px' }"/>

					<!--type = select-->
					<AreaSelect v-if="item.type === 'areaSelect'" v-model="form[item.prop]" type="town" :multiple="item.multiple" :filterable="item.filterable" :placeholder="item.placeholder || '请选择'" class="common-search-control" :style="{ width: item.controlWidth || props.controlWidth || '250px' }"/>

					<!--type = treeSelect-->
					<TreeSelect v-if="item.type === 'treeSelect'" v-model="form[item.prop]" :type="item.selectType" :multiple="item.multiple" :filterable="item.filterable" :placeholder="item.placeholder || '请选择'" class="common-search-control" :style="{ width: item.controlWidth || props.controlWidth || '250px' }"/>

					<!--type = input-->
					<el-input v-if="item.type === 'input'" v-model="form[item.prop]" :type="item.inputType || 'input'" :placeholder="item.placeholder || '请输入'" class="common-search-control" :style="{ width: item.controlWidth || props.controlWidth || '250px' }"/>

					<!--type = textarea-->
					<el-input v-if="item.type === 'textarea'" v-model="form[item.prop]" type="textarea" :rows="item.rows" :placeholder="item.placeholder || '请输入'" class="common-search-control" :style="{ width: item.controlWidth || props.controlWidth || '250px' }"/>

					<!--type = inputNumber-->
					<el-input-number v-if="item.type === 'inputNumber'" v-model="form[item.prop]" :min="item.min" :max="item.max" :step="item.step" :controls="item.numberControl" :controls-position="item.controlsPosition" :placeholder="item.placeholder || '请输入'" class="common-search-control" :style="{ width: item.controlWidth || props.controlWidth || '250px' }"/>

					<!--type = switch-->
					<el-switch v-if="item.type === 'switch'" v-model="form[item.prop]"/>

					<!--type = datePicker-->
					<DatePicker v-if="item.type === 'datePicker' && item.dateType === 'date'" v-model="form[item.prop]" type="date" class="common-search-control" :style="{ width: item.controlWidth || props.controlWidth || '250px' }" />
					<!--type = monthPicker-->
					<DatePicker v-if="item.type === 'datePicker' && item.dateType === 'month'" v-model="form[item.prop]" type="month" class="common-search-control" :style="{ width: item.controlWidth || props.controlWidth || '250px' }" />
					<!--type = yearPicker-->
					<DatePicker v-if="item.type === 'datePicker' && item.dateType === 'year'" v-model="form[item.prop]" type="year" class="common-search-control" :style="{ width: item.controlWidth || props.controlWidth || '250px' }" />

					<!--type = files-->
					<BtnUploader v-if="item.type === 'files'" v-model="form[item.prop]" :text="item.text" :tip="item.tip" :accept="item.accept" :size="item.size" :multiple="item.multiple" />
				</el-form-item>
			</el-form>
		</ElScrollbar>

		<template #footer>
			<template v-if="footer">
				<el-button @click="actions.close">关 闭</el-button>
				<el-button v-loading="source.loading" type="primary" @click="actions.confirm(commonDialogForm)">确 定</el-button>
			</template>
			<slot name="footer" />
		</template>
	</ElDialog>
</template>

<style lang="less">
.my-common-dialog {
	.el-overlay-dialog {
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.el-dialog {
		margin: 0 !important;

		&__header {
			height: 54px;
			padding: 0;
			margin-right: 0 !important;
			border-bottom: 1px solid var(--el-border-color);
		}

		&__body {
			padding: 15px !important;
		}

		&__footer {
			border-top: 1px solid var(--el-border-color);
		}

		&__headerbtn {
			top: 0;
		}
	}

	.dialog-title-wrap {
		display: flex;
		justify-content: space-between;
		.dialog-operation-icon-wrapper {
			.cursor-pointer {
				cursor: pointer;
			}
		}
	}

	.common-search-item {
		display: inline-flex;
		.common-search-control {
			//width: 250px;
		}
	}
	.common-dialog-form {
		padding: 0 16px;
	}
}

</style>
