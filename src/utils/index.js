/**
 * @param str 需要转下划线的驼峰字符串
 * @returns 字符串下划线
 */
export const humpToUnderline = (str) => {
	return str.replace(/([A-Z])/g, '-$1').toLowerCase()
}

/**
 * @param str 需要转驼峰的下划线字符串
 * @returns 字符串驼峰
 */
export const underlineToHump = (str) => {
	if (!str) return ''
	return str.replace(/\-(\w)/g, (_, letter) => {
		return letter.toUpperCase()
	})
}

/**
 * 驼峰转横杠
 */
export const humpToDash = (str) => {
	return str.replace(/([A-Z])/g, '-$1').toLowerCase()
}

export const setCssVar = (prop, val, dom = document.documentElement) => {
	dom.style.setProperty(prop, val)
}

export const getCssVar = (prop, dom = document.documentElement) => {
	return getComputedStyle(dom).getPropertyValue(prop)
}

/**
 * 查找数组对象的某个下标
 * @param {Array} ary 查找的数组
 * @param {Functon} fn 判断的方法
 */
export const findIndex = (ary, fn) => {
	if (ary.findIndex) {
		return ary.findIndex(fn)
	}
	let index = -1
	ary.some((item, i, ary) => {
		const ret = fn(item, i, ary)
		if (ret) {
			index = i
			return ret
		}
	})
	return index
}

export const trim = (str) => {
	return str.replace(/(^\s*)|(\s*$)/g, '')
}

/**
 * @param {Date | number | string} time 需要转换的时间
 * @param {String} fmt 需要转换的格式 如 yyyy-MM-dd、yyyy-MM-dd HH:mm:ss
 */
export function formatTime(time, fmt) {
	if (!time) return ''
	else {
		const date = new Date(time)
		const o = {
			'M+': date.getMonth() + 1,
			'd+': date.getDate(),
			'H+': date.getHours(),
			'm+': date.getMinutes(),
			's+': date.getSeconds(),
			'q+': Math.floor((date.getMonth() + 3) / 3),
			S: date.getMilliseconds()
		}
		if (/(y+)/.test(fmt)) {
			fmt = fmt.replace(RegExp.$1, (date.getFullYear() + '').substr(4 - RegExp.$1.length))
		}
		for (const k in o) {
			if (new RegExp('(' + k + ')').test(fmt)) {
				fmt = fmt.replace(
					RegExp.$1,
					RegExp.$1.length === 1 ? o[k] : ('00' + o[k]).substr(('' + o[k]).length)
				)
			}
		}
		return fmt
	}
}

/**
 * 生成随机字符串
 */
export function toAnyString() {
	const str = 'xxxxx-xxxxx-4xxxx-yxxxx-xxxxx'.replace(/[xy]/g, (c) => {
		const r = (Math.random() * 16) | 0
		const v = c === 'x' ? r : (r & 0x3) | 0x8
		return v.toString()
	})
	return str
}

/**
 * 首字母大写
 */
export function firstUpperCase(str) {
	return str.toLowerCase().replace(/( |^)[a-z]/g, (L) => L.toUpperCase())
}

/**
 * 把对象转为formData
 */
export function objToFormData(obj) {
	const formData = new FormData()
	Object.keys(obj).forEach((key) => {
		formData.append(key, obj[key])
	})
	return formData
}

/**
 * 将rgb或者十六进制的颜色格式和透明度转换成rgba格式
 * */
export function convertToRGBA(color, opacity = 1) {
	// 处理透明度边界
	const alpha = Math.min(1, Math.max(0, parseFloat(opacity)))

	// 处理 HEX 格式
	if (color.startsWith('#')) {
		let hex = color.replace('#', '')

		// 处理缩写格式 #RGB → #RRGGBB
		if (hex.length === 3) {
			hex = hex.split('').map(c => c + c).join('')
		}

		// 解析十六进制值
		const r = parseInt(hex.substring(0, 2), 16)
		const g = parseInt(hex.substring(2, 4), 16)
		const b = parseInt(hex.substring(4, 6), 16)

		return `rgba(${r}, ${g}, ${b}, ${alpha})`
	}

	// 处理 RGB 格式
	if (color.startsWith('rgb')) {
		// 提取数值（支持百分比和绝对值）
		const matches = color.match(/(\d+%?)/g)

		const components = matches.map(c => {
			if (c.includes('%')) {
				return Math.round(parseFloat(c) * 2.55)
			}
			return Math.min(255, Math.max(0, parseInt(c, 10)))
		})

		return `rgba(${components.join(', ')}, ${alpha})`
	}

	// 无效格式返回默认黑色
	return `rgba(0, 0, 0, ${alpha})`
}
