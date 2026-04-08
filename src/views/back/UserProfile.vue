<template>
  <div style="padding: 10px">
    <el-row>
      <el-col :span="12">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>个人信息</span>
          </div>
          <el-form :model="form" :rules="rules" ref="form" label-position="right" label-width="80px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="账号" prop="username">
                  <el-input v-model="form.username" placeholder="请输入账号" autocomplete="off" disabled></el-input>
                </el-form-item>
                <el-form-item label="姓名" prop="nickname">
                  <el-input v-model="form.nickname" placeholder="请输入姓名" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="证件" prop="card">
                  <el-input v-model="form.card" placeholder="请输入身份证号" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="性别" prop="sex">
                  <el-radio v-model="form.sex" :label="0">男</el-radio>
                  <el-radio v-model="form.sex" :label="1">女</el-radio>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="生日" prop="birthday">
                  <el-date-picker v-model="form.birthday" type="date" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="请选择生日" style="width:100%" autocomplete="off">
                  </el-date-picker>
                </el-form-item>
                <el-form-item label="电话" prop="telephone">
                  <el-input v-model="form.telephone" placeholder="请输入电话" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="邮箱" prop="email">
                  <el-input v-model="form.email" placeholder="请输入邮箱" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="余额" prop="amount">
                  <el-input v-model="form.amount" placeholder="请输入余额" autocomplete="off" disabled></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="地址" prop="address">
                  <el-input type="textarea" v-model="form.address" placeholder="请输入地址" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="">
                  <el-button type="primary" @click="handleSave">保存</el-button>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-card>
      </el-col>

    </el-row>
  </div>

</template>

<script>
export default {
  name: "UserProfile",
  data() {
    return {
      form: {},
      clazzList: [],
      rules: {
        username: [
          { required: true, message: '请输入账号', trigger: 'blur' }
        ],
        nickname: [
          { required: true, message: '请输入姓名', trigger: 'blur' }
        ],
        card: [
          { required: true, message: '请输入身份证号', trigger: 'blur' }
        ],
        sex: [
          { required: true, message: '请选择性别', trigger: 'blur' }
        ],
        birthday: [
          { required: true, message: '请选择生日', trigger: 'blur' }
        ],
        telephone: [
          { required: true, message: '请输入电话', trigger: 'blur' }
        ],
        email: [
          { required: true, message: '请输入邮箱', trigger: 'blur' }
        ],
        amount: [
          { required: true, message: '请输入余额', trigger: 'blur' }
        ],
        address: [
          { required: true, message: '请输入地址', trigger: 'blur' }
        ],
      }
    }
  },
  computed: {
    user() {
      return this.$store.state.user
    }
  },
  created() {
    this.getById();
  },
  methods: {
    //初始化信息
    getById() {
      this.$http.get('/user/' + this.user.id).then(res => {
        if (res.code === 200) {
          this.form = res.data;
          this.getClazeByGrade();
        } else {
          this.$message({
            type: "error",
            message: res.msg
          })
        }
      })
    },


    //更新个人信息
    update() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.$http.put("/user", this.form).then(res => {
            console.log(res)
            if (res.code === 200) {
              this.$message({
                type: "success",
                message: "更新成功"
              })
              this.user.nickname = this.form.nickname
              localStorage.setItem("user", JSON.stringify(this.user))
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

