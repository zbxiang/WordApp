<template>
	<view class="reset-password-page login-screen login-screen--reset">
		<view class="login-screen__board">
			<view class="login-screen__shell">
				<login-hero
					theme-class="login-screen__hero--reset"
					:pill-text="texts.brandPill"
					:streak-title="texts.streakTitle"
					:streak-desc="texts.streakDesc"
					badge-text="鈥⑩€⑩€?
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

					<view class="login-screen__field">
						<input
							v-model="newPassword"
							class="login-screen__input"
							password
							maxlength="20"
							:placeholder="texts.newPasswordPlaceholder"
							placeholder-class="login-screen__placeholder"
						/>
					</view>

					<view
						class="login-screen__button login-screen__button--primary"
						:class="{ 'login-screen__button--inactive': !canSubmit }"
						@tap="submitReset"
					>
						<text class="login-screen__button-text login-screen__button-text--primary">{{ texts.submitLabel }}</text>
					</view>

					<view class="login-screen__signup" @tap="goLogin">
						<text class="login-screen__signup-text">{{ texts.loginPrefix }}</text>
						<text class="login-screen__signup-link">{{ texts.loginAction }}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts">
import LoginHero from './components/LoginHero.vue'
import { RESET_PASSWORD_TEXTS } from '../../constants/common'

const RESEND_SECONDS = 60

function isPhone(value) {
	return /^1\d{10}$/.test(value)
}

function isCode(value) {
	return /^\d{6}$/.test(value)
}

function isPassword(value) {
	return /^(?=.*[A-Za-z])(?=.*\d).{8,20}$/.test(value)
}

export default {
	name: 'ResetPasswordPage',
	components: {
		LoginHero
	},
	data() {
		return {
			texts: RESET_PASSWORD_TEXTS,
			phone: '',
			code: '',
			newPassword: '',
			countdown: 0,
			timerId: null
		}
	},
	computed: {
		canSendCode() {
			return isPhone(this.phone) && this.countdown === 0
		},
		canSubmit() {
			return isPhone(this.phone) && isCode(this.code) && isPassword(this.newPassword)
		},
		resendHint() {
			if (this.countdown > 0) {
				return `楠岃瘉鐮?${this.countdown}s 鍐呮湁鏁坄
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
		sendCode() {
			if (!isPhone(this.phone)) {
				uni.showToast({
					title: this.texts.invalidPhoneToast,
					icon: 'none'
				})
				return
			}
			if (this.countdown > 0) {
				return
			}
			this.startCountdown()
			uni.showToast({
				title: this.texts.codeSentToast,
				icon: 'none'
			})
		},
		submitReset() {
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
			if (!isPassword(this.newPassword)) {
				uni.showToast({
					title: this.texts.invalidPasswordToast,
					icon: 'none'
				})
				return
			}
			uni.redirectTo({
				url: '/pages/login/reset-success'
			})
		},
		goLogin() {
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

