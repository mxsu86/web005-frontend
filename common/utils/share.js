/**
  * @Description: 
  * @Date: 2023-08-16 09:33:47
  * 
  * @LastEditTime: 2023-08-16 11:14:01
  * @Copyright: by 
  */
 
 
import request from '@/common/request/index.js'
import utils from '@/common/utils/index.js'
import store from '@/common/store/index.js'
import { BASE_URL, SIGN } from '@/env.js'
const jweixin = require('jweixin-module')

// 微信公众号分享
const wxoaShare = () => {
	// #ifdef H5
	const spm = store.state.user.userInfo?.id ? `${store.state.user?.userInfo?.id}.1.0.2.1` : ""
	const title = store.state.config?.share?.title ? store.state.config?.share?.title : ""
	const imgUrl = store.state.config?.share?.image ? store.state.config?.share?.image : ""
	const desc = store.state.config?.share?.description ? store.state.config?.share?.description : ""
	const uri = window.location.origin + window.location.pathname
	const curi = window.location.hash.indexOf('/pages/video/play')
	const link = curi != -1 ? `${window.location.href}?scene=${spm}` : uri + `?${SIGN}#/pages/home/index?scene=${spm}`
	// if(window.location.hash.indexOf('/pages/video/play') != -1) {
	// 	link = `${window.location.href}?scene=${spm}`
	// } else {
	// 	link = uri + `?${SIGN}#/pages/home/index?scene=${spm}`
	// }

	request('user.share', { uri }).then(res => {
		if(res.code === 1) {
			console.log("获取分享配置");
			jweixin.config({
				debug: false,
				appId: res.data.appId,
				nonceStr: res.data.nonceStr,
				timestamp: res.data.timestamp,
				signature: res.data.signature,
				jsApiList: [
					'updateAppMessageShareData',
					'updateTimelineShareData',
				]
			})
			jweixin.ready(() => {
				// true(已登录) false(未登录)
				store.commit('app/setJwx', spm ? true : false)
				// 分享给朋友
				jweixin.updateAppMessageShareData({ 
					title,
					desc,
					link,
					imgUrl,
					success: e => {
						console.log(e, "分享好友");
					}
				})
				// 分享朋友圈
				jweixin.updateTimelineShareData({
					title,
					link,
					imgUrl,
					success: e => {
						console.log(e, "分享朋友圈");
					}
				})
			})
			jweixin.error(e => {
				console.log(e, '微信分享config信息验证失败');
			})
		}
	})
	// #endif
}

export default wxoaShare
