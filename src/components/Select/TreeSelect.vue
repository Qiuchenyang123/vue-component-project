<script setup>
import { computed, reactive, ref } from 'vue'
// import { Saas } from '@/api'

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
	defaultExpandAll: {
		type: Boolean,
		default: true
	},
	checkStrictly: {
		type: Boolean,
		default: false
	},
	multiple: {
		type: Boolean,
		default: false
	},
	nodeKey: {
		type: String,
		default: 'code'
	},
	noDataText: {
		type: String,
		default: '暂无数据'
	}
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

const loading = ref(false)
const data = reactive({
	treeData: [],
	props: {
		label: 'label',
		children: 'children',
		disabled: 'disabled',
		isLeaf: 'isLeaf',
		class: 'class'
	}
})

const options = {
	orgTree() {
		/* loading.value = true
		Saas.Org.tree()
			.then(res => {
				data.treeData = JSON.parse(JSON.stringify(res.data).replaceAll('childrens', 'children'))
				data.props = {
					...data.props,
					label: 'name'
				}
			})
			.finally(() => {
				loading.value = false
			}) */
	}
}

const getTreeData = (type) => {
	switch (type) {
		case 'org':
			options.orgTree()
			break
		default:
			data.treeData = []
			break
	}
}

getTreeData(props.type)
</script>
<template>
	<el-tree-select
		v-model="tempV"
		v-loading="loading"
		:data="data.treeData"
		:clearable="props.clearable"
		:check-strictly="props.checkStrictly"
		:default-expand-all="props.defaultExpandAll"
		:noDataText="noDataText"
		:render-after-expand="false"
		:props="data.props"
		:node-key="nodeKey"
		:multiple="multiple"
	/>
</template>

<style scoped lang="less">

</style>
