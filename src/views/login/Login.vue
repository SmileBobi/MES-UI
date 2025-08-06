<template>
  <div class="login-container">
    <flex justify="center" align-items="center">
      <div class="login-content">
        <div class="login-content__img"></div>
        <div class="login-content__form">
          <el-form
            ref="form"
            :model="loginData"
            class="login-form"
            size="medium"
            :rules="loginFormRules"
          >
            <div class="title">MES生产制造执行系统</div>
            <div class="loginTypeTitle">
              <!--              :style="[-->
              <!--              {color:(selectedType===btn.type?'#4D8CF7':'')},-->
              <!--              {borderBottom:(selectedType===btn.type?'2px #4D8CF7':'')},-->
              <!--              {borderBottomStyle:(selectedType===btn.type?'solid':'')},-->
              <!--              ]"-->
              <div
                class="login-button"
                :key="index"
                @click="loginTypeClick(btn.type)"
                :style="btn.type === selectedType ? loginTypeStyle : {}"
                v-for="(btn, index) in loginTypeButton"
              >
                {{ btn.title }}
              </div>
            </div>
            <el-form-item style="margin-top: 10px" prop="username">
              <el-input
                prefix-icon="el-icon-user"
                v-model.trim="loginData.username"
                placeholder="输入账号"
                type="text"
                tabindex="1"
              ></el-input>
            </el-form-item>
            <el-form-item prop="password">
              <el-input
                prefix-icon="el-icon-lock"
                v-model.trim="loginData.password"
                placeholder="输入密码"
                type="password"
                @keyup.enter.native="login"
                tabindex="2"
              ></el-input>
            </el-form-item>
            <el-form-item prop="equipmentId" v-if="selectedType === '20'">
              <el-select
                style="width: 100%"
                v-model="loginData.equipmentId"
                placeholder="请选择机台"
                filterable
              >
                <el-option
                  v-for="item in equipmentOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
            <!--            <div class="rememberPassword" align="right">-->
            <!--              <el-checkbox v-model="rememberPassword">记住密码</el-checkbox>-->
            <!--            </div>-->
            <el-form-item align="center">
              <el-button class="loginButton" type="primary" @click="login">
                登录
              </el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </flex>
  </div>
</template>

<script>
  import { getMayBindEquipment } from '@/api/equipment'

  export default {
    name: 'Login',
    data() {
      return {
        loginTypeButton: [
          { title: '普通用户', type: '10' },
          { title: '产线用户', type: '20' }
        ],
        selectedType: '10',
        loginTypeStyle: {
          color: '#4D8CF7',
          borderBottomStyle: 'solid',
          borderBottomColor: '#4D8CF7',
          borderBottomWidth: '2px'
        },
        equipmentOptions: [],
        loginData: {
          username: '',
          password: '',
          equipmentId: ''
        },
        rememberPassword: false,
        redirect: undefined,
        loginFormRules: {
          username: [
            { required: true, message: '请输入用户名', trigger: 'blur' }
          ],
          password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
        }
      }
    },
    watch: {
      $route: {
        handler(route) {
          this.redirect = (route.query && route.query.redirect) || '/'
        },
        immediate: true
      },
      selectedType(val) {
        if (val === '20') {
          this.loginFormRules = {
            username: [
              { required: true, message: '请输入手机号', trigger: 'blur' }
            ],
            password: [
              { required: true, message: '请输入密码', trigger: 'blur' }
            ],
            equipmentId: [
              { required: true, message: '请选择设备', trigger: 'blur' }
            ]
          }
        } else {
          this.loginData.equipmentId = ''
          this.loginFormRules = {
            username: [
              { required: true, message: '请输入用户名', trigger: 'blur' }
            ],
            password: [
              { required: true, message: '请输入密码', trigger: 'blur' }
            ]
          }
        }
      }
    },
    mounted() {
      this.getRememberPassword()
      this.mayBindEquipmentList()
    },
    methods: {
      login() {
        this.$refs.form.validate((valid) => {
          if (valid) {
            let params = {}
            Object.assign(params, this.loginData)
            params.type = this.selectedType
            console.log(params)
            this.$store.dispatch('user/login', params).then(() => {
              const routePath =
                this.redirect === '/404' || this.redirect === '/401'
                  ? '/'
                  : this.redirect
              this.$router.push(routePath).catch(() => {})
            })
          }
        })
      },
      loginTypeClick(type) {
        this.selectedType = type
      },
      getRememberPassword() {},
      mayBindEquipmentList() {
        getMayBindEquipment().then((res) => {
          this.equipmentOptions = res.data.map((item) => {
            return {
              value: item.equipmentId,
              label: item.equipmentId + '-' + item.name
            }
          })
        })
      }
    }
  }
</script>
<style scoped lang="scss">
  //.el-input--medium {
  //  line-height: 48px;
  //}
  //
  //.el-input__inner {
  //  height: 48px !important;
  //  line-height: 48px !important;
  //}

  ::v-deep {
    .el-input {
      input {
        height: 48px;
        line-height: 48px;
      }
    }
  }

  .login-container {
    height: 100vh;
    background: url('~@/assets/login_images/background.jpg') center center fixed
      no-repeat;
    background-size: cover;

    .login-content {
      width: 1096px;
      height: 720px;

      .login-content__img {
        position: absolute;
        width: 540px;
        height: 720px;
        background: url('~@/assets/login_images/bg-1.png');
      }

      .login-content__form {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 500px;
        height: 680px;
        padding-left: 540px;
        margin-top: 20px;
        margin-bottom: 20px;
        background-color: $base-color-white;
        border-radius: 20px;
        box-shadow: 0 2px 20px 0 rgba(70, 107, 241, 0.2);

        .login-form {
          width: 400px;
          position: relative;
          overflow: hidden;

          .title {
            width: 100%;
            height: 50px;
            font-size: 36px;
            font-weight: 500;
            line-height: 50px;
            color: $base-color-default;
            //text-align: center;
            opacity: 0.94;
          }

          .loginTypeTitle {
            //text-align: center;
            margin-top: 40px;
            font-size: 16px;
            height: 40px;
            width: 100%;
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;

            .login-button {
              height: 30px;
              line-height: 30px;
              margin-left: 10px;
            }
          }

          .rememberPassword {
          }

          .loginButton {
            width: calc(100% - 20px);
            height: 60px;
            margin-top: 60px;
            border-radius: 14px;
            box-shadow: 0 4px 10px 0 #749cfa;
          }
        }
      }
    }
  }
</style>
