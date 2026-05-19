/**
  * @Description: 
  * @Date: 2023-08-16 09:12:13
  * 
  * @LastEditTime: 2023-08-16 09:13:50
  * @Copyright: by 
  */


// #ifdef MP-WEIXIN
let BASE_URL = 'https://demo.wxsvip.cn', SIGN = ''
// #endif

// #ifdef H5
let BASE_URL = '', SIGN = ''
if (process.env.NODE_ENV === 'development') {
	BASE_URL = 'https://demo.wxsvip.cn'
	SIGN = ''
} else {
	BASE_URL = window.location.origin
	SIGN = window.location.search.replace(/\?/g, "")
}
// #endif

// #ifdef APP-PLUS
let BASE_URL = 'https://demo.wxsvip.cn',
	SIGN = ''
// #endif


export {
	BASE_URL,
	SIGN
}