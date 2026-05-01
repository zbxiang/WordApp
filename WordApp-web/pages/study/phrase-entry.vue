<template>
	<view class="phrase-entry-page phrase-entry">
		<view class="phrase-entry__board">
			<view class="phrase-entry__shell">
				<view class="phrase-entry__header">
					<view class="phrase-entry__header-copy">
						<text class="phrase-entry__header-label">{{ texts.headerLabel }}</text>
						<text class="phrase-entry__header-title">{{ texts.title }}</text>
					</view>
					<view class="phrase-entry__profile">
						<view class="phrase-entry__avatar"></view>
						<text class="phrase-entry__level">{{ texts.levelText }}</text>
					</view>
				</view>

				<view class="phrase-entry__summary">
					<view class="phrase-entry__summary-blob phrase-entry__summary-blob--left"></view>
					<view class="phrase-entry__summary-blob phrase-entry__summary-blob--right"></view>
					<view class="phrase-entry__summary-tag">
						<view class="phrase-entry__summary-tag-dot"></view>
						<text class="phrase-entry__summary-tag-text">{{ texts.summaryTag }}</text>
					</view>
					<view class="phrase-entry__summary-ring">
						<view class="phrase-entry__summary-ring-inner"></view>
					</view>
					<text class="phrase-entry__summary-title">{{ texts.summaryTitle }}</text>
					<text class="phrase-entry__summary-desc">{{ texts.summaryDesc }}</text>
					<view class="phrase-entry__summary-badge">
						<view class="phrase-entry__summary-badge-blob"></view>
						<text class="phrase-entry__summary-badge-text">{{ texts.summaryBadge }}</text>
					</view>
				</view>

				<view class="phrase-entry__stats">
					<view v-for="item in texts.stats" :key="item.key" class="phrase-entry__stat">
						<view class="phrase-entry__stat-dot" :style="{ backgroundColor: item.dotColor }"></view>
						<text class="phrase-entry__stat-value">{{ item.value }}</text>
						<text class="phrase-entry__stat-label">{{ item.label }}</text>
					</view>
				</view>

				<view class="phrase-entry__form">
					<view class="phrase-entry__form-top">
						<view class="phrase-entry__form-copy">
							<text class="phrase-entry__form-title">{{ texts.formTitle }}</text>
							<text class="phrase-entry__form-desc">{{ texts.formDesc }}</text>
						</view>
						<view class="phrase-entry__form-badge">
							<text class="phrase-entry__form-badge-text">{{ texts.formBadge }}</text>
						</view>
					</view>

					<view class="phrase-entry__field-row">
						<view class="phrase-entry__field phrase-entry__field--half">
							<text class="phrase-entry__field-label">{{ texts.fieldLabels.phrase }}</text>
							<input
								v-model.trim="draft.phrase"
								class="phrase-entry__field-input"
								:placeholder="texts.placeholderPhrase"
								placeholder-style="color: #9a93a7;"
							/>
						</view>
						<view class="phrase-entry__field phrase-entry__field--half">
							<text class="phrase-entry__field-label">{{ texts.fieldLabels.scene }}</text>
							<input
								v-model.trim="draft.scene"
								class="phrase-entry__field-input"
								:placeholder="texts.placeholderScene"
								placeholder-style="color: #9a93a7;"
							/>
						</view>
					</view>

					<view class="phrase-entry__field phrase-entry__field--full">
						<text class="phrase-entry__field-label">{{ texts.fieldLabels.strategy }}</text>
						<input
							v-model.trim="draft.strategy"
							class="phrase-entry__field-input phrase-entry__field-input--full"
							:placeholder="texts.placeholderStrategy"
							placeholder-style="color: #9a93a7;"
						/>
					</view>
				</view>

				<view class="phrase-entry__section">
					<text class="phrase-entry__section-title">{{ texts.previewTitle }}</text>
					<text class="phrase-entry__section-link" @tap="showStrategy">{{ texts.previewAction }}</text>
				</view>

				<view class="phrase-entry__preview-list">
					<view class="phrase-entry__preview-card phrase-entry__preview-card--gold">
						<view class="phrase-entry__preview-icon"></view>
						<text class="phrase-entry__preview-title">{{ previewPhrase }}</text>
						<text class="phrase-entry__preview-desc phrase-entry__preview-desc--gold">{{ previewPhraseTag }}</text>
					</view>
					<view class="phrase-entry__preview-card phrase-entry__preview-card--mint">
						<view class="phrase-entry__preview-icon"></view>
						<text class="phrase-entry__preview-title">{{ previewCoreWord }}</text>
						<text class="phrase-entry__preview-desc phrase-entry__preview-desc--mint">{{ previewCoreTag }}</text>
					</view>
				</view>

				<view class="phrase-entry__spacer"></view>

				<view class="phrase-entry__action-bar">
					<view class="phrase-entry__action phrase-entry__action--gold" @tap="clearDraft">
						<text class="phrase-entry__action-text phrase-entry__action-text--gold">
							{{ texts.actionButtons.clear }}
						</text>
					</view>
					<view class="phrase-entry__action phrase-entry__action--mint" @tap="saveDraft">
						<text class="phrase-entry__action-text phrase-entry__action-text--mint">
							{{ texts.actionButtons.draft }}
						</text>
					</view>
					<view class="phrase-entry__action phrase-entry__action--purple" @tap="splitPhrase">
						<text class="phrase-entry__action-text phrase-entry__action-text--purple">
							{{ texts.actionButtons.generate }}
						</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts">
import { PHRASE_MANUAL_ENTRY_TEXTS } from '../../constants/common'

