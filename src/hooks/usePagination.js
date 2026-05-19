import { reactive, onMounted } from 'vue'
/**
 * options :{
 *     api: 获取table数据的api Promise
 *     pageIndex: 当前页码
 *     pageSize: 每页条数
 *     data: table数据
 * }
 * */
export function usePagination(options = {}) {
	const source = reactive({
		loading: false,
		pageIndex: options.pageIndex ?? 1,
		pageSize: options.pageSize ?? 10,
		data: options.data ?? []
	})

	let cacheForm = {}

	async function updateData(form = {}) {
		source.loading = true
		try {
			const params = {
				pageIndex: source.pageIndex,
				pageSize: source.pageSize,
				...form
			}
			cacheForm = form
			const res = await options.api(params)
			source.data = res.data
		} catch (error) {
			console.log(error)
		} finally {
			source.loading = false
		}
	}

	function setPageIndex(pageIndex, form = {}) {
		source.pageIndex = pageIndex
		cacheForm = {
			...cacheForm,
			...form
		}
		updateData(cacheForm)
	}

	function setLoading(loading) {
		source.loading = loading
	}

	onMounted(() => {
		if (options.init) {
			updateData()
		}
	})

	return {
		...source,
		updateData,
		setPageIndex,
		setLoading
	}
}
