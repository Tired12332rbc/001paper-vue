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
              <span>我的预约</span>
            </div>
            <!-- 顶部搜索工具栏 -->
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
            <el-table v-loading="loading" :data="tableData" border stripe class="table">
              <el-table-column v-if="false" prop="id" label="ID" sortable />
              <el-table-column prop="orderNo" label="订单编号" width="120" />
              <el-table-column prop="hospitalName" label="医院名称" width="120" />
              <el-table-column prop="employeeName" label="陪诊师" />
              <el-table-column prop="name" label="就诊人" />
              <el-table-column prop="card" label="身份证号" width="140" />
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
                      <el-dropdown-item icon="el-icon-edit" class="primary" @click.native="handleEdit(scope.row)" v-if="scope.row.status == 0">编辑</el-dropdown-item>
                      <el-dropdown-item icon="el-icon-view" class="primary" @click.native="handleView(scope.row)">明细</el-dropdown-item>
                      <el-dropdown-item icon="el-icon-circle-check" class="warning" @click.native="handleFinish(scope.row)" v-if="scope.row.status == 1">完成</el-dropdown-item>
                      <el-dropdown-item icon="el-icon-circle-check" class="warning" @click.native="handlePay(scope.row)" v-if="scope.row.status == 2">缴费</el-dropdown-item>
                      <el-dropdown-item icon="el-icon-star-off" class="success" @click.native="handleEvaluate(scope.row)" v-if="scope.row.status == 3">评价</el-dropdown-item>
                      <el-dropdown-item icon="el-icon-circle-close" class="warning" @click.native="handleCancel(scope.row)" v-if="scope.row.status == 0">取消</el-dropdown-item>
                      <el-dropdown-item icon="el-icon-delete" class="danger" @click.native="handleDelete(scope.row)" v-if="scope.row.status == 3 || scope.row.status == 4">删除</el-dropdown-item>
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

    <!-- 预约弹窗 -->
    <el-dialog :visible.sync="orderDialog.dialogVisible" width="60%" :destroy-on-close="true">
      <span slot="title" class="el-dialog__title">
        <i class="el-icon-edit-outline"></i>
        {{orderDialog.dialogTitle}}
      </span>
      <el-form :model="orderDialog.form" :rules="orderDialog.rules" ref="orderForm" label-position="right" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item>
              <el-alert title="预约陪诊服务，需提供就诊人（病人）的姓名、身份证等信息。" type="warning">
              </el-alert>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="医院" prop="hospitalId">
              <el-select v-model="orderDialog.form.hospitalId" placeholder="请选择陪诊医院" :filterable="true">
                <el-option v-for="item in hospitalList" :label="item.hospitalName" :value="item.id" :key="item.id"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="日期" prop="appointDate">
              <el-date-picker v-model="orderDialog.form.appointDate" type="date" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="请选择就诊日期" style="width:100%" autocomplete="off">
              </el-date-picker>
            </el-form-item>
            <el-form-item label="身份" prop="card">
              <el-input v-model="orderDialog.form.card" placeholder="请输入就诊人身份证" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="姓名" prop="name">
              <el-input v-model="orderDialog.form.name" placeholder="请输入就诊人姓名" autocomplete="off"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="电话" prop="phone">
              <el-input v-model="orderDialog.form.phone" placeholder="请输入就诊人联系电话" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="内容" prop="content">
              <el-input type="textarea" :rows="6" v-model.lazy="orderDialog.form.content" placeholder="请输入预约就诊内容" autocomplete="off"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="项目" prop="servicesIds">
              <el-transfer filterable :titles="['所有服务', '已选服务']" filter-placeholder="请输入服务名称" v-model="orderDialog.form.servicesIds" :data="data" target-order="push">
                <span slot-scope="{ option }">{{ option.label }}</span>
              </el-transfer>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="orderDialog.dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleOrderSave">确 定</el-button>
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

    <!-- 评价 -->
    <el-dialog :visible.sync="evaluateDialog.dialogVisible" width="25%">
      <span slot="title" class="el-dialog__title">
        <i class="el-icon-edit-outline"></i>
        {{evaluateDialog.dialogTitle}}
      </span>
      <el-form :model="evaluateDialog.form" :rules="evaluateDialog.rules" ref="evaluateForm" label-position="right" label-width="80px">
        <el-form-item label="评价" prop="score">
          <el-rate v-model="evaluateDialog.form.score" show-text :texts="evaluateDialog.texts"></el-rate>
        </el-form-item>
        <el-form-item label="内容" prop="content">
          <el-input type="textarea" v-model.lazy="evaluateDialog.form.content" placeholder="请输入内容" rows="4" show-word-limit></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="evaluateDialog.dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleEvaluateSave">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import LeftMenu from '@/layout/front/LeftMenu.vue'

