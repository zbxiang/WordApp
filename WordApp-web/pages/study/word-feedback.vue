<template>
	<view class="word-feedback-page word-feedback">
		<view class="word-feedback__board">
			<view class="word-feedback__shell">
				<view class="word-feedback__header">
					<view class="word-feedback__header-copy">
						<text class="word-feedback__header-label">{{ texts.headerLabel }}</text>
						<text class="word-feedback__header-title">{{ texts.title }}</text>
					</view>
					<view class="word-feedback__progress-chip">
						<view class="word-feedback__progress-avatar"></view>
						<text class="word-feedback__progress-text">{{ progressSummary }}</text>
					</view>
				</view>

				<view class="word-feedback__card">
					<view class="word-feedback__card-blob word-feedback__card-blob--left"></view>
					<view class="word-feedback__card-blob word-feedback__card-blob--right"></view>
					<view class="word-feedback__tag">
						<view class="word-feedback__tag-dot"></view>
						<text class="word-feedback__tag-text">{{ feedbackState.cardTag }}</text>
					</view>
					<view class="word-feedback__ring">
						<view class="word-feedback__ring-inner"></view>
					</view>
					<text class="word-feedback__word">{{ currentWord.word }}</text>
					<text class="word-feedback__meaning">{{ summaryText }}</text>
					<view class="word-feedback__mastery" :style="{ backgroundColor: feedbackState.masteryBg }">
						<view class="word-feedback__mastery-blob"></view>
						<text class="word-feedback__mastery-value" :style="{ color: feedbackState.masteryColor }">
							{{ feedbackState.masteryText }}
						</text>
					</view>
				</view>

				<view class="word-feedback__stats">
					<view v-for="item in stats" :key="item.key" class="word-feedback__stat">
						<view class="word-feedback__stat-dot" :style="{ backgroundColor: item.dotColor }"></view>
						<text class="word-feedback__stat-value">{{ item.value }}</text>
						<text class="word-feedback__stat-label">{{ item.label }}</text>
					</view>
				</view>

				<view class="word-feedback__panel">
					<view class="word-feedback__panel-top">
						<view class="word-feedback__panel-copy">
							<text class="word-feedback__panel-title">{{ feedbackState.panelTitle }}</text>
							<text class="word-feedback__panel-desc">{{ feedbackState.panelDesc }}</text>
						</view>
						<view
							class="word-feedback__panel-badge"
							:style="{ backgroundColor: feedbackState.panelBadgeBg }"
						>
							<text class="word-feedback__panel-badge-text" :style="{ color: feedbackState.panelBadgeColor }">
								{{ feedbackState.panelBadge }}
							</text>
						</view>
					</view>

					<view class="word-feedback__progress">
						<view class="word-feedback__progress-track">
							<view class="word-feedback__progress-fill" :style="progressWidthStyle"></view>
						</view>
						<view class="word-feedback__progress-meta">
							<text class="word-feedback__progress-meta-text">{{ progressLabel }}</text>
							<text class="word-feedback__progress-meta-value">{{ feedbackState.scoreLabel }}</text>
						</view>
					</view>

					<view class="word-feedback__panel-button" @tap="goNextWord">
						<text class="word-feedback__panel-button-text">{{ texts.nextLabel }}</text>
					</view>
				</view>

				<view class="word-feedback__section">
					<text class="word-feedback__section-title">{{ texts.suggestionTitle }}</text>
					<text class="word-feedback__section-link" @tap="openWorkbook">{{ texts.suggestionLink }}</text>
				</view>

				<view class="word-feedback__aid-list">
					<view class="word-feedback__aid-card word-feedback__aid-card--gold">
						<view class="word-feedback__aid-icon"></view>
						<text class="word-feedback__aid-title">{{ currentWord.confusionTitle }}</text>
						<text class="word-feedback__aid-desc word-feedback__aid-desc--gold">{{ currentWord.confusionDesc }}</text>
					</view>
					<view class="word-feedback__aid-card word-feedback__aid-card--mint">
						<view class="word-feedback__aid-icon"></view>
						<text class="word-feedback__aid-title">{{ currentWord.reviewTitle }}</text>
						<text class="word-feedback__aid-desc word-feedback__aid-desc--mint">{{ currentWord.reviewDesc }}</text>
					</view>
				</view>

				<view class="word-feedback__spacer"></view>

				<view class="word-feedback__answer-bar">
					<view class="word-feedback__answer word-feedback__answer--gold" @tap="repeatPronunciation">
						<text class="word-feedback__answer-text word-feedback__answer-text--gold">{{ texts.repeatLabel }}</text>
					</view>
					<view class="word-feedback__answer word-feedback__answer--mint" @tap="openSentence">
						<text class="word-feedback__answer-text word-feedback__answer-text--mint">{{ texts.sentenceLabel }}</text>
					</view>
					<view class="word-feedback__answer word-feedback__answer--purple" @tap="goNextWord">
						<text class="word-feedback__answer-text word-feedback__answer-text--purple">{{ texts.nextLabel }}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts">
