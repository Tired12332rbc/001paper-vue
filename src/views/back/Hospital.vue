<template>
  <div>
    <div class="search-box">
      <el-form :inline="true" :model="query" @submit.native.prevent>
        <el-form-item>
          <el-select v-model="query.hospitalType" placeholder="请选择医院类型" clearable>
            <el-option label="综合医院" :value="0"></el-option>
            <el-option label="中医医院" :value="1"></el-option>
            <el-option label="中西医结合" :value="2"></el-option>
            <el-option label="民族医医院" :value="3"></el-option>
            <el-option label="专科医院" :value="4"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-select v-model="query.grade" placeholder="请选择医院级别" clearable>
            <el-option label="一级" :value="0"></el-option>
            <el-option label="二级" :value="1"></el-option>
            <el-option label="三级" :value="2"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-select v-model="query.level" placeholder="请选择医院等级" clearable>
            <el-option label="甲等" :value="0"></el-option>
            <el-option label="乙等" :value="1"></el-option>
            <el-option label="丙等" :value="2"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-input v-model="query.hospitalName" placeholder="请输入医院名称" @keydown.enter.native="handleSearch" clearable></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="el-icon-search" @click="handleSearch">搜索</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="container">
      <div class="handle-box" v-if="user.role == 0">
        <el-button type="primary" @click="handleAdd" icon="el-icon-circle-plus-outline">新增</el-button>
      </div>
      <el-table v-loading="loading" :data="tableData" border stripe class="table">
        <el-table-column v-if="false" prop="id" label="ID" sortable />
        <el-table-column label="医院名称" align="center" width="200">
          <template slot-scope="scope">
            <el-tooltip class="item" effect="dark" content="点击查看地图" placement="top-start">
              <el-button type="text" size="mini" class="primary" @click="handleMap(scope.row)">{{scope.row.hospitalName}}</el-button>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column prop="hospitalType" label="医院类型" width="100">
          <template slot-scope="scope">
            <el-tag type="success" v-if="scope.row.hospitalType === 0">综合医院</el-tag>
            <el-tag type="primary" v-if="scope.row.hospitalType === 1">中医医院</el-tag>
            <el-tag type="primary" v-if="scope.row.hospitalType === 2">中西医结合</el-tag>
            <el-tag type="primary" v-if="scope.row.hospitalType === 3">民族医医院</el-tag>
            <el-tag type="primary" v-if="scope.row.hospitalType === 4">专科医院</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="foundTime" label="创立时间" width="100" />
        <el-table-column prop="grade" label="医院级别">
          <template slot-scope="scope">
            <el-tag type="success" v-if="scope.row.grade === 0">一级</el-tag>
            <el-tag type="primary" v-if="scope.row.grade === 1">二级</el-tag>
            <el-tag type="primary" v-if="scope.row.grade === 2">三级</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="level" label="医院等级">
          <template slot-scope="scope">
            <el-tag type="success" v-if="scope.row.level === 0">甲等</el-tag>
            <el-tag type="primary" v-if="scope.row.level === 1">乙等</el-tag>
            <el-tag type="primary" v-if="scope.row.level === 2">丙等</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="longitude" label="医院经度" width="100" />
        <el-table-column prop="latitude" label="医院纬度" width="100" />
        <el-table-column prop="director" label="院长姓名" width="100" />
        <el-table-column prop="telephone" label="联系电话" width="120" />
        <el-table-column label="照片" align="center">
          <template slot-scope="scope">
            <el-image v-if="scope.row.cover" class="table-td-thumb" :src="scope.row.cover" :preview-src-list="[scope.row.cover]"></el-image>
            <span v-else>--</span>
          </template>
        </el-table-column>
        <el-table-column prop="address" label="医院地点" width="200" />
        <el-table-column prop="createTime" label="录入时间" width="160"></el-table-column>
        <el-table-column label="操作" width="110" fixed="right">
          <template slot-scope="scope">
            <el-dropdown size="mini" split-button>
              操作
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item icon="el-icon-edit" class="primary" @click.native="handleEdit(scope.row)">编辑</el-dropdown-item>
                <el-dropdown-item icon="el-icon-delete" class="danger" @click.native="handleDelete(scope.row)">删除</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="query.pageNum" :page-sizes="[5, 10, 20]" :page-size="query.pageSize" layout="total, sizes, prev, pager, next, jumper" :total="total">
        </el-pagination>
      </div>
    </div>

    <!-- 添加弹窗 -->
    <el-dialog :visible.sync="hospitalDialog.dialogVisible" width="60%">
      <span slot="title" class="el-dialog__title">
        <i class="el-icon-edit-outline"></i>
        {{hospitalDialog.dialogTitle}}
      </span>
      <el-form :model="hospitalDialog.form" :rules="hospitalDialog.rules" ref="form" label-position="right" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="医院名称" prop="hospitalName">
              <el-input v-model="hospitalDialog.form.hospitalName" placeholder="请输入医院名称" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="医院类型" prop="hospitalType">
              <el-select v-model="hospitalDialog.form.hospitalType" placeholder="请选择医院类型" :filterable="true">
                <el-option label="综合医院" :value="0"></el-option>
                <el-option label="中医医院" :value="1"></el-option>
                <el-option label="中西医结合" :value="2"></el-option>
                <el-option label="民族医医院" :value="3"></el-option>
                <el-option label="专科医院" :value="4"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="医院级别" prop="grade">
              <el-select v-model="hospitalDialog.form.grade" placeholder="请选择医院级别" :filterable="true">
                <el-option label="一级" :value="0"></el-option>
                <el-option label="二级" :value="1"></el-option>
                <el-option label="三级" :value="2"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="医院等级" prop="level">
              <el-select v-model="hospitalDialog.form.level" placeholder="请选择医院等级" :filterable="true">
                <el-option label="甲等" :value="0"></el-option>
                <el-option label="乙等" :value="1"></el-option>
                <el-option label="丙等" :value="2"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="创立时间" prop="foundTime">
              <el-date-picker v-model="hospitalDialog.form.foundTime" type="year" format="yyyy" value-format="yyyy" placeholder="请选择创立年份" style="width:100%" autocomplete="off">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="医院经度" prop="longitude">
              <el-input v-model="hospitalDialog.form.longitude" placeholder="请输入医院经度" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="医院纬度" prop="latitude">
              <el-input v-model="hospitalDialog.form.latitude" placeholder="请输入医院纬度" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="院长姓名" prop="director">
              <el-input v-model="hospitalDialog.form.director" placeholder="请输入医院院长" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="联系电话" prop="telephone">
              <el-input v-model="hospitalDialog.form.telephone" placeholder="请输入医院电话" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="医院地址" prop="address">
              <el-input v-model="hospitalDialog.form.address" placeholder="请输入医院地址" autocomplete="off"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="医院照片" prop="cover">
              <el-upload class="avatar-uploader" action="/api/files/upload/4" :show-file-list="false" :on-success="handleUploadSuccess" :before-upload="beforeUpload">
                <img v-if="hospitalDialog.form.cover" :src="hospitalDialog.form.cover" class="avatar">
                <i v-else class="el-icon-plus avatar-uploader-icon"></i>
              </el-upload>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="医院简介" prop="brief">
              <el-input type="textarea" :autosize="{ minRows: 4, maxRows: 8}" v-model.lazy="hospitalDialog.form.brief" placeholder="请输入医院简介" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="详细介绍" prop="detail">
              <div id="div1"></div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="hospitalDialog.dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSave">确 定</el-button>
      </span>
    </el-dialog>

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
import E from 'wangeditor'

