<template>
	<view class="word-complete-page word-complete">
		<view class="word-complete__board">
			<view class="word-complete__shell">
				<view class="word-complete__header">
					<view class="word-complete__header-copy">
						<text class="word-complete__header-label">{{ texts.headerLabel }}</text>
						<text class="word-complete__header-title">{{ texts.title }}</text>
					</view>
					<view class="word-complete__progress-chip">
						<view class="word-complete__progress-avatar"></view>
						<text class="word-complete__progress-text">{{ texts.completedValue }}</text>
					</view>
				</view>

				<view class="word-complete__card">
					<view class="word-complete__card-blob word-complete__card-blob--left"></view>
					<view class="word-complete__card-blob word-complete__card-blob--right"></view>
					<view class="word-complete__tag">
						<view class="word-complete__tag-dot"></view>
						<text class="word-complete__tag-text">{{ texts.completedTag }}</text>
					</view>
					<view class="word-complete__ring">
						<view class="word-complete__ring-inner"></view>
					</view>
					<text class="word-complete__value">{{ texts.completedValue }}</text>
					<text class="word-complete__desc">{{ texts.completedDesc }}</text>
					<view class="word-complete__mastery">
						<view class="word-complete__mastery-blob"></view>
						<text class="word-complete__mastery-value">{{ texts.masteryValue }}</text>
					</view>
				</view>

				<view class="word-complete__stats">
					<view v-for="item in texts.stats" :key="item.key" class="word-complete__stat">
						<view class="word-complete__stat-dot" :style="{ backgroundColor: item.dotColor }"></view>
						<text class="word-complete__stat-value">{{ item.value }}</text>
						<text class="word-complete__stat-label">{{ item.label }}</text>
					</view>
				</view>

				<view class="word-complete__panel">
					<view class="word-complete__panel-top">
						<view class="word-complete__panel-copy">
							<text class="word-complete__panel-title">{{ texts.panelTitle }}</text>
							<text class="word-complete__panel-desc">{{ texts.panelDesc }}</text>
						</view>
						<view class="word-complete__panel-badge">
							<text class="word-complete__panel-badge-text">{{ texts.panelBadge }}</text>
						</view>
					</view>

					<view class="word-complete__progress">
						<view class="word-complete__progress-track">
							<view class="word-complete__progress-fill"></view>
						</view>
						<view class="word-complete__progress-meta">
							<text class="word-complete__progress-meta-text">{{ texts.panelProgressLeft }}</text>
							<text class="word-complete__progress-meta-value">{{ texts.panelProgressRight }}</text>
						</view>
					</view>

					<view class="word-complete__panel-button" @tap="restartGroup">
						<text class="word-complete__panel-button-text">{{ texts.panelButtonLabel }}</text>
					</view>
				</view>

				<view class="word-complete__section">
					<text class="word-complete__section-title">{{ texts.sectionTitle }}</text>
					<text class="word-complete__section-link" @tap="goHome">{{ texts.sectionLink }}</text>
				</view>

				<view class="word-complete__next-list">
					<view
						v-for="item in texts.nextCards"
						:key="item.key"
						class="word-complete__next-card"
						:class="item.cardClass"
						@tap="handleCard(item)"
					>
						<view class="word-complete__next-icon"></view>
						<text class="word-complete__next-title">{{ item.title }}</text>
						<text class="word-complete__next-desc">{{ item.desc }}</text>
					</view>
				</view>

				<view class="word-complete__spacer"></view>

				<view class="word-complete__answer-bar">
					<view class="word-complete__answer word-complete__answer--gold" @tap="openWrongBook">
						<text class="word-complete__answer-text word-complete__answer-text--gold">
							{{ texts.answerActions.wrongBook }}
						</text>
					</view>
					<view class="word-complete__answer word-complete__answer--mint" @tap="restartGroup">
						<text class="word-complete__answer-text word-complete__answer-text--mint">
							{{ texts.answerActions.restart }}
						</text>
					</view>
					<view class="word-complete__answer word-complete__answer--purple" @tap="goHome">
						<text class="word-complete__answer-text word-complete__answer-text--purple">
							{{ texts.answerActions.home }}
						</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts">
import { WORD_GROUP_COMPLETE_TEXTS } from '../../constants/common'

