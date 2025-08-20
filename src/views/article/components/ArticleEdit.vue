<script setup>
  import { ref } from 'vue'
  import ChannelSelect from './ChannelSelect.vue'
  import { Plus } from '@element-plus/icons-vue'
  import { QuillEditor } from '@vueup/vue-quill'
  import '@vueup/vue-quill/dist/vue-quill.snow.css';
  import { addArticleService,getArticleDetailService, editArticleService } from '@/api/article'
  import { baseURL } from '@/utils/request';
  import axios from 'axios'
import { ElMessage } from 'element-plus';

  
  const visibileDrawer = ref(false)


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

  const formRef = ref()

// 添加表单验证规则
const rules = ref({
  title: [
    { required: true, message: '请输入文章标题', trigger: 'change' }
  ],
  cate_id: [
    { required: true, message: '请选择文章分类', trigger: 'change' }
  ],
  cover_img: [
    { required: true, message: '请上传文章封面', trigger: 'change' }
  ]
})

  // 图片上传
  const imageUrl = ref('')
  const onSelectFile = (uploadFile) => {
    // console.log(uploadFile)
    imageUrl.value = URL.createObjectURL(uploadFile.raw) // 本地预览
    // 赋值
    formModel.value.cover_img = uploadFile.raw
  }

  // 文章发布
  const emit = defineEmits(['success'])
  const onAdd = async (state) => {
    // 校验表单
    const valid = await formRef.value.validate()
    if (!valid) return

    formModel.value.state = state
    // 当前接口需要 formData 对象
    const formData = new FormData()
    for(let key in formModel.value) {
      formData.append(key, formModel.value[key])
    }

    // 发请求
    if (formModel.value.id){
      // 编辑
      await editArticleService(formData)
      ElMessage.success('修改成功')
      visibileDrawer.value = false
      emit('success', 'edit')

    } else {
      // 添加
      await addArticleService(formData)
      ElMessage.success('添加成功')
      // 重置表单
      formModel.value = { ...defaultForm.value }
      // 关闭抽屉
      visibileDrawer.value = false
      // 通知父组件刷新列表
      emit('success', 'add')

    }

  }


  // 组件对外暴露 open 方法，基于 open 传来的参数，区分添加还是编辑
  // open({}) => 表单无数据 添加
  // open({ id: 1 }) => 表单有数据 编辑
  const editorRef = ref()
  const open = async (row) => {
    visibileDrawer.value = true

    if (row.id) {
      // 编辑
      // 发请求
      const res = await getArticleDetailService(row.id)
      formModel.value = res.data.data
      // 注意 imageURL 是独立的 需单独设置
      imageUrl.value = baseURL + formModel.value.cover_img
      // 由于后台需要 file 对象格式，需要转换
      const file = await imageUrlToFileObject(imageUrl.value, formModel.value.cover_img)
      formModel.value.cover_img = file

    } else {
      // 添加
      formModel.value = { ...defaultForm.value }
      // 重置图片上传和富文本内容
      imageUrl.value = ''
      editorRef.value.setHTML('')
    }
  }

  const imageUrlToFileObject = async (imageUrl, filename) => {
    try {
      // 使用axios下载图片
      const response = await axios.get(imageUrl, { responseType: 'arraybuffer' })
      // 将下载的数据转换成 Blob 对象
      const blob = new Blob([response.data], {
        type: response.headers['content-type']
      })
      //创建 file 对象
      const file = new File([blob], filename, {
        type: response.headers['content-type']
      })
      return file
    } catch(err){
      console.error('error')
      return null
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
    <el-form :model="formModel" :rules="rules" ref="formRef" label-width="100px">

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
          <quill-editor v-model:content="formModel.content" ref="editorRef" content-type="html" theme="snow" />
        </div>
      </el-form-item>
      <el-form-item>
        <el-button @click="onAdd('已发布')" type="primary">发布</el-button>
        <el-button @click="onAdd('草稿')" type="info">草稿</el-button>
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