export default {
  name: 'Hospital',
  data() {
    return {
      loading: true,
      query: {
        teamName: '',
        pageNum: 1,
        pageSize: 5
      },
      total: 0,
      tableData: [],
      teamList: [],
      hospitalDialog: {
        dialogVisible: false,
        dialogTitle: '',
        form: {},
        rules: {
          hospitalName: [
            { required: true, message: '请输入医院名称', trigger: 'blur' }
          ],
          hospitalType: [
            { required: true, message: '请输入医院类型', trigger: 'blur' }
          ],
          grade: [
            { required: true, message: '请选择医院级别', trigger: 'blur' }
          ],
          level: [
            { required: true, message: '请选择医院等级', trigger: 'blur' }
          ],
          foundTime: [
            { required: true, message: '请选择创建年份', trigger: 'blur' }
          ],
          longitude: [
            { required: true, message: '请输入医院经度', trigger: 'blur' }
          ],
          latitude: [
            { required: true, message: '请输入医院纬度', trigger: 'blur' }
          ],
          director: [
            { required: true, message: '请输入医院院长', trigger: 'blur' }
          ],
          telephone: [
            { required: true, message: '请输入医院电话', trigger: 'blur' }
          ],
          address: [
            { required: true, message: '请输入医院地址', trigger: 'blur' }
          ],
          cover: [
            { required: true, message: '请输入医院照片', trigger: 'blur' }
          ],
          brief: [
            { required: true, message: '请输入医院简介', trigger: 'blur' }
          ],
          detail: [
            { required: true, message: '请输入详细介绍', trigger: 'blur' }
          ]
        },
      },
      map: {
        drawer: false,
        hospital: {},
        center: {},
        zoom: 15
      }

    };
  },
  computed: {
    user() {
      return this.$store.state.user
    }
  },
  created() {
    this.load();
  },
  methods: {
    // 获取table数据
    load() {
      this.loading = true
      this.$http.get("/hospital", {
        params: this.query
      }).then(res => {
        this.loading = false
        this.tableData = res.data.records
        this.total = res.data.total
      })
    },

    // 搜索
    handleSearch() {
      this.$set(this.query, 'pageNum', 1);
      this.load();
    },

    // 添加操作
    handleAdd() {
      this.hospitalDialog.dialogTitle = "医院新增"
      this.hospitalDialog.form = {}
      this.hospitalDialog.dialogVisible = true;
      this.$nextTick(() => {
        //清除提示
        this.$refs.form.clearValidate();
        if (!this.editor) {
          this.editor = new E('#div1')
          this.editor.config.excludeMenus = ['video']
          // 配置文件上传
          this.editor.config.uploadFileName = 'file'
          this.editor.config.uploadImgAccept = ['jpg', 'jpeg', 'png', 'gif']
          this.editor.config.uploadImgServer = "/api/files/upload/4";
          this.editor.config.uploadImgHooks = {
            // 图片上传并返回了结果，想要自己把图片插入到编辑器中
            customInsert: function (insertImgFn, result) {
              // result 即服务端返回的接口
              console.log('customInsert', result)
              // insertImgFn 可把图片插入到编辑器，传入图片 src ，执行函数即可
              insertImgFn(result.data)
            }
          }
          this.editor.create()
        }
        this.editor.txt.html("")
      })
    },

    // 编辑操作
    handleEdit(row) {
      this.hospitalDialog.dialogTitle = "医院编辑"
      this.hospitalDialog.form = row;
      this.hospitalDialog.dialogVisible = true;
      this.$nextTick(() => {
        //清除提示
        this.$refs.form.clearValidate();
        if (!this.editor) {
          this.editor = new E('#div1')
          this.editor.config.excludeMenus = ['video']
          // 配置文件上传
          this.editor.config.uploadFileName = 'file'
          this.editor.config.uploadImgAccept = ['jpg', 'jpeg', 'png', 'gif']
          this.editor.config.uploadImgServer = "/api/files/upload/4";
          this.editor.config.uploadImgHooks = {
            // 图片上传并返回了结果，想要自己把图片插入到编辑器中
            customInsert: function (insertImgFn, result) {
              // result 即服务端返回的接口
              console.log('customInsert', result)
              // insertImgFn 可把图片插入到编辑器，传入图片 src ，执行函数即可
              insertImgFn(result.data)
            }
          }
          this.editor.create()
        }
        this.editor.txt.html(row.detail)
      })
    },

    // 保存
    handleSave() {
      //获取详细介绍
      const detail = this.editor.txt.html()
      this.$set(this.hospitalDialog.form, 'detail', detail)
      this.$refs.form.validate((valid) => {
        if (valid) {
          //获取介绍内容
          const detail = this.editor.txt.html()
          if (detail == null || detail === '') {
            return this.$message({
              type: "error",
              message: "请输入医院介绍"
            })
          }
          this.hospitalDialog.form.detail = detail
          if (this.hospitalDialog.form.id) {
            this.$http.put("/hospital", this.hospitalDialog.form).then(res => {
              if (res.code === 200) {
                this.$message({
                  type: "success",
                  message: res.msg
                })
                this.load()
                this.hospitalDialog.dialogVisible = false
              } else {
                this.$message({
                  type: "error",
                  message: res.msg
                })
              }

            })
          } else {  // 新增
            this.$http.post("/hospital", this.hospitalDialog.form).then(res => {
              if (res.code === 200) {
                this.$message({
                  type: "success",
                  message: res.msg
                })
                this.load()
                this.hospitalDialog.dialogVisible = false
              } else {
                this.$message({
                  type: "error",
                  message: res.msg
                })
              }
            })
          }
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },

    // 删除操作
    handleDelete(row) {
      // 二次确认删除
      this.$confirm('确定要删除吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.$http.delete("/hospital/" + row.id).then(res => {
          if (res.code === 200) {
            this.$message({
              type: "success",
              message: res.msg
            })
            this.load()
          } else {
            this.$message({
              type: "error",
              message: res.msg
            })
          }
        })
      })
    },

    // 编辑操作
    handleMap(row) {
      this.map.hospital = row;
      //经度和纬度
      this.map.center.lng = row.longitude;
      this.map.center.lat = row.latitude;
      this.map.drawer = true
    },

    // 切换每页几条
    handleSizeChange(pageSize) {
      this.$set(this.query, 'pageSize', pageSize);
      this.load()
    },

    // 分页导航
    handleCurrentChange(pageNum) {
      this.$set(this.query, 'pageNum', pageNum);
      this.load();
    },

    //el-upload图片上传回调
    handleUploadSuccess(res, file) {
      this.$set(this.hospitalDialog.form, "cover", res.data.filePath)
      this.$message.success("上传成功")
    },


    //图片上传前校验
    beforeUpload(file) {
      const isJPG = (file.type === 'image/jpeg' || file.type === 'image/png');
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isJPG) {
        this.$message.error('上传头像图片只能是 JPG 格式!');
      }
      if (!isLt2M) {
        this.$message.error('上传头像图片大小不能超过 2MB!');
      }
      return isJPG && isLt2M;
    }


  }
};
</script>
<style lang="scss" scoped>
.map {
  width: 100%;
  height: 500px;
}

::v-deep .avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.avatar-uploader .el-upload:hover {
  border-color: #409eff;
}
.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 150px;
  height: 130px;
  line-height: 130px;
  text-align: center;
}
.avatar {
  width: 150px;
  height: 130px;
  display: block;
}
</style>