<template>
  <div>
    <!-- 搜索框 -->
    <div class="search-box">
      <el-form :inline="true" :model="query" @submit.native.prevent>
        <el-form-item>
          <el-input v-model="query.title" placeholder="请输入公告主题" clearable @keydown.enter.native="handleSearch"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch" icon="el-icon-search">查询</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 数据展示 -->
    <div class="container">
      <div class="handle-box" v-if="user.role == 0">
        <el-button type="primary" @click="handleAdd" icon="el-icon-circle-plus-outline">新增</el-button>
      </div>
      <el-table v-loading="loading" :data="tableData" border stripe size="mini">
        <el-table-column v-if="false" prop="id" label="ID" sortable />
        <el-table-column prop="title" label="公告主题" />
        <el-table-column prop="createTime" label="发布日期" />
        <el-table-column label="操作" fixed="right" width="110">
          <template slot-scope="scope">
            <el-dropdown size="mini" split-button>
              操作
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item icon="el-icon-edit" class="primary" @click.native="handleEdit(scope.row)" v-if="user.role == 0">编辑</el-dropdown-item>
                <el-dropdown-item icon="el-icon-view" class="primary" @click.native="handleDetail(scope.row)" v-if="user.role == 1">详情</el-dropdown-item>
                <el-dropdown-item icon="el-icon-delete" class="danger" @click.native="handleDelete(scope.row)" v-if="user.role == 0">删除</el-dropdown-item>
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

    <!-- 添加对话框 -->
    <el-dialog :visible.sync="dialogVisible" width="60%">
      <span slot="title" class="el-dialog__title">
        <i class="el-icon-edit-outline"></i>
        {{dialogTitle}}
      </span>
      <el-form :model="form" :rules="rules" ref="form" label-position="right" label-width="70px" v-if="user.role == 0">
        <el-form-item label="主题" prop="title">
          <el-input v-model="form.title" placeholder="请输入公告主题" ref="title"></el-input>
        </el-form-item>
        <el-form-item label="内容" prop="content">
          <div id="div1"></div>
        </el-form-item>
      </el-form>
      <el-card v-else>
        <article class="article">
          <h1 class="page-title">{{notice.title}}</h1>
          <div class="post-info">
            <span class="yiafa el-icon-time">{{notice.createTime}}</span>
          </div>
          <div class="article-content" v-html="notice.content">
          </div>
        </article>
      </el-card>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">确定</el-button>
      </span>
    </el-dialog>

  </div>
</template>

<script>

import E from 'wangeditor'
export default {
  name: 'Notice',
  components: {},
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
          { required: true, message: '请输入公告主题', trigger: 'blur' }
        ]
      },
      editor: null,
      notice: {},
    }
  },
  computed: {
    user() {
      return this.$store.state.user
    }
  },
  mounted() {
    this.load()
  },
  methods: {
    //加载表格数据
    load() {
      this.loading = true
      this.$http.get("/notice", { params: this.query }).then(res => {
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
      this.dialogTitle = "公告发布"
      this.dialogVisible = true
      this.$nextTick(() => {
        //清除提示
        this.$refs.form.clearValidate();
        if (!this.editor) {
          this.editor = new E('#div1')
          this.editor.config.excludeMenus = ['image', 'video']
          this.editor.create()
        }
        this.editor.txt.html("")
      })
    },


    //编辑按钮事件
    handleEdit(row) {
      this.form = row;
      this.dialogTitle = "公告编辑"
      this.dialogVisible = true;
      this.$nextTick(() => {
        if (!this.editor) {
          this.editor = new E('#div1')
          this.editor.config.excludeMenus = ['image', 'video']
          this.editor.create()
        }
        this.editor.txt.html(row.content)
      })
    },



    //保存按钮事件
    handleSave() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          //获取公告内容
          const content = this.editor.txt.html()
          if (content == null || content === '') {
            return this.$message({
              type: "error",
              message: "请输入公告内容"
            })
          }
          this.form.content = content
          if (this.form.id) {
            this.$http.put("/notice", this.form).then(res => {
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
            this.$http.post("/notice", this.form).then(res => {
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

    //详情
    handleDetail(row) {
      this.dialogTitle = '公告详情'
      this.notice = row;
      this.dialogVisible = true;
    },

    //删除按钮事件
    handleDelete(row) {
      // 二次确认
      this.$confirm('确定要删除吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$http.delete("/notice/" + row.id).then(res => {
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
<style scoped>
.article .page-title {
  margin-bottom: 24px;
  text-align: center;
  color: #202935;
  font-size: 24px;
  font-weight: bold;
}
.article .post-info {
  margin: 12px 0;
  text-align: center;
  color: #8d8f96;
}

.article .smalltext {
  border: 1px dashed #eee;
  border-radius: 8px;
  margin-bottom: 20px;
  padding: 20px;
  color: #888;
  line-height: 22px;
}

.article .post-info .yiafa {
  margin: 0 16px 8px 0;
  line-height: 1;
  font-size: 13px;
}

.article-content {
  padding-top: 16px;
  font-size: 16px;
  line-height: 1.8;
  word-wrap: break-word;
  color: #202935;
}

.article-content h1,
.article-content h2,
.article-content h3,
.article-content h4,
.article-content h5,
.article-content h6,
.article-content p {
  margin: 0 0 24px;
}

.article-content img {
  display: block;
  max-width: 100%;
  height: auto;
}

.article .diggit {
  margin-top: 20px;
  text-align: center;
}
</style>