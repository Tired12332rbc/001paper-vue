<template>
  <div>
    <el-row>
      <el-col :span="15">
        <div class="box-card">
          <el-card>
            <div slot="header">
              <span>个人信息</span>
            </div>
            <el-form :model="form" :rules="rules" ref="form" label-position="right" label-width="80px">
              <el-row :gutter="20">
                <el-col :span="16">
                  <el-row>
                    <el-col :span="12">
                      <el-form-item label="账号" prop="username">
                        <el-input v-model="form.username" placeholder="请输入账号" autocomplete="off" disabled></el-input>
                      </el-form-item>
                      <el-form-item label="姓名" prop="nickname">
                        <el-input v-model="form.nickname" placeholder="请输入姓名" autocomplete="off"></el-input>
                      </el-form-item>
                      <el-form-item label="性别" prop="sex">
                        <el-radio v-model="form.sex" :label="0">男</el-radio>
                        <el-radio v-model="form.sex" :label="1">女</el-radio>
                      </el-form-item>
                      <el-form-item label="生日" prop="birthday">
                        <el-date-picker v-model="form.birthday" type="date" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="请选择生日" style="width:100%" autocomplete="off">
                        </el-date-picker>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="电话" prop="telephone">
                        <el-input v-model="form.telephone" placeholder="请输入电话" autocomplete="off"></el-input>
                      </el-form-item>
                      <el-form-item label="邮箱" prop="email">
                        <el-input v-model="form.email" placeholder="请输入邮箱" autocomplete="off"></el-input>
                      </el-form-item>
                      <el-form-item label="学历" prop="edu">
                        <el-select v-model="form.edu" placeholder="请选择学历" clearable>
                          <el-option key="0" label="大专" :value="0"></el-option>
                          <el-option key="1" label="本科" :value="1"></el-option>
                          <el-option key="2" label="硕士" :value="2"></el-option>
                          <el-option key="3" label="博士" :value="3"></el-option>
                        </el-select>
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
                    <el-col :span="24">
                      <el-form-item label="籍贯" prop="address">
                        <el-input v-model="form.address" placeholder="请输入籍贯" autocomplete="off"></el-input>
                      </el-form-item>
                      <el-form-item label="签名" prop="sign">
                        <el-input type="textarea" :autosize="{ minRows: 4, maxRows: 8}" v-model.lazy="form.sign" placeholder="请输入签名" autocomplete="off"></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="头像" prop="avatar">
                    <el-upload class="avatar-uploader" action="/api/files/upload/1" :show-file-list="false" :on-success="handleUploadAvatarSuccess" :before-upload="beforeUploadAvatar">
                      <img v-if="form.avatar" :src="form.avatar" class="avatar">
                      <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                    </el-upload>
                  </el-form-item>
                  <el-form-item label="证书" prop="cert">
                    <el-upload class="cert-uploader" action="/api/files/upload/2" :show-file-list="false" :on-success="handleUploadCertSuccess" :before-upload="beforeUploadCert">
                      <img v-if="form.cert" :src="form.cert" class="cert">
                      <i v-else class="el-icon-plus cert-uploader-icon"></i>
                    </el-upload>
                  </el-form-item>
                </el-col>
                <el-col :span="24">
                  <el-form-item label="经验" prop="resume">
                    <div id="div1"></div>
                  </el-form-item>
                  <el-form-item label="">
                    <el-button type="primary" @click="handleSave">保存</el-button>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </el-card>
        </div>

      </el-col>

    </el-row>
  </div>
</template>

<script>
import E from 'wangeditor'

