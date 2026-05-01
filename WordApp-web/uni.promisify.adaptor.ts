uni.addInterceptor({
	returnValue(res: any) {
		if (!(!!res && (typeof res === 'object' || typeof res === 'function') && typeof res.then === 'function')) {
			return res
		}
		return new Promise((resolve, reject) => {
			res.then((value: [unknown, unknown] | undefined) => {
				if (!value) {
					resolve(value)
					return
				}
				value[0] ? reject(value[0]) : resolve(value[1])
			})
		})
	}
})
