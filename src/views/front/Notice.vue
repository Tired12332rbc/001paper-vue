<template>
  <div>
    <el-row :gutter="15">
      <el-col :span="18">
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <span>系统公告</span>
            </div>
            <ul class="plaintexts" v-if="total > 0">
              <li v-for="(item,index) in noticeList" :key="item.id">
                <router-link :to='{"path":`/notice/info?id=${item.id}`}'><i>{{index+1}}.</i>{{item.title}}</router-link>
                <span><i class="el-icon-time"></i>{{item.createTime}}</span>
              </li>
            </ul>
            <!-- 分页组件 -->
            <div class="page-box" v-if="total > 0">
              <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page.sync="query.pageNum" :page-sizes="[10, 20, 50]" :page-size="query.pageSize" layout="total, sizes, prev, pager, next, jumper" :total="total">
              </el-pagination>
            </div>
            <el-empty v-else description="暂无公告..."></el-empty>
          </el-card>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <span>安心相伴</span>
            </div>
            <div class="tip">
              <img src="@/assets/images/tip1.jpg" />
            </div>
          </el-card>
        </div>
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <span>专业护行</span>
            </div>
            <div class="tip">
              <img src="@/assets/images/tip2.jpg" />
            </div>
          </el-card>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: "News",
  data() {
    return {
      query: {
        pageNum: 1,
        pageSize: 10
      },
      total: 0,
      noticeList: [],
    }
  },
  mounted() {
    this.load()
  },
  methods: {

    load() {
      this.$http.get("/notice", {
        params: this.query
      }).then(res => {
        this.noticeList = res.data.records
        this.total = res.data.total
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
  },
}
</script>

<style lang="scss" scoped>
/** 公告 */
.plaintexts li {
  padding: 20px 2px;
  border-bottom: 1px dashed #e1e1e1;
}

.plaintexts li a > i {
  font-size: 18px;
  font-weight: 700;
  margin-right: 10px;
}

.plaintexts span {
  float: right;
  font-size: 12px;
}

.plaintexts span i {
  margin-right: 2px;
}

.tip {
  margin: -15px;
}

.tip img {
  width: 100%;
  height: 220px;
}
</style>