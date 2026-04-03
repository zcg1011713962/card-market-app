<template>
  <view class="page">

    <!-- 顶部Tab -->
    <view class="top-tabs" :style="{ paddingTop: statusBarHeight + 'px' }">

      <!-- Tab -->
      <view class="tabs">
        <view
          v-for="(item, index) in tabs"
          :key="item"
          class="tab"
          :class="{ active: currentTab === index }"
          @click="switchTab(index)"
        >
          {{ item }}
        </view>
      </view>

      <!-- 右上角 + -->
      <view class="plus-btn" @click="toggleMenu">
        ＋
      </view>

    </view>

    <!-- 搜索 -->
    <view class="search-box">
      <input
        v-model="keyword"
        class="search-input"
        placeholder="同音字 / 拼音 / 首字母 / 编号"
      />
    </view>

    <!-- 系统消息 -->
    <view class="system-msg" @click="goSystem">
      <view class="left">
        <image src="/static/msg/system.png" class="avatar" />
        <text class="name">系统通知</text>
      </view>
      <view class="right">
        <view v-if="systemUnread > 0" class="badge">{{ systemUnread }}</view>
      </view>
    </view>

    <!-- 聊天列表 -->
    <scroll-view
      scroll-y
      class="list"
      refresher-enabled
      :refresher-triggered="isRefreshing"
      @refresherrefresh="onRefresh"
    >
      <view
        v-for="item in filteredList"
        :key="item.userId"
        class="item"
        @click="goChat(item)"
      >
        <view class="avatar-box">
          <image :src="item.avatar" class="avatar" />
          <view v-if="item.online" class="online"></view>
        </view>

        <view class="content">
          <view class="top">
            <text class="name">{{ item.nickname }}</text>
            <text class="time">{{ formatTime(item.lastTime) }}</text>
          </view>

          <view class="bottom">
            <text class="msg">{{ item.lastMessage }}</text>

            <view v-if="item.unreadCount > 0" class="badge">
              {{ item.unreadCount > 99 ? '99+' : item.unreadCount }}
            </view>
          </view>
        </view>
      </view>

      <view v-if="filteredList.length === 0" class="empty">
        暂无消息
      </view>
    </scroll-view>

    <!-- + 菜单 -->
    <view v-if="showMenu" class="menu-mask" @click="showMenu = false">
      <view class="menu" @click.stop>
    
        <view class="menu-item" @click="scanCode">
          <image src="/static/icons/scan.png" class="menu-icon" />
          <text>扫一扫</text>
        </view>
    
        <view class="menu-item" @click="addFriend">
          <image src="/static/icons/add-friend.png" class="menu-icon" />
          <text>加好友</text>
        </view>
    
        <view class="menu-item" @click="createGroup">
          <image src="/static/icons/group.png" class="menu-icon" />
          <text>创建群组</text>
        </view>
    
      </view>
    </view>

  </view>

 <!-- <LoginPopup /> -->
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useUserStatus } from '@/utils/userStatus.js'

// 用户状态
const { isLogin } = useUserStatus()

// UI状态
const isRefreshing = ref(false)
const statusBarHeight = ref(0)
const keyword = ref('')
const systemUnread = ref(2)
const chatList = ref([])

// Tab
const tabs = ['好友', '群组']
const currentTab = ref(0)

// +菜单
const showMenu = ref(false)

// 生命周期
onLoad(() => {
  statusBarHeight.value = uni.getSystemInfoSync().statusBarHeight
  getChatList()
})

// ===== 方法 =====

// Tab切换
const switchTab = (index) => {
  currentTab.value = index
}

// 获取数据
const getChatList = () => {
  const list = [
    {
      userId: 1001,
      nickname: '小美',
      avatar: 'https://dummyimage.com/100x100',
      lastMessage: '刚赢了1000金币！',
      lastTime: Date.now() - 60000,
      unreadCount: 3,
      online: true
    },
    {
      userId: 1002,
      nickname: '阿强',
      avatar: 'https://dummyimage.com/100x100',
      lastMessage: '来一局？',
      lastTime: Date.now() - 3600000,
      unreadCount: 0,
      online: false
    },
    {
      userId: 1002,
      nickname: '小王',
      avatar: 'https://dummyimage.com/100x100',
      lastMessage: '来一局？',
      lastTime: Date.now() - 3600000,
      unreadCount: 0,
      online: false
    }
  ]

  chatList.value = list.sort((a, b) => b.lastTime - a.lastTime)
}

