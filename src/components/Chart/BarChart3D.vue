<script setup>
import * as echarts from 'echarts'
import { onMounted, onUnmounted, watch } from 'vue'
import { convertToRGBA } from '@/utils/index.js'

defineOptions({
	name: 'BarChart3D'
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
	barWidth: {
		type: [Number, String],
		default: 30
	},
	symbolSize: {
		type: Array,
		default: [29, 19]
	},
	chartData: {
		type: Object,
		default() {
			return {
				xData: ['01.01', '01.02', '01.03', '01.04', '01.05', '01.06', '01.07'],
				yData: [1000, 1300, 1200, 800, 600, 700, 900]
			}
		}
	},
	tooltip: {
		type: Object,
		default() {
			return {}
		}
	},
	legend: {
		type: Object,
		default() {
			return {}
		}
	},
	grid: {
		type: Object,
		default() {
			return {}
		}
	},
	xAxis: {
		type: Object,
		default() {
			return {}
		}
	},
	yAxis: {
		type: Array,
		default() {
			return []
		}
	},
	color: {
		type: String,
		default() {
			return 'rgb(29, 245, 160)'
		}
	},
	backgroundColor: {
		type: String,
		default() {
			return '#000'
		}
	},
	container: {
		type: String,
		default: '_3d_bar_chart_container'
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

const defaultOptions = {
	tooltip: {
		trigger: 'axis',
		textStyle: { fontSize: '100%' },
		formatter: params => {
			const rander = params.map(item => item.seriesType !== 'pictorialBar' ? `<div>${item.seriesName}: ${item.seriesType !== 'line' ? item.value : item.value + '%'}</div>` : '').join('')
			return `
						<div>${params[0].axisValue}</div>
						${rander}
					`
		}
	},
	legend: {
		data: [props.name],
		textStyle: { fontSize: 14, color: '#fff' },
		itemWidth: 25,
		itemHeight: 15,
		itemGap: 15,
		bottom: '5%',
		selectedMode: false
	},
	grid: {
		top: '18%', left: '10%', right: '6%', bottom: '25%'
	},
	xAxis: {
		axisTick: { show: true },
		axisLine: { lineStyle: { color: 'rgba(255,255,255, .2)' }},
		axisLabel: { fontSize: 12, color: '#fff' }
	},
	yAxis: [
		{
			axisTick: { show: false },
			axisLine: { show: false },
			splitLine: { lineStyle: { color: 'rgba(255,255,255, .05)' }},
			axisLabel: { fontSize: 16, color: '#fff' }
		}, {
			show: true,
			max: 100,
			splitLine: { show: false },
			axisLine: { show: false },
			axisTick: { show: false },
			axisLabel: {
				fontSize: 16, color: '#fff',
				formatter: params => {
					return `${params}%`
				}
			}
		}
	]

}

let chart = null

const actions = {
	initChart() {
		// mock数据
		const dataArr = {
			...props.chartData
		}

		// tooltip
		const tooltip = {
			...defaultOptions.tooltip,
			...props.tooltip
		}
		const legend = {
			...defaultOptions.legend,
			...props.legend
		}
		const grid = {
			...defaultOptions.grid,
			...props.grid
		}
		// xAxis
		const xAxis = {
			...defaultOptions.xAxis,
			...props.xAxis,
			data: dataArr.xData
		}

		// yAxis
		const yAxis = props.yAxis.length ? [...props.yAxis] : [...defaultOptions.yAxis]

		// series
		const series = [{
			z: 1,
			name: '上部1',
			type: 'pictorialBar',
			symbolPosition: 'end',
			data: dataArr.yData,
			symbol: 'diamond',
			symbolOffset: ['0', '-50%'],
			symbolSize: [29, 19],
			itemStyle: {
				borderColor: props.color,
				color: props.color
			}
		}, {
			z: 1,
			type: 'bar',
			name: props.name,
			barWidth: props.barWidth,
			// barGap: '-50%',
			data: dataArr.yData,
			itemStyle: {
				color: {
					type: 'linear',
					x: 0, x2: 1, y: 0, y2: 0,
					colorStops: [
						{ offset: 0, color: convertToRGBA(props.color, 0.7) },
						{ offset: 0.5, color: convertToRGBA(props.color, 0.7) },
						{ offset: 0.5, color: convertToRGBA(props.color, 0.3) },
						{ offset: 1, color: convertToRGBA(props.color, 0.3) }
					]
				}
			}
		}]
		const option = { tooltip, xAxis, yAxis, series, grid, legend, backgroundColor: props.backgroundColor }

		if (!chart) {
			chart = echarts.init(document.getElementById(props.container))
		}
		chart.setOption(option, true)
	},
	resize() {
		chart && chart.resize()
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
