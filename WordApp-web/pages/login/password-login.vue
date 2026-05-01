<template>
	<view class="password-login-page login-screen login-screen--password">
		<view class="login-screen__board">
			<view class="login-screen__shell">
				<login-hero
					:pill-text="texts.brandPill"
					:streak-title="texts.streakTitle"
					:streak-desc="texts.streakDesc"
					badge-text="Aa"
					:hero-title="texts.heroTitle"
					:hero-desc="texts.heroDesc"
				/>

				<view class="login-screen__form">
					<text class="login-screen__form-eyebrow">{{ texts.formEyebrow }}</text>
					<text class="login-screen__form-title">{{ texts.formTitle }}</text>
					<text class="login-screen__form-desc">{{ texts.formDesc }}</text>

					<view class="login-screen__field">
						<input
							v-model.trim="account"
							class="login-screen__input"
							:placeholder="texts.accountPlaceholder"
							placeholder-class="login-screen__placeholder"
						/>
					</view>

					<view class="login-screen__field">
						<input
							v-model="password"
							class="login-screen__input"
							password
							:placeholder="texts.passwordPlaceholder"
							placeholder-class="login-screen__placeholder"
						/>
					</view>

					<view class="login-screen__assist">
						<text class="login-screen__assist-link" @tap="forgetPassword">{{ texts.forgetPasswordLabel }}</text>
					</view>

					<view
						class="login-screen__button login-screen__button--primary"
						:class="{ 'login-screen__button--inactive': !canSubmit || submitting }"
						@tap="submitLogin"
					>
						<text class="login-screen__button-text login-screen__button-text--primary">{{ texts.submitLabel }}</text>
					</view>

					<view class="login-screen__button login-screen__button--secondary" @tap="goCodeLogin">
						<text class="login-screen__button-text login-screen__button-text--secondary">{{ texts.codeLoginLabel }}</text>
					</view>

					<view class="login-screen__signup" @tap="goRegister">
						<text class="login-screen__signup-text">{{ texts.signupPrefix }}</text>
						<text class="login-screen__signup-link">{{ texts.signupAction }}</text>
					</view>
				</view>

				<view class="login-screen__features">
					<view class="login-screen__chip login-screen__chip--purple">
						<text class="login-screen__chip-text login-screen__chip-text--purple">{{ texts.chipSync }}</text>
					</view>
					<view class="login-screen__chip login-screen__chip--green">
						<text class="login-screen__chip-text login-screen__chip-text--green">{{ texts.chipReminder }}</text>
					</view>
					<view class="login-screen__chip login-screen__chip--gold">
						<text class="login-screen__chip-text login-screen__chip-text--gold">{{ texts.chipBackup }}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts">
import LoginHero from './components/LoginHero.vue'
import { PASSWORD_LOGIN_TEXTS } from '../../constants/common'
import { AUTH_HOME_PATH, loginWithPassword, persistSession } from '../../constants/api'

function isPhone(value) {
	return /^1\d{10}$/.test(value)
}

function isEmail(value) {
	return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value)
}

export default {
	components: {
		LoginHero
	},
	data() {
		return {
			texts: PASSWORD_LOGIN_TEXTS,
			account: '',
			password: '',
			submitting: false
		}
	},
	computed: {
		canSubmit() {
			return (isPhone(this.account) || isEmail(this.account)) && /^.{6,20}$/.test(this.password)
		}
	},
	methods: {
		async submitLogin() {
			if (this.submitting) {
				return
			}
			if (!isPhone(this.account) && !isEmail(this.account)) {
				uni.showToast({
					title: this.texts.invalidAccountToast,
					icon: 'none'
				})
				return
			}
			if (!/^.{6,20}$/.test(this.password)) {
				uni.showToast({
					title: this.texts.invalidPasswordToast,
					icon: 'none'
				})
				return
			}
			this.submitting = true
			try {
				const response = await loginWithPassword({
					account: this.account,
					password: this.password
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
		forgetPassword() {
			uni.navigateTo({
				url: '/pages/login/reset-password'
			})
		},
		goCodeLogin() {
			uni.navigateTo({
				url: '/pages/login/phone-login'
			})
		},
		goRegister() {
			uni.navigateTo({
				url: '/pages/login/register'
			})
		}
	}
}
</script>

<style lang="scss">
@import './login-shared.scss';
</style>

