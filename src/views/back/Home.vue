<template>
  <div>
    <el-row :gutter="10">
      <el-col :span="24" v-if="user.role == 0">
        <el-row :gutter="10">
          <el-col :span="8">
            <el-card class="box-card">
              <el-statistic group-separator="," :precision="0" :value="count.totalUserNum" title="总用户数"></el-statistic>
            </el-card>
          </el-col>
          <el-col :span="8">
            <el-card class="box-card">
              <el-statistic group-separator="," :precision="0" :value="count.totalEmployeeNum" title="总陪诊师"></el-statistic>
            </el-card>
          </el-col>
          <el-col :span="8">
            <el-card class="box-card">
              <el-statistic group-separator="," :precision="0" :value="count.totalOrderNum" title="总订单数"></el-statistic>
            </el-card>
          </el-col>
        </el-row>
      </el-col>
      <el-col :span="24" v-if="user.role == 1">
        <el-card class="box-card">
          <div class="welcome">
            陪诊陪护预约服务平台
          </div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card class="box-card">
          <div id="chartBing" :style="{ height: '520px', padding:'10px'}" v-if="user.role == 0"></div>
          <div class="welcome" v-else>
            <img src="@/assets/images/welcome.png">
          </div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card class="box-card">
          <el-table :data="noticeList" stripe style="width: 100%">
            <el-table-column prop="title" label="公告主题">
            </el-table-column>
            <el-table-column prop="createTime" label="发布时间">
            </el-table-column>
            <el-table-column label="操作" :width="80">
              <template slot-scope="scope">
                <el-button type="text" icon="el-icon-view" @click="handleDetail(scope.row)">详情</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
        <el-card class="box-card">
          <div id="chartZheXian" :style="{ height: '355px', padding:'10px'}"></div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 编辑弹出框 -->
    <el-dialog :visible.sync="dialogVisible" width="60%">
      <span slot="title" class="el-dialog__title">
        <i class="el-icon-edit-outline"></i>
        {{dialogTitle}}
      </span>
      <el-card>
        <article class="article">
          <h1 class="page-title">{{notice.title}}</h1>
          <div class="post-info">
            <span class="yiafa icon-time">{{notice.createTime}}</span>
          </div>
          <div class="article-content" v-html="notice.content">
          </div>
        </article>
      </el-card>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>

export default {
  name: 'dashboard',
  data() {
    return {
      noticeList: [],
      dialogVisible: false,
      dialogTitle: '',
      notice: {},
      count: {}
    };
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
    load() {

      //陪诊师统计
      let chartBing;
      let chartBingOption;
      if (this.user.role == 0) {
        chartBing = this.$echarts.init(document.getElementById('chartBing'));
        chartBingOption = {
          title: {
            text: '陪诊师统计',
            subtext: '',
            left: 'center'
          },
          tooltip: {
            trigger: 'item'
          },
          legend: {
            orient: 'vertical',
            trigger: 'item',
            left: 'left'
          },
          toolbox: {
            show: true,
            feature: {
              mark: { show: true },
              dataView: { show: true, readOnly: false },
              restore: { show: true },
              saveAsImage: { show: true }
            }
          },
          series: [
            {
              name: '陪诊师统计',
              type: 'pie',
              radius: [50, 150],
              center: ['50%', '60%'],
              roseType: 'area',
              itemStyle: {
                borderRadius: 8
              },
              data: [],
              label: {
                show: true, // 显示数值
                position: 'outside', // 数值显示的位置，'outside' 表示在扇区外侧
                formatter: '{b}: {c} ({d}%)' // 数值的格式，{b} 是数据项名称，{c} 是数值，{d} 是百分比
              },
            }
          ]
        }
      }

      let chartZheXian = this.$echarts.init(document.getElementById('chartZheXian'));;
      let chartZheXianOption = {
        legend: {
          data: ['营业金额统计']
        },
        grid: {
          left: '3%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          name: '月份',
          data: []
        },
        yAxis: {
          type: 'value',
          name: '营业额'
        },
        series: [
          {
            name: '营业金额统计',
            data: [],
            type: 'line',
            itemStyle: {
              normal: {
                label: {
                  show: true
                },
              }
            }
          }
        ]
      }
      var employeeId = this.user.role == 1 ? this.user.id : - 1
      this.$http.get(`/count/${employeeId}`).then(res => {
        if (res.code === 200) {
          this.count = res.data;
          this.noticeList = res.data.noticeList
          const dayList = res.data.dayList;
          const amountList = res.data.amountList
          const employeeList = res.data.employeeList
          if (this.user.role == 0) {
            // 绘制饼状图
            chartBingOption.series[0].data = employeeList;
            chartBing.setOption(chartBingOption);
          }
          //绘制折线图
          chartZheXianOption.xAxis.data = dayList;
          chartZheXianOption.series[0].data = amountList;
          chartZheXian.setOption(chartZheXianOption);
        }
      })

    },

    //详情
    handleDetail(row) {
      this.dialogTitle = '公告详情'
      this.notice = row;
      this.dialogVisible = true;
    },

  }
};
</script>


<style scoped>
.box-card {
  margin-bottom: 10px;
}
.welcome h2 {
  height: 375px;
  line-height: 375px;
  text-align: center;
}

.welcome img {
  width: 100%;
  height: 520px;
}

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
