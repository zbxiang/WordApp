<template>
	<view class="translate-entry-page translate-entry">
		<view class="translate-entry__board">
			<view class="translate-entry__shell">
				<view class="translate-entry__header">
					<view class="translate-entry__header-copy">
						<text class="translate-entry__header-label">{{ texts.headerLabel }}</text>
						<text class="translate-entry__header-title">{{ texts.title }}</text>
					</view>
					<view class="translate-entry__profile">
						<view class="translate-entry__avatar"></view>
						<text class="translate-entry__level">{{ texts.levelText }}</text>
					</view>
				</view>

				<view class="translate-entry__summary">
					<view class="translate-entry__summary-blob translate-entry__summary-blob--left"></view>
					<view class="translate-entry__summary-blob translate-entry__summary-blob--right"></view>
					<view class="translate-entry__summary-tag">
						<view class="translate-entry__summary-tag-dot"></view>
						<text class="translate-entry__summary-tag-text">{{ texts.summaryTag }}</text>
					</view>
					<view class="translate-entry__summary-ring">
						<view class="translate-entry__summary-ring-inner"></view>
					</view>
					<text class="translate-entry__summary-title">{{ texts.summaryTitle }}</text>
					<text class="translate-entry__summary-desc">{{ texts.summaryDesc }}</text>
					<view class="translate-entry__summary-badge">
						<view class="translate-entry__summary-badge-blob"></view>
						<text class="translate-entry__summary-badge-text">{{ texts.summaryBadge }}</text>
					</view>
				</view>

				<view class="translate-entry__stats">
					<view v-for="item in texts.stats" :key="item.key" class="translate-entry__stat">
						<view class="translate-entry__stat-dot" :style="{ backgroundColor: item.dotColor }"></view>
						<text class="translate-entry__stat-value">{{ item.value }}</text>
						<text class="translate-entry__stat-label">{{ item.label }}</text>
					</view>
				</view>

				<view class="translate-entry__composer">
					<view class="translate-entry__composer-top">
						<view class="translate-entry__composer-copy">
							<text class="translate-entry__composer-title">{{ texts.composerTitle }}</text>
							<textarea
								v-model="draftText"
								class="translate-entry__composer-input"
								auto-height
								:maxlength="-1"
								:placeholder="texts.placeholder"
								placeholder-style="color: #9a93a7;"
							></textarea>
						</view>
						<view class="translate-entry__composer-badge" @tap="useExample">
							<text class="translate-entry__composer-badge-text">{{ texts.composerBadge }}</text>
						</view>
					</view>

					<view class="translate-entry__composer-progress">
						<view class="translate-entry__composer-track">
							<view class="translate-entry__composer-fill" :style="progressWidthStyle"></view>
						</view>
						<view class="translate-entry__composer-meta">
							<text class="translate-entry__composer-meta-text">{{ translationPreviewText }}</text>
							<text class="translate-entry__composer-meta-value">{{ texts.storageHint }}</text>
						</view>
					</view>

					<view class="translate-entry__composer-button" @tap="translateSentence">
						<text class="translate-entry__composer-button-text">{{ texts.composerButton }}</text>
					</view>
				</view>

				<view class="translate-entry__section">
					<text class="translate-entry__section-title">{{ texts.previewTitle }}</text>
					<text class="translate-entry__section-link" @tap="addWords">{{ texts.previewAction }}</text>
				</view>

				<view class="translate-entry__preview-list">
					<view
						v-for="item in displayPreviewWords"
						:key="item.key"
						class="translate-entry__preview-card"
						:class="item.cardClass"
					>
						<view class="translate-entry__preview-icon"></view>
						<text class="translate-entry__preview-title">{{ item.word }}</text>
						<text class="translate-entry__preview-desc" :class="item.descClass">{{ item.meaning }}</text>
					</view>
				</view>

				<view class="translate-entry__spacer"></view>

				<view class="translate-entry__action-bar">
					<view class="translate-entry__action translate-entry__action--gold" @tap="clearDraft">
						<text class="translate-entry__action-text translate-entry__action-text--gold">
							{{ texts.actionButtons.clear }}
						</text>
					</view>
					<view class="translate-entry__action translate-entry__action--mint" @tap="translateSentence">
						<text class="translate-entry__action-text translate-entry__action-text--mint">
							{{ texts.actionButtons.translate }}
						</text>
					</view>
					<view class="translate-entry__action translate-entry__action--purple" @tap="addWords">
						<text class="translate-entry__action-text translate-entry__action-text--purple">
							{{ texts.actionButtons.add }}
						</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts">