// 下拉刷新
const onRefresh = () => {
  if (isRefreshing.value) return

  isRefreshing.value = true

  setTimeout(() => {
    getChatList()
    isRefreshing.value = false
  }, 800)
}

// 跳转
const goChat = (item) => {
  uni.navigateTo({
    url: `/pages/chat/chat?userId=${item.userId}`
  })
}

const goSystem = () => {
  uni.navigateTo({
    url: '/pages/system/index'
  })
}

// 时间格式
const formatTime = (time) => {
  const diff = Date.now() - time

  if (diff < 60000) return '刚刚'
  if (diff < 3600000) return Math.floor(diff / 60000) + '分钟前'
  if (diff < 86400000) return Math.floor(diff / 3600000) + '小时前'

  const d = new Date(time)
  return `${d.getMonth() + 1}-${d.getDate()}`
}

// 搜索
const filteredList = computed(() => {
  if (!keyword.value) return chatList.value
  return chatList.value.filter(item =>
    item.nickname.includes(keyword.value)
  )
})

// ===== +菜单逻辑 =====
const toggleMenu = () => {
  showMenu.value = !showMenu.value
}

const scanCode = () => {
  showMenu.value = false
  uni.scanCode({
    success: (res) => {
      console.log('扫码结果', res)
    }
  })
}

const addFriend = () => {
  showMenu.value = false
  uni.navigateTo({ url: '/pages/friend/add' })
}

const createGroup = () => {
  showMenu.value = false
  uni.navigateTo({ url: '/pages/group/create' })
}
</script>

<style scoped>
.page {
  background: #f5f6f8;
  height: 100vh;
}

/* 顶部 */
.top-tabs {
  position: relative;
  display: flex;
  justify-content: center; /* ✅ 关键：让 tabs 居中 */
  align-items: center;
  padding: 20rpx 0;
}

/* Tab容器 */
.tabs {
  display: flex;
  gap: 40rpx;
}


.tab {
  color: #999;
}

.tab.active {
  color: #000;
  font-weight: bold;
  border-bottom: 6rpx solid #f5c400;
}

/* +按钮 */
.plus-btn {
  position: absolute;
  right: 20rpx;
  top: 50%;
  font-size: 40rpx;
  padding: 10rpx 20rpx;
}

/* 搜索 */
.search-box {
  padding: 20rpx;
  background: #fff;
}

.search-input {
  background: #f1f1f1;
  border-radius: 30rpx;
  padding: 15rpx 20rpx;
}

/* 系统消息 */
.system-msg {
  display: flex;
  justify-content: space-between;
  padding: 20rpx;
  background: #fff;
  margin-top: 10rpx;
}

/* 列表 */
.list {
  height: calc(100vh - 260rpx);
}

.item {
  display: flex;
  padding: 20rpx;
  background: #fff;
  border-bottom: 1px solid #eee;
}

.avatar-box {
  position: relative;
}

.avatar {
  width: 90rpx;
  height: 90rpx;
  border-radius: 50%;
}

.online {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 20rpx;
  height: 20rpx;
  background: #00c853;
  border-radius: 50%;
  border: 2rpx solid #fff;
}

.content {
  flex: 1;
  margin-left: 20rpx;
}

.top {
  display: flex;
  justify-content: space-between;
}

.time {
  font-size: 24rpx;
  color: #999;
}

.bottom {
  display: flex;
  justify-content: space-between;
  margin-top: 10rpx;
}

.msg {
  color: #666;
  max-width: 400rpx;
  overflow: hidden;
  white-space: nowrap;
}

.badge {
  background: #ff4d4f;
  color: #fff;
  border-radius: 20rpx;
  padding: 0 12rpx;
  font-size: 24rpx;
}

.empty {
  text-align: center;
  padding: 100rpx;
  color: #999;
}

/* 菜单 */
.menu-mask {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.2);
}

.menu {
  position: absolute;
  right: 20rpx;
  top: 120rpx;
  width: 280rpx;
  background: #333;
  border-radius: 12rpx;
}

.menu::before {
  content: '';
  position: absolute;
  top: -10rpx;
  right: 30rpx;
  border: 10rpx solid transparent;
  border-bottom-color: #333;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 24rpx;
  color: #fff;
  font-size: 28rpx;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.menu-item:active {
  background: #444;
}

/* 图标 */
.menu-icon {
  width: 36rpx;
  height: 36rpx;
}
</style>