export default {
  name: "UserOrder",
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
      data: [],
      hospitalList: [],
      orderDialog: {
        dialogVisible: false,
        dialogTitle: '',
        form: {
          servicesIds: []
        },
        rules: {
          hospitalId: [
            { required: true, message: '请选择医院', trigger: 'blur' }
          ],
          appointDate: [
            { required: true, message: '请选择预约日期', trigger: 'blur' }
          ],
          name: [
            { required: true, message: '请输入就诊人姓名', trigger: 'blur' }
          ],
          card: [
            { required: true, message: '请输入就诊人身份证', trigger: 'blur' }
          ],
          phone: [
            { required: true, message: '请输入就诊人联系电话', trigger: 'blur' }
          ],
          content: [
            { required: true, message: '请输入预约就诊内容', trigger: 'blur' }
          ],
          servicesIds: [
            { required: true, message: '请选择服务项目', trigger: 'blur' }
          ],
        },
      },
      itemDialog: {
        dialogVisible: false,
        dialogTitle: '',
        itemData: [],
      },
      evaluateDialog: {
        form: { 'score': 4 },
        dialogVisible: false,
        dialogTitle: '',
        rules: {
          score: [
            { required: true, message: '请进行星级评价', trigger: 'blur' }
          ],
          content: [
            { required: true, message: '请输入评价内容', trigger: 'blur' }
          ],
        },
        texts: ['极差', '很差', '一般', '满意', '非常满意']
      },
    }
  },
  computed: {
    user() {
      return this.$store.state.user
    },
  },
  created() {
    this.load()
    this.loadHospital()
  },

  methods: {
    load() {
      this.loading = true
      this.query.userId = this.user.id
      this.$http.get("/order", {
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

    // 订单编辑
    handleEdit(row) {
      this.orderDialog.dialogTitle = '订单编辑';
      this.orderDialog.form = row
      this.data = []
      this.orderDialog.form.servicesIds = []
      //查询所有服务
      this.$http.get('/services/all').then(res => {
        this.servicesList = res.data;
        res.data.forEach(r => {
          var services = { 'key': r.id, 'label': r.serviceName + '（' + r.price + ' / ' + r.unit + '）' }
          this.data.push(services);
        });
      });
      //查询已选服务
      this.$http.get(`/item/all/${row.id}`).then(res => {
        res.data.forEach(r => {
          this.orderDialog.form.servicesIds.push(r.servicesId);
        });
      });
      this.orderDialog.dialogVisible = true;
      this.$nextTick(() => {
        // 清除提示
        this.$refs.orderForm.clearValidate();
      })
    },

    // 预约保存
    handleOrderSave() {
      this.$refs.orderForm.validate((valid) => {
        if (valid) {
          this.$http.put("/order", this.orderDialog.form).then(res => {
            console.log(res)
            if (res.code === 200) {
              this.$message({
                type: "success",
                message: res.msg
              })
              this.orderDialog.dialogVisible = false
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

    // 订单服务明细
    handleView(row) {
      this.itemDialog.dialogTitle = '服务明细';
      //查询所有订单下服务
      this.$http.get(`/item/all/${row.id}`).then(res => {
        this.itemDialog.itemData = res.data;
      });
      this.itemDialog.dialogVisible = true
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

    //缴费
    handlePay(row) {
      // 二次确认
      this.$confirm('确定缴费吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$http.put('/order/pay', { 'id': row.id }).then(res => {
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

    //评价
    handleEvaluate(row) {
      this.evaluateDialog.form = { 'userId': this.user.id, 'employeeId': row.employeeId }
      this.evaluateDialog.dialogTitle = "评价"
      this.evaluateDialog.dialogVisible = true
      this.$nextTick(() => {
        //清除提示
        this.$refs.evaluateForm.clearValidate();
      })
    },

    //保存评价信息
    handleEvaluateSave() {
      this.$refs.evaluateForm.validate((valid) => {
        if (valid) {
          this.$http.post("/evaluate", this.evaluateDialog.form).then(res => {
            console.log(res)
            if (res.code === 200) {
              this.$message({
                type: "success",
                message: res.msg
              })
              this.evaluateDialog.dialogVisible = false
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


    // 取消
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


    // 删除按钮事件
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

    //获取所有医院
    loadHospital() {
      this.$http.get("/hospital/all").then(res => { this.hospitalList = res.data })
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
    },


  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-transfer-panel {
  width: 300px !important;
}
</style>
