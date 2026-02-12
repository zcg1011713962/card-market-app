<template>
  <view class="page">
    <text>商品 ID：{{ id }}</text>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const id = ref('')

const pages = getCurrentPages()
const current = pages[pages.length - 1]
id.value = current.options.id
</script>
