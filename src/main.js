import Vue from 'vue'
import App from './App.vue'
import {router,Route404} from './router'
import store from './store'

// 引入elementUI
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'

//引入echarts组件
import * as echarts from 'echarts'
import request from './utils/request'
import BaiduMap from 'vue-baidu-map'
import {hasPermission} from '@/utils/permission'

// 跨浏览器兼容：CSS样式重置
import 'normalize.css/normalize.css'

import 'font-awesome/css/font-awesome.min.css'
import '@/assets/css/index.css'

// 使用emelentui
Vue.use(ElementUI, {size: 'mini'});
Vue.config.productionTip = false

Vue.use(BaiduMap, {
  ak: '你的百度地图AK',
})

//白名单：不作权限校验
const whiteList = ['/login', '/user/register','/employee/register']

router.beforeEach(async(to, from, next) => {
  
  document.title = `${to.meta.title} | 陪诊陪护预约服务平台`;
  var userJson = localStorage.getItem("user");
  if(userJson){
      let user = JSON.parse(userJson);
      let role;
      if(user.role ===0){
        role = "admin"
      }else if(user.role == 1){
        role = "employee"
      }else{
        role = "user"
      }
      const routes = store.state.routes;
      if (routes &&  routes.length > 0) {
        if(!hasPermission([role],to)){
          next('/404')
        }else{
          next()
        }
      } else {
          if(!hasPermission([role],to)){
            next('/404')
          }else{
            const accessRoutes = await store.dispatch('generateRoutes', role)
            router.addRoutes(accessRoutes);
            // 动态引入404路由
            router.addRoute(Route404);
            //确保addRoutes操作完成
            next({ ...to, replace: true })
          }   
      }
  }else{
    if(!to.meta.roles){
      next()
    }else{
      next('/');
    }
  }
})


new Vue({
  router,
  store,
  render: h => h(App),
  beforeCreate() {
    Vue.prototype.$bus = this // 事件总线
    Vue.prototype.$echarts = echarts //全局引入echarts
    Vue.prototype.$http = request       //全局引入axios
  },
}).$mount('#app')

