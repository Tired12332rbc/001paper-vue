<template>
  <div>
    <div class="search-box">
      <el-form :inline="true" :model="query" @submit.native.prevent>
        <el-form-item>
          <el-input v-model="query.username" placeholder="请输入账号" @keydown.enter.native="handleSearch" clearable></el-input>
        </el-form-item>
        <el-form-item>
          <el-input v-model="query.nickname" placeholder="请输入姓名" @keydown.enter.native="handleSearch" clearable></el-input>
        </el-form-item>
        <el-form-item v-if="user.role == 0">
          <el-select v-model="query.status" placeholder="请选择状态" clearable>
            <el-option label="启用" :value="0"></el-option>
            <el-option label="冻结" :value="1"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="el-icon-search" @click="handleSearch">搜索</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="container">
      <div class="handle-box">
        <el-button type="primary" @click="handleAdd" icon="el-icon-circle-plus-outline" v-if="user.role == 0">新增</el-button>
      </div>
      <el-table v-loading="loading" :data="tableData" border stripe class="table">
        <el-table-column v-if="false" prop="id" label="ID" sortable />
        <el-table-column prop="username" label="账号" />
        <el-table-column prop="nickname" label="姓名" />
        <el-table-column prop="card" label="证件" width="140" />
        <el-table-column prop="email" label="性别">
          <template slot-scope="scope">
            <el-tag type="success">{{scope.row.sex === 0 ? "男" : "女"}}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="birthday" label="生日" width="100" />
        <el-table-column prop="telephone" label="电话" width="100" />
        <el-table-column prop="email" label="邮箱" width="100" />
        <el-table-column prop="amount" label="余额" />
        <el-table-column prop="address" label="家庭住址" />
        <el-table-column prop="status" label="状态" v-if="user.role == 0">
          <template slot-scope="scope">
            <el-switch v-model="scope.row.status" active-color="#13ce66" inactive-color="#ff4949" :active-value="0" :inactive-value="1" @change="handelStatus($event,scope.row.id,)">
            </el-switch>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="录入时间" width="160"></el-table-column>
        <el-table-column label="操作" width="110" fixed="right">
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

    <!-- 添加弹窗 -->
    <el-dialog :visible.sync="userDialog.dialogVisible" width="40%">
      <span slot="title" class="el-dialog__title">
        <i class="el-icon-edit-outline"></i>
        {{userDialog.dialogTitle}}
      </span>
      <el-form :model="userDialog.form" :rules="userDialog.rules" ref="form" label-position="right" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="账号" prop="username">
              <el-input v-model="userDialog.form.username" placeholder="请输入账号" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="密码" prop="password">
              <el-input type="password" v-model="userDialog.form.password" placeholder="请输入密码" autocomplete="new-password"></el-input>
            </el-form-item>
            <el-form-item label="姓名" prop="nickname">
              <el-input v-model="userDialog.form.nickname" placeholder="请输入姓名" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="证件" prop="card">
              <el-input v-model="userDialog.form.card" placeholder="请输入身份证号" autocomplete="off"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="性别" prop="sex">
              <el-radio v-model="userDialog.form.sex" :label="0">男</el-radio>
              <el-radio v-model="userDialog.form.sex" :label="1">女</el-radio>
            </el-form-item>
            <el-form-item label="生日" prop="birthday">
              <el-date-picker v-model="userDialog.form.birthday" type="date" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="请选择生日" style="width:100%" autocomplete="off">
              </el-date-picker>
            </el-form-item>
            <el-form-item label="电话" prop="telephone">
              <el-input v-model="userDialog.form.telephone" placeholder="请输入电话" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="userDialog.form.email" placeholder="请输入邮箱" autocomplete="off"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="地址" prop="address">
              <el-input type="textarea" :autosize="{ minRows: 4, maxRows: 8}" v-model.lazy="userDialog.form.address" placeholder="请输入地址" autocomplete="off"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="userDialog.dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSave">确 定</el-button>
      </span>
    </el-dialog>

  </div>
</template>

<script>
export default {
  name: 'User',
  data() {
    return {
      loading: true,
      query: {
        pageNum: 1,
        pageSize: 5
      },
      total: 0,
      tableData: [],
      userDialog: {
        dialogVisible: false,
        dialogTitle: '',
        form: {},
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
          address: [
            { required: true, message: '请输入地址', trigger: 'blur' }
          ],
        }
      },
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
      this.$http.get("/user", {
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
      this.userDialog.dialogTitle = "用户新增"
      this.userDialog.form = { 'sex': 0 }
      this.userDialog.dialogVisible = true;
      this.$nextTick(() => {
        //清除提示
        this.$refs.form.clearValidate();
      })
    },

    // 编辑操作
    handleEdit(row) {
      this.userDialog.dialogTitle = "用户编辑"
      this.userDialog.form = row;
      this.userDialog.dialogVisible = true;
      this.$nextTick(() => {
        //清除提示
        this.$refs.form.clearValidate();
      })
    },




    // 保存
    handleSave() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          if (this.userDialog.form.id) {
            this.$http.put("/user", this.userDialog.form).then(res => {
              if (res.code === 200) {
                this.$message({
                  type: "success",
                  message: res.msg
                })
                this.load()
                this.userDialog.dialogVisible = false
              } else {
                this.$message({
                  type: "error",
                  message: res.msg
                })
              }

            })
          } else {  // 新增
            this.$http.post("/user", this.userDialog.form).then(res => {
              if (res.code === 200) {
                this.$message({
                  type: "success",
                  message: res.msg
                })
                this.load()
                this.userDialog.dialogVisible = false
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
        this.$http.delete("/user/" + row.id).then(res => {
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

    //状态切换
    handelStatus(value, id) {
      this.$http.put("/user", { "id": id, "status": value }).then(res => {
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
