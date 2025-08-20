<script setup>
  import { ref } from 'vue'
  import { Edit, Delete } from '@element-plus/icons-vue'
  import ChannelSelect from './components/ChannelSelect.vue'
  import { getArticleListService } from '@/api/article'
  import { formatDate } from '@/utils/format'

  // 文章列表 
  const articleList = ref([])
  // 文章列表总条数
  const total = ref(0)

  // 定义请求参数对象
  const params = ref({
    pagenum: 1,
    pagesize: 2,
    cate_id: '',
    state: ''
  })
    
  // 基于params参数 获取文章列表
  const getArticleList = async () => {
    const res = await getArticleListService(params.value)
    articleList.value = res.data.data
    total.value = res.data.total
  }
  getArticleList()


  // 编辑文章
  const onEditArticle = (row) => {
    console.log(row)
  }
  // 删除文章
  const onDelArticle = (row) => {
    console.log(row)
  }

</script>

<template>
  <page-container title="文章管理">
    <template #extra>
      <el-button>添加文章</el-button>
    </template>
    <!-- 表单 -->
    <el-form inline>
      <el-form-item label="文章分类">
        <channel-select v-model="params.cate_id"></channel-select>
      </el-form-item>
      <el-form-item label="发布状态">
        <el-select v-model="params.state" style="width: 200px;">
          <el-option label="已发布" value="已发布"></el-option>
          <el-option label="草稿" value="草稿"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary">搜索</el-button>
        <el-button type="default">重置</el-button>
      </el-form-item>
    </el-form>
    <!-- 表格 -->
    <el-table :data="articleList" style="width:100%">
      <el-table-column prop="title" label="文章标题">
        <template #default="{ row }">
          <el-link type="primary" :underfine="false">{{ row.title }}</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="cate_name" label="分类"></el-table-column>
      <el-table-column prop="pub_date" label="发布时间">
        <template #default="{ row }">
          {{ formatDate(row.pub_date) }}
        </template>
      </el-table-column>
      <el-table-column prop="state" label="状态"></el-table-column>
      <el-table-column label="操作">
        <template #default="{ row }">
          <el-button circle plain type="primary" :icon="Edit" @click="onEditArticle(row)"></el-button>

          <el-button circle plain type="danger" :icon="Delete" @click="onDelArticle(row)"></el-button>

        </template>
      </el-table-column>

    </el-table>
  </page-container>
</template>

<style lang="scss" scoped></style>