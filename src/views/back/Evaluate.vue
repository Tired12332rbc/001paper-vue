<template>
  <div>
    <!-- 搜索框 -->
    <div class="search-box">
      <el-form :inline="true" :model="query" @submit.native.prevent>
        <el-form-item v-if="user.role == 0">
          <el-input v-model="query.employeeName" placeholder="请输入陪诊师姓名" clearable @keydown.enter.native="handleSearch"></el-input>
        </el-form-item>
        <el-form-item>
          <el-input v-model="query.nickname" placeholder="请输入评价人" clearable @keydown.enter.native="handleSearch"></el-input>
        </el-form-item>
        <el-form-item>
          <el-select v-model="query.status" placeholder="请选择回复状态" clearable>
            <el-option key="0" label="待回复" :value="0"></el-option>
            <el-option key="1" label="已回复" :value="1"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch" icon="el-icon-search">查询</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 数据展示 -->
    <div class="container">
      <el-table v-loading="loading" :data="tableData" border stripe>
        <el-table-column v-if="false" prop="id" label="ID" sortable />
        <el-table-column prop="employeeName" label="陪诊师" width="150">
          <template slot-scope="scope">
            <router-link :to="{'path':`/employee/info?id=${scope.row.employeeId}`}" style="color:#409EFF;cousor:pointer;font-weight:bold" target="_blank">
              {{scope.row.employeeName}}
            </router-link>
          </template>
        </el-table-column>
        <el-table-column prop="nickname" label="评价人" />
        <el-table-column prop="score" label="评价星级" width="220">
          <template slot-scope="scope">
            <el-rate v-model="scope.row.score" show-text :texts="texts" disabled></el-rate>
          </template>
        </el-table-column>
        <el-table-column prop="content" label="评价内容" width="200" />
        <el-table-column prop="status" label="状态">
          <template slot-scope="scope">
            <el-tag type="info" v-if="scope.row.status ==0">待回复</el-tag>
            <el-tag type="parimary" v-else>已回复</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="reply" label="回复内容" width="150">
          <template slot-scope="scope">
            {{scope.row.reply ? scope.row.reply : '--'}}
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="提交时间" width="150" />
        <el-table-column label="操作" fixed="right" width="110">
          <template slot-scope="scope">
            <el-dropdown size="mini" split-button>
              操作
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item icon="el-icon-chat-dot-round" class="primary" @click.native="handleReply(scope.row)">回复</el-dropdown-item>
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

    <!-- 回复对话框 -->
    <el-dialog :visible.sync="dialogVisible" width="25%">
      <span slot="title" class="el-dialog__title">
        <i class="el-icon-edit-outline"></i>
        {{dialogTitle}}
      </span>
      <el-form :model="form" :rules="rules" ref="replyForm" label-position="right" label-width="80px">
        <el-form-item label="内容" prop="reply">
          <el-input type="textarea" :autosize="{ minRows: 6, maxRows: 8}" v-model.lazy="form.reply" placeholder="请输入回复内容" autocomplete="off"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleReplySave">确定</el-button>
      </span>
    </el-dialog>

  </div>
</template>

<script>

export default {
  name: 'AdminEvaluate',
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
      form: {},
      dialogVisible: false,
      dialogTitle: '',
      rules: {
        reply: [
          { required: true, message: '请输入回复内容', trigger: 'blur' }
        ]
      },
      texts: ['极差', '很差', '一般', '满意', '非常满意']

    }
  },
  computed: {
    user() {
      return this.$store.state.user
    },
  },
  mounted() {
    this.load()
  },
  methods: {
    load() {
      this.loading = true
      if (this.user.role == 1) {
        this.query.employeeId = this.user.id
      }
      this.$http.get("/evaluate", {
        params: this.query
      }).then(res => {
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

    //评论回复
    handleReply(row) {
      this.form = row;
      this.dialogTitle = "回复"
      this.dialogVisible = true;
      this.$nextTick(() => {
        //清除提示
        this.$refs.form.clearValidate();
      })
    },

    //回复保存事件
    handleReplySave() {
      this.$refs['replyForm'].validate((valid) => {
        if (valid) {
          this.form.status = 1;
          this.$http.put("/evaluate", this.form).then(res => {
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
          return false;
        }
      });
    },

    //删除按钮事件
    handleDelete(row) {
      // 二次确认
      this.$confirm('确定要删除吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$http.delete("/evaluate/" + row.id).then(res => {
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

<style lang="scss" scoped>
.el-table .cell p {
  height: 100%;
  line-height: 100%;
}
::v-deep .el-table .cell p img {
  vertical-align: middle;
}
</style>