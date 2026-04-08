<template>
  <div>
    <el-row :gutter="15">
      <el-col :span="18">
        <div class="box-card">
          <el-card>
            <div slot="header">
              <el-page-header @back="$router.back()" :content="employee.nickname">
              </el-page-header>
            </div>
            <div class="post-item">
              <router-link :to="{'path':`/employee/info?id=${employee.id}`}" class="post-thumbs">
                <div class="thumbs-item">
                  <img :alt="employee.nickname" :src="employee.avatar">
                </div>
              </router-link>
              <div class="post-main">
                <h2 class="title-line-auto">
                  <router-link :to="{'path':`/employee/info?id=${employee.id}`}" class="post-title">
                    {{employee.nickname}}
                  </router-link>
                </h2>
                <div class="post-info">
                  <span class="el-icon-user" title="服务量"> {{employee.orderNum}}</span>
                  <span class="fa fa-heart-o" title="收藏量"> {{employee.collectNum}}</span>
                  <span class="el-icon-star-off" title="评分"> {{employee.score}} 分</span>
                </div>
                <p class="post-content">{{employee.sign ? employee.sign : '这个人很懒，什么也没有留下！'}}</p>
                <div class="post-tag">
                  <span>{{employee.sex == 0 ? '男' : '女'}}</span>
                  <span>
                    <template v-if="employee.edu == 0">大专</template>
                    <template v-else-if="employee.edu == 1">本科</template>
                    <template v-else-if="employee.edu == 2">硕士</template>
                    <template v-else>博士</template>经验
                  </span>
                  <span>
                    <template v-if="employee.workingYears == 0">1-3年</template>
                    <template v-else-if="employee.workingYears == 1">3-5年</template>
                    <template v-else-if="employee.workingYears == 2">5-10年</template>
                    <template v-else>10年以上</template>经验
                  </span>
                  <span>{{employee.score}}分</span>
                </div>
                <div class="post-actions">
                  <el-button type="primary" icon="el-icon-star-off" @click="handleCollect(employee.id)" :disabled="user.role != 2">收藏</el-button>
                  <el-button type="warning" icon="el-icon-circle-check" @click="handleOrder(employee.id)" :disabled="user.role != 2">预约</el-button>
                </div>
              </div>
            </div>
            <div class="experience">
              <el-tabs value="first">
                <el-tab-pane label="经验" name="first">
                  <div class="product-content" v-html="employee.resume ? employee.resume : '暂无介绍'"></div>
                </el-tab-pane>
                <el-tab-pane label="评价" name="second">
                  <div v-if="evaluate.total > 0">
                    <ul class="commentlist">
                      <li class="comment-content" v-for="(item, index) of evaluate.evaluateList" :key="index">
                        <div class="comment-avatar">
                          <img class="avatar" :src="item.avatar" alt="" draggable="false">
                        </div>
                        <div class="comment-main">
                          <div>
                            <h2 class="nickname">
                              {{item.nickname}}
                              <span class="time"> {{item.createTime}}</span>
                            </h2>
                            <div class="comment-box">
                              <el-rate v-model="item.score" show-text :texts="evaluate.texts" disabled></el-rate>
                              <p>{{item.content}}</p>
                              <p v-if="item.reply">
                                <el-tag type="primary">陪诊师</el-tag>{{item.reply}}
                              </p>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                    <!-- 分页组件 -->
                    <div class="page-box">
                      <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page.sync="evaluate.query.pageNum" :page-sizes="[10, 20, 50]" :page-size="evaluate.query.pageSize" layout="total, sizes, prev, pager, next, jumper" :total="evaluate.total">
                      </el-pagination>
                    </div>
                  </div>
                  <el-empty description="暂无评价..." v-else></el-empty>
                </el-tab-pane>
              </el-tabs>
            </div>
          </el-card>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <span>评分排行</span>
            </div>
            <div class="whitebg down-suiji">
              <ul>
                <li v-for="(item,index) in employeeScoreTopList" :key="index">
                  <router-link :to="{'path':`/designer/info?id=${item.id}`}">
                    <i><img :src="item.avatar"></i>
                    <p>{{item.nickname}}</p>
                    <span class="down-info">
                      <i class="el-icon-star-off"> {{item.score}} 分</i>
                    </span>
                  </router-link>
                </li>
              </ul>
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
  </div>

