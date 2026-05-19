<script setup>
import Player from 'xgplayer'
import 'xgplayer/dist/index.min.css'
import { nextTick, onBeforeUnmount, onMounted, ref, unref, watch } from 'vue'
defineOptions({
	name: 'VideoPlayer'
})

const props = defineProps({
	url: {
		type: String,
		default: '',
		required: true
	},
	poster: {
		type: String,
		default: ''
	},
	videoInit: { // 使用首帧作为封面，不传poster时生效
		type: Boolean,
		default: true
	}
})

const playerRef = ref()

const videoEl = ref()

const actions = {
	intiPlayer() {
		if (!unref(videoEl)) return
		playerRef.value = new Player({
			autoplay: false, // 默认设置不自动播放
			...props,
			el: unref(videoEl)
		})
	}
}

onMounted(() => {
	actions.intiPlayer()
})

watch(
	() => props,
	async(newProps) => {
		await nextTick()
		if (newProps) {
			unref(playerRef)?.setConfig(newProps)
		}
		if (newProps.url) {
			unref(playerRef)?.playNext({
				url: newProps.url
			})
		}
	},
	{
		deep: true
	}
)

onBeforeUnmount(() => {
	unref(playerRef)?.destroy()
})

defineExpose({
	playerExpose: () => unref(playerRef)
})
</script>

<template>
	<div ref="videoEl" class="video-player-wrapper"/>
</template>

<style scoped lang="less">

</style>
