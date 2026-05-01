<template>
	<view class="study-home-page study-home">
		<view class="study-home__board">
			<view class="study-home__shell">
				<view class="study-home__header">
					<view class="study-home__header-copy">
						<text class="study-home__date">{{ texts.dateText }}</text>
						<text class="study-home__greeting">{{ texts.greeting }}</text>
					</view>
					<view class="study-home__profile">
						<view class="study-home__avatar"></view>
						<text class="study-home__level">{{ texts.levelText }}</text>
					</view>
				</view>

				<view class="study-home__summary">
					<view class="study-home__summary-blob study-home__summary-blob--left"></view>
					<view class="study-home__summary-blob study-home__summary-blob--right"></view>
					<view class="study-home__summary-pill">
						<view class="study-home__summary-ring"></view>
						<text class="study-home__summary-pill-text">{{ texts.streakLabel }}</text>
					</view>
					<text class="study-home__summary-title">{{ texts.summaryTitle }}</text>
					<text class="study-home__summary-desc">{{ texts.summaryDesc }}</text>
					<view class="study-home__summary-progress-card">
						<view class="study-home__summary-progress-blob"></view>
						<text class="study-home__summary-progress-text">{{ texts.summaryProgress }}</text>
					</view>
				</view>

				<view class="study-home__stats">
					<view v-for="item in texts.stats" :key="item.key" class="study-home__stat">
						<view class="study-home__stat-dot" :style="{ backgroundColor: item.dotColor }"></view>
						<text class="study-home__stat-value">{{ item.value }}</text>
						<text class="study-home__stat-label">{{ item.label }}</text>
					</view>
				</view>

				<view class="study-home__continue">
					<view class="study-home__continue-top">
						<view class="study-home__continue-copy">
							<text class="study-home__continue-title">{{ texts.continueTitle }}</text>
							<text class="study-home__continue-desc">{{ texts.continueDesc }}</text>
						</view>
						<view class="study-home__continue-badge">
							<text class="study-home__continue-badge-text">{{ texts.continueBadge }}</text>
						</view>
					</view>
					<view class="study-home__continue-progress">
						<view class="study-home__continue-bar">
							<view
								class="study-home__continue-fill"
								:style="{ width: texts.continueProgressPercent + '%' }"
							></view>
						</view>
						<view class="study-home__continue-meta">
							<text class="study-home__continue-meta-text">{{ texts.continueProgressLabel }}</text>
							<text class="study-home__continue-meta-value">{{ texts.continueProgressValue }}</text>
						</view>
					</view>
					<view class="study-home__continue-button" @tap="goWordTraining">
						<text class="study-home__continue-button-text">{{ texts.continueButton }}</text>
					</view>
				</view>

				<view class="study-home__section">
					<text class="study-home__section-title">{{ texts.recommendTitle }}</text>
					<text class="study-home__section-link" @tap="handleAction(texts.recommendAction)">
						{{ texts.recommendAction }}
					</text>
				</view>

				<view class="study-home__recommendations">
					<view
						v-for="item in texts.recommendCards"
						:key="item.key"
						class="study-home__recommend-card"
						:class="item.cardClass"
						@tap="handleRecommendation(item)"
					>
						<view class="study-home__recommend-icon"></view>
						<text class="study-home__recommend-title">{{ item.title }}</text>
						<text class="study-home__recommend-desc">{{ item.desc }}</text>
					</view>
				</view>
			</view>
		</view>
		<floating-nav :items="texts.navItems" @select="switchNav"></floating-nav>
	</view>
</template>

<script lang="ts">
import FloatingNav from '../../components/FloatingNav.vue'
import { STUDY_HOME_TEXTS } from '../../constants/common'

