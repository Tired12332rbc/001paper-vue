import Vue from 'vue';
import Router from 'vue-router';
import Index from "@/layout/front/Index"
import Home from "@/layout/admin/Home"
Vue.use(Router);


// 用户路由
export const userRoutes = [
  {
    path: '/login',
    name: 'Login',
    hidden: true,
    component: () => import("@/views/front/Login"),
    meta:{
      title: '登录',
    }
  },
  {
    path: '/user/register',
    name: 'Register',
    hidden: true,
    component: () => import("@/views/front/UserRegister"),
    meta:{
      title: '注册',
    }
  },
  {
    path: '/employee/register',
    name: 'Register',
    hidden: true,
    component: () => import("@/views/front/EmployeeRegister"),
    meta:{
      title: '注册',
    }
  },
  {
    path: '/',
    component: Index,
    hidden: true,
    redirect:'/index',
    children: [
        {
          path: 'index',
          name: 'Index',
          hidden: true,
          component: () => import("@/views/front/Index"),
          meta:{
            title: '首页',
          }
        },
        {
          path: 'hospital',
          name: 'Hospital',
          hidden: true,
          component: () => import("@/views/front/Hospital"),
          meta:{
            title: '医院信息',
          }
        },
        {
          path: 'hospital/info',
          name: 'HospitalInfo',
          hidden: true,
          component: () => import("@/views/front/HospitalInfo"),
          meta:{
            title: '医院详情',
          }
        },
        {
          path: 'employee',
          name: 'Employee',
          hidden: true,
          component: () => import("@/views/front/Employee"),
          meta:{
            title: '陪诊人员',
          }
        },
        {
          path: 'employee/info',
          name: 'EmployeeInfo',
          hidden: true,
          component: () => import("@/views/front/EmployeeInfo"),
          meta:{
            title: '人员详情',
          }
        },
        {
          path: 'major',
          name: 'Major',
          hidden: true,
          component: () => import("@/views/front/Major"),
          meta:{
            title: '专业信息',
          }
        },
        {
          path: 'major/info',
          name: 'MajorInfo',
          hidden: true,
          component: () => import("@/views/front/MajorInfo"),
          meta:{
            title: '专业详情',
          }
        },
        {
          path: 'news',
          name: 'News',
          hidden: true,
          component: () => import("@/views/front/News"),
          meta:{
            title: '政策新闻',
          }
        },
        {
          path: 'news/info',
          name: 'NewsInfo',
          hidden: true,
          component: () => import("@/views/front/NewsInfo"),
          meta:{
            title: '新闻详情',
          }
        },
        {
          path: 'feedback',
          name: 'Feedback',
          hidden: true,
          component: () => import("@/views/front/Feedback"),
          meta:{
            title: '留言反馈',
          }
        },
        {
          path: 'notice',
          name: 'Notice',
          hidden: true,
          component: () => import("@/views/front/Notice"),
          meta:{
            title: '系统公告',
          }
        },
        {
          path: 'notice/info',
          name: 'NoticeInfo',
          hidden: true,
          component: () => import("@/views/front/NoticeInfo"),
          meta:{
            title: '公告详情',
          }
        },
        {
          path: 'user/profile',
          name: 'UserProfile',
          hidden: true,
          component: () => import("@/views/front/user/Profile"),
          meta:{
            title: '个人资料',
            roles: ['user'] 
          }
        },
        {
          path: 'user/password',
          name: 'Password',
          hidden: true,
          component: () => import("@/views/front/user/Password"),
          meta:{
            title: '密码修改',
            roles: ['user'] 
          }
        },
        {
          path: 'user/order',
          name: 'UserOrder',
          hidden: true,
          component: () => import("@/views/front/user/Order"),
          meta:{
            title: '我的订单',
            roles: ['user'] 
          }
        },
        {
          path: 'user/evaluate',
          name: 'UserEvaluate',
          hidden: true,
          component: () => import("@/views/front/user/Evaluate"),
          meta:{
            title: '服务评价',
            roles: ['user'] 
          }
        },
        {
          path: 'user/collect',
          name: 'UserCollect',
          hidden: true,
          component: () => import("@/views/front/user/Collect"),
          meta:{
            title: '我的收藏',
            roles: ['user'] 
          }
        },
        {
          path: 'user/feedback',
          name: 'UserFeedback',
          hidden: true,
          component: () => import("@/views/front/user/Feedback"),
          meta:{
            title: '我的留言',
            roles: ['user'] 
          }
        },
    ]
  },
  {
    path: '/404',
    hidden: true,
    component: () => import('@/views/front/404')
  }
]


