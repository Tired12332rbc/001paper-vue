<template>
  <div>
    <!-- 搜索框 -->
    <div class="search-box">
      <el-form :inline="true" :model="query" @submit.native.prevent>
        <el-form-item>
          <el-input v-model="query.title" placeholder="请输入文章主题" clearable @keydown.enter.native="handleSearch"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch" icon="el-icon-search">查询</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 数据展示 -->
    <div class="container">
      <div class="handle-box">
        <el-button type="primary" @click="handleAdd" icon="el-icon-circle-plus-outline">新增</el-button>
      </div>
      <el-table v-loading="loading" :data="tableData" border stripe size="mini">
        <el-table-column v-if="false" prop="id" label="ID" sortable />
        <el-table-column prop="title" label="主题" width="350" />
        <el-table-column label="封面" align="center">
          <template slot-scope="scope">
            <el-image v-if="scope.row.cover" class="table-td-thumb" :src="scope.row.cover" :preview-src-list="[scope.row.cover]"></el-image>
            <span v-else>--</span>
          </template>
        </el-table-column>
        <el-table-column prop="clickNum" label="点击量" />
        <el-table-column prop="createTime" label="添加时间" width="150" />
        <el-table-column label="操作" fixed="right" width="110">
          <template slot-scope="scope">
            <el-dropdown size="mini" split-button>
              操作
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item icon="el-icon-edit" class="primary" @click.native="handleEdit(scope.row)">编辑</el-dropdown-item>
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

    <!-- 对话框 -->
    <template>
      <el-dialog :visible.sync="dialogVisible" width="65%">
        <span slot="title" class="el-dialog__title">
          <i class="el-icon-edit-outline"></i>
          {{dialogTitle}}
        </span>
        <el-form :model="form" :rules="rules" ref="form" label-position="right" label-width="70px" :disabled="isDetail">
          <el-row>
            <el-col :span="16">
              <el-row>
                <el-col :span="24">
                  <el-form-item label="主题" prop="title">
                    <el-input v-model="form.title" placeholder="请输入文章主题" ref="title"></el-input>
                  </el-form-item>
                  <el-form-item label="简介" prop="summary">
                    <el-input type="textarea" :autosize="{ minRows: 4, maxRows: 8}" v-model.lazy="form.summary" placeholder="请输入文章摘要" autocomplete="off"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-col>
            <el-col :span="8">
              <el-form-item label="封面" prop="cover">
                <el-upload class="avatar-uploader" action="/api/files/upload/5" :show-file-list="false" :on-success="handleUploadSuccess" :before-upload="beforeUpload">
                  <img v-if="form.cover" :src="form.cover" class="avatar">
                  <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                </el-upload>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="内容" prop="content">
                <div id="div1"></div>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <span slot="footer" class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSave">确定</el-button>
        </span>
      </el-dialog>
    </template>

  </div>
</template>

<script>

import E from 'wangeditor'

export default {
  name: 'News',
  data() {
    return {
      loading: true,
      query: {
        title: '',
        pageNum: 1,
        pageSize: 10
      },
      form: {},
      dialogVisible: false,
      dialogTitle: '',
      isDetail: false,
      total: 0,
      tableData: [],
      rules: {
        title: [
          { required: true, message: '请输入文章主题', trigger: 'blur' }
        ],
        summary: [
          { required: true, message: '请输入文章简介', trigger: 'blur' }
        ],
        cover: [
          { required: true, message: '请上传文章封面', trigger: 'blur' }
        ]
      },
      editor: null,
      categoryList: []
    }
  },
  computed: {
    user() {
      return this.$store.state.user
    },
  },
  created() {
    this.load();
  },
  methods: {
    //加载表格数据
    load() {
      this.loading = true
      this.$http.get("/news", { params: this.query }).then(res => {
        this.loading = false
        this.tableData = res.data.records
        this.total = res.data.total
      })
    },

    // 搜索按钮
    handleSearch() {
      this.$set(this.query, 'pageNum', 1);
      this.load();
    },

    //添加按钮事件
    handleAdd() {
      this.form = {}
      this.dialogTitle = "文章发布"
      this.dialogVisible = true
      this.$nextTick(() => {
        //清除提示
        this.$refs.form.clearValidate();
        if (!this.editor) {
          this.editor = new E('#div1')
          this.editor.config.excludeMenus = ['video']
          // 配置文件上传
          this.editor.config.uploadFileName = 'file'
          this.editor.config.uploadImgAccept = ['jpg', 'jpeg', 'png', 'gif']
          this.editor.config.uploadImgServer = "/api/files/upload/5";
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
      this.form = row;
      this.dialogTitle = "文章编辑"
      this.dialogVisible = true;
      this.$nextTick(() => {
        if (!this.editor) {
          this.editor = new E('#div1')
          this.editor.config.excludeMenus = ['video']
          // 配置文件上传
          this.editor.config.uploadFileName = 'file'
          this.editor.config.uploadImgAccept = ['jpg', 'jpeg', 'png', 'gif']
          this.editor.config.uploadImgServer = "/api/files/upload/5";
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
        this.editor.txt.html(row.content)
      })
    },

    //保存按钮事件
    handleSave() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          //获取新闻内容
          const content = this.editor.txt.html()
          if (content == null || content === '') {
            return this.$message({
              type: "error",
              message: "请输入文章内容"
            })
          }
          this.form.content = content
          if (this.form.id) {
            this.$http.put("/news", this.form).then(res => {
              console.log(res)
              if (res.code === 200) {
                this.$message({
                  type: "success",
                  message: res.msg
                })
                this.load()
                this.dialogVisible = false
              } else {
                this.$message({
                  type: "error",
                  message: res.msg
                })
              }

            })
          } else {
            this.$http.post("/news", this.form).then(res => {
              console.log(res)
              if (res.code === 200) {
                this.$message({
                  type: "success",
                  message: res.msg
                })
                this.load()
                this.dialogVisible = false
              } else {
                this.$message({
                  type: "error",
                  message: res.msg
                })
              }
            })
          }
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },


    //删除按钮事件
    handleDelete(row) {
      // 二次确认删除
      this.$confirm('确定要删除吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$http.delete("/news/" + row.id).then(res => {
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
          this.load()  // 删除之后重新加载表格的数据
        })
      })

    },

    //el-upload图片上传回调：封面上传
    handleUploadSuccess(res) {
      this.$set(this.form, "cover", res.data.filePath)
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
  width: 200px;
  height: 132px;
  line-height: 132px;
  text-align: center;
}
.avatar {
  width: 200px;
  height: 132px;
  display: block;
}

::v-deep .table-td-thumb img {
  width: 100px;
  height: 50px;
}
</style>
