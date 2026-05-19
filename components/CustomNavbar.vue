<!--
 * @Description:
 * @Author: FangYaoTang
 * @Date: 2023-08-16 09:16:36
 * 
 * @LastEditTime: 2023-08-16 09:16:36
 * @Copyright: by 
-->


<template>
	<view class="CustomNavbar">
		<u-navbar v-if="left > 0" @leftClick="utils.navBack()" :leftText="lText" :leftIconSize="left" :leftIconColor="color" :title="title" :titleStyle="{ color, fontWeight: 'bold' }" :bgColor="bg" :placeholder="true" />
		<u-navbar v-else :leftIconSize="left" :title="title" :titleStyle="{ color, fontWeight: 'bold' }" :bgColor="bg" :placeholder="true" />
	</view>
</template>

<script>
	import tools from '@/common/utils/index.js'
	export default {
		name: "CustomNavbar",
		props: {
			title: { // 标题
				type: String,
				default: ''
			},
			bg: { // 导航条背景
				type: String,
				default: 'transparent'
			},
			color: { // 文字 图标 颜色
				type: String,
				default: '#000'
			},
			left: { // 左侧图标
				type: Number,
				default: 16
			},
			lText: { // 左侧文字
				type: String,
				default: ''
			}
		},
		data() {
			return {
				utils: tools
			};
		}
	}
</script>

<style>

</style>