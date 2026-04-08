<template>
  <div class="app-wrapper">
    <Header></Header>
    <div class="login-wrapper">
      <div class="login-box">
        <div class="login-title">陪诊师入驻</div>
        <el-form ref="form" :model="form" :rules="rules" label-position="top" label-width="0px" class="login-content">
          <el-row :gutter="50">
            <el-col :span="12">
              <el-form-item label="账号" prop="username">
                <el-input prefix-icon="el-icon-user-solid" type="text" v-model="form.username" placeholder="请输入账号" autocomplete="off" clearable></el-input>
              </el-form-item>
              <el-form-item label="姓名" prop="nickname">
                <el-input prefix-icon="el-icon-user-solid" type="text" v-model="form.nickname" placeholder="请输入姓名" autocomplete="off" clearable></el-input>
              </el-form-item>
              <el-form-item label="密码" prop="password">
                <el-input prefix-icon="el-icon-lock" type="password" v-model="form.password" show-password placeholder="请输入登录密码" autocomplete="new-password" clearable></el-input>
              </el-form-item>
              <el-form-item label="确认密码" prop="repeatPwd">
                <el-input prefix-icon="el-icon-lock" type="password" v-model="form.repeatPwd" show-password placeholder="请输入确认密码" autocomplete="new-password" clearable></el-input>
              </el-form-item>
              <el-form-item label="学历" prop="edu">
                <el-select v-model="form.edu" placeholder="请选择学历" clearable>
                  <el-option key="0" label="大专" :value="0"></el-option>
                  <el-option key="1" label="本科" :value="1"></el-option>
                  <el-option key="2" label="硕士" :value="2"></el-option>
                  <el-option key="3" label="博士" :value="3"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="照片" prop="avatar">
                <el-upload class="avatar-uploader" action="/api/files/upload/1" :show-file-list="false" :on-success="handleUploadAvatarSuccess" :before-upload="beforeUploadLogo">
                  <img v-if="form.avatar" :src="form.avatar" class="avatar">
                  <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                </el-upload>
              </el-form-item>
              <el-form-item label="证书" prop="cert">
                <el-upload class="avatar-uploader" action="/api/files/upload/2" :show-file-list="false" :on-success="handleUploadCertSuccess" :before-upload="beforeUpload">
                  <img v-if="form.cert" :src="form.cert" class="license">
                  <i v-else class="el-icon-plus cert-uploader-icon"></i>
                </el-upload>
              </el-form-item>
              <el-form-item label="工龄" prop="workingYears">
                <el-select v-model="form.workingYears" placeholder="请选择工龄" clearable>
                  <el-option key="0" label="1-3年" :value="0"></el-option>
                  <el-option key="1" label="3-5年" :value="1"></el-option>
                  <el-option key="2" label="5-10年" :value="2"></el-option>
                  <el-option key="3" label="10年以上" :value="3"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-form-item>
            <div class="login-btn">
              <el-button type="primary" @click="handleRegister">点击注册</el-button>
              <el-button type="info" @click="handleLogin">前往登录</el-button>
            </div>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>

</template>

<script>
import Header from "@/layout/front/Header";
export default {
  name: "DesignerRegister",
  components: {
    Header
  },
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
      form: {},
      rules: {
        username: [
          { required: true, message: '请输入账号', trigger: 'blur' },
        ],
        nickname: [
          { required: true, message: '请输入姓名', trigger: 'blur' },
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
        ],
        repeatPwd: [
          { required: true, message: '请输入确认密码', trigger: 'blur' },
          { validator: repeatPwd, trigger: 'blur' }
        ],
        edu: [
          { required: true, message: '请选择学历', trigger: 'blur' },
        ],
        avatar: [
          { required: true, message: '请上传照片', trigger: 'blur' },
        ],
        cert: [
          { required: true, message: '请上传证书', trigger: 'blur' },
        ],
        workingYears: [
          { required: true, message: '请选择工龄', trigger: 'blur' },
        ],
      },
    }
  },
  mounted() {
  },
  methods: {
    handleRegister() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.$http.post("/employee", this.form).then(res => {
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
    },

    handleLogin() {
      this.$router.push("/login")
    },

    //Logo图片上传回调
    handleUploadAvatarSuccess(res, file) {
      this.$set(this.form, "avatar", res.data.filePath)
      this.$message.success("上传成功")
    },

    //照片上传前校验
    beforeUpload(file) {
      const isJPG = (file.type === 'image/jpeg' || file.type === 'image/png');
      const isLt5M = file.size / 1024 / 1024 < 5;
      if (!isJPG) {
        this.$message.error('上传头像图片只能是 JPG 格式!');
      }
      if (!isLt5M) {
        this.$message.error('上传头像图片大小不能超过 2MB!');
      }
      return isJPG && isLt5M;
    },

    //证书图片上传回调
    handleUploadCertSuccess(res, file) {
      this.$set(this.form, "cert", res.data.filePath)
      this.$message.success("上传成功")
    },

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
  padding-top: 40px;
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
  width: 33%;
  margin: 100px auto;
  padding: 0 40px;
  background: #fff;
  border-radius: 8px;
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
  line-height: 50px;
  text-align: center;
  font-size: 20px;
  font-weight: 700;
  border-bottom: 1px solid #eee;
  margin-bottom: 20px;
}

.login-btn {
  padding: 15px 0;
  text-align: center;
  border-top: 1px solid #eee;
}

.register {
  float: right;
  cursor: pointer;
  font-size: 12px;
  color: #409eff;
  display: block;
  height: 20px;
}

::v-deep .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.avatar-uploader .el-upload:hover {
  border-color: #409eff;
}
.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 105px;
  height: 105px;
  line-height: 105px;
  text-align: center;
}
.avatar {
  width: 105px;
  height: 105px;
  display: block;
}

.cert-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 130px;
  height: 105px;
  line-height: 105px;
  text-align: center;
}
.license {
  width: 130px;
  height: 105px;
  display: block;
}
</style>
