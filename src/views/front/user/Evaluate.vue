<template>
  <div>
    <el-row :gutter="15">
      <el-col :span="4">
        <left-menu></left-menu>
      </el-col>
      <el-col :span="20">
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <span>服务评价</span>
            </div>
            <!-- 顶部搜索工具栏 -->
            <div>
              <el-form :inline="true" :model="query" @submit.native.prevent>
                <el-form-item>
                  <el-input v-model="query.employeeName" placeholder="请输入陪诊师姓名" clearable @keydown.enter.native="handleSearch"></el-input>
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
              <el-table-column prop="score" label="评价星级" width="200">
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
          </el-card>
        </div>

      </el-col>

    </el-row>
  </div>
</template>

<script>
import LeftMenu from '@/layout/front/LeftMenu.vue'
export default {
  name: "UserEvaluate",
  components: {
    LeftMenu
  },
  data() {
    return {
      loading: true,
      query: {
        pageNum: 1,
        pageSize: 10
      },
      total: 0,
      tableData: [],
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
      this.query.userId = this.user.id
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