export default {
	name: 'WordGroupCompletePage',
	data() {
		return {
			texts: WORD_GROUP_COMPLETE_TEXTS
		}
	},
	methods: {
		restartGroup() {
			uni.redirectTo({
				url: '/pages/study/word-training?index=0'
			})
		},
		goHome() {
			uni.reLaunch({
				url: '/pages/study/home'
			})
		},
		openWrongBook() {
			uni.showToast({
				title: this.texts.wrongBookToast,
				icon: 'none'
			})
		},
		openReport() {
			uni.showToast({
				title: this.texts.reportToast,
				icon: 'none'
			})
		},
		handleCard(item) {
			if (item.key === 'wrong-book') {
				this.openWrongBook()
				return
			}
			this.openReport()
		}
	}
}
</script>

<style lang="scss">
page {
	min-height: 100%;
	background: #fbf8f3;
}

.word-complete {
	min-height: 100vh;
	font-family: 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif;

	&__board {
		max-width: 980rpx;
		margin: 0 auto;
	}

	&__shell {
		width: 706rpx;
		min-height: 100vh;
		margin: 0 auto;
		padding: 22rpx 22rpx calc(24rpx + env(safe-area-inset-bottom));
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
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

	&__header-label {
		font-size: 24rpx;
		line-height: 32rpx;
		color: #7e776f;
	}

	&__header-title {
		margin-top: 8rpx;
		font-size: 44rpx;
		line-height: 56rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__progress-chip {
		display: flex;
		align-items: center;
		padding: 16rpx 20rpx;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.8);
		box-shadow: 0 10rpx 22rpx rgba(75, 62, 78, 0.08);
	}

	&__progress-avatar {
		width: 64rpx;
		height: 64rpx;
		border-radius: 50%;
		background: linear-gradient(135deg, #decfff 0%, #c7b2ff 100%);
	}

	&__progress-text {
		margin-left: 18rpx;
		font-size: 26rpx;
		line-height: 36rpx;
		font-weight: 500;
		color: #5c4a82;
	}

	&__card {
		position: relative;
		height: 326rpx;
		margin-top: 28rpx;
		border-radius: 30rpx;
		overflow: hidden;
		background: #e9deff;
		box-shadow: 0 18rpx 30rpx rgba(90, 75, 115, 0.1);
	}

	&__card-blob {
		position: absolute;
		border-radius: 50%;

		&--left {
			width: 344rpx;
			height: 344rpx;
			left: -60rpx;
			top: -116rpx;
			background: rgba(201, 178, 255, 0.68);
		}

		&--right {
			width: 306rpx;
			height: 306rpx;
			right: -72rpx;
			bottom: -98rpx;
			background: rgba(210, 240, 224, 0.72);
		}
	}

	&__tag {
		position: absolute;
		top: 34rpx;
		left: 152rpx;
		display: inline-flex;
		align-items: center;
		padding: 16rpx 22rpx;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.72);
	}

	&__tag-dot {
		width: 14rpx;
		height: 14rpx;
		border-radius: 50%;
		background: #7358c1;
	}

	&__tag-text {
		margin-left: 12rpx;
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
		color: #50465b;
	}

	&__ring {
		position: absolute;
		left: 30rpx;
		top: 42rpx;
		width: 110rpx;
		height: 110rpx;
		border-radius: 50%;
		border: 14rpx solid #b9e5c4;
		background: rgba(255, 255, 255, 0.52);
		box-sizing: border-box;
	}

	&__ring-inner {
		position: absolute;
		inset: 12rpx;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.92);
	}

	&__value {
		position: absolute;
		left: 34rpx;
		top: 146rpx;
		font-size: 54rpx;
		line-height: 66rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__desc {
		position: absolute;
		left: 34rpx;
		top: 226rpx;
		width: 360rpx;
		font-size: 25rpx;
		line-height: 34rpx;
		color: #625b71;
	}

	&__mastery {
		position: absolute;
		top: 116rpx;
		right: 36rpx;
		width: 196rpx;
		height: 196rpx;
		border-radius: 50rpx;
		background: rgba(255, 251, 240, 0.96);
		overflow: hidden;
	}

	&__mastery-blob {
		position: absolute;
		right: -18rpx;
		bottom: -24rpx;
		width: 140rpx;
		height: 140rpx;
		border-radius: 50%;
		background: rgba(226, 243, 234, 0.72);
	}

	&__mastery-value {
		position: absolute;
		left: 38rpx;
		top: 66rpx;
		font-size: 32rpx;
		line-height: 42rpx;
		font-weight: 700;
		color: #a57b28;
	}

	&__stats {
		margin-top: 28rpx;
		display: flex;
		gap: 14rpx;
	}

	&__stat {
		flex: 1;
		min-width: 0;
		min-height: 176rpx;
		padding: 30rpx;
		box-sizing: border-box;
		border-radius: 24rpx;
		background: #ffffff;
		box-shadow: 0 12rpx 20rpx rgba(75, 62, 78, 0.06);
	}

	&__stat-dot {
		width: 18rpx;
		height: 18rpx;
		border-radius: 50%;
	}

	&__stat-value {
		display: block;
		margin-top: 22rpx;
		font-size: 44rpx;
		line-height: 56rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__stat-label {
		display: block;
		margin-top: 10rpx;
		font-size: 24rpx;
		line-height: 32rpx;
		color: #7e776f;
	}

	&__panel {
		margin-top: 28rpx;
		padding: 32rpx 34rpx;
		border-radius: 28rpx;
		background: #ffffff;
		box-shadow: 0 14rpx 26rpx rgba(75, 62, 78, 0.06);
	}

	&__panel-top {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
	}

	&__panel-copy {
		flex: 1;
		min-width: 0;
		padding-right: 16rpx;
	}

	&__panel-title {
		display: block;
		font-size: 36rpx;
		line-height: 46rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__panel-desc {
		display: block;
		margin-top: 8rpx;
		font-size: 26rpx;
		line-height: 36rpx;
		color: #6b6476;
	}

	&__panel-badge {
		padding: 16rpx 20rpx;
		border-radius: 999rpx;
		background: #fcf0d6;
	}

	&__panel-badge-text {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
		color: #946a2e;
	}

	&__progress {
		margin-top: 28rpx;
	}

	&__progress-track {
		height: 18rpx;
		border-radius: 999rpx;
		background: #f0eafb;
		overflow: hidden;
	}

	&__progress-fill {
		width: 60%;
		height: 100%;
		border-radius: 999rpx;
		background: #cdb8ff;
	}

	&__progress-meta {
		margin-top: 18rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	&__progress-meta-text {
		font-size: 24rpx;
		line-height: 32rpx;
		color: #7e776f;
	}

	&__progress-meta-value {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
		color: #6750a4;
	}

	&__panel-button {
		margin-top: 24rpx;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 18rpx 34rpx;
		border-radius: 999rpx;
		background: #d6c4ff;
	}

	&__panel-button-text {
		font-size: 28rpx;
		line-height: 38rpx;
		font-weight: 500;
		color: #624db5;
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

	&__next-list {
		margin-top: 20rpx;
		display: flex;
		gap: 24rpx;
	}

	&__next-card {
		flex: 1;
		min-width: 0;
		min-height: 230rpx;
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

	&__next-icon {
		width: 52rpx;
		height: 52rpx;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.76);
	}

	&__next-title {
		display: block;
		margin-top: 28rpx;
		font-size: 34rpx;
		line-height: 44rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__next-desc {
		display: block;
		margin-top: 12rpx;
		font-size: 24rpx;
		line-height: 32rpx;
	}

	&__next-card--gold &__next-desc {
		color: #7a5a1e;
	}

	&__next-card--mint &__next-desc {
		color: #42664c;
	}

	&__spacer {
		flex: 1;
		min-height: 10rpx;
	}

	&__answer-bar {
		margin-top: 22rpx;
		padding: 18rpx 14rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
		border-radius: 28rpx;
		background: #ffffff;
		box-shadow: 0 8rpx 18rpx rgba(75, 62, 78, 0.05);
	}

	&__answer {
		width: 188rpx;
		height: 76rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 38rpx;

		&--gold {
			background: #fcf0d6;
		}

		&--mint {
			background: #e8f4ee;
		}

		&--purple {
			background: #d6c4ff;
		}
	}

	&__answer-text {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;

		&--gold {
			color: #946a2e;
		}

		&--mint {
			color: #378157;
		}

		&--purple {
			color: #624db5;
		}
	}
}
</style>

