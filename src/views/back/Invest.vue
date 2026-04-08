<template>
  <div style="padding: 10px">
    <el-row>
      <el-col :span="8">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>充值</span>
          </div>
          <el-form :model="form" :rules="rules" ref="form" label-position="right" label-width="80px">
            <el-form-item label="账户余额" prop="amount">
              <el-input v-model.number="form.amount" placeholder="请输入账户余额" autocomplete="off" disabled></el-input>
            </el-form-item>
            <el-form-item label="充值金额" prop="investAmount">
              <el-input v-model.number="form.investAmount" placeholder="请输入充值金额" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="">
              <el-button type="primary" @click="handleInvestSave">保存</el-button>
            </el-form-item>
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
      rules: {
        investAmount: [
          { required: true, message: '请输入充值金额', trigger: 'blur' }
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
    this.getUserInfo();
  },
  methods: {
    //初始化信息
    getUserInfo() {
      this.$http.get('/user/' + this.user.id).then(res => {
        if (res.code === 200) {
          this.form = res.data;
        } else {
          this.$message({
            type: "error",
            message: res.msg
          })
        }
      })
    },

    //充值
    handleInvestSave() {
      // 表单验证
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.form.amount = this.form.amount + this.form.investAmount
          this.$http.put("/user", this.form).then(res => {
            if (res.code === 200) {
              this.$message({
                type: "success",
                message: "充值成功！"
              })
            } else {
              this.$message({
                type: "error",
                message: res.msg
              })
            }
          })
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
  }
}
</script>

