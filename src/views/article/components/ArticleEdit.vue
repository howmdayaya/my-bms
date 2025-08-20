<script setup>
  import { ref } from 'vue'
  import ChannelSelect from './ChannelSelect.vue'
  import { Plus } from '@element-plus/icons-vue'

  import { QuillEditor } from '@vueup/vue-quill'
  import '@vueup/vue-quill/dist/vue-quill.snow.css';


  const visibileDrawer = ref(false)

  // 图片上传
  const imageUrl = ref('')
  const onSelectFile = (uploadFile) => {
    // console.log(uploadFile)
    imageUrl.value = URL.createObjectURL(uploadFile.raw) // 本地预览
  }

  // 默认数据
  const defaultForm = ref({
    title: '', // 文章标题
    cate_id: '', // 文章分类
    cover_img: '', // 文章封面
    content: '', // 文章内容
    state: ''
  })

  // 准备数据
  const formModel = ref({
    ...defaultForm.value
  })


  // 组件对外暴露 open 方法，基于 open 传来的参数，区分添加还是编辑
  // open({}) => 表单无数据 添加
  // open({ id: 1 }) => 表单有数据 编辑
  const open = (row) => {
    visibileDrawer.value = true

    if (row.id) {
      // 编辑

    } else {
      // 添加
      formModel.value = { ...defaultForm.value }
    }
  }


  // defineExpose 暴露 open 方法
  defineExpose({
    open
  })
</script>
<template>
  <el-drawer v-model="visibileDrawer" title="添加文章" direction="rtl" size="50%">
    <!-- 发布表单 -->
    <el-form :model="formModel" ref="formRef" label-width="100px">
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="formModel.title" placeholder="请输入文章标题"></el-input>
      </el-form-item>
      <el-form-item label="文章分类" prop="cate_id">
        <channel-select v-model="formModel.cate_id" width="100%"></channel-select>
      </el-form-item>
      <el-form-item label="文章封面" prop="cover_img">
        <!-- 关闭elementPlus自动上传, 本地预览, 点发布按钮一同上传 -->
        <el-upload class="avatar-uploader" :auto-upload="false" :show-file-list="false" :on-change="onSelectFile">
          <img v-if="imageUrl" :src="imageUrl" class="avatar" />
          <el-icon v-else class="avatar-uploader-icon">
            <Plus class="icon" />
          </el-icon>
        </el-upload>
      </el-form-item>
      <el-form-item label="文章内容" prop="content">
        <div class="editor">
          <quill-editor v-model="formModel.content" content-type="html" theme="snow" />
        </div>
      </el-form-item>
      <el-form-item>
        <el-button type="primary">发布</el-button>
        <el-button type="info">重置</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>

<style lang="scss" scoped>

  .avatar-uploader {
    .avatar {
      width: 100%;
      height: 100%;
      display: block;
    }

    :deep(.el-upload) {
      cursor: pointer;
      position: relative;
      overflow: hidden;
      border: 1px dashed #a5a7ac;
      border-radius: 6px;
      width: 178px;
      height: 178px;
      &:hover {
        border-color: #98c5f1;
      }
    }

    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 178px;
      height: 178px;
      text-align: center;
      .icon {
        font-size: 24px;
        transform: rotate(0deg);
        transition: all 0.3s ease-in-out;
      }
      &:hover {
        .icon {
          color: #98c5f1;
          transform: rotate(180deg);
        }
      }
    }
  }
  .editor {
    width: 100%;
    :deep(.ql-editor) {
      min-height: 200px;
    }
  }


</style>