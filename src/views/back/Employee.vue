<template>
  <div>
    <!-- 搜索框 -->
    <div class="search-box">
      <el-form :inline="true" :model="query" @submit.native.prevent>
        <el-form-item>
          <el-input v-model="query.username" placeholder="请输入账号" @keydown.enter.native="handleSearch" clearable></el-input>
        </el-form-item>
        <el-form-item>
          <el-input v-model="query.nickname" placeholder="请输入姓名" @keydown.enter.native="handleSearch" clearable></el-input>
        </el-form-item>
        <el-form-item>
          <el-select v-model="query.checked" placeholder="请选择审核状态" clearable>
            <el-option key="0" label="待审核" :value="0"></el-option>
            <el-option key="1" label="已通过" :value="1"></el-option>
            <el-option key="2" label="已驳回" :value="2"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-select v-model="query.status" placeholder="请选择账号状态" clearable>
            <el-option key="0" label="启用" :value="0"></el-option>
            <el-option key="1" label="冻结" :value="1"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="el-icon-search" @click="handleSearch">搜索</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 数据展示 -->
    <div class="container">
      <div class="handle-box">
        <el-button type="primary" @click="handleAdd" icon="el-icon-circle-plus-outline">新增</el-button>
      </div>
      <el-table v-loading="loading" :data="tableData" border stripe class="table">
        <el-table-column v-if="false" prop="id" label="ID" sortable />
        <el-table-column prop="username" label="账号" />
        <el-table-column prop="nickname" label="姓名" />
        <el-table-column prop="email" label="性别">
          <template slot-scope="scope">
            <el-tag type="success">{{scope.row.sex === 0 ? "男" : "女"}}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="头像" align="center">
          <template slot-scope="scope">
            <el-image v-if="scope.row.avatar" class="table-td-thumb" :src="scope.row.avatar" :preview-src-list="[scope.row.avatar]"></el-image>
            <span v-else>--</span>
          </template>
        </el-table-column>
        <el-table-column label="证书" align="center">
          <template slot-scope="scope">
            <el-image v-if="scope.row.cert" class="table-td-thumb" :src="scope.row.cert" :preview-src-list="[scope.row.cert]"></el-image>
            <span v-else>--</span>
          </template>
        </el-table-column>
        <el-table-column prop="birthday" label="生日" width="100" />
        <el-table-column prop="telephone" label="电话" width="100" />
        <el-table-column prop="email" label="邮箱" width="100" />
        <el-table-column prop="edu" label="学历">
          <template slot-scope="scope">
            <el-tag type="info" v-if="scope.row.edu ==0">大专</el-tag>
            <el-tag type="parimary" v-else-if="scope.row.edu ==1">本科</el-tag>
            <el-tag type="success" v-else-if="scope.row.edu ==2">硕士</el-tag>
            <el-tag type="warning" v-else>博士</el-tag>
          </template>
        </el-table-column> <el-table-column prop="workingYears" label="工龄" width="100">
          <template slot-scope="scope">
            <template v-if="scope.row.workingYears == null">--</template>
            <el-tag type="info" v-else-if="scope.row.workingYears ==0">1-3年</el-tag>
            <el-tag type="parimary" v-else-if="scope.row.workingYears ==1">3-5年</el-tag>
            <el-tag type="success" v-else-if="scope.row.status ==2">5-10年</el-tag>
            <el-tag type="warning" v-else>10年以上</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="address" label="地址" />
        <el-table-column prop="orderNum" label="服务量" />
        <el-table-column prop="collectNum" label="收藏量" />
        <el-table-column prop="score" label="评分" />
        <el-table-column prop="checked" label="审核状态">
          <template slot-scope="scope">
            <el-tag type="info" v-if="scope.row.checked ==0">待审核</el-tag>
            <el-tag type="success" v-else-if="scope.row.checked ==1">已通过</el-tag>
            <el-tag type="warning" v-else-if="scope.row.checked ==2">已驳回</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="审核意见" width="150">
          <template slot-scope="scope">
            {{scope.row.remark ? scope.row.remark : '--'}}
          </template>
        </el-table-column>
        <el-table-column prop="status" label="账号状态">
          <template slot-scope="scope">
            <el-switch v-model="scope.row.status" active-color="#13ce66" inactive-color="#ff4949" :active-value="0" :inactive-value="1" @change="handleStatus($event,scope.row)">
            </el-switch>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="录入时间" width="150"></el-table-column>
        <el-table-column label="操作" width="110" fixed="right">
          <template slot-scope="scope">
            <el-dropdown size="mini" split-button>
              操作
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item icon="el-icon-edit" class="primary" @click.native="handleEdit(scope.row)">编辑</el-dropdown-item>
                <el-dropdown-item icon="el-icon-circle-check" class="warning" @click.native="handleCheck(scope.row)">审核</el-dropdown-item>
                <el-dropdown-item icon="el-icon-delete" class="danger" @click.native="handleDelete(scope.row)">删除</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页组件 -->
      <div class="page-box">
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page.sync="query.pageNum" :page-sizes="[10, 20, 50]" :page-size="query.pageSize" layout="total, sizes, prev, pager, next, jumper" :total="total">
        </el-pagination>
      </div>
    </div>

    <!-- 添加弹窗 -->
    <el-dialog :visible.sync="designerDialog.dialogVisible" width="55%">
      <span slot="title" class="el-dialog__title">
        <i class="el-icon-edit-outline"></i>
        {{designerDialog.dialogTitle}}
      </span>
      <el-form :model="designerDialog.form" :rules="designerDialog.rules" ref="designerForm" label-position="right" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="16">
            <el-row>
              <el-col :span="12">
                <el-form-item label="账号" prop="username">
                  <el-input v-model="designerDialog.form.username" placeholder="请输入账号" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="密码" prop="password">
                  <el-input type="password" v-model="designerDialog.form.password" placeholder="请输入密码" autocomplete="new-password"></el-input>
                </el-form-item>
                <el-form-item label="姓名" prop="nickname">
                  <el-input v-model="designerDialog.form.nickname" placeholder="请输入姓名" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="性别" prop="sex">
                  <el-radio v-model="designerDialog.form.sex" :label="0">男</el-radio>
                  <el-radio v-model="designerDialog.form.sex" :label="1">女</el-radio>
                </el-form-item>
                <el-form-item label="生日" prop="birthday">
                  <el-date-picker v-model="designerDialog.form.birthday" type="date" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="请选择生日" style="width:100%" autocomplete="off">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="电话" prop="telephone">
                  <el-input v-model="designerDialog.form.telephone" placeholder="请输入电话" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="邮箱" prop="email">
                  <el-input v-model="designerDialog.form.email" placeholder="请输入邮箱" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="学历" prop="edu">
                  <el-select v-model="designerDialog.form.edu" placeholder="请选择学历" clearable>
                    <el-option key="0" label="大专" :value="0"></el-option>
                    <el-option key="1" label="本科" :value="1"></el-option>
                    <el-option key="2" label="硕士" :value="2"></el-option>
                    <el-option key="3" label="博士" :value="3"></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="工龄" prop="workingYears">
                  <el-select v-model="designerDialog.form.workingYears" placeholder="请选择工龄" clearable>
                    <el-option key="0" label="1-3年" :value="0"></el-option>
                    <el-option key="1" label="3-5年" :value="1"></el-option>
                    <el-option key="2" label="5-10年" :value="2"></el-option>
                    <el-option key="3" label="10年以上" :value="3"></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="籍贯" prop="address">
                  <el-input v-model="designerDialog.form.address" placeholder="请输入籍贯" autocomplete="off"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="简介" prop="sign">
                  <el-input type="textarea" :autosize="{ minRows: 4, maxRows: 8}" v-model.lazy="designerDialog.form.sign" placeholder="请输入简介" autocomplete="off"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-col>
          <el-col :span="8">
            <el-form-item label="头像" prop="avatar">
              <el-upload class="avatar-uploader" action="/api/files/upload/1" :show-file-list="false" :on-success="handleUploadAvatarSuccess" :before-upload="beforeUploadAvatar">
                <img v-if="designerDialog.form.avatar" :src="designerDialog.form.avatar" class="avatar">
                <i v-else class="el-icon-plus avatar-uploader-icon"></i>
              </el-upload>
            </el-form-item>
            <el-form-item label="证书" prop="cert">
              <el-upload class="cert-uploader" action="/api/files/upload/2" :show-file-list="false" :on-success="handleUploadCertSuccess" :before-upload="beforeUploadCert">
                <img v-if="designerDialog.form.cert" :src="designerDialog.form.cert" class="cert">
                <i v-else class="el-icon-plus cert-uploader-icon"></i>
              </el-upload>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="经验" prop="resume">
              <div id="div1"></div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="designerDialog.dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSave">确 定</el-button>
      </span>
    </el-dialog>

    <!-- 审核 -->
    <el-dialog :visible.sync="checkDialog.dialogVisible" width="25%">
      <span slot="title" class="el-dialog__title">
        <i class="el-icon-edit-outline"></i>
        {{checkDialog.dialogTitle}}
      </span>
      <el-form :model="checkDialog.form" :rules="checkDialog.rules" ref="checkForm" label-position="right" label-width="80px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="审核" prop="checked">
              <el-radio v-model="checkDialog.form.checked" :label="1">通过</el-radio>
              <el-radio v-model="checkDialog.form.checked" :label="2">驳回</el-radio>
            </el-form-item>
            <el-form-item label="意见" prop="remark">
              <el-input type="textarea" :autosize="{ minRows: 6, maxRows: 8}" v-model.lazy="checkDialog.form.remark" placeholder="请输入审核意见" autocomplete="off"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="checkDialog.dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleCheckSave">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>

