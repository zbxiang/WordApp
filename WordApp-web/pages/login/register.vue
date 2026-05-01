<template>
	<view class="register-page login-screen login-screen--register">
		<view class="login-screen__board">
			<view class="login-screen__shell">
				<login-hero
					theme-class="login-screen__hero--register"
					:pill-text="texts.brandPill"
					:streak-title="texts.streakTitle"
					:streak-desc="texts.streakDesc"
					badge-text="GO"
					:hero-title="texts.heroTitle"
					:hero-desc="texts.heroDesc"
				/>

				<view class="login-screen__form">
					<text class="login-screen__form-eyebrow">{{ texts.formEyebrow }}</text>
					<text class="login-screen__form-title">{{ texts.formTitle }}</text>
					<text class="login-screen__form-desc">{{ texts.formDesc }}</text>

					<view class="login-screen__field">
						<input
							v-model.trim="nickname"
							class="login-screen__input"
							maxlength="12"
							:placeholder="texts.nicknamePlaceholder"
							placeholder-class="login-screen__placeholder"
						/>
					</view>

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
							v-model="password"
							class="login-screen__input"
							password
							maxlength="20"
							:placeholder="texts.passwordPlaceholder"
							placeholder-class="login-screen__placeholder"
						/>
					</view>

					<view
						class="login-screen__button login-screen__button--primary"
						:class="{ 'login-screen__button--inactive': !canSubmit }"
						@tap="submitRegister"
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
import { REGISTER_TEXTS } from '../../constants/common'

function isNickname(value) {
	return /^[^\s]{2,12}$/.test(value)
}

function isPhone(value) {
	return /^1\d{10}$/.test(value)
}

function isPassword(value) {
	return /^.{6,20}$/.test(value)
}

export default {
	name: 'RegisterPage',
	components: {
		LoginHero
	},
	data() {
		return {
			texts: REGISTER_TEXTS,
			nickname: '',
			phone: '',
			password: ''
		}
	},
	computed: {
		canSubmit() {
			return isNickname(this.nickname) && isPhone(this.phone) && isPassword(this.password)
		}
	},
	methods: {
		submitRegister() {
			if (!isNickname(this.nickname)) {
				uni.showToast({
					title: this.texts.invalidNicknameToast,
					icon: 'none'
				})
				return
			}
			if (!isPhone(this.phone)) {
				uni.showToast({
					title: this.texts.invalidPhoneToast,
					icon: 'none'
				})
				return
			}
			if (!isPassword(this.password)) {
				uni.showToast({
					title: this.texts.invalidPasswordToast,
					icon: 'none'
				})
				return
			}
			uni.showToast({
				title: this.texts.registerSuccessToast,
				icon: 'success'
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

