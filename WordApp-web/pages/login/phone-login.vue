<template>
	<view class="phone-login-page login-screen login-screen--phone">
		<view class="login-screen__board">
			<view class="login-screen__shell">
				<login-hero
					theme-class="login-screen__hero--phone"
					:pill-text="texts.brandPill"
					:streak-title="texts.streakTitle"
					:streak-desc="texts.streakDesc"
					badge-text="01"
					:hero-title="texts.heroTitle"
					:hero-desc="texts.heroDesc"
				/>

				<view class="login-screen__form">
					<text class="login-screen__form-eyebrow">{{ texts.formEyebrow }}</text>
					<text class="login-screen__form-title">{{ texts.formTitle }}</text>
					<text class="login-screen__form-desc">{{ texts.formDesc }}</text>

					<view class="login-screen__field">
						<input
							v-model.trim="phone"
							class="login-screen__input"
							type="number"
							maxlength="11"
							:placeholder="texts.phonePlaceholder"
							placeholder-class="login-screen__placeholder"
						/>
					</view>

					<view class="login-screen__field">
						<input
							v-model.trim="code"
							class="login-screen__input"
							type="number"
							maxlength="6"
							:placeholder="texts.codePlaceholder"
							placeholder-class="login-screen__placeholder"
						/>
					</view>

					<view class="login-screen__assist">
						<text class="login-screen__assist-hint">{{ resendHint }}</text>
						<text
							class="login-screen__assist-link"
							:class="{ 'login-screen__assist-link--disabled': !canSendCode }"
							@tap="sendCode"
						>
							{{ texts.sendCodeLabel }}
						</text>
					</view>

					<view
						class="login-screen__button login-screen__button--primary"
						:class="{ 'login-screen__button--inactive': !canSubmit || submitting }"
						@tap="submitLogin"
					>
						<text class="login-screen__button-text login-screen__button-text--primary">{{ texts.submitLabel }}</text>
					</view>

					<view class="login-screen__button login-screen__button--secondary" @tap="goPasswordLogin">
						<text class="login-screen__button-text login-screen__button-text--secondary">{{ texts.passwordLoginLabel }}</text>
					</view>

					<view class="login-screen__signup">
						<text class="login-screen__signup-text">{{ texts.signupPrefix }}</text>
						<text class="login-screen__signup-link">{{ texts.signupAction }}</text>
					</view>
				</view>

				<view class="login-screen__features">
					<view class="login-screen__chip login-screen__chip--blue">
						<text class="login-screen__chip-text login-screen__chip-text--blue">{{ texts.chipVerify }}</text>
					</view>
					<view class="login-screen__chip login-screen__chip--mint">
						<text class="login-screen__chip-text login-screen__chip-text--mint">{{ texts.chipAutoCreate }}</text>
					</view>
					<view class="login-screen__chip login-screen__chip--gold">
						<text class="login-screen__chip-text login-screen__chip-text--gold">{{ texts.chipSafe }}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts">
import LoginHero from './components/LoginHero.vue'
import { PHONE_LOGIN_TEXTS } from '../../constants/common'
import { AUTH_HOME_PATH, loginWithCode, persistSession, sendLoginCode } from '../../constants/api'

const RESEND_SECONDS = 60

function isPhone(value) {
	return /^1\d{10}$/.test(value)
}

function isCode(value) {
	return /^\d{6}$/.test(value)
}

export default {
	name: 'PhoneLogin',
	components: {
		LoginHero
	},
	props: {
		embedded: {
			type: Boolean,
			default: false
		}
	},
	data() {
		return {
			texts: PHONE_LOGIN_TEXTS,
			phone: '',
			code: '',
			countdown: 0,
			timerId: null,
			sendingCode: false,
			submitting: false
		}
	},
	computed: {
		canSubmit() {
			return isPhone(this.phone) && isCode(this.code)
		},
		canSendCode() {
			return isPhone(this.phone) && this.countdown === 0 && !this.sendingCode
		},
		resendHint() {
			if (this.countdown > 0) {
				return `${this.countdown}s 鍚庡彲閲嶆柊鍙戦€乣
			}
			return this.texts.defaultResendHint
		}
	},
	onUnload() {
		this.clearTimer()
	},
	beforeDestroy() {
		this.clearTimer()
	},
	methods: {
		startCountdown() {
			this.clearTimer()
			this.countdown = RESEND_SECONDS
			this.timerId = setInterval(() => {
				if (this.countdown <= 1) {
					this.clearTimer()
					this.countdown = 0
					return
				}
				this.countdown -= 1
			}, 1000)
		},
		clearTimer() {
			if (this.timerId) {
				clearInterval(this.timerId)
				this.timerId = null
			}
		},
		async sendCode() {
			if (!isPhone(this.phone)) {
				uni.showToast({
					title: this.texts.invalidPhoneToast,
					icon: 'none'
				})
				return
			}
			if (this.countdown > 0 || this.sendingCode) {
				return
			}
			this.sendingCode = true
			try {
				const response = await sendLoginCode({
					phone: this.phone
				})
				this.startCountdown()
				uni.showToast({
					title: this.texts.codeSentToast,
					icon: 'none'
				})
				if (response.data && response.data.debug_code) {
					uni.showModal({
						title: '寮€鍙戦獙璇佺爜',
						content: `褰撳墠楠岃瘉鐮侊細${response.data.debug_code}`,
						showCancel: false
					})
				}
			} catch (error) {
				uni.showToast({
					title: error.message || 'Send code failed.',
					icon: 'none'
				})
			} finally {
				this.sendingCode = false
			}
		},
		async submitLogin() {
			if (this.submitting) {
				return
			}
			if (!isPhone(this.phone)) {
				uni.showToast({
					title: this.texts.invalidPhoneToast,
					icon: 'none'
				})
				return
			}
			if (!isCode(this.code)) {
				uni.showToast({
					title: this.texts.invalidCodeToast,
					icon: 'none'
				})
				return
			}
			this.submitting = true
			try {
				const response = await loginWithCode({
					phone: this.phone,
					code: this.code
				})
				persistSession(response.data)
				uni.showToast({
					title: this.texts.loginSuccessToast,
					icon: 'success'
				})
				setTimeout(() => {
					uni.reLaunch({
						url: AUTH_HOME_PATH
					})
				}, 250)
			} catch (error) {
				uni.showToast({
					title: error.message || 'Login failed.',
					icon: 'none'
				})
			} finally {
				this.submitting = false
			}
		},
		goPasswordLogin() {
			if (this.embedded) {
				this.$emit('back')
				return
			}
			const stack = getCurrentPages()
			if (stack.length > 1) {
				uni.navigateBack()
				return
			}
			uni.redirectTo({
				url: '/pages/login/password-login'
			})
		}
	}
}
</script>

<style lang="scss">
@import './login-shared.scss';
</style>

