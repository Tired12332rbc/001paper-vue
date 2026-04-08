<template>
  <div class="header">
    <el-row type="flex" align="left" justify="space-between">
      <el-col :span="4">
        <div class="logo">
          <h3>
            <router-link to="/index">
              <img src="@/assets/images/logo.png" />陪诊陪护预约服务平台
            </router-link>
          </h3>
        </div>
      </el-col>
      <el-col :span="11">
        <ul class="nav">
          <li>
            <router-link to="/index"><i class="el-icon-s-home"></i> 首页</router-link>
          </li>
          <li>
            <router-link to="/hospital">医院信息</router-link>
          </li>
          <li>
            <router-link to="/employee">陪诊人员</router-link>
          </li>
          <li>
            <router-link to="/news">行业新闻</router-link>
          </li>
          <li>
            <router-link to="/notice">系统公告</router-link>
          </li>
          <li>
            <router-link to="/feedback">系统留言</router-link>
          </li>
        </ul>
      </el-col>
      <el-col :span="9">
        <ul class="nav-right">
          <li>
            <el-input placeholder="请输入医院或陪诊师" v-model="kd" clearable>
              <el-select v-model="type" slot="prepend" placeholder="类型" clearable>
                <el-option label="搜医院" :value="1"></el-option>
                <el-option label="搜陪诊" :value="2"></el-option>
              </el-select>
              <el-button slot="append" icon="el-icon-search" @click="handleSearch"></el-button>
            </el-input>
          </li>
          <li v-if="user.id">
            <el-dropdown @command="handleCommand">
              <span class="el-dropdown-link">
                <img :src="user.avatar ? user.avatar : require('@/assets/images/avatar.png')" />
                <i class="el-icon-arrow-down el-icon--right"></i>
              </span>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item command="admin" v-if="user.role != 2"><i class="el-icon-setting"> 后台中心</i></el-dropdown-item>
                <el-dropdown-item command="profile" v-if="user.role == 2"><i class="el-icon-edit"> 个人资料</i></el-dropdown-item>
                <el-dropdown-item command="password" v-if="user.role == 2"><i class="el-icon-lock"> 修改密码</i></el-dropdown-item>
                <el-dropdown-item command="logout"><i class="el-icon-switch-button"> 退出系统</i></el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </li>
          <template v-else>
            <li>
              <el-button plain @click="handleLogin">登录</el-button>
              <el-button type="info" @click="handleUserRegister">注册</el-button>
              <el-button type="primary" plain @click="handleEmployeeRegister">陪诊师</el-button>
            </li>
          </template>
        </ul>
      </el-col>
    </el-row>
  </div>

</template>

<script>
export default {
  name: "Header",
  data() {
    return {
      kd: '',
      type: ''
    }
  },
  computed: {
    user() {
      return this.$store.state.user
    },
  },
  methods: {

    //搜索
    handleSearch() {
      if (!this.type) {
        return this.$message({
          type: "error",
          message: '请选择搜索类型'
        })
      }
      if (this.type == 1) {
        this.$router.push({ path: '/hospital', query: { kd: this.kd } })
      } else {
        this.$router.push({ path: '/employee', query: { kd: this.kd } })
      }
    },

    handleLogin() {
      this.$router.push("/login")
    },

    handleUserRegister() {
      this.$router.push("/user/register")
    },

    handleEmployeeRegister() {
      this.$router.push("/employee/register")
    },
    //下拉
    handleCommand(command) {
      if (command == 'admin') {
        this.$router.push('/admin');
      } else if (command == 'profile') {
        this.$router.push('/user/profile');
      } else if (command == 'password') {
        this.$router.push('/user/password');
      } else {
        this.$store.commit('LOGOUT');
        this.$router.go(0);
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.header {
  font-size: 14px;
  position: fixed;
  width: 100%;
  left: 0;
  top: 0;
  z-index: 1500;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  background: #fff;
}
.logo img {
  width: 30px;
  height: 30px;
  vertical-align: middle;
  margin-top: -4px;
  margin-right: 2px;
}
.logo h3 {
  font-size: 18px;
  height: 60px;
  line-height: 60px;
  text-align: center;
}
.logo h2 a {
  display: block;
}

.nav {
  width: 100%;
  height: 60px;
}

.nav li {
  display: inline-block;
}

.nav li a {
  height: 60px;
  line-height: 60px;
  display: block;
  padding: 0 20px;
}

.nav-right {
  text-align: right;
  width: 100%;
  height: 60px;
  line-height: 60px;
}

.nav-right li {
  display: inline-block;
  margin-right: 15px;
}

.nav-right li a {
  height: 60px;
  line-height: 60px;
  padding: 0 10px;
}

.el-dropdown {
  cursor: pointer;
  color: #fff !important;
}

.el-dropdown img {
  width: 35px;
  height: 35px;
  display: inline-block;
  vertical-align: middle;
  border-radius: 50%;
  padding: 1px;
}

.el-menu-item i {
  color: #fff !important;
}

::v-deep .el-select .el-input {
  width: 85px;
}
::v-deep .input-with-select .el-input-group__prepend {
  background-color: #fff;
}
</style>
