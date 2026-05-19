<script setup>
import { computed, reactive } from 'vue'
// import { Saas, ConstructionMng, RiverLakeMng } from '@/api'
// import {
// 	DangerousSourceLevel, DangerousSourceStatus,
// 	ProblemLevel,
// 	ProblemStatus,
// 	ProjectStatus, QualityEvaluation, QualityInspectionConclusion, RiskLevel,
// 	RiverChiefGrade,
// 	RiverGrade, SIRStatus,
// 	RiverCrossType, RwMonitorState
// } from '@/common/enum.js'

// const { RiverProject, ProjectDivision } = ConstructionMng
// const { River } = RiverLakeMng

const props = defineProps({
	modelValue: null,
	type: {
		type: String,
		required: true
	},
	clearable: {
		type: Boolean,
		default: true
	},
	size: {
		type: String,
		default: 'default'
	},
	multiple: {
		type: Boolean,
		default: false
	},
	initDefault: {
		type: Boolean,
		default: false
	},
	ifCascader: {
		type: Boolean,
		default: false
	},
	cascaderProps: {
		type: Object,
		default: () => ({
			expandTrigger: 'click',
			multiple: false
		})
	},
	placeholder: {
		type: String,
		default: '请选择'
	},
	filterable: {
		type: Boolean,
		default: false
	},
	paramsProjectCode: {
		type: [Number, String],
		default: ''
	},
	paramsParentCode: {
		type: [Number, String],
		default: ''
	},
	disabled: {
		type: Boolean,
		default: false
	},
	noDataText: {
		type: String,
		default: '暂无数据'
	}
})
const emit = defineEmits(['update:modelValue', 'initial', 'change'])

const selectAttributes = computed(() => {
	return props.ifCascader ? {
		cascaderProps: props.cascaderProps,
		placeholder: props.placeholder,
		clearable: props.clearable,
		size: props.size,
		multiple: props.multiple,
		filterable: props.filterable,
		disabled: props.disabled,
		noDataText: props.noDataText
	} : {
		placeholder: props.placeholder,
		clearable: props.clearable,
		size: props.size,
		multiple: props.multiple,
		filterable: props.filterable,
		disabled: props.disabled,
		noDataText: props.noDataText
	}
})

const tempV = computed({
	get() {
		return props.modelValue
	},
	set(v) {
		emit('update:modelValue', v)
	}
})

const source = reactive({
	options: []
})

const change = (v) => {
	emit('change', v)
}

const getOptionsData = {
	/* getRivers() {
		River.selectList()
			.then(({ data }) => {
				source.options = data.map(item => ({ label: item.name, value: item.code }))
				if (props.initDefault) {
					const v = source.options[0].value
					emit('update:modelValue', v)
					emit('initial', v)
				}
			})
			.catch(_ => {

			})
	},
	getProjects() {
		RiverProject.selectList()
			.then(({ data }) => {
				source.options = data.map(item => ({ label: item.name, value: item.code }))
				if (props.initDefault) {
					const v = source.options[0].value
					emit('update:modelValue', v)
					emit('initial', v)
				}
			})
			.catch(_ => {

			})
	},
	getDictOptions(dictCode) {
		const params = {
			dictCode,
			pageIndex: 1,
			pageSize: 999
		}
		Saas.Dict.getValueList(params)
			.then(({ data }) => {
				source.options = data.map(item => ({ label: item.value, value: item.valueKey }))
				if (props.initDefault) {
					const v = source.options[0].value
					emit('update:modelValue', v)
					emit('initial', v)
				}
			})
			.catch(_ => {

			})
	},
	getProjectDivision() {
		const params = {
			all: 'false',
			projectCode: props.paramsProjectCode,
			parentCode: props.paramsParentCode
		}
		ProjectDivision.getTree(params)
			.then(res => {
				source.options = res.data.map(item => ({ label: item.name, value: item.code }))
				if (props.initDefault) {
					const v = source.options[0].value
					emit('update:modelValue', v)
					emit('initial', v)
				}
			})
	} */
}

const getOptions = () => {
	switch (props.type) {
		/* case 'year': {
			source.options = [{
				label: '2024年',
				value: 2024
			}, {
				label: '2025年',
				value: 2025
			}]

			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		}
		case 'yesOrNo':
			source.options = [
				{
					label: '是',
					value: true
				},
				{
					label: '否',
					value: false
				}
			]
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		case 'sex':
			source.options = [
				{
					label: '男',
					value: 1
				},
				{
					label: '女',
					value: 0
				}
			]
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		case 'enable':
			source.options = [
				{
					label: '启用',
					value: true
				},
				{
					label: '禁用',
					value: false
				}
			]
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		case 'role':
			Saas.Role.roleList({}, false).then(res => {
				source.options = res.data.filter(item => item.enable).map(item => ({ label: item.roleName, value: item.code }))
				if (props.initDefault) {
					const v = source.options[0].value
					emit('update:modelValue', v)
					emit('initial', v)
				}
			})
			break
		case 'riverChiefGrade': // 河长等级
			source.options = RiverChiefGrade
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		case 'riverGrade': // 河道等级
			source.options = RiverGrade
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		case 'problemLevel': // 问题等级
			source.options = ProblemLevel
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		case 'problemSource': // 问题来源
			getOptionsData.getDictOptions('pm_source')
			break
		case 'problemStatus': // 问题状态
			source.options = ProblemStatus
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		case 'problemType': // 问题类型
			getOptionsData.getDictOptions('pm_type')
			break
		case 'projectState': // 项目状态
			source.options = ProjectStatus
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		case 'dangerousSourceLevel': // 危险源等级
			source.options = DangerousSourceLevel
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		case 'dangerousSourceStatus': // 危险源状态
			source.options = DangerousSourceStatus
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		case 'riskLevel': // 风险等级
			source.options = RiskLevel
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		case 'safeInspectionStatus': // 安全巡查记录状态
			source.options = SIRStatus
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		case 'qualityInspectionConclusion': // 安全巡查记录状态
			source.options = QualityInspectionConclusion
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		case 'river': // 河流
			getOptionsData.getRivers()
			break
		case 'project': // 项目
			getOptionsData.getProjects()
			break
		case 'projectDivision': // 项目划分
			getOptionsData.getProjectDivision()
			break
		case 'qualityEvaluation': // 质量评定
			source.options = QualityEvaluation
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		case 'fundsType': // 资金下达——资金类型
			getOptionsData.getDictOptions('funds_type')
			break
		case 'crossType': // 河流跨境类型
			source.options = RiverCrossType
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break
		case 'riverBasin': // 河流流域
			getOptionsData.getDictOptions('river_basin')
			break
		case 'rwMonitorItem': // 监测项目
			getOptionsData.getDictOptions('monitoring_items')
			break
		case 'rwMonitorState': // 监测项目
			source.options = RwMonitorState
			if (props.initDefault) {
				const v = source.options[0].value
				emit('update:modelValue', v)
				emit('initial', v)
			}
			break */
		default:
			source.options = []
			break
	}
}
getOptions()
</script>
<template>
	<el-select
		v-if="!ifCascader"
		v-model="tempV"
		class="m-2"
		v-bind="selectAttributes"
		@change="change" >
		<el-option
			v-for="item in source.options"
			:key="item.value"
			:label="item.label"
			:value="item.value"
		/>
	</el-select>
	<el-cascader
		v-else
		v-model="tempV"
		class="m-2"
		:options="source.options"
		v-bind="selectAttributes"
		@change="change" />
</template>

<style scoped lang="less">

</style>
