<script setup>
import { ref } from 'vue'
const visibileDrawer = ref(false)

// 组件对外暴露 open 方法，基于 open 传来的参数，区分添加还是编辑
  // open({}) => 表单无数据 添加
  // open({ id: 1 }) => 表单有数据 编辑
  const open = (row) => {
    visibileDrawer.value = true
    formModel.value = { ...row } // 添加 重置表单内容, 编辑 填充表单内容
  }

  // defineExpose 暴露 open 方法
  defineExpose({
    open
  })
</script>
<template>
  <el-drawer v-model="visibileDrawer" title="添加文章" direction="rtl" size="50%">
    <span>哈哈</span>
   </el-drawer>
</template>