</template>

<script>
import { dateFormat } from '@/utils/utils'

export default {
  name: "EmployeeInfo",
  data() {
    return {
      employee: {},
      evaluate: {
        loading: true,
        query: {
          pageNum: 1,
          pageSize: 10
        },
        total: 0,
        evaluateList: [],
        texts: ['极差', '很差', '一般', '满意', '非常满意']
      },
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
      employeeScoreTopList: [],
    }
  },
  computed: {
    user() {
      return this.$store.state.user
    }
  },
  mounted() {
    //查询活动信息
    this.getInfo()
    this.loadHospital()
    this.loadEvaluate()
    this.laodemployeeScoreTopList();
  },
  methods: {

    getInfo() {
      this.$http.get(`/employee/${this.$route.query.id}`).then(res => {
        if (res.code === 200) {
          this.employee = res.data;
        } else {
          this.$message({
            type: "error",
            message: res.msg
          })
        }
      })
    },

    //加载评价
    loadEvaluate() {
      this.evaluate.query.employeeId = this.$route.query.id
      this.$http.get("/evaluate", {
        params: this.evaluate.query
      }).then(res => {
        this.evaluate.evaluateList = res.data.records
        this.evaluate.total = res.data.total
      })
    },

    //收藏
    handleCollect(employeeId) {
      if (!this.user.id) {
        this.$message({
          type: "error",
          message: "操作失败，请先登录系统！"
        })
        return;
      }
      // 二次确认
      this.$confirm('确定要收藏吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$http.post("/collect", { 'userId': this.user.id, 'employeeId': employeeId }).then(res => {
          console.log(res)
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
        })
      })
    },

    // 预约
    handleOrder(employeeId) {
      this.data = []
      this.value = []
      this.orderDialog.dialogTitle = "我要预约"
      this.orderDialog.form = { 'userId': this.user.id, 'employeeId': employeeId };
      //查询所有服务
      this.$http.get('/services/all').then(res => {
        this.servicesList = res.data;
        res.data.forEach(r => {
          var services = { 'key': r.id, 'label': r.serviceName + '（' + r.price + ' / ' + r.unit + '）' }
          this.data.push(services);
        });
      });
      this.orderDialog.dialogVisible = true;
      this.$nextTick(() => {
        //清除提示
        this.$refs.orderForm.clearValidate();
      })
    },

    //预约保存
    handleOrderSave() {
      this.$refs.orderForm.validate((valid) => {
        if (valid) {
          this.$http.post("/order", this.orderDialog.form).then(res => {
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

    //获取所有医院
    loadHospital() {
      this.$http.get("/hospital/all").then(res => { this.hospitalList = res.data })
    },

    //评分排行
    laodemployeeScoreTopList() {
      this.$http.get("/employee/score/6").then(res => {
        if (res.code === 200) {
          this.employeeScoreTopList = res.data;
        }
      })
    },

    dateFormat(date, format) {
      return dateFormat(date, format);
    },

    //切换每页数据条数
    handleSizeChange(pageSize) {
      this.$set(this.evaluate.query, 'pageSize', pageSize);
      this.load()
    },

    //切换页码
    handleCurrentChange(pageNum) {
      this.$set(this.evaluate.query, 'pageNum', pageNum);
      this.load()
    },

  }


}
</script>

<style lang="scss" scoped>
/** 详情 */
.post-item {
  position: relative;
  display: flex;
  overflow: hidden;
  background: #fff;
}

.post-item .post-thumbs {
  margin-right: 24px;
  flex: 0 0 200px;
  height: 180px;
}

.post-item .thumbs-item {
  width: 100%;
  height: 100%;
  border-radius: 4px;
}

.post-item .thumbs-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border: 1px solid #eee;
  border-radius: 8px;
}

.post-item .post-main {
  flex: 1;
}

.post-main h2 {
  margin-top: -4px;
  margin-bottom: 15px;
}

.post-main .yia-cat-item {
  display: inline-block;
  margin-right: 8px;
  padding: 4px 8px;
  font-size: 12px;
  color: #fff;
  line-height: 1;
  background: #0bb27a;
  border-radius: 4px;
  vertical-align: text-bottom;
  transition: opacity 0.3s;
}

.post-main .post-title {
  color: #202935;
  font-size: 20px;
  font-weight: bold;
  line-height: 1.5;
  transition: color 0.3s;
}

.post-item .post-info {
  margin-bottom: 15px;
  color: #8d8f96;
  align-items: center;
  line-height: 1;
}

.post-item .post-info > span {
  display: inline-block;
  margin-right: 16px;
  color: #8a8a8a;
  font-size: 12px;
  line-height: 16px;
}

.post-item .post-content {
  position: relative;
  margin: 12px 0;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}

.post-item .post-actions {
  margin-top: 10px;
}

.post-item .post-tag {
  margin-bottom: 15px;
  display: flex;
  max-height: 36px;
  align-items: center;
  flex-wrap: wrap;
  padding-top: 2px;
  overflow: hidden;
}

.post-tag span {
  display: inline-block;
  margin: 8px 10px 0 0;
  padding: 4px 8px;
  max-width: calc(100% - 16px);
  font-size: 12px;
  background: #f3f5f7;
  border-radius: 4px;
  color: #8d8f96;
  vertical-align: text-bottom;
  transition: color 0.3s;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.experience {
  margin-top: 20px;
}

.product-content {
  line-height: 30px;
}

::v-deep .el-transfer-panel {
  width: 250px !important;
}

::v-deep .el-transfer-panel__body {
  height: 360px !important;
}

::v-deep .el-transfer-panel__list {
  height: 360px !important;
}

/** 评论 */
.comment {
  position: relative;
}
.comment-title {
  font-size: 12px;
  color: #999;
  float: left;
  margin-left: -46px;
  width: 36px;
  text-align: center;
}
.comment-title .avatar {
  height: 36px;
  width: 36px;
  border-radius: 50%;
  margin-bottom: 5px;
}

.discussList {
  padding: 0;
  margin: 0;
  list-style: none;
  margin-bottom: 10px;
  margin-top: 10px;
}
.comment-content {
  padding: 10px 0;
  border-bottom: #eee 1px dashed;
}

.comment-avatar {
  width: 40px;
  height: 40px;
  background-color: #fff;
  float: left;
  display: inline;
  position: relative;
  padding: 2px;
}
.comment-avatar .avatar {
  display: block;
  border-radius: 50%;
  width: 36px;
  height: 36px;
}
.comment-main {
  margin-left: 46px;
  color: #888;
  line-height: 22px;
  position: relative;
  font-size: 14px;
  word-wrap: break-word;
  max-height: 300px;
  overflow: hidden;
}

.comment-main div p {
  line-height: 32px;
}

::v-deep .comment-main div p img {
  vertical-align: middle;
}
.comment-main .nickname {
  font-size: 14px;
  font-weight: 700;
}
.comment-main span.time {
  display: inline-block;
  float: right;
  margin: 0 5px;
  font-size: 12px;
  color: #bbb;
}

.comment-box p span {
  margin-right: 5px;
}

/** 热门新闻 */
.down-suiji ul {
  padding-top: 10px;
}

.down-suiji ul li {
  margin-bottom: 20px;
  border-bottom: 1px dotted #eee;
  padding-bottom: 10px;
  overflow: hidden;
}

.down-suiji li a > i {
  width: 60px;
  height: 60px;
  border-radius: 5px;
  float: left;
  margin: 0 17px 0 0;
  display: inline;
  overflow: hidden;
}

.down-suiji li a > i > img {
  height: 100%;
  width: 100%;
}

.down-suiji ul li p {
  line-height: 24px;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.down-suiji span.down-info {
  font-size: 12px;
  color: #9b9b9b;
  display: block;
  overflow: hidden;
  margin-top: 10px;
}

::v-deep .el-transfer-panel {
  width: 300px !important;
}
</style>