// 动态路由，根据角色权限动态加载
export const adminRoutes = [
  {
    path: '/admin',
    component: Home,
    meta:{
      roles: ['admin','employee']
    },
    redirect:'/admin/home',
    children: [
        {
          path: 'home',
          name: 'Home',
          component: () => import("@/views/back/Home"),
          meta:{
            title: '首页',
            icon: 'el-icon-s-home',
            roles: ['admin','employee']
          }
        },
        {
          path: 'profile',
          name: 'AdminProfile',
          hidden: true,
          component: () => import("@/views/back/AdminProfile"),
          meta:{
            title: '个人资料',
            icon: 'fa fa-home',
            roles: ['admin'] 
          }
        },
        {
          path: 'employee/profile',
          name: 'EmployeeProfile',
          hidden: true,
          component: () => import("@/views/back/EmployeeProfile"),
          meta:{
            title: '个人资料',
            icon: 'fa fa-home',
            roles: ['employee'] 
          }
        },
        {
          path: 'password',
          name: 'Password',
          hidden: true,
          component: () => import("@/views/back/Password"),
          meta:{
            title: '修改密码',
            icon: 'el-icon-s-home',
            roles: ['admin','employee']
          }
        }
    ]
  },
  {
    path: '/user',
    component: Home,
    name: "User",
    meta: {
      title: '用户管理',
      icon: 'el-icon-user',
      roles: ['admin']
    },
    children: [
      {
        path: 'list',
        name: 'UserList',
        component: () => import("@/views/back/User"),
        meta: {
          title: '用户管理',
          icon: 'el-icon-user',
          roles: ['admin']
        }
      }
    ]
  },
  {
    path: '/employee',
    component: Home,
    name: "User",
    meta: {
      title: '陪诊人员',
      icon: 'el-icon-s-custom',
      roles: ['admin',]
    },
    children: [
      {
        path: 'list',
        name: 'EmployeeList',
        component: () => import("@/views/back/Employee"),
        meta: {
          title: '陪诊人员',
          icon: 'el-icon-s-custom',
          roles: ['admin']
        }
      }
    ]
  },
  {
    path: '/admin/hospital',
    component: Home,
    name: "Hospital",
    meta: {
      title: '医院管理',
      icon: 'el-icon-office-building',
      roles: ['admin']
    },
    children: [
      {
        path: 'list',
        name: 'HospitalList',
        component: () => import("@/views/back/Hospital"),
        meta: {
          title: '医院管理',
          icon: 'el-icon-office-building',
          roles: ['admin']
        }
      },
    ]
  },
  {
    path: '/services',
    component: Home,
    name: "Services",
    meta: {
      title: '服务项目',
      icon: 'el-icon-set-up',
      roles: ['admin','employee'] 
    },
    children: [
      {
        path: 'list',
        name: 'ServicesList',
        component: () => import("@/views/back/Services"),
        meta: {
          title: '服务项目',
          icon: 'el-icon-set-up',
          roles: ['admin','employee'] 
        }
      },
    ]
  },
  {
    path: '/order',
    component: Home,
    name: "Order",
    meta: {
      title: '订单管理',
      icon: 'el-icon-postcard',
      roles: ['admin','employee'] 
    },
    children: [
      {
        path: 'list',
        name: 'OrderList',
        component: () => import("@/views/back/Order"),
        meta: {
          title: '订单管理',
          icon: 'el-icon-postcard',
          roles: ['admin','employee'] 
        }
      },
    ]
  },
  {
    path: '/evaluate',
    component: Home,
    name: "Evaluate",
    meta: {
      title: '服务评价',
      icon: 'el-icon-star-off',
      roles: ['admin','employee'] 
    },
    children: [
      {
        path: 'list',
        name: 'EvaluateList',
        component: () => import("@/views/back/Evaluate"),
        meta: {
          title: '服务评价',
          icon: 'el-icon-star-off',
          roles: ['admin','employee'] 
        }
      },
    ]
  },
  {
    path: '/admin/news',
    component: Home,
    name: "News",
    meta: {
      title: '行业新闻',
      icon: 'el-icon-news',
      roles: ['admin'] 
    },
    children: [
      {
        path: 'list',
        name: 'NewsList',
        component: () => import("@/views/back/News"),
        meta: {
          title: '行业新闻',
          icon: 'el-icon-news',
          roles: ['admin'] 
        }
      },
    ]
  },
  {
    path: '/feedback',
    component: Home,
    name: "Feedback",
    meta: {
      title: '留言反馈',
      icon: 'el-icon-chat-dot-square',
      roles: ['admin'] 
    },
    children: [
      {
        path: 'list',
        name: 'FeedbackList',
        component: () => import("@/views/back/Feedback"),
        meta: {
          title: '留言反馈',
          icon: 'el-icon-chat-dot-square',
          roles: ['admin'] 
        }
      },
    ]
  },
  {
    path: '/notice',
    component: Home,
    name: "Notice",
    meta: {
      title: '公告管理',
      icon: 'el-icon-bell',
      roles: ['admin','employee'] 
    },
    children: [
      {
        path: 'list',
        name: 'NoticeList',
        component: () => import("@/views/back/Notice"),
        meta: {
          title: '公告管理',
          icon: 'el-icon-bell',
          roles: ['admin','employee'] 
        }
      },
    ]
  }
]

export const Route404 = {
  path: '*',
  hidden: true,
  redirect: '/404',
}


export const router = new Router({
  scrollBehavior: () => ({ y: 0 }),
  routes: userRoutes.concat(adminRoutes),
})