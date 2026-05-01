<template>
	<view class="floating-nav">
		<view class="floating-nav__inner">
			<view
				v-for="item in items"
				:key="item.key || item.label"
				class="floating-nav__item"
				:class="{ 'floating-nav__item--active': item.active }"
				@tap="handleSelect(item)"
			>
				<view class="floating-nav__icon" :class="{ 'floating-nav__icon--active': item.active }"></view>
				<text class="floating-nav__label" :class="{ 'floating-nav__label--active': item.active }">
					{{ item.label }}
				</text>
			</view>
		</view>
	</view>
</template>

<script lang="ts">
export default {
	name: 'FloatingNav',
	props: {
		items: {
			type: Array,
			default() {
				return []
			}
		}
	},
	methods: {
		handleSelect(item) {
			this.$emit('select', item)
		}
	}
}
</script>

<style lang="scss">
.floating-nav {
	position: fixed;
	left: 22rpx;
	right: 22rpx;
	bottom: calc(24rpx + env(safe-area-inset-bottom));
	z-index: 20;

	&__inner {
		width: 100%;
		max-width: 706rpx;
		margin: 0 auto;
		padding: 20rpx 28rpx;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		justify-content: space-between;
		border-radius: 28rpx;
		background: #ffffff;
		box-shadow: 0 8rpx 18rpx rgba(75, 62, 78, 0.05);
	}

	&__item {
		width: 112rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	&__icon {
		width: 18rpx;
		height: 18rpx;
		border-radius: 50%;
		background: #d3cde0;

		&--active {
			background: #6750a4;
		}
	}

	&__label {
		margin-top: 12rpx;
		font-size: 24rpx;
		line-height: 32rpx;
		color: #8a8195;

		&--active {
			font-weight: 500;
			color: #6750a4;
		}
	}
}
</style>

