<template>
  <el-card :body-style="{ padding: '0px' }">
    <div slot="header" class="clearfix">
      <span>个人中心</span>
    </div>
    <ul class="menu-nav">
      <li class="menu">
        <router-link to="/user/order"><i class="fa fa-angle-right"></i> 我的订单</router-link>
      </li>
      <li class="menu">
        <router-link to="/user/evaluate"><i class="fa fa-angle-right"></i> 服务评价</router-link>
      </li>
      <li class="menu">
        <router-link to="/user/collect"><i class="fa fa-angle-right"></i> 我的收藏</router-link>
      </li>
      <li class="menu">
        <router-link to="/user/feedback"><i class="fa fa-angle-right"></i> 我的留言</router-link>
      </li>
      <li class="menu">
        <router-link to="/user/profile"><i class="fa fa-angle-right"></i> 个人资料</router-link>
      </li>
      <li class="menu">
        <router-link to="/user/password"><i class="fa fa-angle-right"></i> 修改密码</router-link>
      </li>
    </ul>
  </el-card>
</template>

<script>
export default {
  name: "LeftMenu"
}
</script>

<style lang="scss" scoped>
.menu-nav {
  width: 100%;
  height: 400px;
}

.menu-nav li {
  display: block;
  border-bottom: 1px solid #eee;
}

.menu a {
  display: block;
  height: 40px;
  line-height: 20px;
  padding: 10px 20px;
}
</style>