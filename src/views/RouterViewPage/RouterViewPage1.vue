<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

const actions = {
	goPath(path) {
		router.push(path)
	}
}
</script>

<template>
	<div class="router-page">
		<div>RouterViewPage1</div>
		<div class="btn-wrap">
			<el-button type="primary" @click="actions.goPath('/routerViewPage/routerViewPage2')">go router2</el-button>
			<el-button type="primary" @click="actions.goPath('/component')">go components-view</el-button>
		</div>
	</div>
</template>

<style scoped lang="less">
.router-page {
	width: 100%;
	height: 100%;
	background-color: #fff2c3;
}
</style>
