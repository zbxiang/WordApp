export const AUTH_API_BASE_URL = 'http://127.0.0.1:8000'
export const AUTH_HOME_PATH = '/pages/study/home'

const TOKEN_STORAGE_KEY = 'auth.token'
const USER_STORAGE_KEY = 'auth.user'

type RequestMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

interface RequestOptions {
	method?: RequestMethod
	data?: Record<string, unknown>
}

interface ApiBody<T = Record<string, unknown>> {
	code?: number
	message?: string
	data: T
}

interface SessionPayload {
	access_token: string
	user: Record<string, unknown>
}

function request<T = Record<string, unknown>>(path: string, options: RequestOptions = {}) {
	const { method = 'GET', data } = options

	return new Promise<ApiBody<T>>((resolve, reject) => {
		uni.request({
			url: `${AUTH_API_BASE_URL}${path}`,
			method,
			data,
			header: {
				'Content-Type': 'application/json'
			},
			success(response: { statusCode: number; data?: ApiBody<T> }) {
				const body = response.data || ({ data: {} as T } as ApiBody<T>)
				if (response.statusCode >= 200 && response.statusCode < 300 && body.code === 0) {
					resolve(body)
					return
				}
				reject(new Error(body.message || 'Request failed.'))
			},
			fail(error: { errMsg?: string }) {
				reject(new Error(error.errMsg || 'Network error.'))
			}
		})
	})
}

export function loginWithPassword(payload: Record<string, unknown>) {
	return request<SessionPayload>('/api/auth/login/password', {
		method: 'POST',
		data: payload
	})
}

export function sendLoginCode(payload: Record<string, unknown>) {
	return request('/api/auth/send-code', {
		method: 'POST',
		data: payload
	})
}

export function loginWithCode(payload: Record<string, unknown>) {
	return request<SessionPayload>('/api/auth/login/code', {
		method: 'POST',
		data: payload
	})
}

export function persistSession(session: SessionPayload) {
	uni.setStorageSync(TOKEN_STORAGE_KEY, session.access_token)
	uni.setStorageSync(USER_STORAGE_KEY, session.user)
}
