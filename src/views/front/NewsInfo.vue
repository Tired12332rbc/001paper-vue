<template>
  <div>
    <el-row :gutter="15">
      <el-col :span="18">
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <el-page-header @back="$router.back()" :content="news.title">
              </el-page-header>
            </div>
            <article class="article">
              <h1 class="page-title">{{news.title}}</h1>
              <div class="post-info">
                <span class="el-icon-time"> {{news.createTime}}</span>
              </div>
              <div class="smalltext">
                <div>
                  {{news.summary}}
                </div>
              </div>
              <div class="article-content" v-html="news.content">
              </div>
            </article>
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
                      <i class="el-icon-view"> {{item.clickNum}}</i>
                      <i class="el-icon-time"> {{dateFormat(item.createTime,'YYYY-MM-DD')}}</i>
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
  name: "NewsInfo",
  data() {
    return {
      user: this.$store.state.user,
      news: '',
      form: {},
      query: {
        pageNum: 1,
        pageSize: 10
      },
      total: 0,
      // 阅读排行
      clickNewsList: [],
    }
  },

  mounted() {
    this.info()
    this.loadClickNews()
  },
  methods: {
    info() {
      this.$http.get(`/news/${this.$route.query.id}`).then(res => {
        if (res.code === 200) {
          this.news = res.data;
        } else {
          this.$message({
            type: "error",
            message: res.msg
          })
        }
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


    dateFormat(date, format) {
      return dateFormat(date, format);
    }

  }


}
</script>
<style scoped>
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

.article .post-info span {
  font-size: 12px;
  margin-right: 10px;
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
