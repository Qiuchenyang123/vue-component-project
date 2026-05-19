<!-- eslint-disable -->
<template>
	<div class="image-cropper">
		<!-- 上传区域 -->
		<div class="upload-section" v-if="!imageUrl">
			<input type="file" accept="image/*" @change="onFileChange" id="file-upload" />
			<label for="file-upload" class="upload-btn">
				<svg
					viewBox="0 0 24 24"
					width="24"
					height="24"
					stroke="currentColor"
					stroke-width="2"
					fill="none"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="icon"
				>
					<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
					<circle cx="8.5" cy="8.5" r="1.5"></circle>
					<polyline points="21 15 16 10 5 21"></polyline>
				</svg>
				选择图片
			</label>
			<p class="tip">请选择要上传的头像</p>
		</div>

		<!-- 裁剪区域 -->
		<div class="cropper-section" v-else>
			<div class="viewport-wrapper">
				<div ref="containerRef" class="scale-container">
					<img
						ref="targetRef"
						:src="imageUrl"
						class="scale-target"
						@load="initController"
					/>
				</div>
				<!-- 裁剪遮罩，用于提示截取区域 -->
				<div class="crop-mask">
					<div class="crop-hole"></div>
				</div>
			</div>

			<!-- 操作面板 -->
			<div class="controls">
				<div class="scale-info">当前缩放: {{ scalePercentage }}% (可滚轮缩放)</div>
				<div class="actions">
					<button class="btn" @click="resetImage">重置位置</button>
					<button class="btn btn-danger" @click="cancelCrop">取消</button>
					<button class="btn btn-primary" @click="cropImage">确认截取</button>
				</div>
			</div>
		</div>

		<!-- 裁剪结果展示 -->
		<div class="result-section" v-if="croppedImage">
			<h3>裁剪结果:</h3>
			<div class="result-preview">
				<img :src="croppedImage" class="result-img" />
			</div>
		</div>
	</div>
</template>

<script setup>
/* eslint-disable */
import { ref, onBeforeUnmount, nextTick } from "vue";
import ZoomDragController from "@/utils/zoomDragController.js";

const containerRef = ref(null);
const targetRef = ref(null);

const imageUrl = ref("");
const croppedImage = ref("");
const scalePercentage = ref(100);
let controller = null;

// 选择图片
const onFileChange = (e) => {
	const file = e.target.files[0];
	if (file) {
		imageUrl.value = URL.createObjectURL(file);
		croppedImage.value = "";
		e.target.value = ""; // 清空输入以便重复选择相同文件
	}
};

// 取消裁剪
const cancelCrop = () => {
	if (imageUrl.value) {
		URL.revokeObjectURL(imageUrl.value);
	}
	imageUrl.value = "";
	croppedImage.value = "";
	destroyController();
};

// 同步缩放比例到Vue状态
const updateScaleDisplayProxy = () => {
	if (controller) {
		scalePercentage.value = Math.round(controller.currentScale * 100);
	}
};

// 初始化控制器
const initController = () => {
	destroyController();

	nextTick(() => {
		if (!containerRef.value || !targetRef.value) return;

		// 初始化并传入DOM对象而非字符串选择器
		controller = new ZoomDragController({
			container: containerRef.value,
			target: targetRef.value,
			minScale: 0.2, // 允许缩得更小以便操作
			maxScale: 4.0,
			resetScale: 1.0,
		});

		// 代理原生的 updateScaleDisplay 以同步数据到 Vue
		const originalUpdate = controller.updateScaleDisplay.bind(controller);
		controller.updateScaleDisplay = () => {
			originalUpdate();
			updateScaleDisplayProxy();
		};
		updateScaleDisplayProxy();
	});
};

// 重置位置和缩放
const resetImage = () => {
	if (controller) {
		controller.resetZoomAndPosition();
	}
};

// 执行裁剪
const cropImage = () => {
	if (!controller || !containerRef.value || !targetRef.value) return;

	const state = controller.getCurrentState();
	const container = containerRef.value;
	const img = targetRef.value;

	// 创建 Canvas
	const canvas = document.createElement("canvas");
	// 截取区域和容器尺寸保持一致（即 300x300）
	canvas.width = container.offsetWidth;
	canvas.height = container.offsetHeight;

	const ctx = canvas.getContext("2d");

	// 填充白色背景（防止 PNG 透明底变成黑色）
	ctx.fillStyle = "#ffffff";
	ctx.fillRect(0, 0, canvas.width, canvas.height);

	// 应用平移和缩放状态
	ctx.translate(state.x, state.y);
	ctx.scale(state.scale, state.scale);

	// 将图片绘制到 Canvas 上
	ctx.drawImage(img, 0, 0, img.offsetWidth, img.offsetHeight);

	// 导出 base64 图片
	croppedImage.value = canvas.toDataURL("image/png", 0.9);
};

