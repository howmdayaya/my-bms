<script setup>
  import {
    Management,
    Promotion,
    UserFilled,
    User,
    Crop,
    EditPen,
    SwitchButton,
    CaretBottom
  } from '@element-plus/icons-vue'
  import avatar from '@/assets/default.png'
  import { useUserStore } from '@/stores/modules/user'
  import { onMounted } from 'vue'
  import router from '@/router'

  const userStore = useUserStore()
  onMounted(() => {
    userStore.getUser()
  })

  const handleCommand = async (key) => {
    if (key === 'logout') {
      // 确认退出?
      await ElMessageBox.confirm('确定退出登录吗？', '提示', {
        type: 'warning',
        confirmButtonText: '确定',
        cancelButtonText: '取消',
      })

      //退出
      // 清除本地数据（token + 用户信息）
      userStore.removeToken()
      userStore.setUser({})
      // 跳转登录页
      router.push('/login')
    } else {
      //跳转
      router.push(`/user/${key}`)

    }
  }
</script>
<template>
  <!-- 
    el-menu 整个菜单组件
    :default-active="$route.path" 默认激活的路由
    router 路由选项开启 开启后会自动监听路由变化 配合index指定路径跳转
    text-color="#fff" 文本颜色
    background-color="#232323" 背景颜色
    active-text-color="#ffd04b" 激活文本颜色
  -->
  <el-container class="layout-container">
    <el-aside width="200px">
      <div class="el-aside__logo"></div>
      <el-menu active-text-color="#ffd04b" background-color="#232323" :default-active="$route.path" text-color="#fff"
        router>
        <el-menu-item index="/article/channel">
          <el-icon>
            <Management />
          </el-icon>
          <span>文章分类</span>
        </el-menu-item>
        <el-menu-item index="/article/manage">
          <el-icon>
            <Promotion />
          </el-icon>
          <span>文章管理</span>
        </el-menu-item>
        <el-sub-menu index="/user">
          <!-- 多级菜单 -->
          <template #title>
            <el-icon>
              <UserFilled />
            </el-icon>
            <span>个人中心</span>
          </template>
          <!-- 二级菜单 -->
          <el-menu-item index="/user/profile">
            <el-icon>
              <User />
            </el-icon>
            <span>基本资料</span>
          </el-menu-item>
          <el-menu-item index="/user/avatar">
            <el-icon>
              <Crop />
            </el-icon>
            <span>更换头像</span>
          </el-menu-item>
          <el-menu-item index="/user/password">
            <el-icon>
              <EditPen />
            </el-icon>
            <span>修改密码</span>
          </el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header>
        <div><strong>{{ userStore.user.nickname || userStore.user.username }}</strong></div>
        <el-dropdown placement="bottom-end" @command="handleCommand">
          <!--  -->
          <span class="el-dropdown_box">
            <el-avatar :src="userStore.user.user_pic || avatar"></el-avatar>
            <el-icon>
              <CaretBottom />
            </el-icon>
          </span>
          <!-- 下拉菜单 -->
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile" :icon="User">
                基本资料
              </el-dropdown-item>
              <el-dropdown-item command="avatar" :icon="Crop">
                更换头像
              </el-dropdown-item>
              <el-dropdown-item command="password" :icon="EditPen">
                重置密码
              </el-dropdown-item>
              <el-dropdown-item command="logout" :icon="SwitchButton">
                退出登录
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-header>
      <el-main>
        <router-view></router-view>
      </el-main>
      <el-footer>mybms by lly</el-footer>
    </el-container>
  </el-container>
</template>

<style lang="scss" scoped>
  .layout-container {
    height: 100vh;
    background-color: #efefef;

    .el-aside {
      height: 100vh;
      background-color: #232323;
      padding: 0;

      &__logo {
        height: 120px;
        background: url('@/assets/default.png') no-repeat center / 250px;
      }

      .el-menu {
        border-right: none; // 清除右侧边框
      }
    }

    .el-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #fff;

      .el-dropdown_box {
        display: flex;
        align-items: center;

        .el-icon {
          color: #999;
          margin-right: 10px;
        }

        &:active,
        &:focus {
          outline: none;
        }
      }
    }

    .el-footer {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      color: #666
    }
  }
</style>