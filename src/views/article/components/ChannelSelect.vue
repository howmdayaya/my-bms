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
const modelValue = defineModel({type:[Number,String]})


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
  <el-select v-model="modelValue" style="width: 200px;">
    <el-option v-for="channel in channelList" :label="channel.cate_name" :value="channel.id" :key="channel.id"></el-option>
  </el-select>
</template>