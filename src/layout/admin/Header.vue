<template>
  <div class="header">
    <div class="logo" :class="!collapse ? '':'collapse'">
      <img src="@/assets/images/logo.png" />
      <h2 v-if="!collapse">陪诊陪护预约服务平台</h2>
    </div>
    <!-- 折叠按钮 -->
    <div class="collapse-btn" @click="collapseChage">
      <i v-if="!collapse" class="el-icon-s-fold"></i>
      <i v-else class="el-icon-s-unfold"></i>
    </div>
    <div class="header-right">
      <div class="header-user-con">
        <!-- 全屏显示 -->
        <div class="btn-fullscreen" @click="handleFullScreen">
          <el-tooltip effect="dark" :content="fullscreen?`取消全屏`:`全屏`" placement="bottom">
            <i class="el-icon-rank"></i>
          </el-tooltip>
        </div>
        <!-- 账号下拉菜单 -->
        <el-dropdown class="user-name" trigger="click" @command="handleCommand">
          <span class="el-dropdown-link">
            {{user.nickname}}
            <i class="el-icon-caret-bottom"></i>
          </span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item icon="el-icon-s-home" command="index">前台首页</el-dropdown-item>
            <el-dropdown-item icon="el-icon-edit" command="profile">个人信息</el-dropdown-item>
            <el-dropdown-item icon="el-icon-lock" command="password">修改密码</el-dropdown-item>
            <el-dropdown-item icon="el-icon-switch-button" command="logout">退出系统</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      fullscreen: false,
      name: 'linxin',
      message: 2
    };
  },
  computed: {
    user() {
      return this.$store.state.user
    },
    collapse() {
      return this.$store.state.collapse
    }
  },
  methods: {
    // 侧边栏折叠
    collapseChage() {
      this.$store.commit('SET_COLLAPSE')
    },
    // 全屏事件
    handleFullScreen() {
      let element = document.documentElement;
      if (this.fullscreen) {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        } else if (document.webkitCancelFullScreen) {
          document.webkitCancelFullScreen();
        } else if (document.mozCancelFullScreen) {
          document.mozCancelFullScreen();
        } else if (document.msExitFullscreen) {
          document.msExitFullscreen();
        }
      } else {
        if (element.requestFullscreen) {
          element.requestFullscreen();
        } else if (element.webkitRequestFullScreen) {
          element.webkitRequestFullScreen();
        } else if (element.mozRequestFullScreen) {
          element.mozRequestFullScreen();
        } else if (element.msRequestFullscreen) {
          // IE11
          element.msRequestFullscreen();
        }
      }
      this.fullscreen = !this.fullscreen;
    },
    //处理下拉菜单
    handleCommand(command) {
      if (command == 'index') {
        this.$router.push('/')
      } else if (command == 'profile') {
        if (this.user.role == 0) {
          this.$router.push('/admin/profile');
        } else if (this.user.role == 1) {
          this.$router.push('/admin/employee/profile');
        }
      } else if (command == 'password') {
        this.$router.push('/admin/password');
      } else if (command == 'logout') {
        this.$store.commit('LOGOUT')
        this.$router.push('/');
      }
    }
  }
};
</script>
<style scoped>
.header {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 70px;
  border-bottom: solid 1px #e6e6e6;
  box-shadow: 0 5px 10px #ddd;
}
.collapse-btn {
  float: left;
  padding: 0 21px;
  cursor: pointer;
  line-height: 70px;
}
.header .logo {
  float: left;
  width: 250px;
  height: 70px;
  line-height: 70px;
  text-align: center;
  border-right: solid 1px #e6e6e6;
}

.collapse {
  width: 64px !important;
}

.collapse img {
  margin-right: 0 !important;
}

.header .logo h2 {
  display: inline-block;
  font-size: 18px;
}

.header .logo img {
  width: 30px;
  height: 30px;
  vertical-align: middle;
  margin-right: 4px;
  margin-top: -4px;
}

.header-right {
  float: right;
  padding-right: 20px;
}
.header-user-con {
  display: flex;
  height: 70px;
  align-items: center;
}
.btn-fullscreen {
  transform: rotate(45deg);
  margin-right: 5px;
}
.btn-bell,
.btn-fullscreen {
  position: relative;
  text-align: center;
  border-radius: 15px;
  cursor: pointer;
}

.user-name {
  margin-left: 30px;
}

.el-dropdown-link {
  cursor: pointer;
}
.el-dropdown-menu__item {
  text-align: center;
}
</style>
