<template>
  <div>
    <el-row :gutter="15">
      <el-col :span="18">
        <div class="box-card">
          <el-card>
            <div slot="header" class="clearfix">
              <el-page-header @back="$router.back()" :content="hospital.hospitalName">
              </el-page-header>
            </div>
            <div class="newstext-box">
              <div class="shopview">
                <img :src="hospital.cover" />
              </div>
              <div class="product">
                <h1>{{hospital.hospitalName}}
                </h1>
                <p>
                  <span>医院类型：</span>
                  <el-tag v-if="hospital.hospitalType == 0">
                    综合性医院
                  </el-tag>
                  <el-tag v-else-if="hospital.hospitalType == 1">
                    中医医院
                  </el-tag>
                  <el-tag v-else-if="hospital.hospitalType == 2">
                    中西医结合
                  </el-tag>
                  <el-tag v-else-if="hospital.hospitalType == 3">
                    民族医医院
                  </el-tag>
                  <el-tag v-else>
                    专科医院
                  </el-tag>
                </p>
                <p>
                  <span>医院等级：</span>
                  <el-tag>
                    <template v-if="hospital.grade == 0">
                      一级
                    </template>
                    <template v-else-if="hospital.grade == 1">
                      二级
                    </template>
                    <template v-else>
                      三级
                    </template>
                    <template v-if="hospital.level == 0">
                      甲等
                    </template>
                    <template v-else-if="hospital.level == 1">
                      乙等
                    </template>
                    <template v-else>
                      丙等
                    </template>
                  </el-tag>
                </p>
                <p><span>院长姓名：</span>{{hospital.director}}</p>
                <p><span>联系电话：</span>{{hospital.telephone}}</p>
                <p><span>医院地址：</span>
                  <el-tooltip class="item" effect="dark" content="点击可查看地图" placement="top">
                    <el-button icon="el-icon-position" @click="handleMap()">{{hospital.address}}</el-button>
                  </el-tooltip>
                </p>
                <p class="product-jianjie"><span>医院简介：</span>{{hospital.brief}} </p>
              </div>
            </div>
            <div class="clear"></div>
            <div class="product-infos">
              <el-tabs value="first">
                <el-tab-pane label="介绍" name="first">
                  <div class="product-content" v-html="hospital.detail"></div>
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

    <el-drawer title="地图" :visible.sync="map.drawer" direction="rtl" :destroy-on-close="true" size="50%">
      <span slot="title">
        {{map.hospital.hospitalName}}
      </span>
      <div style="padding:0 20px;">
        <baidu-map class="map" :center="map.center" :zoom="map.zoom" :scroll-wheel-zoom="true">
          <bm-map-type :map-types="['BMAP_NORMAL_MAP', 'BMAP_HYBRID_MAP']"></bm-map-type>
          <bm-marker :position="map.center" :dragging="true" animation="BMAP_ANIMATION_BOUNCE"></bm-marker>
        </baidu-map>
      </div>
    </el-drawer>
  </div>

</template>

<script>
import comment from '@/components/Comment'

export default {
  name: "HospitalInfo",
  components: {
    comment
  },
  data() {
    return {
      hospital: {},
      form: {},
      query: {
        pageNum: 1,
        pageSize: 10
      },
      total: 0,
      map: {
        drawer: false,
        hospital: {},
        center: {},
        zoom: 15
      },
      // 服务量排行
      employeeOrderTopList: [],
    }
  },
  computed: {
    user() {
      return this.$store.state.user
    },
  },
  mounted() {
    //查询医院信息
    this.info()
    this.loadEmployeeOrderTopList()
  },
  methods: {
    info() {
      this.$http.get(`/hospital/${this.$route.query.id}`).then(res => {
        if (res.code === 200) {
          this.hospital = res.data;
        } else {
          this.$message({
            type: "error",
            message: res.msg
          })
        }
      })
    },

    // 编辑操作
    handleMap() {
      this.map.hospital = this.hospital;
      //经度和纬度
      this.map.center.lng = this.hospital.longitude;
      this.map.center.lat = this.hospital.latitude;
      this.map.drawer = true
      console.log("map==>", this.map);
    },

    //查询服务量排行
    loadEmployeeOrderTopList() {
      this.$http.get("/employee/order/6").then(res => {
        if (res.code === 200) {
          this.employeeOrderTopList = res.data;
        }
      })
    },

  }


}
</script>

<style lang="scss" scoped>
.news-title-h1 {
  font-size: 22px;
}

.list-nums {
  height: 20px;
  line-height: 20px;
}

.list-nums i {
  margin-right: 15px;
}

.shopview {
  width: 50%;
  float: left;
  padding: 10px;
  border: 1px solid #eee;
  border-radius: 10px;
}

.shopview img {
  width: 100%;
  height: 300px;
}

.product {
  width: 46%;
  float: right;
}

.product h1 {
  font-size: 18px;
  margin: 15px 0;
}

.product p {
  margin: 10px 0;
  line-height: 25px;
}

.product-jianjie {
  overflow: hidden;
  text-overflow: ellipsis;
  -webkit-box-orient: vertical;
  display: -webkit-box;
  -webkit-line-clamp: 2;
}

.product-jianjie span {
  font-weight: normal;
}

.product span {
  display: inline-block;
}

.product-scj em {
  text-decoration: line-through;
  color: #f00;
  font-style: normal;
}

.clear,
.blank {
  clear: both;
  width: 100%;
  overflow: hidden;
}

.product-infos {
  margin-top: 20px;
}

.product-content {
  line-height: 30px;
}

.picview-other {
  overflow: hidden;
  color: #888;
  margin-bottom: 15px;
}

.picview-other span {
  float: left;
  margin-right: 10px;
}

.smalltext {
  margin-bottom: 20px;
  background: #f1f1f1;
  padding: 20px;
  color: #888;
  line-height: 22px;
}
.smalltext i {
  width: 24px;
  height: 15px;
  background-position: 0 0;
  float: left;
}

.newstext {
  line-height: 24px;
  margin-bottom: 20px;
  overflow: hidden;
}

.newstext p {
  margin-bottom: 20px;
}

.newstext h2,
.newstext h3,
.newstext h4,
.newstext h5,
.newstext h6 {
  font-size: 16px;
  margin: 20px 0;
  position: relative;
  padding-left: 10px;
}

.map {
  width: 100%;
  height: 500px;
}

/** 评论 */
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

.commentlist {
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
</style>