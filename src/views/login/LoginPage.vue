<script setup>
  import { User, Lock } from '@element-plus/icons-vue'
  import { ref, watch } from 'vue'

  import { userRegisterService, userLoginService } from '@/api/user'
  
  import { useUserStore } from '@/stores/modules/user'
  import { useRouter } from 'vue-router'


  const isRegister = ref(false)

  const form = ref()


  // 整个用于提交的form数据
  const formModel = ref({
    username: '',
    password: '',
    repassword: ''
  })

  // 整个表单的校验规则
  // required: true 表示必填项
  // min: 3 表示最小长度为3
  // max: 10 表示最大长度为10
  // message: 校验不通过的提示信息
  // trigger: 'blur' 表示失去焦点时校验 change 表示输入时校验
  // 正则表达式 pattern: \S 表示非空字符 
  // validator: (rule, value, callback) => {自定义校验规则}
  // （1）rule: 校验规则
  // （2）value: 校验值
  // （3）callback: 校验回调函数
  const rules = {
    username: [
      { required: true, message: '请输入用户名', trigger: 'blur' },
      { min: 1, max: 10, message: '用户名长度必须在1到10位之间', trigger: 'blur' },
      { pattern: /^\S{1,10}$/, message:'用户名长度必须在1到10位的非空字符', trigger: 'blur' }
    ],
    password: [
      { required: true, message: '请输入密码', trigger: 'blur' },
      { min: 6, max: 12, message: '密码长度必须在6到12位之间', trigger: 'blur' },
      { pattern: /^\S{6,15}$/, message:'密码长度必须在6到15位的非空字符', trigger: 'blur' }
    ],
    repassword: [
      { required: true, message: '请输入密码', trigger: 'blur' },
      { min: 6, max: 12, message: '密码长度必须在6到12位之间', trigger: 'blur' },
      { validator: (rule, value, callback) => {
        if (value !== formModel.value.password) {
          callback(new Error('两次输入密码不一致'))
        } else {
          callback() // 校验通过
        }
      }, trigger: 'blur' }

    ]
  }

const register = async () => {
  try {
    await form.value.validate()
    await userRegisterService(formModel.value)
    ElMessage.success('注册成功')
    isRegister.value = false 
  } catch (error) {
    ElMessage.error('注册失败：' + (error.message || '网络错误'))
    console.error('注册错误:', error)
  }
}
const userStore = useUserStore()
const router = useRouter()
const login = async () => {
  try {
    await form.value.validate()
    const res = await userLoginService(formModel.value)
    userStore.setToken(res.data.token)
    ElMessage.success('登录成功，欢迎-' + formModel.value.username)

    router.push('/')
  } catch (error) {
    ElMessage.error('登录失败：' + (error.message || '账号或密码错误'))
    console.error('登录错误:', error)
  }
}

// 切换时重置表单
watch(isRegister, () => {
  formModel.value = {
    username: '',
    password: '',
    repassword: ''
  }
})


</script>

<template>
  <!-- 
    登录/注册
    el-row: 表示一行，一行分24份
    el-col: 表示一列
     （1） :span="12"  表示占12份
     （2） :span="6"   表示占6份
     （3） :offset="3" 表示左偏移3份

    el-form: 表单
    el-form-item: 表单项,一行
    el-input: 输入框

    校验
    （1） el-form => :model="ruleForm"  绑定form数据
    （2） el-form => :rules="rules"     绑定rules规则
    （3） 表单元素 => v-model = 'ruleForm.xxx'  绑定form数据的字段
    （5） el-form-item => prop="xxx"      绑定rules规则的字段


  -->
  <el-row class="login-page">
    <el-col :span="12" class="bg"></el-col>
    <el-col :span="6" :offset="3" class="form">
      <!-- 注册面板 -->
      <el-form 
        :model="formModel" 
        :rules="rules" 
        ref="form" 
        size="large" 
        autocomplete="off" 
        v-if="isRegister"
      >
        <el-form-item>
          <h1>注册</h1>
        </el-form-item>
        <el-form-item prop="username">
          <el-input
           :prefix-icon="User"
            placeholder="请输入用户名"
            v-model="formModel.username"
          >
          </el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input
           :prefix-icon="Lock"
            type="password"
            placeholder="请输入密码"
            v-model="formModel.password"
          ></el-input>
        </el-form-item>
        <el-form-item prop="repassword">
          <el-input v-model="formModel.repassword" :prefix-icon="Lock" type="password" placeholder="请再次确认密码"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button @click="register" class="button" type="primary" auto-insert-space>注册</el-button>

        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" :underline="false" @click="isRegister = false">&lt; 返回</el-link>
        </el-form-item>
      </el-form>

      <!-- 登录面板 -->
      <el-form :model="formModel" :rules="rules" ref="form" size="large" autocompete="off" v-else>

        <el-form-item>
          <h1>登录</h1>
        </el-form-item>
        <el-form-item prop="username">
          <el-input v-model="formModel.username" :prefix-icon="User" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input v-model="formModel.password" :prefix-icon="Lock" type="password" placeholder="请输入密码"></el-input>
        </el-form-item>
        <el-form-item class="flex">
          <div class="flex">
            <el-checkbox>记住我</el-checkbox>
            <el-link type="primary" :underline="false">忘记密码?</el-link>
          </div>
        </el-form-item>
        <el-form-item>
          <el-button @click="login" class="button" type="primary" auto-insert-space>登录</el-button>
        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" :underline="false" @click="isRegister = true">注册 &gt;</el-link>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>
</template>

<style lang="scss" scoped>
  .login-page {
    height: 100vh;
    background-color: #fff;

    .bg {
      background: url('@/assets/xp.jpg') no-repeat center;
      background-size: cover;
      border-radius: 0 20px 20px 0;
    }

    .form {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      user-select: none;
    }

    form {
      width: 100%;
    }

    .flex {
      display: flex;
      width: 100%;
      justify-content: space-between;
      align-items: center;
    }

    button {
      width: 100%;
      color: #fff;
    }
  }
</style>
