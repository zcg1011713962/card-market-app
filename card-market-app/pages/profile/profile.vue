<template>
  <view class="page">

    <!-- 顶部渐变 -->
    <view class="header">

      <view class="user-box" @click="handleLogin">
        <image class="avatar" :src="userInfo.avatar"></image>

        <view class="info">
          <view class="name-row">
            <text class="name">
              {{ isLogin ? userInfo.nickname : '点击登录' }}
            </text>

            <text v-if="isLogin" class="lv-badge">
              Lv.{{ userInfo.level }}
            </text>
          </view>
        </view>
      </view>

    </view>

    <!-- 资产卡片 -->
    <view class="card">

      <view class="item">
        <image class="icon" src="/static/user/gold.png"></image>
        <view class="info">
          <text class="label">金币</text>
          <text class="value">
            {{ isLogin ? userInfo.gold : '--' }}
          </text>
        </view>
      </view>

      <view class="divider"></view>

      <view class="item">
        <image class="icon" src="/static/user/v1.png"></image>
        <view class="info">
          <text class="label">等级</text>
          <text class="value">
            {{ isLogin ? userInfo.level : '--' }}
          </text>
        </view>
      </view>

    </view>

    <!-- 功能入口 -->
    <view class="grid">

      <view class="grid-item" @click="checkLogin">
        <image src="/static/icons/playh.png" class="grid-icon"></image>
        <text>播放</text>
      </view>

      <view class="grid-item" @click="checkLogin">
        <image src="/static/icons/record.png" class="grid-icon"></image>
        <text>战绩</text>
      </view>

      <view class="grid-item" @click="checkLogin">
        <image src="/static/icons/msg.png" class="grid-icon"></image>
        <text>消息</text>
      </view>

      <view class="grid-item" @click="checkLogin">
        <image src="/static/icons/order.png" class="grid-icon"></image>
        <text>订单</text>
      </view>

    </view>

    <!-- 列表 -->
    <view class="list">
      <view class="list-item" @click="checkLogin">设置</view>
      <view class="list-item" @click="checkLogin">联系客服</view>
      <view class="list-item" v-if="isLogin" @click="logout">退出登录</view>
    </view>

  </view>

  <!-- 登录弹窗 -->
  <LoginPopup />
</template>

<script setup>
import LoginPopup from '@/pages/components/LoginPopup.vue'
import { useUserStatus } from '@/utils/userStatus.js'
import { useLoginPopup } from '@/utils/loginPopup.js'
import { onLoad, onShow } from '@dcloudio/uni-app'


const { isLogin, userInfo, logout } = useUserStatus()
const { show, hide} = useLoginPopup()



/* 生命周期 */
onLoad(() => {
})

onShow(() => {
  // 未登录浮窗	
  console.log('登录状态', isLogin.value)
  hide()
})

// 点击头像
const handleLogin = () => {
  if (!isLogin.value) {
    show()
  }
}

// 功能拦截
const checkLogin = () => {
  if (!isLogin.value) {
    show()
    return
  }
}
</script>

<style>
.page {
  background: #f7f7f7;
}

/* ===== 顶部 ===== */
.header {
  padding: 60rpx 30rpx 40rpx;
  border-radius: 0 0 40rpx 40rpx;
  margin-top: 20rpx;
  margin-bottom: 20rpx;
}

.user-box {
  display: flex;
  align-items: center;
}

.avatar {
  width: 140rpx;
  height: 140rpx;
  border-radius: 50%;
  margin-right: 20rpx;
}

.name-row {
  display: flex;
  align-items: center;
}

.name {
  font-size: 34rpx;
  font-weight: bold;
  color: #333;   /* ❗改成深色 */
}

.lv-badge {
  margin-left: 12rpx;
  padding: 4rpx 16rpx;
  background: rgba(255,255,255,0.3);
  border-radius: 20rpx;
  font-size: 20rpx;
  color: #fff;
}


/* ===== 资产卡片 ===== */
.card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 30rpx;
  border-radius: 24rpx;
  margin: -40rpx 20rpx 20rpx;

  background: #fff; /* ✅ 白色 */
  box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.06); /* ✅ 阴影更柔和 */
}

.item {
  display: flex;
  align-items: center;
  width: 45%;
}

.icon {
  width: 60rpx;
  height: 60rpx;
}

.label {
  color: #333;   /* ❗改成深色 */
  font-size: 30rpx;
}

.value {
  font-size: 30rpx;
  font-weight: bold;
  margin-left: 10rpx;
  margin-top: 8rpx;
  text-shadow: 0 2rpx 8rpx rgba(0,0,0,0.3);
}

.divider {
  width: 2rpx;
  height: 60rpx;
  background: rgba(255,255,255,0.4);
}

/* ===== 宫格 ===== */
.grid {
  display: flex;
  justify-content: space-between;
  background: #fff;
  padding: 30rpx;
  margin: 0 20rpx 20rpx;
  border-radius: 20rpx;
}

.grid-item {
  width: 22%;
  text-align: center;
  font-size: 24rpx;
}

.grid-icon {
  width: 80rpx;
  height: 80rpx;
  margin-bottom: 10rpx;
}

/* ===== 列表 ===== */
.list {
  background: #fff;
  margin: 0 20rpx;
  border-radius: 20rpx;
}

.list-item {
  padding: 30rpx;
  border-bottom: 1px solid #eee;
}
</style>