export default {
	name: 'StudyHomePage',
	components: {
		FloatingNav
	},
	data() {
		return {
			texts: STUDY_HOME_TEXTS
		}
	},
	methods: {
		goHomeEntry() {
			uni.reLaunch({
				url: '/pages/study/home-entry'
			})
		},
		goWordTraining() {
			uni.navigateTo({
				url: '/pages/study/word-training'
			})
		},
		handleRecommendation(item) {
			if (item.key === 'core') {
				this.goWordTraining()
				return
			}
			this.handleAction(item.title)
		},
		handleAction(label) {
			uni.showToast({
				title: `${label}${this.texts.developingSuffix}`,
				icon: 'none'
			})
		},
		switchNav(item) {
			if (item.active) {
				return
			}
			if (item.key === 'vocab') {
				this.goHomeEntry()
				return
			}
			this.handleAction(item.label)
		}
	}
}
</script>

<style lang="scss">
page {
	min-height: 100%;
	background: #fbf8f3;
}

.study-home {
	min-height: 100vh;
	font-family: 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif;

	&__board {
		max-width: 980rpx;
		margin: 0 auto;
	}

	&__shell {
		width: 706rpx;
		margin: 0 auto;
		min-height: 100vh;
		padding: 22rpx 22rpx calc(156rpx + env(safe-area-inset-bottom));
		box-sizing: border-box;
		background: #fbf8f3;
		border-radius: 36rpx;
		box-shadow: 0 18rpx 42rpx rgba(63, 46, 45, 0.18);
	}

	&__header {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	&__header-copy {
		display: flex;
		flex-direction: column;
	}

	&__date {
		font-size: 24rpx;
		line-height: 32rpx;
		color: #7e776f;
	}

	&__greeting {
		margin-top: 8rpx;
		font-size: 44rpx;
		line-height: 56rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__profile {
		display: flex;
		align-items: center;
		padding: 16rpx 20rpx;
		border-radius: 999rpx;
		background: #ffffff;
		box-shadow: 0 10rpx 22rpx rgba(75, 62, 78, 0.08);
	}

	&__avatar {
		width: 64rpx;
		height: 64rpx;
		border-radius: 50%;
		background: linear-gradient(135deg, #decfff 0%, #c7b2ff 100%);
	}

	&__level {
		margin-left: 20rpx;
		font-size: 26rpx;
		line-height: 36rpx;
		font-weight: 500;
		color: #5c4a82;
	}

	&__summary {
		position: relative;
		height: 340rpx;
		margin-top: 28rpx;
		border-radius: 30rpx;
		overflow: hidden;
		background: #e9deff;
		box-shadow: 0 18rpx 30rpx rgba(90, 75, 115, 0.1);
	}

	&__summary-blob {
		position: absolute;
		border-radius: 50%;

		&--left {
			width: 360rpx;
			height: 360rpx;
			left: -60rpx;
			top: -120rpx;
			background: rgba(206, 184, 255, 0.9);
		}

		&--right {
			width: 220rpx;
			height: 220rpx;
			right: -48rpx;
			bottom: -60rpx;
			background: rgba(214, 241, 228, 0.9);
		}
	}

	&__summary-pill {
		position: absolute;
		top: 36rpx;
		left: 36rpx;
		height: 64rpx;
		padding-left: 76rpx;
		padding-right: 24rpx;
		display: flex;
		align-items: center;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.72);
	}

	&__summary-ring {
		position: absolute;
		left: 0;
		top: 0;
		width: 64rpx;
		height: 64rpx;
		border-radius: 50%;
		border: 10rpx solid #b9e5c4;
		background: #ffffff;
		box-sizing: border-box;
	}

	&__summary-pill-text {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
		color: #50465b;
	}

	&__summary-title {
		position: absolute;
		left: 36rpx;
		top: 148rpx;
		width: 400rpx;
		font-size: 56rpx;
		line-height: 68rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__summary-desc {
		position: absolute;
		left: 36rpx;
		top: 228rpx;
		font-size: 26rpx;
		line-height: 36rpx;
		color: #625b71;
	}

	&__summary-progress-card {
		position: absolute;
		top: 120rpx;
		right: 36rpx;
		width: 164rpx;
		height: 164rpx;
		border-radius: 26rpx;
		background: rgba(255, 255, 255, 0.84);
	}

	&__summary-progress-blob {
		position: absolute;
		right: -18rpx;
		bottom: -16rpx;
		width: 120rpx;
		height: 120rpx;
		border-radius: 50%;
		background: rgba(214, 241, 228, 0.6);
	}

	&__summary-progress-text {
		position: absolute;
		left: 28rpx;
		top: 34rpx;
		font-size: 28rpx;
		line-height: 36rpx;
		font-weight: 700;
		color: #2d6a4a;
	}

	&__stats {
		display: flex;
		gap: 14rpx;
		margin-top: 28rpx;
	}

	&__stat {
		flex: 1;
		min-width: 0;
		padding: 28rpx 22rpx;
		border-radius: 24rpx;
		background: #ffffff;
		box-shadow: 0 12rpx 20rpx rgba(75, 62, 78, 0.06);
	}

	&__stat-dot {
		width: 16rpx;
		height: 16rpx;
		border-radius: 50%;
	}

	&__stat-value {
		display: block;
		margin-top: 18rpx;
		font-size: 44rpx;
		line-height: 56rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__stat-label {
		display: block;
		margin-top: 12rpx;
		font-size: 24rpx;
		line-height: 32rpx;
		color: #7e776f;
	}

	&__continue {
		margin-top: 28rpx;
		padding: 32rpx 28rpx;
		border-radius: 28rpx;
		background: #ffffff;
		box-shadow: 0 14rpx 26rpx rgba(75, 62, 78, 0.06);
	}

	&__continue-top {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
	}

	&__continue-copy {
		display: flex;
		flex-direction: column;
	}

	&__continue-title {
		font-size: 36rpx;
		line-height: 44rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__continue-desc {
		margin-top: 8rpx;
		font-size: 26rpx;
		line-height: 36rpx;
		color: #6b6476;
	}

	&__continue-badge {
		padding: 16rpx 20rpx;
		border-radius: 999rpx;
		background: #eef5f0;
	}

	&__continue-badge-text {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
		color: #3c8a5b;
	}

	&__continue-progress {
		margin-top: 24rpx;
	}

	&__continue-bar {
		height: 20rpx;
		border-radius: 999rpx;
		background: #f0eafb;
		overflow: hidden;
	}

	&__continue-fill {
		height: 100%;
		border-radius: 999rpx;
		background: #cdb8ff;
	}

	&__continue-meta {
		margin-top: 16rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	&__continue-meta-text {
		font-size: 24rpx;
		line-height: 32rpx;
		color: #7e776f;
	}

	&__continue-meta-value {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
		color: #6750a4;
	}

	&__continue-button {
		margin-top: 24rpx;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 20rpx 36rpx;
		border-radius: 999rpx;
		background: #dccfff;
	}

	&__continue-button-text {
		font-size: 30rpx;
		line-height: 40rpx;
		font-weight: 500;
		color: #4e3f73;
	}

	&__section {
		margin-top: 28rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	&__section-title {
		font-size: 36rpx;
		line-height: 48rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__section-link {
		font-size: 26rpx;
		line-height: 36rpx;
		font-weight: 500;
		color: #6750a4;
	}

	&__recommendations {
		margin-top: 20rpx;
		display: flex;
		gap: 24rpx;
	}

	&__recommend-card {
		flex: 1;
		min-width: 0;
		height: 256rpx;
		padding: 32rpx;
		box-sizing: border-box;
		border-radius: 24rpx;

		&--gold {
			background: #f7edd9;
		}

		&--mint {
			background: #e8f3ec;
		}
	}

	&__recommend-icon {
		width: 56rpx;
		height: 56rpx;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.74);
	}

	&__recommend-title {
		display: block;
		margin-top: 24rpx;
		font-size: 36rpx;
		line-height: 44rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__recommend-desc {
		display: block;
		margin-top: 12rpx;
		font-size: 24rpx;
		line-height: 32rpx;
	}

	&__recommend-card--gold &__recommend-desc {
		color: #7a5a1e;
	}

	&__recommend-card--mint &__recommend-desc {
		color: #42664c;
	}
}
</style>

