<script setup>
import MyForm from "@/components/Form/MyForm.vue";
import AnimateTab from "@/components/AnimateTab/AnimateTab.vue";
// import AnimateNumber from '@/components/Number/Number.vue'
import RichEditor from "@/components/Editor/RichEditor.vue";
import { createImageViewer } from "@/components/ImageViewer/ImageViewer";
import { reactive, ref } from "vue";
import ImageViewer from "@/components/ImageViewer/ImageViewer.vue";
import CountToNumber from "@/components/Number/CountToNumber.vue";
import BarChart3D from "@/components/Chart/BarChart3D.vue";
import PinChart3D from "@/components/Chart/PinChart3D.vue";
import QRCode from "@/components/QRCode/QRCode.vue";
import VideoPlayer from "@/components/VideoPlayer/VideoPlayer.vue";
import ImageCropper from "@/components/ImageCropper.vue";
import { useRouter } from "vue-router";
defineOptions({
	name: "ComponentsView",
});

const router = useRouter();
const myForm = ref(null);
const form = {
	schema: [
		{
			type: "input",
			placeholder: "请输入名称",
			label: "名称",
			prop: "name",
			valueType: "string",
			defaultValue: "",
		},
		{
			type: "input",
			placeholder: "请输入手机号",
			label: "手机号",
			prop: "phone",
			valueType: "string",
			defaultValue: "",
		},
		{
			type: "treeSelect",
			placeholder: "请选择组织",
			label: "所属组织",
			prop: "orgCodeList",
			selectType: "org",
			multiple: true,
			valueType: "array",
			defaultValue: [],
		},
		{
			type: "select",
			placeholder: "请选择",
			label: "角色",
			prop: "roleList",
			selectType: "role",
			multiple: true,
			valueType: "array",
			defaultValue: [],
		},
		{
			type: "select",
			placeholder: "请选择性别",
			label: "性别",
			prop: "sex",
			selectType: "sex",
			valueType: "string",
			defaultValue: "",
		},
		{
			type: "datePicker",
			placeholder: "请请选择",
			label: "出生日期",
			prop: "birthday",
			dateType: "date",
			valueType: "string",
			defaultValue: "",
		},
	],
	model: {
		name: "",
		phone: "",
		orgCodeList: [],
		roleList: [],
		sex: "",
		birthday: "",
	},
	labelWidth: "120px",
	rules: {
		name: [{ required: true, message: "名称不能为空", trigger: "blur" }],
		phone: [
			{ required: true, message: "手机号不能为空", trigger: "blur" },
			{ pattern: /^1[3456789]\d{9}$/, message: "请输入正确的手机号", trigger: "blur" },
		],
		orgCodeList: [{ required: true, message: "请选择所属组织", trigger: "change" }],
		roleList: [{ required: true, message: "请选择角色", trigger: "change" }],
	},
};
const formDialog = ref(false);
const formDialog2 = ref(false);
const formDialog3 = ref(false);
const formDialog4 = ref(false);

const count = ref(0);
const richEditor = ref(null);

const source = reactive({
	imageVisible: false,
});

const numberRef = ref(null);

const actions = {
	getFormData() {
		console.log(myForm.value);
		console.log(myForm.value.getFormModel());
	},
	showFormDialog() {
		formDialog.value = true;
	},
	showFormDialog2() {
		formDialog2.value = true;
	},
	showFormDialog3() {
		formDialog3.value = true;
	},
	showFormDialog4() {
		formDialog4.value = true;
	},
	addCount() {
		count.value += Math.round(Math.random() * 100);
	},
	decreaseCount() {
		count.value -= Math.round(Math.random() * 100);
	},
	showImageView() {
		createImageViewer({
			urlList: [
				"https://images6.alphacoders.com/657/thumbbig-657194.webp",
				"https://images3.alphacoders.com/677/thumbbig-677688.webp",
				"https://images4.alphacoders.com/200/thumbbig-200966.webp",
				"https://images5.alphacoders.com/657/thumbbig-657248.webp",
				"https://images3.alphacoders.com/679/thumbbig-679917.webp",
				"https://images3.alphacoders.com/737/thumbbig-73785.webp",
			],
		});
	},
	showImageViewer() {
		source.imageVisible = true;
	},
	getEditorContent() {},
	numberAction(action) {
		switch (action) {
			case "start":
				numberRef.value.startCount();
				break;
			case "pause":
				numberRef.value.pauseCount();
				break;
			case "reset":
				numberRef.value.resetCount();
				break;
		}
	},
	goPath(path) {
		router.push(path);
	},
};
</script>

