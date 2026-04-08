<template>
  <div class="copyright">
    <p>© Copyright <a href="http://localhost:9527/#/index"> 陪诊陪护预约服务平台 </a>版权所有</p>
    <p>
      <router-link target="_blank" to="/admin/login">后台管理中心</router-link>
    </p>
  </div>
</template>

<script>
export default {
  name: "Footer"
}
</script>

<style lang="scss" scoped>
.copyright {
  width: 100%;
  text-align: center;
  padding: 10px;
}

.copyright p {
  height: 20px;
  line-height: 20px;
  margin-bottom: 10px;
}
</style>
