<script setup>
import { getArticleChannelService } from '@/api/article';
import { ref, defineModel } from 'vue'

/* defineProps({
  modelValue: {
    type: [Number, String],
  }
})
const emit = defineEmits(['update:modelValue']) */
// 使用 defineModel 替代 defineProps 和 defineEmits
// 仅定义双向绑定的值（modelValue）
const modelValue = defineModel({ 
  type: [Number, String], // 类型校验
  default: '' // 默认值（可选）
})

// 其他属性通过普通 props 定义
const props = defineProps({
  width: { 
    type: String,
  }
})



const channelList = ref([])

const getChannelList = async () => {
  const res = await getArticleChannelService()
  channelList.value = res.data.data
}
getChannelList()


</script>
<template>
  <!-- <el-select :modelValue="modelValue" @update:modelValue="emit('update:modelValue', $event)" style="width: 200px;">
    <el-option v-for="channel in channelList" :label="channel.cate_name" :value="channel.id" :key="channel.id"></el-option>
  </el-select> -->
  <el-select v-model="modelValue" :style="{ width: props.width }">
    <el-option v-for="channel in channelList" :label="channel.cate_name" :value="channel.id" :key="channel.id"></el-option>
  </el-select>
</template>