<template>
	<view class="vocab-entry-page vocab-entry">
		<view class="vocab-entry__board">
			<view class="vocab-entry__shell">
				<view class="vocab-entry__header">
					<view class="vocab-entry__header-copy">
						<text class="vocab-entry__header-label">{{ texts.headerLabel }}</text>
						<text class="vocab-entry__header-title">{{ texts.title }}</text>
					</view>
					<view class="vocab-entry__profile">
						<view class="vocab-entry__avatar"></view>
						<text class="vocab-entry__level">{{ texts.levelText }}</text>
					</view>
				</view>

				<view class="vocab-entry__summary">
					<view class="vocab-entry__summary-blob vocab-entry__summary-blob--left"></view>
					<view class="vocab-entry__summary-blob vocab-entry__summary-blob--right"></view>
					<view class="vocab-entry__summary-tag">
						<view class="vocab-entry__summary-tag-dot"></view>
						<text class="vocab-entry__summary-tag-text">{{ texts.summaryTag }}</text>
					</view>
					<view class="vocab-entry__summary-ring">
						<view class="vocab-entry__summary-ring-inner"></view>
					</view>
					<text class="vocab-entry__summary-title">{{ texts.summaryTitle }}</text>
					<text class="vocab-entry__summary-desc">{{ texts.summaryDesc }}</text>
					<view class="vocab-entry__summary-badge">
						<view class="vocab-entry__summary-badge-blob"></view>
						<text class="vocab-entry__summary-badge-text">{{ texts.summaryBadge }}</text>
					</view>
				</view>

				<view class="vocab-entry__stats">
					<view v-for="item in texts.stats" :key="item.key" class="vocab-entry__stat">
						<view class="vocab-entry__stat-dot" :style="{ backgroundColor: item.dotColor }"></view>
						<text class="vocab-entry__stat-value">{{ item.value }}</text>
						<text class="vocab-entry__stat-label">{{ item.label }}</text>
					</view>
				</view>

				<view class="vocab-entry__composer">
					<view class="vocab-entry__composer-top">
						<view class="vocab-entry__composer-copy">
							<text class="vocab-entry__composer-title">{{ texts.composerTitle }}</text>
							<textarea
								v-model="draftText"
								class="vocab-entry__composer-input"
								auto-height
								:maxlength="-1"
								:placeholder="texts.placeholder"
								placeholder-style="color: #9a93a7;"
							></textarea>
						</view>
						<view class="vocab-entry__composer-badge" @tap="useExample">
							<text class="vocab-entry__composer-badge-text">{{ texts.composerBadge }}</text>
						</view>
					</view>

					<view class="vocab-entry__composer-progress">
						<view class="vocab-entry__composer-track">
							<view class="vocab-entry__composer-fill" :style="progressWidthStyle"></view>
						</view>
						<view class="vocab-entry__composer-meta">
							<text class="vocab-entry__composer-meta-text">{{ progressLabel }}</text>
							<text class="vocab-entry__composer-meta-value">{{ texts.progressEditable }}</text>
						</view>
					</view>

					<view class="vocab-entry__composer-button" @tap="splitWords">
						<text class="vocab-entry__composer-button-text">{{ texts.composerButton }}</text>
					</view>
				</view>

				<view class="vocab-entry__section">
					<text class="vocab-entry__section-title">{{ texts.previewTitle }}</text>
					<text class="vocab-entry__section-link" @tap="addWords">{{ texts.previewAction }}</text>
				</view>

				<view class="vocab-entry__preview-list">
					<view
						v-for="item in displayPreviewWords"
						:key="item.key"
						class="vocab-entry__preview-card"
						:class="item.cardClass"
					>
						<view class="vocab-entry__preview-icon"></view>
						<text class="vocab-entry__preview-title">{{ item.word }}</text>
						<text class="vocab-entry__preview-desc" :class="item.descClass">{{ item.meaning }}</text>
					</view>
				</view>

				<view class="vocab-entry__spacer"></view>

				<view class="vocab-entry__action-bar">
					<view class="vocab-entry__action vocab-entry__action--gold" @tap="clearDraft">
						<text class="vocab-entry__action-text vocab-entry__action-text--gold">
							{{ texts.actionButtons.clear }}
						</text>
					</view>
					<view class="vocab-entry__action vocab-entry__action--mint" @tap="splitWords">
						<text class="vocab-entry__action-text vocab-entry__action-text--mint">
							{{ texts.actionButtons.split }}
						</text>
					</view>
					<view class="vocab-entry__action vocab-entry__action--purple" @tap="addWords">
						<text class="vocab-entry__action-text vocab-entry__action-text--purple">
							{{ texts.actionButtons.add }}
						</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts">
