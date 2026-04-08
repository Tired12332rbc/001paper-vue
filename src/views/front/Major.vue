<template>
  <div>
    <el-row :gutter="15">
      <el-col :span="18">
        <div class="box-card">
          <div class="cates-label-wrap">
            <span class="label">专业门类：</span>
            <div class="label-content">
              <div class="nav-list">
                <router-link class="nav-item" to="/major"><span class="tag-item">全部</span> </router-link>
                <router-link class="nav-item" v-for="(item,index) in classifyList" :key="index" :to="{'path':`/major?c=${item.id}`}">
                  <span class="tag-item">{{item.classifyName}}</span>
                </router-link>
              </div>
            </div>
          </div>
        </div>
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <span>专业信息</span>
            </div>
            <div v-if="total > 0">
              <div>
                <div v-for="item in majorList" :key="item.id" class="major-list">
                  <router-link :to="{'path':`/major/info?id=${item.id}`}" class="schoolItem">
                    <div class="majorName">{{item.majorName}}</div>
                    <div class="majorTags">
                      <span>开设院校：{{item.collegeName}}</span>
                      <span>专业代码：{{item.majorNo}}</span>
                      <span>修业年限：{{item.learnYears}}</span>
                      <span>授予学位：{{item.degree}}</span>
                    </div>
                    <div class="majorOperate">
                      <el-button type="warning" icon="el-icon-edit">填报</el-button>
                    </div>
                  </router-link>
                </div>
              </div>
              <!-- 分页组件 -->
              <div class="page-box">
                <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page.sync="query.pageNum" :page-sizes="[10, 20, 50]" :page-size="query.pageSize" layout="total, sizes, prev, pager, next, jumper" :total="total">
                </el-pagination>
              </div>
            </div>
            <el-empty v-else description="暂无数据..."></el-empty>
          </el-card>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <span>人气院校</span>
            </div>
            <div class="whitebg down-suiji">
              <ul>
                <li v-for="(item,index) in clickCollegeList" :key="index">
                  <router-link :to="{'path':`/college/info?id=${item.id}`}">
                    <i v-if="item.logo"><img :src="item.logo"></i>
                    <p>{{item.collegeName}}</p>
                    <span class="down-info">
                      <!-- <i class="el-icon-time"> {{dateFormat(item.createTime,'YYYY-MM-DD')}}</i> -->
                      <i class="el-icon-view"> {{item.clickNum}}</i>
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
  name: "Major",
  data() {
    return {
      query: {
        pageNum: 1,
        pageSize: 10
      },
      total: 0,
      classifyList: [],
      majorList: [],
      clickCollegeList: []
    }
  },
  mounted() {
    this.load()
    this.loadAllMajor()
    // this.loadDiscussForum()
    this.loadClickCollege()
  },
  methods: {

    load() {
      var c = this.$route.query.c;
      var kd = this.$route.query.kd;
      if (c) {
        this.query.classifyId = c;
      }
      if (kd) {
        this.query.majorName = kd;
      }
      this.$http.get("/major", {
        params: this.query
      }).then(res => {
        this.majorList = res.data.records
        this.total = res.data.total
      })
    },



    // 搜索按钮
    handleSearch() {
      this.$set(this.query, 'pageNum', 1);
      this.load();
    },



    // 加载所有专业门类
    loadAllMajor() {
      this.$http.get("/classify/all").then(res => {
        if (res.code === 200) {
          this.classifyList = res.data;
        }
      })
    },


    // 人气院校
    loadClickCollege() {
      this.$http.get("/college/click/6").then(res => {
        if (res.code === 200) {
          this.clickCollegeList = res.data;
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

.major-list {
  padding: 15px 0;
  border-bottom: 1px dashed #eee;
  position: relative;
  cursor: pointer;
}

.majorName {
  font-size: 16px;
  color: #000;
  margin-bottom: 10px;
  font-weight: 600;
  transition: all 0.4s;
}

.majorTags span {
  font-size: 14px;
  color: #555;
  display: inline-block;
  padding-right: 13px;
  position: relative;
  margin-right: 13px;
  border-right: 1px solid #555;
  line-height: 15px;
}

.majorTags span:last-child {
  border: none;
  padding: 0;
  margin: 0;
}

.majorOperate {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

/* 右侧新闻列表开始 */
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
  width: 50px;
  height: 50px;
  border-radius: 5px;
  float: left;
  margin: 0 17px 0 0;
  display: inline;
  overflow: hidden;
  border: 1px solid #eee;
  padding: 10px;
}

.down-suiji li a > i > img {
  width: 100%;
  height: 100%;
}

.down-suiji ul li p {
  line-height: 20px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.down-suiji span.down-info {
  font-size: 12px;
  color: #9b9b9b;
  display: block;
  overflow: hidden;
  margin-top: 10px;
}

.down-suiji span.down-info i {
  margin-right: 8px;
}
</style>