import E from 'wangeditor'

export default {
  name: 'Employee',
  components: {},
  data() {
    return {
      loading: true,
      query: {
        pageNum: 1,
        pageSize: 10
      },
      total: 0,
      tableData: [],
      editor: null,
      designerDialog: {
        form: {},
        dialogVisible: false,
        dialogTitle: '',
        //参数校验
        rules: {
          username: [
            { required: true, message: '请输入账号', trigger: 'blur' }
          ],
          password: [
            { required: true, message: '请输入密码', trigger: 'blur' }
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
            { required: true, message: '请输入学历', trigger: 'blur' }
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
            { required: true, message: '请输入介绍', trigger: 'blur' }
          ],
        },
      },
      checkDialog: {
        form: {},
        dialogVisible: false,
        dialogTitle: '',
        rules: {
          checked: [
            { required: true, message: '请选择审核状态', trigger: 'blur' }
          ],
          remark: [
            { required: true, message: '请选择审核意见', trigger: 'blur' }
          ],
        }
      },
    }
  },
  computed: {
    user() {
      return this.$store.state.user
    }
  },
  mounted() {
    this.load();
  },
  methods: {
    //加载数据
    load() {
      this.loading = true
      this.$http.get("/employee", { params: this.query }).then(res => {
        this.loading = false
        this.tableData = res.data.records
        this.total = res.data.total
      })
    },

    //搜索按钮
    handleSearch() {
      this.$set(this.query, 'pageNum', 1);
      this.load();
    },

    //添加按钮事件
    handleAdd() {
      this.designerDialog.form = {}
      this.designerDialog.dialogTitle = "陪诊师添加"
      this.designerDialog.dialogVisible = true
      this.$nextTick(() => {
        //清除提示
        this.$refs.designerForm.clearValidate();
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
        this.editor.txt.html("")
      })
    },

    //编辑按钮事件
    handleEdit(row) {
      this.designerDialog.form = row;
      this.designerDialog.dialogTitle = "陪诊师编辑"
      this.designerDialog.dialogVisible = true;
      this.$nextTick(() => {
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
        this.editor.txt.html(row.resume)
      })
    },

    //保存按钮事件
    handleSave() {
      //获取新闻内容
      const content = this.editor.txt.html()
      this.designerDialog.form.resume = content
      this.$refs.designerForm.validate((valid) => {
        if (valid) {
          if (this.designerDialog.form.id) {
            this.$http.put("/employee", this.designerDialog.form).then(res => {
              console.log(res)
              if (res.code === 200) {
                this.$message({
                  type: "success",
                  message: res.msg
                })
                this.load()
                this.designerDialog.dialogVisible = false
              } else {
                this.$message({
                  type: "error",
                  message: res.msg
                })
              }
            })
          } else {
            this.$http.post("/employee", this.designerDialog.form).then(res => {
              console.log(res)
              if (res.code === 200) {
                this.$message({
                  type: "success",
                  message: res.msg
                })
                this.load()
                this.designerDialog.dialogVisible = false
              } else {
                this.$message({
                  type: "error",
                  message: res.msg
                })
              }
            })
          }
        } else {
          return false;
        }
      });
    },

    //点击审核按钮
    handleCheck(row) {
      this.checkDialog.dialogTitle = '审核'
      this.checkDialog.form = { 'id': row.id }
      this.checkDialog.dialogVisible = true
      this.$nextTick(() => {
        //清除提示
        this.$refs['checkForm'].clearValidate();
      })
    },

    //审核保存
    handleCheckSave() {
      // 表单验证
      this.$refs['checkForm'].validate((valid) => {
        if (valid) {
          this.$http.put("/employee", this.checkDialog.form).then(res => {
            if (res.code === 200) {
              this.$message({
                type: "success",
                message: res.msg
              })
              this.load()
              this.checkDialog.dialogVisible = false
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



    //删除事件
    handleDelete(row) {
      // 二次确认
      this.$confirm('确定要删除吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$http.delete("/employee/" + row.id).then(res => {
          if (res.code === 200) {
            this.$message({
              type: "success",
              message: res.msg
            })
          } else {
            this.$message({
              type: "error",
              message: res.msg
            })
          }
          this.load()
        })
      })

    },

    //切换用户状态
    handleStatus(value, row) {
      this.$http.put("/employee", { "id": row.id, "status": value }).then(res => {
        console.log(res)
        if (res.code === 200) {
          this.$message({
            type: "success",
            message: res.msg
          })
          this.load()
        } else {
          this.$message({
            type: "error",
            message: res.msg
          })
        }

      })
    },

    //照片图片上传回调
    handleUploadAvatarSuccess(res, file) {
      this.$set(this.designerDialog.form, "avatar", res.data.filePath)
      this.$message.success("上传成功")
    },

    //图片上传前校验
    beforeUpload(file) {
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
      this.$set(this.designerDialog.form, "cert", res.data.filePath)
      this.$message.success("上传成功")
    },


    //切换每页数据条数
    handleSizeChange(pageSize) {
      this.$set(this.query, 'pageSize', pageSize);
      this.load()
    },

    //切换页码
    handleCurrentChange(pageNum) {
      this.$set(this.query, 'pageNum', pageNum);
      this.load()
    }
  }

}
</script>
<style lang="scss" scoped>
::v-deep .table-td-thumb img {
  width: 35px;
  height: 35px;
  border-radius: 50%;
}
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