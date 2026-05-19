class ZoomDragController {
	constructor(options = {}) {
		// 默认配置
		this.config = {
			container: '#scaleContainer',
			target: '#scaleTarget',
			minScale: 0.5, // 最小50%
			maxScale: 3.0, // 最大300%
			scaleStep: 0.05, // 每次滚轮缩放5%
			resetScale: 1.0
		}

		// 合并用户配置
		Object.assign(this.config, options)

		// 元素引用 (支持直接传入DOM元素)
		this.container =
			typeof this.config.container === 'string'
				? document.querySelector(this.config.container)
				: this.config.container
		this.target =
			typeof this.config.target === 'string'
				? document.querySelector(this.config.target)
				: this.config.target

		// 状态变量 - 缩放相关
		this.currentScale = this.config.resetScale
		this.currentX = 0 // 元素X轴偏移量
		this.currentY = 0 // 元素Y轴偏移量
		this.scaleValueElement = document.getElementById('scaleValue')

		// 状态变量 - 拖拽相关
		this.isDragging = false // 是否正在拖拽
		this.startX = 0 // 拖拽开始时的鼠标X坐标
		this.startY = 0 // 拖拽开始时的鼠标Y坐标
		this.startCurrentX = 0 // 拖拽开始时的元素X偏移
		this.startCurrentY = 0 // 拖拽开始时的元素Y偏移

		// 容器/元素尺寸缓存
		this.containerWidth = 0
		this.containerHeight = 0
		this.targetWidth = 0 // 元素原始宽度
		this.targetHeight = 0 // 元素原始高度

		// 事件处理函数缓存（用于销毁时解绑）
		this.handlers = {}

		// 初始化
		if (this.container && this.target) {
			this.init()
		} else {
			console.warn('ZoomDragController: container or target not found.')
		}
	}

	init() {
		// 计算初始尺寸（容器 + 目标元素）
		this.updateContainerSize()
		this.updateTargetSize()
		// 绑定所有事件
		this.bindWheelEvent() // 滚轮缩放
		this.bindDragEvents() // 拖拽功能
		this.bindResetEvent() // 重置功能
		this.bindResizeEvent() // 窗口适配
		// 初始化显示
		this.updateScaleDisplay()
		this.applyTransform()
	}

	// 销毁实例，解绑事件防止内存泄漏
	destroy() {
		if (this.handlers.wheel && this.container) {
			this.container.removeEventListener(
				this.handlers.wheel.event,
				this.handlers.wheel.handler
			)
		}
		if (this.handlers.mousedown && this.container) {
			this.container.removeEventListener('mousedown', this.handlers.mousedown)
		}
		if (this.handlers.mousemove) {
			window.removeEventListener('mousemove', this.handlers.mousemove)
		}
		if (this.handlers.mouseup) {
			window.removeEventListener('mouseup', this.handlers.mouseup)
		}
		if (this.handlers.resize) {
			window.removeEventListener('resize', this.handlers.resize)
		}
		if (this.handlers.reset && this.resetBtn) {
			this.resetBtn.removeEventListener('click', this.handlers.reset)
		}
	}

	// 更新容器尺寸（窗口resize时调用）
	updateContainerSize() {
		this.containerWidth = this.container.offsetWidth
		this.containerHeight = this.container.offsetHeight
	}

	// 更新目标元素原始尺寸（缩放不改变原始尺寸，仅用于边界计算）
	updateTargetSize() {
		this.targetWidth = this.target.offsetWidth
		this.targetHeight = this.target.offsetHeight
	}

	// -------------- 滚轮缩放核心逻辑 --------------
	bindWheelEvent() {
		// 兼容所有浏览器滚轮事件
		const wheelEvent =
			'onwheel' in document.createElement('div')
				? 'wheel'
				: 'mousewheel' in document.createElement('div')
					? 'mousewheel'
					: 'DOMMouseScroll'

		this.handlers.wheel = {
			event: wheelEvent,
			handler: (e) => {
				e.preventDefault() // 阻止页面滚动

				// 1. 获取鼠标在容器内的相对位置
				const rect = this.container.getBoundingClientRect()
				const mouseX = e.clientX - rect.left
				const mouseY = e.clientY - rect.top

				// 2. 计算新缩放比例（限制范围）
				const delta = e.deltaY || e.wheelDelta || e.detail
				const isZoomIn = delta < 0
				const newScale =
					this.currentScale + (isZoomIn ? this.config.scaleStep : -this.config.scaleStep)
				const clampedScale = Math.max(
					this.config.minScale,
					Math.min(this.config.maxScale, newScale)
				)

				// 3. 计算缩放后的偏移量（保持鼠标位置为中心）
				if (clampedScale !== this.currentScale) {
					// 核心公式：让鼠标指向的元素位置在缩放后保持不变
					this.currentX =
						mouseX - (mouseX - this.currentX) * (clampedScale / this.currentScale)
					this.currentY =
						mouseY - (mouseY - this.currentY) * (clampedScale / this.currentScale)

					// 4. 边界限制（缩放后元素不超出容器）
					this.applyBoundaryRestriction(clampedScale)

					// 更新缩放值并应用变换
					this.currentScale = clampedScale
					this.applyTransform()
					this.updateScaleDisplay()
					this.updateCursorStyle() // 更新鼠标样式
				}
			}
		}

		this.container.addEventListener(wheelEvent, this.handlers.wheel.handler, {
			passive: false
		})
	}

	// -------------- 拖拽核心逻辑 --------------
	bindDragEvents() {
		// 1. 鼠标按下：开始拖拽
		this.handlers.mousedown = (e) => {
			e.preventDefault()
			// 只有缩放比例 > 1 时才允许拖拽（或者如果图片比容器大时）
			// 调整为始终可以拖拽，以适应裁剪需求
			this.isDragging = true
			// 记录初始位置（鼠标位置 + 元素当前偏移）
			this.startX = e.clientX
			this.startY = e.clientY
			this.startCurrentX = this.currentX
			this.startCurrentY = this.currentY
			// 拖拽中鼠标样式
			this.container.style.cursor = 'grabbing'
		}
		this.container.addEventListener('mousedown', this.handlers.mousedown)

		// 2. 鼠标移动：执行拖拽
		this.handlers.mousemove = (e) => {
			if (!this.isDragging) return
			e.preventDefault()

			// 计算拖拽偏移量（鼠标移动距离 = 元素移动距离）
			const deltaX = e.clientX - this.startX
			const deltaY = e.clientY - this.startY

			// 更新元素偏移
			this.currentX = this.startCurrentX + deltaX
			this.currentY = this.startCurrentY + deltaY

			// 边界限制（拖拽时元素不超出容器）
			this.applyBoundaryRestriction(this.currentScale)

			// 应用变换
			this.applyTransform()
		}
		window.addEventListener('mousemove', this.handlers.mousemove, { passive: false })

		// 3. 鼠标松开/离开：结束拖拽
		this.handlers.mouseup = () => {
			this.isDragging = false
			this.updateCursorStyle() // 恢复鼠标样式
		}
		window.addEventListener('mouseup', this.handlers.mouseup)
	}

	// -------------- 边界限制逻辑（核心）--------------
	// 确保元素缩放/拖拽后，不会完全超出容器可视区域
	applyBoundaryRestriction(scale) {
		// 元素缩放后的实际尺寸
		const scaledTargetWidth = this.targetWidth * scale
		const scaledTargetHeight = this.targetHeight * scale

		// 修改边界限制逻辑，让图片能够被自由拖拽以便裁剪任意部分
		// X轴边界：如果图片缩放后宽度 > 容器宽度，则限制左右边界；否则限制其不能拖出容器范围
		let minX, maxX
		if (scaledTargetWidth > this.containerWidth) {
			minX = this.containerWidth - scaledTargetWidth
			maxX = 0
		} else {
			minX = 0
			maxX = this.containerWidth - scaledTargetWidth
		}
		this.currentX = Math.max(
			Math.min(minX, maxX),
			Math.min(Math.max(minX, maxX), this.currentX)
		)

		// Y轴边界：同上
		let minY, maxY
		if (scaledTargetHeight > this.containerHeight) {
			minY = this.containerHeight - scaledTargetHeight
			maxY = 0
		} else {
			minY = 0
			maxY = this.containerHeight - scaledTargetHeight
		}
		this.currentY = Math.max(
			Math.min(minY, maxY),
			Math.min(Math.max(minY, maxY), this.currentY)
		)
	}

	// -------------- 辅助功能 --------------
	// 应用CSS变换（组合偏移和缩放）
	applyTransform() {
		this.target.style.transform = `translate(${this.currentX}px, ${this.currentY}px) scale(${this.currentScale})`
	}

	// 更新缩放比例显示
	updateScaleDisplay() {
		if (this.scaleValueElement) {
			this.scaleValueElement.textContent = Math.round(this.currentScale * 100)
		}
	}

	// 更新鼠标样式（根据缩放状态和拖拽状态）
	updateCursorStyle() {
		if (this.isDragging) {
			this.container.style.cursor = 'grabbing'
		} else if (this.currentScale >= this.config.maxScale) {
			this.container.style.cursor = 'zoom-out'
		} else if (this.currentScale <= this.config.minScale) {
			this.container.style.cursor = 'zoom-in'
		} else {
			this.container.style.cursor = 'grab'
		}
	}

	// 重置缩放和位置
	resetZoomAndPosition() {
		this.currentScale = this.config.resetScale
		this.currentX = 0
		this.currentY = 0
		this.applyTransform()
		this.updateScaleDisplay()
		this.updateCursorStyle()
	}

	// 绑定重置按钮事件
	bindResetEvent() {
		this.resetBtn = document.getElementById('resetBtn')
		if (this.resetBtn) {
			this.handlers.reset = () => this.resetZoomAndPosition()
			this.resetBtn.addEventListener('click', this.handlers.reset)
		}
	}

	// 窗口resize时重新计算尺寸并重置
	bindResizeEvent() {
		this.handlers.resize = () => {
			this.updateContainerSize()
			this.updateTargetSize()
			this.applyBoundaryRestriction(this.currentScale)
			this.applyTransform()
		}
		window.addEventListener('resize', this.handlers.resize)
	}

	// 扩展方法：获取当前状态（缩放比例 + 位置）
	getCurrentState() {
		return {
			scale: this.currentScale,
			x: this.currentX,
			y: this.currentY
		}
	}
}

export default ZoomDragController
