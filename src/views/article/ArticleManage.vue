<script setup>
  import { ref } from 'vue'
  import { Edit, Delete } from '@element-plus/icons-vue'
  import ChannelSelect from './components/ChannelSelect.vue'
  import { getArticleListService } from '@/api/article'
  import { formatDate } from '@/utils/format'
  import ArticleEdit from './components/ArticleEdit.vue'


  const loading = ref(false)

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
    loading.value = true

    const res = await getArticleListService(params.value)
    articleList.value = res.data.data
    total.value = res.data.total

    loading.value = false
  }
  getArticleList()

  const articleEditRef = ref()
  // 添加文章
  const onAddArticle = () => {
    articleEditRef.value.open({})
  }

  // 编辑文章
  const onEditArticle = (row) => {
    articleEditRef.value.open(row)

  }
  // 删除文章
  const onDelArticle = (row) => {
    console.log(row)
  }

  // 分页逻辑
  const handleSizeChange = (size) => {
    // console.log('当前每页条数',val)
    // 每页条数改变时，重置当前页码为1
    params.value.pagenum = 1
    params.value.pagesize = size
    // 基于最新的每页条数渲染
    getArticleList()
  }
  const handleCurrentChange = (page) => {
    // console.log('当前页码',val)
    // 更新当前页
    params.value.pagenum = page
    // 基于最新的当前页渲染
    getArticleList()
  }

  // 搜索逻辑
  const onSearch = () => {
    // 重置当前页码为1
    params.value.pagenum = 1
    // 基于最新的搜索条件渲染
    getArticleList()
  }
  // 重置逻辑
  const onReset = () => {
    // 重置搜索条件
    params.value = {
      pagenum: 1,
      cate_id: '',
      state: ''
    }
    // 基于最新的搜索条件渲染
    getArticleList()
  }

  // 添加或者编辑成功后，
  const onSuccess = (type) => {
    if (type === 'add') {
      // 添加 就渲染最后一页
      // （旧的总条数 + 新添加的那一条） 除以 每页条数 向上取整 就是最后一页
      params.value.pagenum = Math.ceil((total.value + 1) / params.value.pagesize)
      getArticleList()
    }else {
      //编辑 刷新当前页
      getArticleList()
    }

  }


</script>

<template>
  <page-container title="文章管理">
    <template #extra>
      <el-button type="primary" @click="onAddArticle">添加文章</el-button>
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
        <el-button @click="onSearch" type="primary">搜索</el-button>
        <el-button @click="onReset" type="default">重置</el-button>
      </el-form-item>
    </el-form>
    <!-- 表格 -->
    <el-table :data="articleList" :loading="loading" style="width:100%">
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

    <!-- 分页 -->
    <el-pagination v-model:current-page="params.pagenum" v-model:page-size="params.pagesize" :page-sizes="[2, 3, 5, 8]"
      :background="true" layout="jumper, total, sizes, prev, pager, next" :total="total" @size-change="handleSizeChange"
      @current-change="handleCurrentChange" style="margin-top: 20px; justify-content: flex-end;" />
  </page-container>

  <!-- 抽屉 -->
   <ArticleEdit ref="articleEditRef" @success="onSuccess"></ArticleEdit>
</template>

<style lang="scss" scoped></style>