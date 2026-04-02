<template>
  <view class="container">

    <!-- 返回 -->
	<view class="top">
		<image src="/static/login/icon-back.png" class="back" @click="goBack"/>
	</view>
   

    <!-- 标题 -->
    <view class="title">嗨，欢迎回来</view>

    <!-- 输入框 -->
    <view class="input-box">
      <input v-model="email" placeholder="手机号" />
    </view>

    <view class="input-box password">
      <input :password="!showPwd" v-model="password" placeholder="密码" />
      <image 
        src="/static/login/icon-eye.png" 
        class="eye"
        @click="showPwd = !showPwd"
      />
    </view>

    <!-- 记住 + 忘记 -->
    <view class="row">
      <label>
        <checkbox /> 记住密码
      </label>
      <text class="link">忘记密码 ?</text>
    </view>

    <!-- 登录按钮 -->
    <button class="loginBtn" @click="login">登录</button>

    <!-- 注册 -->
    <view class="bottom">
      还没有帐号?  
      <text class="link">请注册</text>
    </view>

    <!-- 第三方 -->
    <view class="other">其他登录方式</view>

    <view class="icons">
      <image src="/static/login/icon-wx.png" />
    </view>

  </view>
</template>

<script setup>
import { ref } from 'vue'
import { useLoginPopup } from '@/utils/loginPopup.js'; // 全局状态管理
import { useUserStatus } from '@/utils/userStatus.js'

const { loginSuccess } = useUserStatus()

// 响应式数据
const email = ref('')
const password = ref('')
const showPwd = ref(false)

// 回首页
const goHome =()=>{
	uni.switchTab({
	  url: '/pages/index/index'
	})
}
// 回退
const goBack = () => {
  const pages = getCurrentPages()  
  if (pages.length > 1) {
    uni.navigateBack()
  } else {
    goHome()
  }
}
const login =() =>{
	const loginSucc = true;
	if(loginSucc){
		loginSuccess({
		    nickname: '小飞棍',
		    avatar: '/static/user/head3.png',
		    gold: 9999,
		    level: 5,
			token: 'tttttttttttttttt'
		  })
		goHome()
	}
}

</script>

<style>
	.container {
	  padding: 40rpx;
	}
	
	.back {
	  padding-top: 40rpx;
	  width: 40rpx;
	  height: 40rpx;
	}
	
	.title {
	  font-size: 35rpx;
	  font-weight: bold;
	  margin-top: 50rpx;
	  margin-bottom: 60rpx;
	}
	
	
	.input-box {
	  border: 1px solid #eee;
	  border-radius: 12rpx;
	  padding: 20rpx;
	  margin-bottom: 20rpx;
	}
	
	.password {
	  display: flex;
	  align-items: center;
	}
	
	.password input {
	  flex: 1;
	}
	
	.eye {
	  width: 60rpx;
	  height: 40rpx;
	}
	
	.row {
	  display: flex;
	  justify-content: space-between;
	  font-size: 24rpx;
	  color: #666;
	  margin-bottom: 20rpx;
	}
	
	.link {
	  color: #2e7d32;
	}
	
	.loginBtn {
	  background: #f6c400;
	  color: #000;
	  border-radius: 12rpx;
	  margin-top: 100rpx;
	}
	
	.bottom {
	  text-align: center;
	  margin-top: 30rpx;
	}
	
	.other {
	  text-align: center;
	  margin: 160rpx 0 20rpx;
	  color: #999;
	}
	
	.icons {
	  display: flex;
	  justify-content: center;
	}
	
	.icons image {
	  width: 60rpx;
	  height: 60rpx;
	  margin: 0 20rpx;
	}
</style>