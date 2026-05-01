<template>
	<view class="reset-success-page login-screen login-screen--reset-success">
		<view class="login-screen__board">
			<view class="login-screen__shell">
				<login-hero
					theme-class="login-screen__hero--reset-success"
					:pill-text="texts.brandPill"
					:streak-title="texts.streakTitle"
					:streak-desc="texts.streakDesc"
					badge-text="OK"
					:hero-title="texts.heroTitle"
					:hero-desc="texts.heroDesc"
				/>

				<view class="login-screen__success-card">
					<text class="login-screen__success-eyebrow">{{ texts.cardEyebrow }}</text>
					<text class="login-screen__success-title">{{ texts.cardTitle }}</text>
					<text class="login-screen__success-desc">{{ texts.cardDesc }}</text>

					<view class="login-screen__success-badge">
						<text class="login-screen__success-badge-text">{{ texts.successMark }}</text>
					</view>

					<view class="login-screen__success-points">
						<view v-for="(item, index) in texts.points" :key="index" class="login-screen__success-point">
							<view class="login-screen__success-point-dot"></view>
							<text class="login-screen__success-point-text">{{ item }}</text>
						</view>
					</view>

					<view class="login-screen__button login-screen__button--primary" @tap="goLogin">
						<text class="login-screen__button-text login-screen__button-text--primary">{{ texts.loginButtonLabel }}</text>
					</view>

					<view class="login-screen__signup" @tap="goCodeLogin">
						<text class="login-screen__signup-text">{{ texts.codeLoginPrefix }}</text>
						<text class="login-screen__signup-link">{{ texts.codeLoginAction }}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts">
import LoginHero from './components/LoginHero.vue'
import { RESET_SUCCESS_TEXTS } from '../../constants/common'

export default {
	name: 'ResetSuccessPage',
	components: {
		LoginHero
	},
	data() {
		return {
			texts: RESET_SUCCESS_TEXTS
		}
	},
	methods: {
		goLogin() {
			const stack = getCurrentPages()
			if (stack.length > 1) {
				uni.navigateBack()
				return
			}
			uni.redirectTo({
				url: '/pages/login/password-login'
			})
		},
		goCodeLogin() {
			uni.redirectTo({
				url: '/pages/login/phone-login'
			})
		}
	}
}
</script>

<style lang="scss">
@import './login-shared.scss';
</style>

