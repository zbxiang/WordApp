<template>
	<view class="word-training-page word-training">
		<view class="word-training__board">
			<view class="word-training__shell">
				<view class="word-training__header">
					<view class="word-training__header-copy">
						<text class="word-training__header-label">{{ texts.headerLabel }}</text>
						<text class="word-training__header-title">{{ texts.title }}</text>
					</view>
					<view class="word-training__progress-chip">
						<view class="word-training__progress-avatar"></view>
						<text class="word-training__progress-text">{{ progressSummary }}</text>
					</view>
				</view>

				<view class="word-training__card">
					<view class="word-training__card-blob word-training__card-blob--left"></view>
					<view class="word-training__card-blob word-training__card-blob--right"></view>
					<view class="word-training__tag">
						<view class="word-training__tag-dot"></view>
						<text class="word-training__tag-text">{{ currentWord.badgeLabel }}</text>
					</view>
					<view class="word-training__ring">
						<view class="word-training__ring-inner"></view>
					</view>
					<text class="word-training__word">{{ currentWord.word }}</text>
					<text class="word-training__pronunciation">{{ wordMeta }}</text>
					<view class="word-training__mastery">
						<view class="word-training__mastery-blob"></view>
						<text class="word-training__mastery-value">{{ currentWord.masteryPercent }}%</text>
					</view>
				</view>

				<view class="word-training__stats">
					<view v-for="item in stats" :key="item.key" class="word-training__stat">
						<view class="word-training__stat-dot" :style="{ backgroundColor: item.dotColor }"></view>
						<text class="word-training__stat-value">{{ item.value }}</text>
						<text class="word-training__stat-label">{{ item.label }}</text>
					</view>
				</view>

				<view class="word-training__recall">
					<view class="word-training__recall-top">
						<view class="word-training__recall-copy">
							<text class="word-training__recall-title">{{ texts.recallTitle }}</text>
							<text class="word-training__recall-desc">{{ currentWord.sentence }}</text>
						</view>
						<view class="word-training__recall-badge">
							<text class="word-training__recall-badge-text">{{ texts.sentenceBadge }}</text>
						</view>
					</view>

					<view class="word-training__progress">
						<view class="word-training__progress-track">
							<view class="word-training__progress-fill" :style="progressWidthStyle"></view>
						</view>
						<view class="word-training__progress-meta">
							<text class="word-training__progress-meta-text">{{ progressDetail }}</text>
							<text class="word-training__progress-meta-value">{{ progressPercent }}%</text>
						</view>
					</view>

					<view class="word-training__definition-button" @tap="openDefinition">
						<text class="word-training__definition-button-text">{{ texts.definitionButtonLabel }}</text>
					</view>
				</view>

				<view class="word-training__section">
					<text class="word-training__section-title">{{ texts.aidTitle }}</text>
					<text class="word-training__section-link" @tap="changeWord">{{ texts.changeWordLabel }}</text>
				</view>

				<view class="word-training__aid-list">
					<view
						v-for="item in currentWord.aidCards"
						:key="item.key"
						class="word-training__aid-card"
						:style="{ backgroundColor: item.backgroundColor }"
					>
						<view class="word-training__aid-icon"></view>
						<text class="word-training__aid-title">{{ item.title }}</text>
						<text class="word-training__aid-desc" :style="{ color: item.descColor }">{{ item.desc }}</text>
					</view>
				</view>

				<view class="word-training__spacer"></view>

				<view class="word-training__answer-bar">
					<view
						v-for="item in texts.answerOptions"
						:key="item.key"
						class="word-training__answer"
						:style="{ backgroundColor: item.backgroundColor }"
						@tap="handleAnswer(item)"
					>
						<text class="word-training__answer-text" :style="{ color: item.textColor }">{{ item.label }}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts">
import { WORD_TRAINING_TEXTS } from '../../constants/common'

export default {
	name: 'WordTrainingPage',
	data() {
		return {
			texts: WORD_TRAINING_TEXTS,
			wordIndex: 0
		}
	},
	computed: {
		currentWord() {
			return this.texts.words[this.wordIndex]
		},
		wordMeta() {
			return `${this.currentWord.phonetic} \u00b7 ${this.currentWord.partOfSpeech} ${this.currentWord.meaning}`
		},
		progressSummary() {
			return `${this.currentWord.currentProgress}/${this.currentWord.totalProgress}`
		},
		progressDetail() {
			return `${this.currentWord.currentProgress} / ${this.currentWord.totalProgress} ${this.texts.progressLabel}`
		},
		progressPercent() {
			return Math.round((this.currentWord.currentProgress / this.currentWord.totalProgress) * 100)
		},
		progressWidthStyle() {
			return {
				width: `${this.progressPercent}%`
			}
		},
		stats() {
			return [
				{
					key: 'round',
					label: this.texts.statsLabels.round,
					value: this.currentWord.round,
					dotColor: '#6750a4'
				},
				{
					key: 'difficulty',
					label: this.texts.statsLabels.difficulty,
					value: this.currentWord.difficulty,
					dotColor: '#4d8be8'
				},
				{
					key: 'remaining',
					label: this.texts.statsLabels.remaining,
					value: `${this.currentWord.remaining}\u8bcd`,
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
	},
	methods: {
		changeWord() {
			this.wordIndex = (this.wordIndex + 1) % this.texts.words.length
		},
		openDefinition() {
			uni.navigateTo({
				url: `/pages/study/word-definition?index=${this.wordIndex}`
			})
		},
		handleAnswer(option) {
			uni.showToast({
				title: `${this.texts.answerToastPrefix}${option.label}`,
				icon: 'none'
			})
			this.changeWord()
		}
	}
}
</script>

<style lang="scss">
page {
	min-height: 100%;
	background: #fbf8f3;
}

.word-training {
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

	&__pronunciation {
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
		background: rgba(255, 255, 255, 0.82);
		overflow: hidden;
	}

	&__mastery-blob {
		position: absolute;
		right: -18rpx;
		bottom: -24rpx;
		width: 140rpx;
		height: 140rpx;
		border-radius: 50%;
		background: rgba(226, 243, 234, 0.84);
	}

	&__mastery-value {
		position: absolute;
		left: 44rpx;
		top: 66rpx;
		font-size: 32rpx;
		line-height: 42rpx;
		font-weight: 700;
		color: #407c58;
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

	&__recall {
		margin-top: 28rpx;
		padding: 32rpx 34rpx;
		border-radius: 28rpx;
		background: #ffffff;
		box-shadow: 0 14rpx 26rpx rgba(75, 62, 78, 0.06);
	}

	&__recall-top {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
	}

	&__recall-copy {
		flex: 1;
		min-width: 0;
		padding-right: 16rpx;
	}

	&__recall-title {
		display: block;
		font-size: 36rpx;
		line-height: 46rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__recall-desc {
		display: block;
		margin-top: 8rpx;
		font-size: 26rpx;
		line-height: 36rpx;
		color: #6b6476;
	}

	&__recall-badge {
		padding: 16rpx 20rpx;
		border-radius: 999rpx;
		background: #eef5f0;
	}

	&__recall-badge-text {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
		color: #3c8a5b;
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

	&__definition-button {
		margin-top: 24rpx;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 18rpx 34rpx;
		border-radius: 999rpx;
		background: #d6c4ff;
	}

	&__definition-button-text {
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
	}

	&__answer-text {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
	}
}
</style>

