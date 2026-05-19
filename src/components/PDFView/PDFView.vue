<script setup>
import PDFVue3 from './pdf-vue3-util/pdf-vue3'
defineOptions({
	name: 'PDFView'
})

defineProps({
	src: {
		type: String,
		default: ''
	}
})
</script>

<template>
	<PDFVue3 :src="src"/>
</template>

<style scoped lang="less">

</style>
