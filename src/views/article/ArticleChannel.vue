<script setup>
  import { delArticleChannelService, getArticleChannelService } from '@/api/article'
  import { ref } from 'vue'
  import { Edit, Delete } from '@element-plus/icons-vue'
  import ChannelRdit from './components/ChannelRdit.vue'

  const channelList = ref([])
  const isLoading = ref(false)
  const dialog = ref()

  const getChannelList = async () => {
    isLoading.value = true
    const res = await getArticleChannelService()
    isLoading.value = false
    // console.log(res)
    channelList.value = res.data.data
  }
  getChannelList()


  const onEditChannel = (row, $index) => {
    // console.log(row, $index)
    dialog.value.open(row)
  }
  const onDelChannel = async (row, $index) => {
    // 确认删除
    await ElMessageBox.confirm('确认删除吗？', '提示', {
      type: 'warning',
      confirmButtonText: '确定',
      cancelButtonText: '取消'
    })

    // 发送删除请求
    const res = await delArticleChannelService(row.id)
    if (res.data.code === 0) {
      ElMessage.success('删除成功')
    } else {
      ElMessage.error('删除失败')
    }
    getChannelList()
  }

  const onAddChannel = () => {
    dialog.value.open({})
  }

  const onSuccess = () => {
    getChannelList()
  }

</script>

<template>
  <page-container title="文章分类">
    <template #extra>
      <el-button @click="onAddChannel">添加分类</el-button>
    </template>
    <el-table v-loading="isLoading" :data="channelList" style="width:100%">
      <el-table-column type="index" label="序号" width="100"></el-table-column>
      <el-table-column prop="cate_name" label="分类名称"></el-table-column>
      <el-table-column prop="cate_alias" label="分类别名"></el-table-column>
      <el-table-column label="操作" width="150">
        <!-- row 就是 channelList 的每一项 ， $index 是下标-->
        <template #default="{ row, $index }">
          <el-button circle plain type="primary" @click="onEditChannel(row, $index)" :icon="Edit"></el-button>
          <el-button circle plain type="danger" @click="onDelChannel(row, $index)" :icon="Delete"></el-button>
        </template>
      </el-table-column>
      <template #empty>
        <el-empty description="暂无数据"></el-empty>
      </template>
    </el-table>
    <channel-rdit ref="dialog" @success="onSuccess"></channel-rdit>
  </page-container>
</template>

<style lang="scss" scoped></style>