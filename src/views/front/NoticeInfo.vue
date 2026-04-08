<template>
  <div>
    <el-row :gutter="15">
      <el-col :span="18">
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <el-page-header @back="$router.back()" :content="notice.title">
              </el-page-header>
            </div>
            <article class="article">
              <h1 class="page-title">{{notice.title}}</h1>
              <div class="post-info">
                <span class="el-icon-time"> {{notice.createTime}}</span>
              </div>
              <div class="article-content" v-html="notice.content">
              </div>
            </article>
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
  name: "NoticeInfo",
  data() {
    return {
      notice: '',
    }
  },
  mounted() {
    this.info()
  },
  methods: {
    info() {
      this.$http.get(`/notice/${this.$route.query.id}`).then(res => {
        if (res.code === 200) {
          this.notice = res.data;
        } else {
          this.$message({
            type: "error",
            message: res.msg
          })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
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

.text {
  font-size: 12px;
}

.item {
  margin-bottom: 12px;
  line-height: 20px;
}

.item span {
  display: inline-block;
  width: 14px;
  height: 14px;
  line-height: 12px;
  border: 1px solid rgb(238, 178, 13);
  background: rgb(238, 178, 13);
  border-radius: 50%;
  text-align: center;
  margin-right: 5px;
  color: #fff;
}
.tip {
  margin: -15px;
}

.tip img {
  width: 100%;
  height: 220px;
}
</style>