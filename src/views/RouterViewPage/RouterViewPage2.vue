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
		<div>RouterViewPage2</div>
		<div class="btn-wrap">
			<el-button type="primary" @click="actions.goPath('/routerViewPage/routerViewPage1')">go router1</el-button>
			<el-button type="primary" @click="actions.goPath('/component')">go components-view</el-button>
		</div>
	</div>
</template>

<style scoped lang="less">
.router-page {
	width: 100%;
	height: 100%;
	background-color: #ececec;
}
</style>
