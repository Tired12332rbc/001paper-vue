<template>
  <div>
    <el-row :gutter="15">
      <el-col :span="18">
        <div class="box-card">
          <div class="cates-label-wrap">
            <div class="label-content">
              <div class="nav-list">
                <router-link class="nav-item" to="/employee"><span class="tag-item">全部</span> </router-link>
                <router-link class="nav-item" to="/employee?w=0"><span class="tag-item">1-3年</span> </router-link>
                <router-link class="nav-item" to="/employee?w=1"><span class="tag-item">3-5年</span> </router-link>
                <router-link class="nav-item" to="/employee?w=2"><span class="tag-item">5-10年</span> </router-link>
                <router-link class="nav-item" to="/employee?w=3"><span class="tag-item">10年以上</span> </router-link>
              </div>
            </div>
          </div>
        </div>
        <div class="box-card">
          <el-card>
            <div slot="header">
              <span>陪诊人员</span>
            </div>
            <div v-if="total > 0">
              <ul class="post-list layout-product">
                <li class="post-item product" v-for="(item,index) in employeeList" :key="index">
                  <router-link :to="{'path':`/employee/info?id=${item.id}`}" class="post-thumbs">
                    <div class="thumbs-item">
                      <img :alt="item.nickname" :src="item.avatar">
                    </div>
                    <h2 class="title-line-auto">
                      <span class="post-title">{{item.nickname}}</span>
                    </h2>
                    <p class="tb-excerpt">{{item.sign ? item.sign : '这个人很懒，什么也没有留下..'}}</p>
                    <div class="post-tag">
                      <span>{{item.sex == 0 ? '男' : '女'}}</span>
                      <span>
                        <template v-if="item.edu == 0">大专</template>
                        <template v-else-if="item.edu == 1">本科</template>
                        <template v-else-if="item.edu == 2">硕士</template>
                        <template v-else>博士</template>经验
                      </span>
                      <span>
                        <template v-if="item.workingYears == 0">1-3年</template>
                        <template v-else-if="item.workingYears == 1">3-5年</template>
                        <template v-else-if="item.workingYears == 2">5-10年</template>
                        <template v-else>10年以上</template>经验
                      </span>
                      <span>{{item.score}}分</span>
                    </div>
                  </router-link>
                </li>
              </ul>
              <!-- 分页组件 -->
              <div class="page-box">
                <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page.sync="query.pageNum" :page-sizes="[12, 20, 50]" :page-size="query.pageSize" layout="total, sizes, prev, pager, next, jumper" :total="total">
                </el-pagination>
              </div>
            </div>
            <el-empty description="这里什么都没有哦" v-else></el-empty>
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
                  <router-link :to="{'path':`/employee/info?id=${item.id}`}">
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
  </div>
</template>

<script>
import { dateFormat } from '@/utils/utils'

export default {
  name: "Designer",
  data() {
    return {
      query: {
        pageNum: 1,
        pageSize: 10
      },
      total: 0,
      employeeList: [],
      //评分排行
      employeeScoreTopList: [],
    }
  },
  mounted() {
    this.load()
    this.laodEmployeeScoreTopList();
  },
  methods: {

    load() {
      var w = this.$route.query.w;
      var kd = this.$route.query.kd;
      if (w) {
        this.query.workingYears = w;
      }
      if (kd) {
        this.query.nickname = kd;
      }
      this.query.checked = 1
      this.query.status = 0
      this.$http.get("/employee", {
        params: this.query
      }).then(res => {
        this.employeeList = res.data.records
        this.total = res.data.total
      })
    },

    //评分排行
    laodEmployeeScoreTopList() {
      this.$http.get("/employee/score/6").then(res => {
        if (res.code === 200) {
          this.employeeScoreTopList = res.data;
        }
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
    },

    dateFormat(date, format) {
      return dateFormat(date, format);
    }
  },
}
</script>

<style lang="scss" scoped>
.cates-label-wrap {
  height: 44px;
  display: flex;
  align-items: center;
  overflow-x: auto;
  border-radius: 4px;
  border: 1px solid #ebeef5;
  background-color: #fff;
  overflow: hidden;
  color: #303133;
  transition: 0.3s;
  padding: 30px 15px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
.cates-label-wrap .label {
  flex: 0 0 auto;
  font-size: 14px;
  margin-right: 12px;
}
.cates-label-wrap .label-content {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.nav-list {
  flex: 1;
  display: flex;
}
.nav-list .nav-item {
  flex: 0 0 auto;
  margin-right: 12px;
}
.tag-item {
  display: flex;
  justify-content: center;
  align-items: center;
  color: #8a919f;
  font-size: 14px;
  border: 1px solid #eee;
  padding: 4px 6px;
  border-radius: 8px;
  line-height: 20px;
}
.tag-item.active {
  border: 0;
  padding: 5px 7px;
  background-color: #f2f3f5;
  font-weight: 500;
}

/** 人员列表  */
.post-list {
  display: flex;
  flex-wrap: wrap;
  margin-right: -24px;
}
.post-list .post-item {
  flex-grow: 0;
  flex-shrink: 0;
  width: calc(25% - 15px);
  margin: 0 15px 15px 0;
  vertical-align: text-top;
  background: #fff;
  overflow: hidden;
  padding: 10px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  border-radius: 20px;
}

.post-list .thumbs-item {
  position: relative;
  width: 100%;
  margin-bottom: 12px;
  overflow: hidden;
}

.post-list .thumbs-item img {
  border-radius: 8px;
  width: 100%;
  height: 180px;
}
.post-list .post-title {
  text-align: center;
  color: #202935;
  cursor: pointer;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.post-list .tb-excerpt {
  max-height: 40px;
  font-size: 13px;
  margin-top: 8px;
  line-height: 20px;
  text-align: center;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  text-overflow: ellipsis;
  overflow: hidden;
  overflow-wrap: break-word;
}

.post-list .post-tag {
  margin-top: 8px;
  margin-right: -16px;
  margin-left: -8px;
  padding-top: 0;
  height: 28px;
  text-align: center;
  overflow: hidden;
}

.post-tag span {
  display: inline-block;
  margin-right: 10px;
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
</style>