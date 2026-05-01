<template>
	<view class="login-screen__hero" :class="themeClass">
		<view class="login-screen__orb login-screen__orb--left"></view>
		<view class="login-screen__orb login-screen__orb--right-top"></view>
		<view class="login-screen__orb login-screen__orb--right-bottom"></view>

		<view class="login-screen__pill">
			<view class="login-screen__pill-dot"></view>
			<text class="login-screen__pill-text">{{ pillText }}</text>
		</view>

		<view class="login-screen__streak">
			<text class="login-screen__streak-title">{{ streakTitle }}</text>
			<text class="login-screen__streak-desc">{{ streakDesc }}</text>
		</view>

		<view class="login-screen__badge">
			<view class="login-screen__badge-card login-screen__badge-card--back"></view>
			<view class="login-screen__badge-card login-screen__badge-card--front"></view>
			<view class="login-screen__badge-circle">
				<text class="login-screen__badge-text">{{ badgeText }}</text>
			</view>
		</view>

		<view class="login-screen__copy">
			<text class="login-screen__copy-title">{{ heroTitle }}</text>
			<text class="login-screen__copy-desc">{{ heroDesc }}</text>
		</view>
	</view>
</template>

<script lang="ts">
export default {
	name: 'LoginHero',
	props: {
		themeClass: {
			type: String,
			default: ''
		},
		pillText: {
			type: String,
			default: ''
		},
		streakTitle: {
			type: String,
			default: ''
		},
		streakDesc: {
			type: String,
			default: ''
		},
		badgeText: {
			type: String,
			default: ''
		},
		heroTitle: {
			type: String,
			default: ''
		},
		heroDesc: {
			type: String,
			default: ''
		}
	}
}
</script>

<style lang="scss">
@import '../login-shared.scss';
</style>

