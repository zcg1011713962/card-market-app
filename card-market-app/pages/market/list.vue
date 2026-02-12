<template>
  <view class="page">

    <view class="header">
      <text class="title">集换社市场</text>
      <button size="mini" @click="reload">刷新</button>
    </view>

    <view
      v-for="item in list"
      :key="item.id"
      class="card"
      @click="clickItem(item)"
    >
      <view class="info">
        <text class="name">{{ item.name }}</text>
        <text class="price">￥{{ item.price }}</text>
      </view>
    </view>

    <view v-if="list.length === 0" class="empty">
      <text>暂无商品</text>
    </view>

  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const list = ref([])

function loadList() {
  console.log('加载市场数据')

  list.value = [
    { id: 1, name: 'SSR·关羽', price: 199 },
    { id: 2, name: 'SR·张飞', price: 59 },
    { id: 3, name: 'R·士兵', price: 9.9 }
  ]
}

function reload() {
  uni.showToast({
    title: '刷新中',
    icon: 'none'
  })
  loadList()
}

function clickItem(item) {
  console.log('点击商品', item)
  uni.showToast({
    title: item.name,
    icon: 'none'
  })
}

onMounted(() => {
  loadList()
})
</script>

<style scoped>
.page {
  padding: 24rpx;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.title {
  font-size: 36rpx;
  font-weight: bold;
}

.card {
  background: #f8f8f8;
  padding: 24rpx;
  border-radius: 12rpx;
  margin-bottom: 16rpx;
}

.name {
  font-size: 30rpx;
}

.price {
  color: #e64340;
  margin-top: 8rpx;
}

.empty {
  text-align: center;
  color: #999;
  margin-top: 200rpx;
}
</style>
