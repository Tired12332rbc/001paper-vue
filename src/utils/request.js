import axios from 'axios'
axios.defaults.withCredentials = true;

const request = axios.create({
    baseURL: "/api",
    timeout: 5000
})


// request 拦截器：可以自请求发送前对请求做一些处理
request.interceptors.request.use(
    config => {
        return config;
    },
    error => {
        console.log(error);
        return Promise.reject();
    }
);

// response 拦截器：可以在接口响应后统一处理结果
request.interceptors.response.use(
    response => {
        if (response.status === 200) {
            return response.data;
        } else if(response.status === 201){
            return response;
        } else {
            return Promise.reject();
        }
    },
    error => {
        console.log('err' + error) // for debug
        return Promise.reject(error)
    }
)


export default request