<template>
	<div class="page-wrap">
		<MyForm ref="myForm" v-bind="form" />
		<el-dialog title="表单弹窗" v-model="formDialog" width="40%">
			<MyForm ref="myForm" v-bind="form" />
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="formDialog = false">取 消</el-button>
					<el-button type="primary" @click="formDialog = false">确 定</el-button>
				</span>
			</template>
		</el-dialog>
		<el-dialog title="表单弹窗" v-model="formDialog2" width="40%">
			<MyForm ref="myForm" v-bind="form" />
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="formDialog2 = false">取 消</el-button>
					<el-button type="primary" @click="formDialog2 = false">确 定</el-button>
				</span>
			</template>
		</el-dialog>
		<el-dialog title="表单弹窗" v-model="formDialog3" width="40%">
			<MyForm ref="myForm" v-bind="form" />
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="formDialog3 = false">取 消</el-button>
					<el-button type="primary" @click="formDialog3 = false">确 定</el-button>
				</span>
			</template>
		</el-dialog>
		<el-dialog title="表单弹窗" v-model="formDialog4" width="40%">
			<MyForm ref="myForm" v-bind="form" />
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="formDialog4 = false">取 消</el-button>
					<el-button type="primary" @click="formDialog4 = false">确 定</el-button>
				</span>
			</template>
		</el-dialog>
		<CountToNumber ref="numberRef" :startVal="0" :endVal="30000" duration="5000" />
		<div class="btn-wrap">
			<el-button type="primary" @click="actions.goPath('/routerViewPage/routerViewPage1')"
				>跳转到路由转场页</el-button
			>
			<el-button type="primary" @click="actions.getFormData">获取表单数据</el-button>
			<el-button type="primary" @click="actions.showFormDialog">展示表单单层</el-button>
			<el-button type="primary" @click="actions.showFormDialog2">展示表单单层2</el-button>
			<el-button type="primary" @click="actions.showFormDialog3">展示表单单层3</el-button>
			<el-button type="primary" @click="actions.showFormDialog4">展示表单单层4</el-button>
			<el-button type="primary" @click="actions.addCount"> + </el-button>
			<el-button type="primary" @click="actions.decreaseCount"> - </el-button>
			<el-button type="primary" @click="actions.showImageView">图片展示</el-button>
			<el-button type="primary" @click="actions.showImageViewer">图片展示2</el-button>
			<el-button type="primary" @click="actions.getEditorContent">获取editor内容</el-button>
			<el-button type="primary" @click="actions.numberAction('start')"
				>number-start</el-button
			>
			<el-button type="primary" @click="actions.numberAction('pause')"
				>number-pause</el-button
			>
			<el-button type="primary" @click="actions.numberAction('reset')"
				>number-reset</el-button
			>
		</div>
		<el-divider />
		<VideoPlayer
			url="//sf1-cdn-tos.huoshanstatic.com/obj/media-fe/xgplayer_doc_video/mp4/xgplayer-demo-720p.mp4"
			poster="//lf3-static.bytednsdoc.com/obj/eden-cn/nupenuvpxnuvo/xgplayer_doc/poster.jpg"
		/>
		<el-divider />
		<QRCode value="test-qrcode" :margin="4" />
		<BarChart3D color="#ff0" />
		<PinChart3D color="#ff0" />
		<el-divider />
		<AnimateTab />
		<ImageViewer
			v-model:show="source.imageVisible"
			:urlList="[
				'https://images6.alphacoders.com/657/thumbbig-657194.webp',
				'https://images3.alphacoders.com/677/thumbbig-677688.webp',
				'https://images4.alphacoders.com/200/thumbbig-200966.webp',
				'https://images5.alphacoders.com/657/thumbbig-657248.webp',
				'https://images3.alphacoders.com/679/thumbbig-679917.webp',
				'https://images3.alphacoders.com/737/thumbbig-73785.webp',
			]"
			:initialIndex="0"
			:infinite="true"
			:hideOnClickModal="true"
			:teleported="false"
			:zIndex="2000"
		/>
		<div class="rich-editor-box">
			<RichEditor ref="richEditor" />
		</div>
		<el-divider />

		<div class="cropper-container">
			<h2>图片截取组件</h2>
			<ImageCropper />
		</div>
		<el-divider />
	</div>
</template>

<style scoped lang="less">
.rich-editor-box {
	width: 1600px;
	height: 600px;
	margin: 10px auto;
	border: 1px solid #ccc;
}

.cropper-container {
	margin: 20px auto;
	padding: 20px;
	border: 1px solid #ebeef5;
	border-radius: 8px;
	max-width: 800px;
	h2 {
		text-align: center;
		margin-bottom: 20px;
	}
}
</style>
