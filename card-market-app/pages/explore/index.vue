<template>
  <view class="page">

    <!-- 顶部 Tab -->
   <view class="top-tabs" :style="{ paddingTop: statusBarHeight + 'px' }">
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
	   
    <!-- 搜索框 -->
    <view class="search-box">
      <text class="placeholder">
        同音字 / 拼音 / 首字母 / 编号
      </text>
    </view>

    <!-- 功能入口 -->
    <view class="grid">
      <view
        class="grid-item"
        v-for="item in functions"
        :key="item.name"
      >
        <view class="icon" :style="{ backgroundImage: 'url(' + item.icon + ')' }"></view>
        <text class="grid-text">{{ item.name }}</text>
      </view>
    </view>

    <!-- 分类标签 -->
    <scroll-view scroll-x class="tags">
      <view
        v-for="tag in tags"
        :key="tag"
        class="tag"
        :class="{ active: activeTag === tag }"
        @click="switchTag(tag)"
      >
        {{ tag }}
      </view>
    </scroll-view>

    <!-- 内容流 -->
    <view class="feed">
      <view
        v-for="item in feeds"
        :key="item.id"
        class="feed-card"
      >
        <view class="feed-img"></view>
        <view class="feed-info">
          <text class="feed-title">{{ item.title }}</text>
          <text class="feed-sub">{{ item.sub }}</text>
        </view>
      </view>
    </view>

  </view>
</template>
<script>
	export default {
	  data() {
	    return {
	      statusBarHeight: 0,
	      tabs: ['关注', '探索', '广州'],
	      currentTab: 1
	    }
	  },
	  onLoad() {
	    this.statusBarHeight = uni.getSystemInfoSync().statusBarHeight
	  },
	  methods: {
	    switchTab(index) {
	      this.currentTab = index
	    }
	  }
	}
</script>
<script setup>
import { ref } from 'vue'

/* 顶部 Tab */
const topTabs = ['关注', '探索', '广州']
const activeTopTab = ref(1)

/* 分类标签 */
const tags = ['最新', '宝可梦', '游戏王', '符文战场', '高达']
const activeTag = ref('最新')

/* 功能入口 */
const functions = [
  { name: '集换行情', icon: 'static/icons/jh.png'},
  { name: '集换卡册', icon: 'static/icons/kc.png' },
  { name: '线下店家', icon: 'static/icons/dj.png' },
  { name: '卡组广场', icon: 'static/icons/gc.png' },
  { name: '竞价中心', icon: 'static/icons/zx.png' }
]

/* 内容流（假数据） */
const feeds = ref([
  {
    id: 1,
    title: '宝可梦卡牌的故事（222）',
    sub: '保姆曼波'
  },
  {
    id: 2,
    title: '高达三弹环境分析',
    sub: '赛事大厅'
  }
])

/* 切换顶部 Tab */
function switchTopTab(index) {
  activeTopTab.value = index
  console.log('切换顶部 Tab：', topTabs[index])

  // 以后在这里：
  // loadFeed({ tab: topTabs[index], tag: activeTag.value })
}

/* 切换分类 */
function switchTag(tag) {
  activeTag.value = tag
  console.log('切换分类：', tag)

  // 以后在这里：
  // loadFeed({ tab: topTabs[activeTopTab.value], tag })
}
</script>

<style scoped>
.page {
  padding: 24rpx;
  background: #f7f7f7;
}

/* 顶部 tab */
.top-tabs {
  display: flex;
  justify-content: center;
  gap: 40rpx;
  font-size: 32rpx;
  margin-bottom: 20rpx;
}

.tab {
  color: #999;
}

.tab.active {
  color: #000;
  font-weight: bold;
  border-bottom: 6rpx solid #f5c400;
}

/* 搜索 */
.search-box {
  background: #fff;
  border-radius: 40rpx;
  padding: 20rpx 30rpx;
  color: #999;
  margin-bottom: 30rpx;
}

/* 宫格 */
.grid {
  display: flex;
  justify-content: space-between;
  margin-bottom: 30rpx;
}

.grid-item {
  width: 18%;
  text-align: center;
}

.icon {
  width: 80rpx;
  height: 80rpx;
  background: #ddd;
  border-radius: 20rpx;
  margin: 0 auto 10rpx;
  background-size: contain;     
  background-repeat: no-repeat; 
  background-position: center;  
}

.grid-text {
  font-size: 24rpx;
}

/* 分类标签 */
.tags {
  white-space: nowrap;
  margin-bottom: 20rpx;
}

.tag {
  display: inline-block;
  background: #fff;
  padding: 12rpx 24rpx;
  border-radius: 30rpx;
  margin-right: 16rpx;
  font-size: 24rpx;
  color: #666;
}

.tag.active {
  background: #f5c400;
  color: #000;
  font-weight: bold;
}

/* 内容流 */
.feed-card {
  background: #fff;
  border-radius: 20rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
}

.feed-img {
  height: 240rpx;
  background: #e5e5e5;
}

.feed-info {
  padding: 20rpx;
}

.feed-title {
  font-size: 30rpx;
  font-weight: bold;
}

.feed-sub {
  font-size: 24rpx;
  color: #888;
  margin-top: 8rpx;
}
</style>
