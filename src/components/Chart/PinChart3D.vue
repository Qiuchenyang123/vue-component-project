<script setup>
import { getPie3D } from './utils/3dPinChart'
import * as echarts from 'echarts'
import 'echarts-gl'
import { onMounted, onUnmounted, watch } from 'vue'
defineOptions({
	name: 'PinChart3D'
})

const props = defineProps({
	title: {
		type: String,
		default: '柱状图'
	},
	name: {
		type: String,
		default: '数据a'
	},
	container: {
		type: String,
		default: '_3d_pin_chart_container'
	},
	chartData: {
		type: Array,
		default() {
			return [
				{
					name: '完成情况',
					value: 1,
					itemStyle: {
						color: '#3CD495'
					}
				},
				{
					name: '进度计划',
					value: 2,
					itemStyle: {
						// opacity: 0.5,
						color: '#4D74FF'
					}
				}
			]
		}
	},
	width: {
		type: String,
		default: '600px'
	},
	height: {
		type: String,
		default: '450px'
	}
})

let chart = null

const actions = {
	initChart() {
		if (!chart) {
			chart = echarts.init(document.getElementById(props.container))
			// chart.dispose()
		}
		const data = props.chartData
		const option = getPie3D({
			pieData: data,
			internalDiameterRatio: 0,
			background: 'rgba(0, 0, 0, 0)',
			environment: 'none',
			changeHeight: false,
			viewControl: {
				distance: 250,
				alpha: 32,
				beta: 90,
				bottom: 10
				// rotateSensitivity: 0,
				// zoomSensitivity: 0,
				// panSensitivity: 0
			},
			bottom: '550%'
		})
		option.legend.show = false
		chart.setOption(option, true)
	}
}

onMounted(() => {
	actions.initChart()
	window.addEventListener('resize', actions.resize)
})

onUnmounted(() => {
	if (!chart) return
	chart.dispose()
	chart = null
	window.removeEventListener('resize', actions.resize)
})

watch(() => props.chartData, () => {
	actions.initChart()
}, { deep: true })
</script>

<template>
	<div :id="container" class="chart-container"/>
</template>

<style scoped lang="less">
.chart-container {
	width: v-bind('props.width');
	height: v-bind('props.height');
}
</style>
