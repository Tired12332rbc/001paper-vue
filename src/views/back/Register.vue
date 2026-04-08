<template>
  <div class="login-wrap">
    <div class="login-top">
      <h2><img src="@/assets/images/logo.png">预约陪诊管理系统</h2>
    </div>
    <div class="login-box">
      <div class="login-left">
        <img src="@/assets/images/login-bg.jpg">
      </div>
      <div class="login-right">
        <div class="login-title">用户注册</div>
        <el-form ref="form" :model="form" :rules="rules" label-width="0px" class="login-content">
          <el-form-item prop="username">
            <el-input prefix-icon="el-icon-user-solid" type="text" v-model="form.username" placeholder="请输入账号" autocomplete="off"></el-input>
          </el-form-item>
          <el-form-item prop="nickname">
            <el-input prefix-icon="el-icon-user-solid" type="text" v-model="form.nickname" placeholder="请输入姓名" autocomplete="off"></el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input prefix-icon="el-icon-lock" type="password" v-model="form.password" show-password placeholder="请输入密码" autocomplete="new-password"></el-input>
          </el-form-item>
          <el-form-item prop="repeatPwd">
            <el-input prefix-icon="el-icon-lock" type="password" v-model="form.repeatPwd" show-password placeholder="请输入确认密码" autocomplete="new-password"></el-input>
          </el-form-item>
          <el-form-item>
            <div class="login-btn">
              <el-button type="primary" @click="login">点击注册</el-button>
            </div>
            <router-link class="register" to="/login">已有账号？去登录</router-link>
          </el-form-item>
        </el-form>
      </div>

    </div>
  </div>

</template>

<script>

export default {
  name: "Register",
  data() {
    var repeatPwd = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请输入确认密码'));
      } else if (value !== this.form.password) {
        callback(new Error('两次输入密码不一致!'));
      } else {
        callback();
      }
    };
    return {
      fixStyle: '',
      form: {},
      rules: {
        username: [
          { required: true, message: '请输入账号', trigger: 'blur' },
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
        ],
        repeatPwd: [
          { validator: repeatPwd, trigger: 'blur' }
        ],
      },
    }
  },
  methods: {
    login() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.$http.post("/user", this.form).then(res => {
            if (res.code === 200) {
              this.$message({
                type: "success",
                message: "注册成功"
              })
              this.$router.push("/login")
            } else {
              this.$message({
                type: "error",
                message: res.msg
              })
            }
          })
        }
      })
    }
  }
}
</script>

<style scoped>
.login-wrap {
  position: relative;
  width: 100%;
  height: 100%;
  background: linear-gradient(to left, rgb(232 140 237), rgb(75 18 76));
}

.login-top {
  background: #fff;
}

.login-top h2 {
  height: 60px;
  margin-left: 20px;
  line-height: 60px;
  font-size: 20px;
}

.login-top h2 img {
  width: 30px;
  height: 30px;
  margin-right: 3px;
  vertical-align: middle;
  margin-top: -4px;
}

.login-box {
  overflow: hidden;
  width: 70%;
  margin: 70px auto;
  background: #fff;
  border-radius: 10px;
  height: 400px;
}

.login-left {
  float: left;
  width: 70%;
  height: 100%;
  border-right: 1px solid #eee;
  text-align: center;
}

.login-left img {
  width: 100%;
  height: 100%;
}
.login-right {
  width: 30%;
  min-height: 360px;
  max-width: 420px;
  background-color: #ffffff;
  box-sizing: border-box;
  padding: 30px 35px;
  float: right;
}

.login-title {
  width: 100%;
  line-height: 60px;
  text-align: center;
  font-size: 20px;
  font-weight: 700;
}

.login-content .el-form-item {
  margin-bottom: 20px;
}

.login-btn {
  text-align: center;
}
.login-btn button {
  width: 100%;
  margin-bottom: 10px;
}

.register {
  float: right;
  cursor: pointer;
  font-size: 12px;
  color: #409eff;
  display: block;
  height: 20px;
}
</style>
