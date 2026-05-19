import ImageViewer from './ImageViewer.vue'
import { createVNode, render } from 'vue'
export function createImageViewer(options) {
	const {
		urlList,
		initialIndex = 0,
		infinite = true,
		hideOnClickModal = false,
		teleported = false,
		zIndex = 2000,
		show = true,
		container = document.body
	} = options

	const propsData = {}
	const wrapper = document.createElement('div')
	propsData.urlList = urlList
	propsData.initialIndex = initialIndex
	propsData.infinite = infinite
	propsData.hideOnClickModal = hideOnClickModal
	propsData.teleported = teleported
	propsData.zIndex = zIndex
	propsData.show = show
	propsData.onClose = () => {
		container.removeChild(wrapper)
	}
	container.appendChild(wrapper)
	const instance = createVNode(ImageViewer, propsData)
	render(instance, wrapper)
}