// 销毁控制器释放内存
const destroyController = () => {
	if (controller && typeof controller.destroy === "function") {
		controller.destroy();
	}
	controller = null;
};

// 组件卸载时清理资源
onBeforeUnmount(() => {
	destroyController();
	if (imageUrl.value) {
		URL.revokeObjectURL(imageUrl.value);
	}
});
</script>

<style scoped>
/* eslint-disable */
.image-cropper {
	display: flex;
	flex-direction: column;
	align-items: center;
	font-family:
		-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
	color: #333;
}

/* 上传区域样式 */
.upload-section {
	text-align: center;
	padding: 60px 40px;
	border: 2px dashed #dcdfe6;
	border-radius: 8px;
	background-color: #fafafa;
	margin-top: 20px;
}

#file-upload {
	display: none;
}

.upload-btn {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 8px;
	padding: 10px 24px;
	background-color: #07c160;
	color: white;
	border-radius: 6px;
	cursor: pointer;
	font-size: 16px;
	font-weight: 500;
	transition: all 0.2s;
}

.upload-btn:hover {
	background-color: #06ad56;
}

.tip {
	margin-top: 12px;
	font-size: 13px;
	color: #909399;
}

/* 裁剪区域样式 */
.cropper-section {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 20px;
	margin-top: 20px;
}

.viewport-wrapper {
	position: relative;
	width: 300px;
	height: 300px;
	background-image:
		linear-gradient(45deg, #eee 25%, transparent 25%, transparent 75%, #eee 75%, #eee),
		linear-gradient(45deg, #eee 25%, transparent 25%, transparent 75%, #eee 75%, #eee);
	background-size: 20px 20px;
	background-position:
		0 0,
		10px 10px;
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
	border-radius: 4px;
	overflow: hidden;
}

.scale-container {
	width: 100%;
	height: 100%;
	overflow: hidden;
	position: relative;
	user-select: none; /* 防止拖拽时选中文本 */
}

.scale-target {
	transform-origin: 0 0;
	display: block;
	/* 确保初始图片宽度不超过容器，方便截取 */
	max-width: 100%;
	/* 如果是竖图，也可以限制 max-height */
	/* max-height: 100%; */
}

/* 微信头像风格遮罩 */
.crop-mask {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	pointer-events: none; /* 让鼠标事件穿透遮罩层 */
	z-index: 10;
	display: flex;
	justify-content: center;
	align-items: center;
	overflow: hidden;
}

.crop-hole {
	width: 300px;
	height: 300px;
	border-radius: 50%; /* 圆形镂空效果 */
	box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.5); /* 使用超大阴影实现反向圆角遮罩 */
	border: 2px solid rgba(255, 255, 255, 0.8);
	box-sizing: border-box;
}

/* 按钮与信息面板 */
.controls {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 15px;
	width: 100%;
}

.scale-info {
	font-size: 14px;
	color: #606266;
	background: #f4f4f5;
	padding: 4px 12px;
	border-radius: 12px;
}

.actions {
	display: flex;
	gap: 12px;
}

.btn {
	padding: 9px 20px;
	border: 1px solid #dcdfe6;
	background: #fff;
	border-radius: 6px;
	cursor: pointer;
	font-size: 14px;
	transition: all 0.2s;
}

.btn:hover {
	color: #07c160;
	border-color: #07c160;
}

.btn-primary {
	background-color: #07c160;
	border-color: #07c160;
	color: white;
}

.btn-primary:hover {
	background-color: #06ad56;
	color: white;
}

.btn-danger {
	color: #f56c6c;
}

.btn-danger:hover {
	background-color: #fef0f0;
	border-color: #fbc4c4;
}

/* 结果展示区 */
.result-section {
	text-align: center;
	margin-top: 30px;
	padding-top: 24px;
	border-top: 1px solid #ebeef5;
	width: 100%;
}

.result-section h3 {
	margin-bottom: 20px;
	font-size: 16px;
	color: #303133;
}

.result-preview {
	display: inline-block;
	padding: 4px;
	border: 1px solid #e4e7ed;
	border-radius: 50%;
	background: #fff;
}

.result-img {
	width: 160px;
	height: 160px;
	border-radius: 50%; /* 圆形展示 */
	object-fit: cover;
	display: block;
}
</style>