import { WORD_FEEDBACK_TEXTS } from '../../constants/common'

export default {
	name: 'WordFeedbackPage',
	data() {
		return {
			texts: WORD_FEEDBACK_TEXTS,
			wordIndex: 0,
			answerKey: 'remember'
		}
	},
	computed: {
		currentWord() {
			return this.texts.words[this.wordIndex]
		},
		feedbackState() {
			return this.texts.feedbackStates[this.answerKey] || this.texts.feedbackStates.remember
		},
		progressCurrent() {
			return this.currentWord.currentProgress + this.feedbackState.progressIncrement
		},
		progressSummary() {
			return `${this.progressCurrent}/${this.currentWord.totalProgress}`
		},
		progressLabel() {
			return `\u5df2\u638c\u63e1 ${this.progressCurrent} / ${this.currentWord.totalProgress}`
		},
		progressWidthStyle() {
			return {
				width: `${this.feedbackState.progressPercent}%`
			}
		},
		summaryText() {
			return `${this.feedbackState.summaryPrefix}${this.currentWord.meaningText}`
		},
		nextWordIndex() {
			return (this.wordIndex + 1) % this.texts.words.length
		},
		isLastWord() {
			return this.wordIndex >= this.texts.words.length - 1
		},
		stats() {
			return [
				{
					key: 'result',
					label: '\u7ed3\u679c',
					value: this.feedbackState.resultLabel,
					dotColor: '#6750a4'
				},
				{
					key: 'streak',
					label: '\u8fde\u5bf9',
					value: this.feedbackState.streakLabel,
					dotColor: '#4d8be8'
				},
				{
					key: 'nextReview',
					label: '\u4e0b\u6b21',
					value: this.feedbackState.nextReviewLabel,
					dotColor: '#3c8a5b'
				}
			]
		}
	},
	onLoad(query) {
		const index = parseInt(query.index, 10)
		if (!Number.isNaN(index) && index >= 0 && index < this.texts.words.length) {
			this.wordIndex = index
		}
		if (query.answerKey && this.texts.feedbackStates[query.answerKey]) {
			this.answerKey = query.answerKey
		}
	},
	methods: {
		repeatPronunciation() {
			uni.showToast({
				title: `${this.texts.repeatToastPrefix} ${this.currentWord.audioLabel}`,
				icon: 'none'
			})
		},
		openSentence() {
			uni.showModal({
				title: this.texts.sentenceModalTitle,
				content: this.currentWord.sentenceText,
				showCancel: false,
				confirmText: this.texts.sentenceModalConfirmText
			})
		},
		openWorkbook() {
			uni.showToast({
				title: this.texts.workbookToast,
				icon: 'none'
			})
		},
		goNextWord() {
			if (this.isLastWord) {
				uni.redirectTo({
					url: '/pages/study/group-complete'
				})
				return
			}
			uni.redirectTo({
				url: `/pages/study/word-training?index=${this.nextWordIndex}`
			})
		}
	}
}
</script>

<style lang="scss">
page {
	min-height: 100%;
	background: #fbf8f3;
}

.word-feedback {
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

	&__word {
		position: absolute;
		left: 34rpx;
		top: 146rpx;
		font-size: 54rpx;
		line-height: 66rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__meaning {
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
		left: 44rpx;
		top: 66rpx;
		font-size: 32rpx;
		line-height: 42rpx;
		font-weight: 700;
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
	}

	&__panel-badge-text {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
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

	&__aid-list {
		margin-top: 20rpx;
		display: flex;
		gap: 24rpx;
	}

	&__aid-card {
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

	&__aid-icon {
		width: 52rpx;
		height: 52rpx;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.76);
	}

	&__aid-title {
		display: block;
		margin-top: 28rpx;
		font-size: 34rpx;
		line-height: 44rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__aid-desc {
		display: block;
		margin-top: 12rpx;
		font-size: 24rpx;
		line-height: 32rpx;

		&--gold {
			color: #7a5a1e;
		}

		&--mint {
			color: #42664c;
		}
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

