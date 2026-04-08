<template>
  <div>
    <div class="search-box">
      <el-form :inline="true" :model="query" @submit.native.prevent>
        <el-form-item>
          <el-input v-model="query.orderNo" placeholder="请输入订单编号" @keydown.enter.native="handleSearch" clearable></el-input>
        </el-form-item>
        <el-form-item>
          <el-input v-model="query.name" placeholder="请输入就诊人姓名" @keydown.enter.native="handleSearch" clearable></el-input>
        </el-form-item>
        <el-form-item>
          <el-select v-model="query.status" placeholder="请选择订单状态" clearable>
            <el-option label="已预约" :value="0"></el-option>
            <el-option label="已接单" :value="1"></el-option>
            <el-option label="已完成" :value="2"></el-option>
            <el-option label="已缴费" :value="3"></el-option>
            <el-option label="已取消" :value="4"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="el-icon-search" @click="handleSearch" round>搜索</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="container">
      <div class="handle-box">
      </div>
      <el-table v-loading="loading" :data="tableData" border stripe class="table">
        <el-table-column v-if="false" prop="id" label="ID" sortable />
        <el-table-column prop="orderNo" label="订单编号" width="120" />
        <el-table-column prop="hospitalName" label="医院名称" width="120" />
        <el-table-column prop="employeeName" label="陪诊师" />
        <el-table-column prop="name" label="就诊人" />
        <el-table-column prop="card" label="身份证号" width="150" />
        <el-table-column prop="phone" label="联系电话" width="100" />
        <el-table-column prop="appointDate" label="就诊日期" width="100">
          <template slot-scope="scope">
            {{scope.row.appointDate ? scope.row.appointDate : '--'}}
          </template>
        </el-table-column>
        <el-table-column prop="cost" label="总计金额" />
        <el-table-column prop="content" label="预约内容" width="150" />
        <el-table-column prop="status" label="订单状态">
          <template slot-scope="scope">
            <el-tag type="info" v-if="scope.row.status === 0">已预约</el-tag>
            <el-tag type="primary" v-else-if="scope.row.status === 1">已接单</el-tag>
            <el-tag type="primary" v-else-if="scope.row.status === 2">已完成</el-tag>
            <el-tag type="success" v-else-if="scope.row.status === 3">已缴费</el-tag>
            <el-tag type="warning" v-else>已取消</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="备注" width="100">
          <template slot-scope="scope">
            {{scope.row.remark ? scope.row.remark : '--'}}
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="提交时间" width="150"></el-table-column>
        <el-table-column label="操作" width="110" fixed="right">
          <template slot-scope="scope">
            <el-dropdown size="mini" split-button>
              操作
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item icon="el-icon-view" class="primary" @click.native="handleView(scope.row)">明细</el-dropdown-item>
                <el-dropdown-item icon="el-icon-circle-check" class="warning" @click.native="handleReceive(scope.row)" v-if="scope.row.status == 0">接单</el-dropdown-item>
                <el-dropdown-item icon="el-icon-circle-check" class="warning" @click.native="handleFinish(scope.row)" v-if="scope.row.status == 1">完成</el-dropdown-item>
                <el-dropdown-item icon="el-icon-circle-close" class="warning" @click.native="handleCancel(scope.row)" v-if="scope.row.status == 0">取消</el-dropdown-item>
                <el-dropdown-item icon="el-icon-delete" class="danger" @click.native="handleDelete(scope.row)" v-if="scope.row.status == 3 || scope.row.status == 4">删除</el-dropdown-item>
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

    <!-- 接单 -->
    <el-dialog :visible.sync="receiveDialog.dialogVisible" width="25%">
      <span slot="title" class="el-dialog__title">
        <i class="el-icon-edit-outline"></i>
        {{receiveDialog.dialogTitle}}
      </span>
      <el-form :model="receiveDialog.form" :rules="receiveDialog.rules" ref="receiveForm" label-position="right" label-width="80px">
        <el-form-item label="备注" prop="remark">
          <el-input type="textarea" :autosize="{ minRows: 6, maxRows: 8}" v-model.lazy="receiveDialog.form.remark" placeholder="请输入备注" autocomplete="off"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="receiveDialog.dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleReceiveSave">确定</el-button>
      </span>
    </el-dialog>

    <!-- 订单服务明细 -->
    <el-dialog :visible.sync="itemDialog.dialogVisible" width="40%" :destroy-on-close="true">
      <span slot="title" class="el-dialog__title">
        <i class="el-icon-edit-outline"></i>
        {{itemDialog.dialogTitle}}
      </span>
      <el-table :data="itemDialog.itemData" border stripe class="table" show-summary>
        <el-table-column v-if="false" prop="id" label="ID" sortable />
        <el-table-column prop="serviceName" label="服务" />
        <el-table-column prop="price" label="价格" />
        <el-table-column prop="unit" label="单位" />
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button @click="itemDialog.dialogVisible = false" round>取 消</el-button>
      </span>
    </el-dialog>

  </div>
</template>

<script>
export default {
  name: 'Order',
  data() {
    return {
      loading: true,
      query: {
        pageNum: 1,
        pageSize: 5
      },
      total: 0,
      tableData: [],
      itemDialog: {
        dialogVisible: false,
        dialogTitle: '',
        itemData: [],
      },
      receiveDialog: {
        form: {},
        dialogVisible: false,
        dialogTitle: '',
        rules: {
          remark: [
            { required: true, message: '请输入备注', trigger: 'blur' }
          ]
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
    this.loadHospital();
  },
  methods: {
    // 获取table数据
    load() {
      this.loading = true
      if (this.user.role == 1) {
        this.query.employeeId = this.user.id;
      }
      this.$http.get("/order", {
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

    // 订单服务明细
    handleView(row) {
      this.itemDialog.dialogTitle = '服务明细';
      //查询所有订单下服务
      this.$http.get(`/item/all/${row.id}`).then(res => {
        this.itemDialog.itemData = res.data;
      });
      this.itemDialog.dialogVisible = true
    },

    //接单
    handleReceive(row) {
      this.receiveDialog.form = row;
      this.receiveDialog.dialogTitle = "接单"
      this.receiveDialog.dialogVisible = true;
      this.$nextTick(() => {
        //清除提示
        this.$refs.receiveForm.clearValidate();
      })
    },

    //接单保存
    handleReceiveSave(row) {
      this.$confirm('确定要接单吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$refs.receiveForm.validate((valid) => {
          if (valid) {
            this.$http.put("/order/receive", this.receiveDialog.form).then(res => {
              if (res.code === 200) {
                this.$message({
                  type: "success",
                  message: res.msg
                })
                this.load()
                this.receiveDialog.dialogVisible = false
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

      })
    },


    //取消
    handleCancel(row) {
      this.$confirm('确定要取消预约吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$http.put("/order/cancel", { 'id': row.id, 'status': 3 }).then(res => {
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

    //完成
    handleFinish(row) {
      this.$confirm('确定要标记订单完成吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$http.put("/order/finish", { 'id': row.id }).then(res => {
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


    // 删除操作
    handleDelete(row) {
      // 二次确认删除
      this.$confirm('确定要删除吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$http.delete("/order/" + row.id).then(res => {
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
    },

  }
};
</script>
<style lang="scss" scoped>
::v-deep .el-transfer-panel {
  width: 250px !important;
}

::v-deep .el-transfer-panel__body {
  height: 360px !important;
}

::v-deep .el-transfer-panel__list {
  height: 360px !important;
}
</style>