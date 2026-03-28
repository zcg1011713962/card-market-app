<template>
 <view v-if="visible" class="login-popup">
   <view class="popup-content">
     <view class="desc-line">
       <text class="desc">
                 登录体验更多功能
               </text>
               <view class="login-btn" @click="login">立即登录</view>
     </view>
   </view>
 </view>
</template>

<script setup>
import { ref } from 'vue';
import { useLoginPopup } from '@/utils/loginPopup.js'; // 全局状态管理

const { visible, show, hide } = useLoginPopup();

const close = () => {
  hide();
}

const login = () => {
  //hide();
  uni.navigateTo({
    url: '/pages/login/login'
  });
}
</script>

<style>
.login-popup {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.5);
  z-index: 999;
}

.popup-content {
  position: absolute;
  top: 60%; left: 50%;
  transform: translate(-50%, -50%);
  padding: 30rpx;
  background: #fff;
  border-radius: 50rpx;
  text-align: center;
}

/* 描述文字 + 按钮 */
.desc-line {
  display: flex;
  flex-wrap: wrap;       /* 自动换行 */
  justify-content: center;
  align-items: center;
  gap: 10rpx;            /* 文字和按钮间距 */
}

.desc {
  font-size: 28rpx;
  color: #333;
}

/* 圆角登录按钮 */
.login-btn {
  display: inline-block;
  padding: 10rpx 40rpx;   /* 高度 + 左右内边距 */
  background: #f6c400;
  color: #000;
  font-size: 28rpx;
  font-weight: bold;
  border-radius: 40rpx;
  cursor: pointer;
  user-select: none;
  margin-top: 10rpx;
}

</style>