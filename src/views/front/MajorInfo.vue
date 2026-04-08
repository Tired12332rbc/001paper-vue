<template>
  <div>
    <el-row :gutter="15">
      <el-col :span="18">
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <el-page-header @back="$router.back()" :content="major.majorName">
              </el-page-header>
            </div>
            <article class="article">
              <h1 class="page-title">{{major.majorName}}</h1>
              <div class="post-info">
                <span class="el-icon-time"> {{major.createTime}}</span>
              </div>
              <div class="article-content" v-html="major.content">
              </div>
            </article>
          </el-card>
        </div>
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <span>历年分数</span>
            </div>
            <el-table v-loading="loading" :data="tableData" border stripe>
              <el-table-column v-if="false" prop="id" label="ID" sortable />
              <el-table-column prop="examDate" label="年份" />
              <el-table-column prop="minVal" label="最低分" />
              <el-table-column prop="maxVal" label="最高分" />
              <el-table-column prop="avgVal" label="平均分" />
              <el-table-column prop="enrollNum" label="录取人数" />
            </el-table>
          </el-card>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <span>专业信息</span>
            </div>
            <div class="hot work-time">
              <p><span> 开设院校：{{major.collegeName}}</span></p>
              <p><span> 专业门类：{{major.classifyName}}</span></p>
              <p><span> 专业代码：{{major.majorNo}}</span></p>
              <p><span> 专业名称：{{major.majorName}}</span></p>
              <p><span> 修业年限：{{major.learnYears}}</span></p>
              <p><span> 授予学位：{{major.degree}}</span></p>
              <p v-if="user.role == null || user.role == 2">
                <el-button type="warning" icon="el-icon-edit" @click="handleWall" style="display:block;width:100%">填报</el-button>
              </p>
            </div>
          </el-card>
        </div>
      </el-col>
    </el-row>

    <!-- 志愿填报对话框 -->
    <el-dialog :visible.sync="willDialog.dialogVisible" width="25%">
      <span slot="title" class="el-dialog__title">
        <i class="el-icon-edit-outline"></i>
        {{willDialog.dialogTitle}}
      </span>
      <el-form :model="willDialog.form" :rules="willDialog.rules" ref="form" label-position="right" label-width="80px">
        <el-form-item label="服从调剂" prop="obey">
          <el-radio v-model="willDialog.form.obey" :label="0">不服从</el-radio>
          <el-radio v-model="willDialog.form.obey" :label="1">服从</el-radio>
        </el-form-item>
        <el-form-item label="申请内容" prop="content">
          <el-input type="textarea" v-model.lazy="willDialog.form.content" placeholder="请输入申请内容" autocomplete="off"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="willDialog.dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">确定</el-button>
      </span>
    </el-dialog>
  </div>

</template>

<script>

export default {
  name: "MajorInfo",
  data() {
    return {
      major: {},
      loading: true,
      query: {
        pageNum: 1,
        pageSize: 10
      },
      total: 0,
      tableData: [],
      willDialog: {
        dialogVisible: false,
        dialogTitle: '',
        form: {},
        rules: {
          obey: [
            { required: true, message: '请选择是否服从调剂', trigger: 'blur' }
          ],
          content: [
            { required: true, message: '请输入申请内容', trigger: 'blur' }
          ]
        },
      },
    }
  },
  computed: {
    user() {
      return this.$store.state.user
    },
  },
  mounted() {
    this.info()
    this.loadAdmission()
  },
  methods: {
    info() {
      this.$http.get(`/major/${this.$route.query.id}`).then(res => {
        if (res.code === 200) {
          this.major = res.data;
        } else {
          this.$message({
            type: "error",
            message: res.msg
          })
        }
      })
    },

    loadAdmission() {
      this.query.majorId = this.$route.query.id
      this.$http.get("/admission", {
        params: this.query
      }).then(res => {
        this.loading = false
        this.tableData = res.data.records
        this.total = res.data.total
      })
    },

    handleWall() {
      this.willDialog.form = { "majorId": this.$route.query.id, "userId": this.user.id };
      this.willDialog.dialogTitle = "志愿填报"
      this.willDialog.dialogVisible = true;
      this.$nextTick(() => {
        //清除提示
        this.$refs['form'].clearValidate();
      })
    },


    //添加保存事件
    handleSave() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          // 二次确认删除
          this.$confirm('志愿提交之后不可修改，确定提交吗？', '提示', {
            type: 'warning'
          }).then(() => {
            this.$http.post("/will", this.willDialog.form).then(res => {
              console.log(res)
              if (res.code === 200) {
                this.$message({
                  type: "success",
                  message: res.msg
                })
                this.willDialog.dialogVisible = false
              } else {
                this.$message({
                  type: "error",
                  message: res.msg
                })
              }
            })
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

.article .post-info span {
  font-size: 12px;
  margin-right: 10px;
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

/** 福利待遇 */
.work-time p {
  position: relative;
  margin-top: 16px;
}

.work-time p > span {
  display: inline-block;
  border-radius: 4px;
  padding: 4px;
  line-height: 20px;
}

.work-time .work-tags {
  overflow: hidden;
}

.work-time .work-tags .work-tag-item {
  float: left;
  background: #f8f8f8;
  border-radius: 4px;
  margin-left: 4px;
  margin-right: 4px;
  margin-top: 12px;
  padding: 4px 15px;
  font-size: 14px;
  color: #666;
  line-height: 20px;
  max-width: 100%;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-sizing: border-box;
}

::v-deep .my-label {
  width: 100px;
}
</style>