const STORAGE_KEY = 'study-phrase-manual-entry-draft'

const createDefaultDraft = () => ({
	phrase: PHRASE_MANUAL_ENTRY_TEXTS.defaultPhrase,
	scene: PHRASE_MANUAL_ENTRY_TEXTS.defaultScene,
	strategy: PHRASE_MANUAL_ENTRY_TEXTS.defaultStrategy
})

export default {
	name: 'PhraseManualEntryPage',
	data() {
		return {
			texts: PHRASE_MANUAL_ENTRY_TEXTS,
			draft: createDefaultDraft(),
			hasRestoredDraft: false
		}
	},
	onShow() {
		this.restoreDraft()
	},
	computed: {
		previewPhrase() {
			return this.formatField(this.draft.phrase, this.texts.emptyPhrase)
		},
		previewPhraseTag() {
			return this.draft.phrase && this.draft.phrase.trim() ? 'adv. \u63d0\u524d' : this.texts.emptyScene
		},
		previewCoreWord() {
			const phrase = (this.draft.phrase || '').trim()
			if (!phrase) {
				return this.texts.emptyCoreWord
			}
			const words = phrase.split(/\s+/).filter(Boolean)
			return words[words.length - 1] || this.texts.emptyCoreWord
		},
		previewCoreTag() {
			return this.draft.scene && this.draft.scene.trim() ? `n./v. ${this.draft.scene}` : this.texts.emptyScene
		}
	},
	methods: {
		formatField(value, fallback) {
			const content = (value || '').trim()
			return content || fallback
		},
		restoreDraft() {
			if (this.hasRestoredDraft) {
				return
			}

			const cachedDraft = uni.getStorageSync(STORAGE_KEY)
			if (!cachedDraft || typeof cachedDraft !== 'object') {
				this.hasRestoredDraft = true
				return
			}

			const nextDraft = {
				...createDefaultDraft(),
				...cachedDraft
			}

			const hasContent = Object.keys(nextDraft).some((key) => {
				return typeof nextDraft[key] === 'string' && nextDraft[key].trim()
			})

			if (!hasContent) {
				this.hasRestoredDraft = true
				return
			}

			this.draft = nextDraft
			this.hasRestoredDraft = true
			uni.showToast({
				title: this.texts.restoreToast,
				icon: 'none'
			})
		},
		clearDraft() {
			this.draft = {
				phrase: '',
				scene: '',
				strategy: ''
			}
			uni.removeStorageSync(STORAGE_KEY)
			this.hasRestoredDraft = true
			uni.showToast({
				title: this.texts.clearToast,
				icon: 'none'
			})
		},
		saveDraft(showToast = true) {
			uni.setStorageSync(STORAGE_KEY, {
				...this.draft
			})
			this.hasRestoredDraft = true
			if (showToast) {
				uni.showToast({
					title: this.texts.draftToast,
					icon: 'none'
				})
			}
		},
		showStrategy() {
			uni.showModal({
				title: this.texts.exampleModalTitle,
				content: this.formatField(this.draft.strategy, this.texts.emptyStrategy),
				showCancel: false,
				confirmText: this.texts.exampleModalConfirmText
			})
		},
		splitPhrase() {
			if (!(this.draft.phrase || '').trim() || !(this.draft.scene || '').trim()) {
				uni.showToast({
					title: this.texts.requiredToast,
					icon: 'none'
				})
				return
			}

			this.saveDraft(false)
			uni.showToast({
				title: this.texts.generateToast,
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

.phrase-entry {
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
		left: 148rpx;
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
		width: 320rpx;
		font-size: 56rpx;
		line-height: 68rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__summary-desc {
		position: absolute;
		left: 36rpx;
		top: 222rpx;
		width: 360rpx;
		font-size: 26rpx;
		line-height: 36rpx;
		color: #625b71;
	}

	&__summary-badge {
		position: absolute;
		top: 120rpx;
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
		left: 40rpx;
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

	&__form {
		margin-top: 28rpx;
		padding: 32rpx 28rpx;
		border-radius: 28rpx;
		background: #ffffff;
		box-shadow: 0 14rpx 26rpx rgba(75, 62, 78, 0.06);
	}

	&__form-top {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
	}

	&__form-copy {
		flex: 1;
		min-width: 0;
		padding-right: 16rpx;
	}

	&__form-title {
		display: block;
		font-size: 36rpx;
		line-height: 44rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__form-desc {
		display: block;
		margin-top: 8rpx;
		font-size: 26rpx;
		line-height: 36rpx;
		color: #6b6476;
	}

	&__form-badge {
		padding: 16rpx 20rpx;
		border-radius: 999rpx;
		background: #eef5f0;
	}

	&__form-badge-text {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
		color: #3c8a5b;
	}

	&__field-row {
		display: flex;
		gap: 14rpx;
		margin-top: 22rpx;
	}

	&__field {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 20rpx;
		background: #f6f1e8;
		border-radius: 999rpx;

		&--half {
			flex: 1;
			min-width: 0;
			height: 72rpx;
		}

		&--full {
			height: 76rpx;
			margin-top: 14rpx;
		}
	}

	&__field-label {
		flex-shrink: 0;
		font-size: 22rpx;
		line-height: 32rpx;
		color: #7e776f;
	}

	&__field-input {
		flex: 1;
		min-width: 0;
		margin-left: 18rpx;
		font-size: 24rpx;
		line-height: 32rpx;
		text-align: right;
		color: #1d1b20;

		&--full {
			font-size: 26rpx;
		}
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

