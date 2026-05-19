<script setup>
import '@wangeditor/editor/dist/css/style.css' // 引入 css
import { computed, nextTick, onBeforeUnmount, ref, shallowRef } from 'vue'
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'

defineOptions({
	name: 'RichEditor'
})

const props = defineProps({
	modelValue: {
		type: String,
		default: ''
	},
	toolbarConfig: {
		type: Object,
		default() {
			return {}
		}
	},
	editorConfig: {
		type: Object,
		default() {
			return {
				placeholder: '请输入内容...'
			}
		}
	},
	toolStyle: {
		type: Object,
		default() {
			return {
				borderBottom: '1px solid #ccc'
			}
		}
	},
	editorStyle: {
		type: Object,
		default() {
			return {
				overflowY: 'hidden'
			}
		}
	}
})

const emit = defineEmits(['update:modelValue'])

const editorRef = shallowRef(null)
const toolRef = ref(null)
const valueHtml = computed({
	get() {
		return props.modelValue
	},
	set(v) {
		emit('update:modelValue', v)
	}
})

const editorHeight = ref('400px')

const actions = {
	onCreated(editor) {
		editorRef.value = editor
		nextTick(() => {
			actions.setEditorHeight()
		})
	},
	setEditorHeight() {
		editorHeight.value = `calc(100% - ${toolRef.value.$el.offsetHeight}px)`
	},
	getEditor() {
		return editorRef.value
	}
}

onBeforeUnmount(() => {
	const editor = editorRef.value
	if (editor == null) return
	editor.destroy()
})

defineExpose({
	getEditor: actions.getEditor
})

</script>

<template>
	<div class="editor-wrapper">
		<Toolbar
			ref="toolRef"
			:editor="editorRef"
			:defaultConfig="toolbarConfig"
			mode="default"
			:style="toolStyle"
		/>
		<Editor
			v-model="valueHtml"
			:defaultConfig="editorConfig"
			mode="default"
			:style="{ ...editorStyle, height: editorStyle.height || editorHeight}"
			@onCreated="actions.onCreated"
		/>
	</div>
</template>

<style scoped lang="less">
.editor-wrapper {
	width: 100%;
	height: 100%;
}
</style>