import { WORD_VOCAB_ENTRY_TEXTS } from '../../constants/common'

const TOKEN_DICTIONARY = {
	abandon: 'v. \u653e\u5f03',
	plan: 'n. \u8ba1\u5212',
	retain: 'v. \u4fdd\u7559',
	talent: 'n. \u4eba\u624d',
	hesitate: 'v. \u72b9\u8c6b',
	question: 'n. \u95ee\u9898',
	ask: 'v. \u8be2\u95ee',
	core: 'adj. \u6838\u5fc3\u7684',
	word: 'n. \u5355\u8bcd',
	sentence: 'n. \u77ed\u53e5'
}

const STOP_WORDS = ['the', 'had', 'has', 'have', 'they', 'that', 'this', 'with', 'from', 'into', 'your']

export default {
	name: 'WordVocabEntryPage',
	data() {
		return {
			texts: WORD_VOCAB_ENTRY_TEXTS,
			draftText: WORD_VOCAB_ENTRY_TEXTS.defaultSentence,
			previewWords: WORD_VOCAB_ENTRY_TEXTS.defaultPreviewWords,
			parsedCount: WORD_VOCAB_ENTRY_TEXTS.defaultPreviewWords.length
		}
	},
	computed: {
		displayPreviewWords() {
			if (this.previewWords.length) {
				return this.previewWords
			}
			return this.texts.emptyPreviewWords
		},
		progressLabel() {
			return `${this.texts.progressPrefix}${this.parsedCount}${this.texts.progressSuffix}`
		},
		progressWidthStyle() {
			return {
				width: `${Math.min(this.parsedCount * 30, 100)}%`
			}
		}
	},
	methods: {
		useExample() {
			this.draftText = this.texts.defaultSentence
			this.splitWords(true)
		},
		clearDraft() {
			this.draftText = ''
			this.previewWords = []
			this.parsedCount = 0
			uni.showToast({
				title: this.texts.clearToast,
				icon: 'none'
			})
		},
		splitWords(silent) {
			const input = (this.draftText || '').trim()
			if (!input) {
				uni.showToast({
					title: this.texts.emptyInputToast,
					icon: 'none'
				})
				return
			}

			const words = input
				.toLowerCase()
				.replace(/[^a-z\s]/g, ' ')
				.split(/\s+/)
				.filter((token) => token && token.length > 2 && !STOP_WORDS.includes(token))

			const uniqueWords = Array.from(new Set(words))
			this.parsedCount = uniqueWords.length
			this.previewWords = uniqueWords.slice(0, 2).map((token, index) => ({
				key: token,
				word: token,
				meaning: TOKEN_DICTIONARY[token] || 'n. \u5f85\u8865\u5145',
				cardClass: index === 0 ? 'vocab-entry__preview-card--gold' : 'vocab-entry__preview-card--mint',
				descClass: index === 0 ? 'vocab-entry__preview-desc--gold' : 'vocab-entry__preview-desc--mint'
			}))

			if (!this.previewWords.length) {
				this.previewWords = []
			}

			if (!silent) {
				uni.showToast({
					title: this.texts.splitToast,
					icon: 'none'
				})
			}
		},
		addWords() {
			const input = (this.draftText || '').trim()
			if (!input) {
				uni.showToast({
					title: this.texts.emptyInputToast,
					icon: 'none'
				})
				return
			}
			if (!this.parsedCount) {
				this.splitWords(true)
			}
			uni.showToast({
				title: this.texts.addToast,
				icon: 'none'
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

.vocab-entry {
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

	&__profile {
		display: flex;
		align-items: center;
		padding: 16rpx 20rpx;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.78);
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

	&__summary-blob--left {
		position: absolute;
		width: 308rpx;
		height: 308rpx;
		left: -78rpx;
		top: -54rpx;
		border-radius: 50%;
		background: rgba(206, 184, 255, 0.64);
	}

	&__summary-blob--right {
		position: absolute;
		width: 214rpx;
		height: 132rpx;
		right: -4rpx;
		bottom: -6rpx;
		border-radius: 42rpx;
		background: rgba(214, 241, 228, 0.9);
	}

	&__summary-tag {
		position: absolute;
		top: 34rpx;
		left: 134rpx;
		display: inline-flex;
		align-items: center;
		padding: 12rpx 20rpx;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.72);
	}

	&__summary-tag-dot {
		width: 14rpx;
		height: 14rpx;
		border-radius: 50%;
		background: #7358c1;
	}

	&__summary-tag-text {
		margin-left: 12rpx;
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
		color: #50465b;
	}

	&__summary-ring {
		position: absolute;
		left: 34rpx;
		top: 34rpx;
		width: 76rpx;
		height: 76rpx;
		border-radius: 50%;
		border: 10rpx solid #b9e5c4;
		background: rgba(255, 255, 255, 0.56);
		box-sizing: border-box;
	}

	&__summary-ring-inner {
		position: absolute;
		inset: 10rpx;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.94);
	}

	&__summary-title {
		position: absolute;
		left: 36rpx;
		top: 136rpx;
		font-size: 56rpx;
		line-height: 68rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__summary-desc {
		position: absolute;
		left: 36rpx;
		top: 218rpx;
		width: 360rpx;
		font-size: 26rpx;
		line-height: 36rpx;
		color: #625b71;
	}

	&__summary-badge {
		position: absolute;
		top: 116rpx;
		right: 36rpx;
		width: 168rpx;
		height: 168rpx;
		border-radius: 36rpx;
		background: rgba(242, 250, 245, 0.94);
		overflow: hidden;
	}

	&__summary-badge-blob {
		position: absolute;
		right: -12rpx;
		bottom: -18rpx;
		width: 120rpx;
		height: 120rpx;
		border-radius: 50%;
		background: rgba(214, 241, 228, 0.72);
	}

	&__summary-badge-text {
		position: absolute;
		left: 34rpx;
		top: 58rpx;
		font-size: 32rpx;
		line-height: 42rpx;
		font-weight: 700;
		color: #3d915f;
	}

	&__stats {
		display: flex;
		gap: 14rpx;
		margin-top: 28rpx;
	}

	&__stat {
		flex: 1;
		min-width: 0;
		min-height: 176rpx;
		padding: 28rpx 22rpx;
		box-sizing: border-box;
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

	&__composer {
		margin-top: 28rpx;
		padding: 32rpx 28rpx;
		border-radius: 28rpx;
		background: #ffffff;
		box-shadow: 0 14rpx 26rpx rgba(75, 62, 78, 0.06);
	}

	&__composer-top {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
	}

	&__composer-copy {
		flex: 1;
		min-width: 0;
		padding-right: 16rpx;
	}

	&__composer-title {
		display: block;
		font-size: 36rpx;
		line-height: 44rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__composer-input {
		width: 100%;
		min-height: 72rpx;
		margin-top: 8rpx;
		font-size: 30rpx;
		line-height: 40rpx;
		color: #6b6476;
		background: transparent;
	}

	&__composer-badge {
		padding: 16rpx 20rpx;
		border-radius: 999rpx;
		background: #eef5f0;
	}

	&__composer-badge-text {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
		color: #3c8a5b;
	}

	&__composer-progress {
		margin-top: 20rpx;
	}

	&__composer-track {
		height: 18rpx;
		border-radius: 999rpx;
		background: #f0eafb;
		overflow: hidden;
	}

	&__composer-fill {
		height: 100%;
		border-radius: 999rpx;
		background: #cdb8ff;
	}

	&__composer-meta {
		margin-top: 16rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	&__composer-meta-text {
		font-size: 24rpx;
		line-height: 32rpx;
		color: #7e776f;
	}

	&__composer-meta-value {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
		color: #6750a4;
	}

	&__composer-button {
		margin-top: 24rpx;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 18rpx 38rpx;
		border-radius: 999rpx;
		background: #d6c4ff;
	}

	&__composer-button-text {
		font-size: 30rpx;
		line-height: 40rpx;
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

	&__preview-list {
		margin-top: 20rpx;
		display: flex;
		gap: 24rpx;
	}

	&__preview-card {
		flex: 1;
		min-width: 0;
		height: 220rpx;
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

	&__preview-icon {
		width: 56rpx;
		height: 56rpx;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.78);
	}

	&__preview-title {
		display: block;
		margin-top: 24rpx;
		font-size: 36rpx;
		line-height: 44rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__preview-desc {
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

	&__action-bar {
		margin-top: 22rpx;
		padding: 18rpx 14rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
		border-radius: 28rpx;
		background: #ffffff;
		box-shadow: 0 8rpx 18rpx rgba(75, 62, 78, 0.05);
	}

	&__action {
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

	&__action-text {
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

