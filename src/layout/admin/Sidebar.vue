<template>
  <div class="sidebar">
    <el-menu class="sidebar-el-menu" :default-active="onRoutes" :collapse="collapse" unique-opened router>
      <Menu v-for="route in routes" :key="route.path" :item="route" :base-path="route.path" />
    </el-menu>
  </div>
</template>

<script>
import Menu from './Menu'
export default {
  name: "Sidebar",
  components: { Menu },
  data() {
    return {
    }
  },
  computed: {
    routes() {
      return this.$store.state.routes
    },
    collapse() {
      return this.$store.state.collapse
    },
    onRoutes() {
      return this.$route.path.replace('/', '');
    }
  }
};
</script>

<style scoped>
.sidebar {
  display: block;
  position: absolute;
  left: 0;
  top: 70px;
  bottom: 0;
  overflow-y: scroll;
}
.sidebar::-webkit-scrollbar {
  width: 0;
}
.sidebar-el-menu:not(.el-menu--collapse) {
  width: 250px;
}
.sidebar > ul {
  height: 100%;
}
/* ::v-deep .el-menu-item .sub-el-icon {
  font-size: 14px !important;
} */

::v-deep .el-menu--collapse .el-submenu__title span {
  height: 0;
  width: 0;
  overflow: hidden;
  visibility: hidden;
}
</style>
