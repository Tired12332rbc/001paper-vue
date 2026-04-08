<template>
  <div>
    <el-row :gutter="15">
      <el-col :span="18">
        <el-carousel height="250px">
          <el-carousel-item>
            <img src="@/assets/images/banner1.jpg" />
          </el-carousel-item>
          <el-carousel-item>
            <img src="@/assets/images/banner2.jpg" />
          </el-carousel-item>
        </el-carousel>
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <span>最新资讯</span>
            </div>
            <ul class="bloglist">
              <!--单图-->
              <li v-for="item in latestNewsList" :key="item.id">
                <span class="blogpic imgscale" v-if="item.cover">
                  <router-link :to="{'path':`/news/info?id=${item.id}`}"><img :src="item.cover" alt=""></router-link>
                </span>
                <h3 class="blogtitle">
                  <router-link :to="{'path':`/news/info?id=${item.id}`}">{{item.title}}</router-link>
                </h3>
                <p class="bloginfo">
                  <span><i class="el-icon-time"> {{item.createTime}}</i></span>
                  <span><i class="el-icon-view"> {{item.clickNum}}</i></span>
                </p>
                <p class="blogtext" v-html="item.summary"></p>
              </li>
            </ul>
          </el-card>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <span>系统公告</span>
            </div>
            <div class="wztitle-list">
              <ul>
                <li v-for="(item,index) in latestNoticeList" :key="index">
                  <span>{{dateFormat(item.createTime)}}</span>
                  <router-link :to='{"path":`/notice/info?id=${item.id}`}'><i>{{index+1}}.</i>{{item.title}}</router-link>
                </li>
              </ul>
            </div>
          </el-card>
        </div>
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
  name: "Index",
  data() {
    return {
      // 最新资讯
      latestNewsList: [],
      // 最新公告
      latestNoticeList: [],
      //评分排行
      employeeScoreTopList: [],
    }
  },

  mounted() {
    this.loadLatestNewsList()
    this.loadLatestNoticeList()
    this.laodEmployeeScoreTopList();
  },

  methods: {


    //查询最新资讯
    loadLatestNewsList() {
      this.$http.get("/news/latest/10").then(res => {
        if (res.code === 200) {
          this.latestNewsList = res.data;
        }
      })
    },


    //查询最新公告
    loadLatestNoticeList() {
      this.$http.get("/notice/latest/5").then(res => {
        if (res.code === 200) {
          this.latestNoticeList = res.data;
        }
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

    dateFormat(date, format) {
      return dateFormat(date, format);
    },

  }
}
</script>

<style scoped>
.el-carousel {
  margin-bottom: 15px;
  border: 1px solid #e6e6e6;
  border-radius: 4px;
}

.el-carousel__item img {
  width: 100%;
  height: 100%;
}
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

/* 右侧公告通知列表样式开始 */
.wztitle-list li {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  line-height: 34px;
  position: relative;
}

.wztitle-list li span {
  float: right;
  color: #888;
  font-size: 12px;
}

.wztitle-list li a i {
  margin-right: 5px;
  font-weight: bold;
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
