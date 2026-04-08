<template>
  <div>
    <el-row :gutter="15">
      <el-col :span="18">
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <span>医院信息</span>
            </div>
            <ul class="bloglist" v-if="total > 0">
              <!--单图-->
              <li v-for="item in hospitalList" :key="item.id">
                <span class="blogpic imgscale" v-if="item.cover">
                  <router-link :to="{'path':`/hospital/info?id=${item.id}`}"><img :src="item.cover" alt=""></router-link>
                </span>
                <h3 class="blogtitle">
                  <router-link :to="{'path':`/hospital/info?id=${item.id}`}">{{item.hospitalName}}</router-link>
                </h3>
                <p class="bloginfo">
                  <span>
                    <i class="el-icon-house">
                      <template v-if="item.hospitalType == 0">
                        综合性医院
                      </template>
                      <template v-else-if="item.hospitalType == 1">
                        中医医院
                      </template>
                      <template v-else-if="item.hospitalType == 2">
                        中西医结合
                      </template>
                      <template v-else-if="item.hospitalType == 3">
                        民族医医院
                      </template>
                      <template v-else>
                        专科医院
                      </template>
                    </i></span>
                  <span>
                    <i class="el-icon-star-off">
                      <template v-if="item.grade == 0">
                        一级
                      </template>
                      <template v-else-if="item.grade == 1">
                        二级
                      </template>
                      <template v-else>
                        三级
                      </template>
                      <template v-if="item.level == 0">
                        甲等
                      </template>
                      <template v-else-if="item.level == 1">
                        乙等
                      </template>
                      <template v-else>
                        丙等
                      </template>
                    </i>
                  </span>
                  <span><i class="el-icon-phone-outline"> {{item.telephone}}</i></span>
                  <span><i class="el-icon-position"> {{item.address}}</i></span>
                </p>
                <p class="blogtext" v-html="item.brief"></p>
              </li>
            </ul>
            <!-- 分页组件 -->
            <div class="page-box" v-if="total > 0">
              <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page.sync="query.pageNum" :page-sizes="[10, 20, 50]" :page-size="query.pageSize" layout="total, sizes, prev, pager, next, jumper" :total="total">
              </el-pagination>
            </div>
            <el-empty v-else description="暂无数据..."></el-empty>
          </el-card>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <span>服务量排行</span>
            </div>
            <div class="whitebg down-suiji">
              <ul>
                <li v-for="(item,index) in employeeOrderTopList" :key="index">
                  <router-link :to="{'path':`/employee/info?id=${item.id}`}">
                    <i><img :src="item.avatar"></i>
                    <p>{{item.nickname}}</p>
                    <span class="down-info">
                      <i class="el-icon-user"> {{item.orderNum}} 次</i>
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
  name: "Hospital",
  data() {
    return {
      query: {
        pageNum: 1,
        pageSize: 10
      },
      total: 0,
      hospitalList: [],
      // 服务量排行
      employeeOrderTopList: [],
    }
  },
  mounted() {
    this.load()
    this.loadEmployeeOrderTopList()
  },
  methods: {

    load() {
      var kd = this.$route.query.kd;
      if (kd) {
        this.query.hospitalName = kd;
      }
      this.query.type = 1;
      this.$http.get("/hospital", {
        params: this.query
      }).then(res => {
        this.hospitalList = res.data.records
        this.total = res.data.total
      })
    },


    //查询服务量排行
    loadEmployeeOrderTopList() {
      this.$http.get("/employee/order/6").then(res => {
        if (res.code === 200) {
          this.employeeOrderTopList = res.data;
        }
      })
    },

    // 搜索按钮
    handleSearch() {
      this.$set(this.query, 'pageNum', 1);
      this.load();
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
<style scoped>
/* 新闻样式开始 */
.bloglist li {
  overflow: hidden;
  margin-bottom: 10px;
  border-bottom: #eee 1px dashed;
  padding-bottom: 10px;
  position: relative;
  min-height: 120px;
}

.bloglist li:hover .blogtitle a {
  color: #337ab7;
}

.blogtitle {
  margin: 5px 0;
  font-size: 18px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.blogpic {
  float: left;
  width: 23.2%;
  height: 140px;
  margin-right: 20px;
  display: block;
  overflow: hidden;
  border-radius: 5px;
  position: relative;
}

.blogpic img {
  width: 100%;
  height: 140px;
}

.bplist {
  display: block;
  overflow: hidden;
}

.bplist a {
  display: block;
  float: left;
  width: 25%;
  overflow: hidden;
}

.blogtext {
  font-size: 14px;
  color: #666;
  line-height: 22px;
  overflow: hidden;
  text-overflow: ellipsis;
  -webkit-box-orient: vertical;
  display: -webkit-box;
  -webkit-line-clamp: 3;
}

.bloginfo {
  margin-bottom: 5px;
  overflow: hidden;
  color: #999;
  line-height: 30px;
}

.bloginfo span {
  margin-right: 10px;
  font-size: 12px;
}

.viewmore {
  right: 10px;
  bottom: 20px;
  position: absolute;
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