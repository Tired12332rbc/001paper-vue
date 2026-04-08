<template>
  <div>
    <div class="search-box">
      <el-form :inline="true" :model="query" @submit.native.prevent>
        <el-form-item>
          <el-input v-model="query.serviceName" placeholder="请输入服务项目名称" @keydown.enter.native="handleSearch" clearable></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="el-icon-search" @click="handleSearch">搜索</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="container">
      <div class="handle-box" v-if="user.role == 0">
        <el-button type="primary" @click="handleAdd" icon="el-icon-circle-plus-outline">新增</el-button>
      </div>
      <el-table v-loading="loading" :data="tableData" border class="table" ref="multipleTable">
        <el-table-column v-if="false" prop="id" label="ID" width="55" align="center"></el-table-column>
        <el-table-column prop="serviceName" label="项目"></el-table-column>
        <el-table-column prop="price" label="价格"></el-table-column>
        <el-table-column prop="unit" label="单位"></el-table-column>
        <el-table-column prop="detail" label="介绍" width="300"></el-table-column>
        <el-table-column prop="createTime" label="录入时间"></el-table-column>
        <el-table-column label="操作" width="110" fixed="right" v-if="user.role == 0">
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
      <div class="pagination">
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="query.pageNum" :page-sizes="[5, 10, 20]" :page-size="query.pageSize" layout="total, sizes, prev, pager, next, jumper" :total="total">
        </el-pagination>
      </div>
    </div>

    <!-- 添加弹出窗 -->
    <el-dialog :visible.sync="dialogVisible" width="25%">
      <span slot="title" class="el-dialog__title">
        <i class="el-icon-edit-outline"></i>
        {{dialogTitle}}
      </span>
      <el-form ref="form" :model="form" :rules="rules" label-position="right" label-width="70px">
        <el-form-item label="项目" prop="serviceName">
          <el-input v-model="form.serviceName" placeholder="请输入项目名称" autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="价格" prop="price">
          <el-input v-model="form.price" placeholder="请输入项目价格" autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="单位" prop="unit">
          <el-input v-model="form.unit" placeholder="请输入计费单位" autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="介绍" prop="detail">
          <el-input type="textarea" :autosize="{ minRows: 6, maxRows: 8}" v-model.lazy="form.detail" placeholder="请输入项目介绍"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSave">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'Item',
  data() {
    return {
      loading: true,
      query: {
        pageNum: 1,
        pageSize: 5
      },
      total: 0,
      tableData: [],
      dialogVisible: false,
      dialogTitle: '',
      form: {},
      rules: {
        serviceName: [
          { required: true, message: '请输入项目名称', trigger: 'blur' }
        ],
        price: [
          { required: true, message: '请输入项目价格', trigger: 'blur' }
        ],
        unit: [
          { required: true, message: '请输入计费单位', trigger: 'blur' }
        ],
        detail: [
          { required: true, message: '请输入服务介绍', trigger: 'blur' }
        ]
      }
    };
  },
  computed: {
    user() {
      return this.$store.state.user
    }
  },
  created() {
    this.load();
  },
  methods: {
    // 获取table数据
    load() {
      this.loading = true
      this.$http.get("/services", {
        params: this.query
      }).then(res => {
        this.loading = false
        this.tableData = res.data.records
        this.total = res.data.total
      })
    },
    // 搜索
    handleSearch() {
      this.$set(this.query, 'pageNum', 1);
      this.load();
    },
    // 添加操作
    handleAdd() {
      this.form = { 'level': 0 }
      this.dialogTitle = "项目新增"
      this.dialogVisible = true;
      this.$nextTick(() => {
        //清除提示
        this.$refs.form.clearValidate();
      })
    },
    // 编辑操作
    handleEdit(row) {
      this.dialogTitle = "项目编辑"
      this.form = row;
      this.dialogVisible = true;
      this.$nextTick(() => {
        //清除提示
        this.$refs.form.clearValidate();
      })
    },
    // 保存
    save() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          if (this.form.id) {
            this.$http.put("/services", this.form).then(res => {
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
          } else {  // 新增
            this.$http.post("/services", this.form).then(res => {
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



    // 删除操作
    handleDelete(row) {
      // 二次确认删除
      this.$confirm('确定要删除吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$http.delete("/services/" + row.id).then(res => {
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
    // 切换每页几条
    handleSizeChange(pageSize) {
      this.$set(this.query, 'pageSize', pageSize);
      this.load()
    },

    // 分页导航
    handleCurrentChange(pageNum) {
      this.$set(this.query, 'pageNum', pageNum);
      this.load();
    }
  }
};
</script>
