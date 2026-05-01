<template>
	<view class="home-entry-page home-entry">
		<view class="home-entry__board">
			<view class="home-entry__shell">
				<view class="home-entry__header">
					<view class="home-entry__header-copy">
						<text class="home-entry__header-label">{{ texts.headerLabel }}</text>
						<text class="home-entry__header-title">{{ texts.title }}</text>
					</view>
					<view class="home-entry__profile">
						<view class="home-entry__avatar"></view>
						<text class="home-entry__level">{{ texts.levelText }}</text>
					</view>
				</view>

				<view class="home-entry__summary">
					<view class="home-entry__summary-blob home-entry__summary-blob--left"></view>
					<view class="home-entry__summary-blob home-entry__summary-blob--right"></view>
					<view class="home-entry__summary-tag">
						<view class="home-entry__summary-tag-dot"></view>
						<text class="home-entry__summary-tag-text">{{ texts.summaryTag }}</text>
					</view>
					<view class="home-entry__summary-ring">
						<view class="home-entry__summary-ring-inner"></view>
					</view>
					<text class="home-entry__summary-title">{{ texts.summaryTitle }}</text>
					<text class="home-entry__summary-desc">{{ texts.summaryDesc }}</text>
					<view class="home-entry__summary-badge">
						<view class="home-entry__summary-badge-blob"></view>
						<text class="home-entry__summary-badge-text">{{ texts.summaryBadge }}</text>
					</view>
				</view>

				<view class="home-entry__stats">
					<view v-for="item in texts.stats" :key="item.key" class="home-entry__stat">
						<view class="home-entry__stat-dot" :style="{ backgroundColor: item.dotColor }"></view>
						<text class="home-entry__stat-value">{{ item.value }}</text>
						<text class="home-entry__stat-label">{{ item.label }}</text>
					</view>
				</view>

				<view class="home-entry__compose">
					<view class="home-entry__compose-top">
						<view class="home-entry__compose-copy">
							<text class="home-entry__compose-title">{{ texts.entryTitle }}</text>
							<text class="home-entry__compose-desc">{{ texts.entryDesc }}</text>
						</view>
						<view class="home-entry__compose-badge">
							<text class="home-entry__compose-badge-text">{{ texts.entryBadge }}</text>
						</view>
					</view>

					<view class="home-entry__compose-progress">
						<view class="home-entry__compose-track">
							<view class="home-entry__compose-fill" :style="progressWidthStyle"></view>
						</view>
						<view class="home-entry__compose-meta">
							<text class="home-entry__compose-meta-text">{{ texts.entryLeftLabel }}</text>
							<text class="home-entry__compose-meta-value">{{ texts.entryRightLabel }}</text>
						</view>
					</view>

					<view class="home-entry__compose-button" @tap="openEntry">
						<text class="home-entry__compose-button-text">{{ texts.entryButton }}</text>
					</view>
				</view>

				<view class="home-entry__section">
					<text class="home-entry__section-title">{{ texts.sectionTitle }}</text>
					<text class="home-entry__section-link" @tap="handleAction(texts.sectionLink)">
						{{ texts.sectionLink }}
					</text>
				</view>

				<view class="home-entry__quick-list">
					<view
						v-for="item in texts.cards"
						:key="item.key"
						class="home-entry__quick-card"
						:class="item.cardClass"
						@tap="handleCard(item)"
					>
						<view class="home-entry__quick-icon"></view>
						<text class="home-entry__quick-title">{{ item.title }}</text>
						<text class="home-entry__quick-desc">{{ item.desc }}</text>
					</view>
				</view>
			</view>
		</view>
		<floating-nav :items="texts.navItems" @select="switchNav"></floating-nav>
	</view>
</template>

<script lang="ts">
import FloatingNav from '../../components/FloatingNav.vue'
import { STUDY_HOME_ENTRY_TEXTS } from '../../constants/common'

export default {
	name: 'StudyHomeEntryPage',
	components: {
		FloatingNav
	},
	data() {
		return {
			texts: STUDY_HOME_ENTRY_TEXTS
		}
	},
	computed: {
		progressWidthStyle() {
			return {
				width: `${this.texts.entryProgressPercent}%`
			}
		}
	},
	methods: {
		goStudyHome() {
			uni.reLaunch({
				url: '/pages/study/home'
			})
		},
		openEntry() {
			uni.navigateTo({
				url: '/pages/study/word-entry'
			})
		},
		openTranslateEntry() {
			uni.navigateTo({
				url: '/pages/study/translate-entry'
			})
		},
		handleCard(item) {
			if (item.key === 'manual') {
				this.openEntry()
				return
			}
			if (item.key === 'translate') {
				this.openTranslateEntry()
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
			if (item.key === 'study') {
				this.goStudyHome()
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

.home-entry {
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
		left: 154rpx;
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
		background: rgba(242, 250, 245, 0.92);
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

	&__compose {
		margin-top: 28rpx;
		padding: 32rpx 28rpx;
		border-radius: 28rpx;
		background: #ffffff;
		box-shadow: 0 14rpx 26rpx rgba(75, 62, 78, 0.06);
	}

	&__compose-top {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
	}

	&__compose-copy {
		flex: 1;
		min-width: 0;
		padding-right: 16rpx;
	}

	&__compose-title {
		display: block;
		font-size: 36rpx;
		line-height: 44rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__compose-desc {
		display: block;
		margin-top: 8rpx;
		font-size: 26rpx;
		line-height: 36rpx;
		color: #6b6476;
	}

	&__compose-badge {
		padding: 16rpx 20rpx;
		border-radius: 999rpx;
		background: #eef5f0;
	}

	&__compose-badge-text {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
		color: #3c8a5b;
	}

	&__compose-progress {
		margin-top: 24rpx;
	}

	&__compose-track {
		height: 18rpx;
		border-radius: 999rpx;
		background: #f0eafb;
		overflow: hidden;
	}

	&__compose-fill {
		height: 100%;
		border-radius: 999rpx;
		background: #cdb8ff;
	}

	&__compose-meta {
		margin-top: 16rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	&__compose-meta-text {
		font-size: 24rpx;
		line-height: 32rpx;
		color: #7e776f;
	}

	&__compose-meta-value {
		font-size: 24rpx;
		line-height: 32rpx;
		font-weight: 500;
		color: #6750a4;
	}

	&__compose-button {
		margin-top: 24rpx;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 18rpx 38rpx;
		border-radius: 999rpx;
		background: #dccfff;
	}

	&__compose-button-text {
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

	&__quick-list {
		margin-top: 20rpx;
		display: flex;
		gap: 24rpx;
	}

	&__quick-card {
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

	&__quick-icon {
		width: 56rpx;
		height: 56rpx;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.78);
	}

	&__quick-title {
		display: block;
		margin-top: 24rpx;
		font-size: 36rpx;
		line-height: 44rpx;
		font-weight: 700;
		color: #1d1b20;
	}

	&__quick-desc {
		display: block;
		margin-top: 12rpx;
		font-size: 24rpx;
		line-height: 32rpx;
	}

	&__quick-card--gold &__quick-desc {
		color: #7a5a1e;
	}

	&__quick-card--mint &__quick-desc {
		color: #42664c;
	}
}
</style>

