<template>
  <div>
    <el-row>
      <el-col :span="9">
        <el-card>
          <div slot="header" class="clearfix">
            <span>密码修改</span>
          </div>
          <el-form ref="form" :model="form" label-width="80px" :rules="rules">
            <el-form-item label="原密码" prop="oldpwd">
              <el-input v-model="form.oldpwd" show-password placeholder="请输入原始密码"></el-input>
            </el-form-item>
            <el-form-item label="新密码" prop="password">
              <el-input v-model="form.password" show-password placeholder="请输入新密码"></el-input>
            </el-form-item>
            <el-form-item label="确认密码" prop="repetpwd">
              <el-input v-model="form.repetpwd" show-password placeholder="请输入确认密码"></el-input>
            </el-form-item>
            <el-form-item label="">
              <el-button type="primary" @click="changePsss">保存</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: "Password",
  data() {
    return {
      form: {},
      rules: {
        oldpwd: [
          { required: true, message: '请输入密码', trigger: 'blur' },
        ],
        password: [
          { required: true, message: '请输入新密码', trigger: 'blur' },
        ],
        repetpwd: [
          { required: true, message: '请输入确认新密码', trigger: 'blur' },
        ],
      },
    }
  },
  computed: {
    user() {
      return this.$store.state.user
    }
  },
  methods: {
    changePsss() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          if (this.form.password != this.form.repetpwd) {
            this.$message.error('2次输入新密码必须一致')
            return
          }
          let user = JSON.parse(localStorage.getItem("user"))
          if (this.form.oldpwd != user.password) {
            this.$message.error('原始密码错误')
            return
          }
          this.form.id = user.id
          let url
          if (user.role === 0) {
            url = '/admin'
          } else {
            url = '/employee'
          }
          this.$http.put(url, this.form).then(res => {
            if (res.code === 200) {
              this.$message.success('密码修改成功，重新登录生效')
              this.$store.commit('LOGOUT')
              this.$router.push('/login');
            } else {
              this.$message.error(res.msg)
            }
          })
        }
      })
    }
  }
}
</script>

<style scoped>
</style>
