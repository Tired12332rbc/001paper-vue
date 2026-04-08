<template>
  <div class="app-wrapper">
    <Header></Header>
    <div class="login-wrapper">
      <div class="login-box">
        <div class="login-left">
          <img src="@/assets/images/login-bg.jpg">
        </div>
        <div class="login-right">
          <div class="login-title">系统登录</div>
          <el-form ref="form" :model="form" :rules="rules" label-width="0px" class="login-content">
            <el-form-item prop="username">
              <el-input prefix-icon="el-icon-user-solid" type="text" v-model="form.username" placeholder="请输入账号" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item prop="password">
              <el-input prefix-icon="el-icon-lock" type="password" v-model="form.password" show-password placeholder="请输入密码" autocomplete="new-password"></el-input>
            </el-form-item>
            <el-form-item prop="role">
              <el-select v-model="form.role" placeholder="请选择身份" clearable>
                <el-option label="用户" :value="2"></el-option>
                <el-option label="陪诊师" :value="1"></el-option>
                <el-option label="管理员" :value="0"></el-option>
                <i class="el-icon-circle-check el-input__icon" slot="prefix"></i>
              </el-select>
            </el-form-item>
            <el-form-item prop="captcha">
              <el-input prefix-icon="el-icon-key" class="captcha" @keydown.enter.native="handleLogin" v-model="form.captcha" placeholder="请输入验证码">
                <template slot="append">
                  <img :src="url" @click="randomCode" class="login-code-img" />
                </template>
              </el-input>
            </el-form-item>
            <el-form-item>
              <div class="login-btn">
                <el-button type="primary" @click="handleLogin">点击登录</el-button>
              </div>
            </el-form-item>
            <el-form-item>
              <el-button type="info" @click="userRegister">用户注册</el-button>
              <el-button type="info" @click="employeeRegister" style="float:right">陪诊师注册</el-button>
            </el-form-item>
          </el-form>
        </div>

      </div>
    </div>
  </div>

</template>

<script>
import Header from "@/layout/front/Header";

export default {
  name: "Login",
  components: {
    Header
  },
  data() {
    return {
      form: {},
      rules: {
        username: [
          { required: true, message: '请输入账号', trigger: 'blur' },
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
        ],
        role: [
          { required: true, message: '请选择身份', trigger: 'blur' },
        ],
        captcha: [
          { required: true, message: '请输入验证码', trigger: 'blur' },
        ],
      },
      url: '',
    }
  },
  mounted() {
    this.randomCode();
  },
  methods: {
    randomCode() {
      this.$http.get("/captcha/4/100/28").then(res => {
        this.url = "data:image/png;base64," + res.data;
      })
    },
    //登录
    handleLogin() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.$http.post("/login", this.form).then(res => {
            if (res.code === 200) {
              this.$message({
                type: "success",
                message: "登录成功"
              })
              this.$store.commit('LOGIN', res.data)
              this.$router.push("/")
            } else {
              this.$message({
                type: "error",
                message: res.msg
              })
            }
          })
        }
      })
    },
    userRegister() {
      this.$router.push("/user/register")
    },
    employeeRegister() {
      this.$router.push("/employee/register")
    }
  }
}
</script>

<style lang="scss" scoped>
.app-wrapper {
  height: 100%;
}

.login-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  width: 90%;
  margin: 0 auto;
  padding-top: 80px;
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
  width: 35px;
  height: 35px;
  margin-right: 3px;
  vertical-align: middle;
  margin-top: -4px;
}

.login-box {
  overflow: hidden;
  width: 68%;
  margin: 80px auto;
  background: #fff;
  border-radius: 10px;
  height: 430px;
  border: solid 1px #e6e6e6;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.login-left {
  float: left;
  width: 70%;
  height: 100%;
  border-right: 1px solid #eee;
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
  padding: 40px 30px;
  float: right;
}

.login-title {
  width: 100%;
  line-height: 60px;
  text-align: center;
  font-size: 20px;
  font-weight: 700;
}

.login-btn {
  text-align: center;
}
.login-btn button {
  width: 100%;
}

.register {
  float: right;
  cursor: pointer;
  font-size: 12px;
  color: #409eff;
  display: block;
  height: 20px;
}
::v-deep .captcha .el-input-group__append {
  padding: 0;
  height: 28px;
  border: none;
}

::v-deep .captcha .el-input-group__append img {
  height: 26px;
}
</style>
