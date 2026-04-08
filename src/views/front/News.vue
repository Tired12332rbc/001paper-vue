<template>
  <div>
    <el-row :gutter="15">
      <el-col :span="18">
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <span>最新新闻</span>
            </div>
            <ul class="bloglist" v-if="total > 0">
              <!--单图-->
              <li v-for="item in newsList" :key="item.id">
                <span class="blogpic imgscale" v-if="item.cover">
                  <router-link :to="{'path':`/news/info?id=${item.id}`}"><img :src="item.cover" alt=""></router-link>
                </span>
                <h3 class="blogtitle">
                  <router-link :to="{'path':`/news/info?id=${item.id}`}">{{item.title}}</router-link>
                </h3>
                <p class="bloginfo">
                  <span><i class="el-icon-view"> {{item.clickNum}}</i></span>
                  <span><i class="el-icon-time"> {{item.createTime}}</i></span>
                </p>
                <p class="blogtext" v-html="item.summary"></p>
              </li>
            </ul>
            <!-- 分页组件 -->
            <div class="page-box" v-if="total > 0">
              <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page.sync="query.pageNum" :page-sizes="[10, 20, 50]" :page-size="query.pageSize" layout="total, sizes, prev, pager, next, jumper" :total="total">
              </el-pagination>
            </div>
            <el-empty v-else description="暂无新闻..."></el-empty>
          </el-card>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <span>点击排行</span>
            </div>
            <div class="whitebg down-suiji">
              <ul>
                <li v-for="(item,index) in clickNewsList" :key="index">
                  <router-link :to="{'path':`/news/info?id=${item.id}`}"><i v-if="item.cover"><img :src="item.cover"></i>
                    <p>{{item.title}}</p>
                    <span class="down-info">
                      <i class="el-icon-time"> {{dateFormat(item.createTime,'YYYY-MM-DD')}}</i>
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
  name: "News",
  data() {
    return {
      query: {
        title: '',
        pageNum: 1,
        pageSize: 10
      },
      total: 0,
      newsList: [],
      // 阅读排行
      clickNewsList: [],
    }
  },
  mounted() {
    this.load()
    this.loadClickNews()
  },
  methods: {

    load() {
      this.query.type = 1;
      this.$http.get("/news", {
        params: this.query
      }).then(res => {
        this.newsList = res.data.records
        this.total = res.data.total
      })
    },


    //查询新闻点击排行
    loadClickNews() {
      this.$http.get("/news/click/6").then(res => {
        if (res.code === 200) {
          this.clickNewsList = res.data;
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

/** 右侧点击排行 */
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
  width: 100px;
  height: 70px;
  border-radius: 5px;
  float: left;
  margin: 0 17px 0 0;
  display: inline;
  overflow: hidden;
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