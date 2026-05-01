<template>
	<view class="word-definition-page word-definition">
		<view class="word-definition__board">
			<view class="word-definition__shell">
				<view class="word-definition__header">
					<view class="word-definition__header-copy">
						<text class="word-definition__header-label">{{ texts.headerLabel }}</text>
						<text class="word-definition__header-title">{{ texts.title }}</text>
					</view>
					<view class="word-definition__progress-chip">
						<view class="word-definition__progress-avatar"></view>
						<text class="word-definition__progress-text">{{ progressSummary }}</text>
					</view>
				</view>

				<view class="word-definition__card">
					<view class="word-definition__card-blob word-definition__card-blob--left"></view>
					<view class="word-definition__card-blob word-definition__card-blob--right"></view>
					<view class="word-definition__tag">
						<view class="word-definition__tag-dot"></view>
						<text class="word-definition__tag-text">{{ currentWord.badgeLabel }}</text>
					</view>
					<view class="word-definition__ring">
						<view class="word-definition__ring-inner"></view>
					</view>
					<text class="word-definition__word">{{ currentWord.word }}</text>
					<text class="word-definition__meaning">{{ currentWord.meaningLine }}</text>
					<view class="word-definition__mastery">
						<view class="word-definition__mastery-blob"></view>
						<text class="word-definition__mastery-value">{{ currentWord.masteryPercent }}%</text>
					</view>
				</view>

				<view class="word-definition__stats">
					<view v-for="item in stats" :key="item.key" class="word-definition__stat">
						<view class="word-definition__stat-dot" :style="{ backgroundColor: item.dotColor }"></view>
						<text class="word-definition__stat-value">{{ item.value }}</text>
						<text class="word-definition__stat-label">{{ item.label }}</text>
					</view>
				</view>

				<view class="word-definition__usage">
					<view class="word-definition__usage-top">
						<view class="word-definition__usage-copy">
							<text class="word-definition__usage-title">{{ texts.usageTitle }}</text>
							<text class="word-definition__usage-desc">{{ currentWord.usageText }}</text>
						</view>
						<view class="word-definition__usage-badge">
							<text class="word-definition__usage-badge-text">{{ texts.usageBadge }}</text>
						</view>
					</view>

					<view class="word-definition__usage-progress">
						<view class="word-definition__usage-track">
							<view class="word-definition__usage-fill" :style="progressWidthStyle"></view>
						</view>
						<view class="word-definition__usage-meta">
							<text class="word-definition__usage-meta-text">{{ currentWord.usageLeftHint }}</text>
							<text class="word-definition__usage-meta-value">{{ currentWord.usageRightHint }}</text>
						</view>
					</view>

					<view class="word-definition__usage-button" @tap="playPronunciation">
						<text class="word-definition__usage-button-text">{{ texts.usageActionLabel }}</text>
					</view>
				</view>

				<view class="word-definition__section">
					<text class="word-definition__section-title">{{ texts.aidTitle }}</text>
					<text class="word-definition__section-link" @tap="changeWord">{{ texts.changeWordLabel }}</text>
				</view>

				<view class="word-definition__aid-list">
					<view
						v-for="item in currentWord.aidCards"
						:key="item.key"
						class="word-definition__aid-card"
						:style="{ backgroundColor: item.backgroundColor }"
					>
						<view class="word-definition__aid-icon"></view>
						<text class="word-definition__aid-title">{{ item.title }}</text>
						<text class="word-definition__aid-desc" :style="{ color: item.descColor }">{{ item.desc }}</text>
					</view>
				</view>

				<view class="word-definition__spacer"></view>

				<view class="word-definition__answer-bar">
					<view
						v-for="item in texts.answerOptions"
						:key="item.key"
						class="word-definition__answer"
						:style="{ backgroundColor: item.backgroundColor }"
						@tap="handleAnswer(item)"
					>
						<text class="word-definition__answer-text" :style="{ color: item.textColor }">{{ item.label }}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts">
import { WORD_DEFINITION_TEXTS } from '../../constants/common'

export default {
	name: 'WordDefinitionPage',
	data() {
		return {
			texts: WORD_DEFINITION_TEXTS,
			wordIndex: 0
		}
	},
	computed: {
		currentWord() {
			return this.texts.words[this.wordIndex]
		},
		progressSummary() {
			return `${this.currentWord.currentProgress}/${this.currentWord.totalProgress}`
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
					key: 'partOfSpeech',
					label: this.texts.statsLabels.partOfSpeech,
					value: this.currentWord.partOfSpeechValue,
					dotColor: '#6750a4'
				},
				{
					key: 'synonym',
					label: this.texts.statsLabels.synonym,
					value: this.currentWord.synonymValue,
					dotColor: '#4d8be8'
				},
				{
					key: 'antonym',
					label: this.texts.statsLabels.antonym,
					value: this.currentWord.antonymValue,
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
		playPronunciation() {
			uni.showToast({
				title: `${this.texts.pronounceToastPrefix} ${this.currentWord.audioLabel}`,
				icon: 'none'
			})
		},
		handleAnswer(option) {
			uni.navigateTo({
				url: `/pages/study/word-feedback?index=${this.wordIndex}&answerKey=${option.key}`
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

.word-definition {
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

	&__usage {
		margin-top: 28rpx;
		padding: 32rpx 34rpx;
		border-radius: 28rpx;
		background: #ffffff;
		box-shadow: 0 14rpx 26rpx rgba(75, 62, 78, 0.06);
	}

	&__usage-top {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
	}

	&__usage-copy {
		flex: 1;
		min-width: 0;
		padding-right: 16rpx;
	}

	&__usage-title {
		display: block;
		font-size: 36rpx;
		line-height: 46rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__usage-desc {
		display: block;
		margin-top: 8rpx;
		font-size: 26rpx;
		line-height: 36rpx;
		color: #6b6476;
	}

	&__usage-badge {
		padding: 16rpx 20rpx;
		border-radius: 999rpx;
		background: #eef5f0;
	}

	&__usage-badge-text {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
		color: #3c8a5b;
	}

	&__usage-progress {
		margin-top: 28rpx;
	}

	&__usage-track {
		height: 18rpx;
		border-radius: 999rpx;
		background: #f0eafb;
		overflow: hidden;
	}

	&__usage-fill {
		height: 100%;
		border-radius: 999rpx;
		background: #cdb8ff;
	}

	&__usage-meta {
		margin-top: 18rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	&__usage-meta-text {
		font-size: 24rpx;
		line-height: 32rpx;
		color: #7e776f;
	}

	&__usage-meta-value {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
		color: #6750a4;
	}

	&__usage-button {
		margin-top: 24rpx;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 18rpx 34rpx;
		border-radius: 999rpx;
		background: #d6c4ff;
	}

	&__usage-button-text {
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

