<script setup>
import { ref } from 'vue'

const transitionName = ref('fade')

const actions = {
	animationChange(name) {
		transitionName.value = name
	}
}
</script>

<template>
	<Transition name="slide" mode="out-in">
		<router-view/>
		<!--<div class="animate-box">
			<div class="router-view-wrap">
				<router-view/>
				<div class="btn-wrap">
					<el-button type="primary" @click="actions.animationChange('default')">default特效</el-button>
					<el-button type="primary" @click="actions.animationChange('fade')">fade特效</el-button>
					<el-button type="primary" @click="actions.animationChange('slide')">slide特效</el-button>
					<el-button type="primary" @click="actions.animationChange('scale')">scale特效</el-button>
				</div>
			</div>
		</div>-->
	</Transition>
</template>

<style scoped lang="less">
.fade-enter-from,
.fade-leave-to {
	opacity: 0; /* 初始/结束状态：完全透明 */
}
.fade-enter-active,
.fade-leave-active {
	transition: opacity 0.5s ease; /* 过渡动画：0.5s 淡入淡出 */
}

/* 2. 滑动动画（name="slide"） */
.slide-enter-from {
	transform: translateX(50px); /* 进入起点：右侧50px */
	opacity: 0;
}
.slide-leave-to {
	transform: translateX(-50px); /* 离开终点：左侧50px */
	opacity: 0;
}
.slide-enter-active,
.slide-leave-active {
	transition: all 0.5s ease; /* 过渡：位移+透明度，0.5s */
}

/* 3. 缩放动画（name="scale"） */
.scale-enter-from,
.scale-leave-to {
	transform: scale(0.8); /* 初始/结束状态：缩小到0.8倍 */
	opacity: 0;
}
.scale-enter-active,
.scale-leave-active {
	transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); /* 带弹性的过渡 */
}

/* 可选：默认动画（name="default"） */
.default-enter-from,
.default-leave-to {
	opacity: 0;
}
.default-enter-active,
.default-leave-active {
	transition: opacity 0.3s;
}

.animate-box {
	width: 100%;
	height: 100%;
	.router-view-wrap {
		width: 100%;
		height: calc(100% - 50px);
	}
	.btn-wrap {
		display: flex;
		justify-content: start;
		align-items: center;
		width: 100%;
		height: 50px;
	}
}
</style>