import { WORD_TRANSLATE_ENTRY_TEXTS } from '../../constants/common'

const TRANSLATION_SCENARIOS = [
	{
		keywords: ['\u653e\u5f03', '\u8ba1\u5212'],
		translation: 'I decided to abandon this plan.',
		words: [
			{
				key: 'abandon',
				word: 'abandon',
				meaning: 'v. \u653e\u5f03'
			},
			{
				key: 'plan',
				word: 'plan',
				meaning: 'n. \u8ba1\u5212'
			}
		]
	},
	{
		keywords: ['\u4fdd\u7559', '\u4eba\u624d'],
		translation: 'The company wants to retain talent.',
		words: [
			{
				key: 'retain',
				word: 'retain',
				meaning: 'v. \u4fdd\u7559'
			},
			{
				key: 'talent',
				word: 'talent',
				meaning: 'n. \u4eba\u624d'
			}
		]
	},
	{
		keywords: ['\u72b9\u8c6b', '\u63d0\u95ee'],
		translation: "Don't hesitate to ask questions.",
		words: [
			{
				key: 'hesitate',
				word: 'hesitate',
				meaning: 'v. \u72b9\u8c6b'
			},
			{
				key: 'question',
				word: 'question',
				meaning: 'n. \u95ee\u9898'
			}
		]
	}
]

const FALLBACK_WORDS = [
	{
		key: 'translation',
		word: 'translation',
		meaning: 'n. \u7ffb\u8bd1'
	},
	{
		key: 'sentence',
		word: 'sentence',
		meaning: 'n. \u53e5\u5b50'
	}
]

export default {
	name: 'WordTranslateEntryPage',
	data() {
		return {
			texts: WORD_TRANSLATE_ENTRY_TEXTS,
			draftText: WORD_TRANSLATE_ENTRY_TEXTS.defaultSentence,
			translatedSentence: WORD_TRANSLATE_ENTRY_TEXTS.defaultTranslation,
			previewWords: WORD_TRANSLATE_ENTRY_TEXTS.defaultPreviewWords
		}
	},
	computed: {
		displayPreviewWords() {
			if (this.previewWords.length) {
				return this.previewWords
			}
			return this.texts.emptyPreviewWords
		},
		progressWidthStyle() {
			return {
				width: `${Math.min(this.previewWords.length * 30, 100)}%`
			}
		},
		translationPreviewText() {
			return this.translatedSentence || this.texts.translationPlaceholder
		}
	},
	methods: {
		mapPreviewWords(words) {
			return words.slice(0, 2).map((item, index) => ({
				key: item.key,
				word: item.word,
				meaning: item.meaning,
				cardClass: index === 0 ? 'translate-entry__preview-card--gold' : 'translate-entry__preview-card--mint',
				descClass: index === 0 ? 'translate-entry__preview-desc--gold' : 'translate-entry__preview-desc--mint'
			}))
		},
		useExample() {
			this.draftText = this.texts.defaultSentence
			this.translateSentence(true)
		},
		clearDraft() {
			this.draftText = ''
			this.translatedSentence = ''
			this.previewWords = []
			uni.showToast({
				title: this.texts.clearToast,
				icon: 'none'
			})
		},
		translateSentence(silent) {
			const input = (this.draftText || '').trim()
			if (!input) {
				uni.showToast({
					title: this.texts.emptyInputToast,
					icon: 'none'
				})
				return
			}

			const matchedScenario = TRANSLATION_SCENARIOS.find((scenario) =>
				scenario.keywords.every((keyword) => input.includes(keyword))
			)

			const result = matchedScenario || {
				translation: 'This sentence is ready for translation.',
				words: FALLBACK_WORDS
			}

			this.translatedSentence = result.translation
			this.previewWords = this.mapPreviewWords(result.words)

			if (!silent) {
				uni.showToast({
					title: this.texts.translateToast,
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

			if (!this.translatedSentence) {
				this.translateSentence(true)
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

.translate-entry {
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
		gap: 16rpx;
	}

	&__composer-meta-text {
		flex: 1;
		min-width: 0;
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

