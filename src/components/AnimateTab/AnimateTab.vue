<template>
	<div class="tabs-container">
		<!-- 标签列表 -->
		<div class="tabs-list">
			<button
				v-for="(tab, index) in tabs"
				:key="tab.id"
				@click="setActiveTab(index)"
				class="tab-trigger"
			>
				<!-- 标签文本动画 -->
				<Motion
					:initial="{ color: '#666' }"
					:animate="{ color: activeIndex === index ? '#000' : '#666' }"
					:transition="{ duration: 0.3 }"
				>
					{{ tab.label }}
				</Motion>
			</button>

			<!-- 动态指示条 -->
			<Motion
				class="active-indicator"
				:animate="{ transform: indicatorTransform, width: indicatorWidth }"
				:transition="{ type: 'spring', stiffness: 300, damping: 20 }"
			/>
		</div>

		<!-- 内容区域 -->
		<Motion
			v-if="activeIndex === 0"
			:initial="{ opacity: 0, y: 10 }"
			:animate="{ opacity: 1, y: 0 }"
			:transition="{ type: 'spring', stiffness: 300, damping: 20 }"
			class="tab-content"
		>
			{{ activeTabContent }}
		</Motion>
		<Motion
			v-if="activeIndex === 1"
			:initial="{ opacity: 0, y: 10 }"
			:animate="{ opacity: 1, y: 0 }"
			:transition="{ type: 'spring', stiffness: 300, damping: 20 }"
			class="tab-content"
		>
			{{ activeTabContent }}
		</Motion>
		<Motion
			v-if="activeIndex === 2"
			:initial="{ opacity: 0, y: 10 }"
			:animate="{ opacity: 1, y: 0 }"
			:transition="{ type: 'spring', stiffness: 300, damping: 20 }"
			class="tab-content"
		>
			{{ activeTabContent }}
		</Motion>
	</div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Motion } from 'motion-v'

const tabs = ref([
	{ id: 'tab1', label: 'TabTabTab 1', content: 'First tab content' },
	{ id: 'tab2', label: 'TabTabTab 2', content: 'Second tab content' },
	{ id: 'tab3', label: 'TabTabTab 3', content: 'Third tab content' }
])

const activeIndex = ref(0)

// 当前激活的标签内容
const activeTabContent = computed(() => tabs.value[activeIndex.value].content)

// 指示条样式计算
const indicatorTransform = ref('')
const indicatorWidth = ref('auto')
const UpdateIndicatorAnimate = () => {
	const ele = document.querySelectorAll('.tab-trigger')
	const tabWidth = ele.length ? ele[activeIndex.value].clientWidth : 0 // document.querySelector('.tab-trigger').clientWidth // 根据实际元素宽度计算
	indicatorTransform.value = `translateX(${activeIndex.value * (tabWidth + 16)}px)`
	indicatorWidth.value = `${tabWidth}px`
}

function setActiveTab(index) {
	activeIndex.value = index
	UpdateIndicatorAnimate()
}

onMounted(() => {
	UpdateIndicatorAnimate()
})
</script>

<style scoped>
.tabs-container {
	margin: 2rem auto;
}

.tabs-list {
	position: relative;
	display: flex;
	gap: 16px;
	padding-bottom: 4px;
	border-bottom: 1px solid #eee;
}

.tab-trigger {
	padding: 8px 16px;
	background: none;
	border: none;
	cursor: pointer;
	font-size: 16px;
	position: relative;
}

.active-indicator {
	position: absolute;
	bottom: -2px;
	height: 2px;
	background: #007bff;
	will-change: transform, width;
}

.tab-content {
	margin-top: 1rem;
	padding: 16px;
	border-radius: 4px;
	background: #f8f9fa;
}
</style>