export default {
  name: "EmployeeProfile",
  data() {
    return {
      form: {},
      rules: {
        username: [
          { required: true, message: '请输入账号', trigger: 'blur' }
        ],
        nickname: [
          { required: true, message: '请输入姓名', trigger: 'blur' }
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
        edu: [
          { required: true, message: '请选择学历', trigger: 'blur' }
        ],
        workingYears: [
          { required: true, message: '请选择工龄', trigger: 'blur' }
        ],
        address: [
          { required: true, message: '请输入籍贯', trigger: 'blur' }
        ],
        avatar: [
          { required: true, message: '请上传照片', trigger: 'blur' }
        ],
        cert: [
          { required: true, message: '请上传证书', trigger: 'blur' }
        ],
        sign: [
          { required: true, message: '请输入签名', trigger: 'blur' }
        ],
        resume: [
          { required: true, message: '请输入经验', trigger: 'blur' }
        ],
      },
      editor: null
    }
  },
  computed: {
    user() {
      return this.$store.state.user
    }
  },
  mounted() {
    this.getInfo();
  },

  methods: {
    //初始化信息
    getInfo() {
      if (!this.editor) {
        this.editor = new E('#div1')
        this.editor.config.excludeMenus = ['video']
        // 配置文件上传
        this.editor.config.uploadFileName = 'file'
        this.editor.config.uploadImgAccept = ['jpg', 'jpeg', 'png', 'gif']
        this.editor.config.uploadImgServer = "/api/files/upload/3";
        this.editor.config.uploadImgHooks = {
          // 图片上传并返回了结果，想要自己把图片插入到编辑器中
          customInsert: function (insertImgFn, result) {
            // result 即服务端返回的接口
            console.log('customInsert', result)
            // insertImgFn 可把图片插入到编辑器，传入图片 src ，执行函数即可
            insertImgFn(result.data.filePath)
          }
        }
        this.editor.create()
      }
      this.$http.get('/employee/' + this.user.id).then(res => {
        if (res.code === 200) {
          this.form = res.data;
          this.editor.txt.html(res.data.resume)
        } else {
          this.$message({
            type: "error",
            message: res.msg
          })
        }
      })
    },

    //保存更新
    handleSave() {
      //获取新闻内容
      const content = this.editor.txt.html()
      this.form.resume = content
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.$http.put("/employee", this.form).then(res => {
            console.log(res)
            if (res.code === 200) {
              this.$message({
                type: "success",
                message: "更新成功"
              })
              this.user.nickname = this.form.nickname
              this.$store.commit('SET_USER', this.user)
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

    //照片图片上传回调
    handleUploadAvatarSuccess(res, file) {
      this.$set(this.form, "avatar", res.data.filePath)
      this.$message.success("上传成功")
    },

    //照片图片上传前校验
    beforeUploadAvatar(file) {
      const isJPG = (file.type === 'image/jpeg' || file.type === 'image/png');
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isJPG) {
        this.$message.error('上传头像图片只能是 JPG 格式!');
      }
      if (!isLt2M) {
        this.$message.error('上传头像图片大小不能超过 2MB!');
      }
      return isJPG && isLt2M;
    },

    //证书图片上传回调
    handleUploadCertSuccess(res, file) {
      this.$set(this.form, "cert", res.data.filePath)
      this.$message.success("上传成功")
    },

    //证书图片上传前校验
    beforeUploadCert(file) {
      const isJPG = (file.type === 'image/jpeg' || file.type === 'image/png');
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isJPG) {
        this.$message.error('上传头像图片只能是 JPG 格式!');
      }
      if (!isLt2M) {
        this.$message.error('上传头像图片大小不能超过 2MB!');
      }
      return isJPG && isLt2M;
    },

  }
}
</script>

<style lang="scss" scoped>
::v-deep .avatar-uploader .el-upload {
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
  width: 140px;
  height: 140px;
  line-height: 140px;
  text-align: center;
}
.avatar {
  width: 140px;
  height: 140px;
  display: block;
}

::v-deep .cert-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.cert-uploader .el-upload:hover {
  border-color: #409eff;
}
.cert-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 150px;
  height: 140px;
  line-height: 140px;
  text-align: center;
}
.cert {
  width: 150px;
  height: 140px;
  display: block;
}
</style>