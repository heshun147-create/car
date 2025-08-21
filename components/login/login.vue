<template>
  <div class="bgImg min-h flex justify-between">
    <!-- <div class="shop tc Crfff f30 lh50" style="zoom: 0.8">
			<img src="@/assets/login/shop.png" alt />
			<p>Shop globally on Bulkbuyworld</p>
			<p>Less money for better products</p>
		</div> -->

    <div class="tc">

      <div
        class="loginBox bgFFF tl"
        style="position: relative;"
      >

        <h3 class="f34 ">Sign In
        </h3>
        <!-- mt30 -->
        <el-form
          :model="ruleForm"
          status-icon
          :rules="rules"
          ref="ruleForm"
          class="demo-ruleForm"
        >
          <p class="f20 mt10 mb20">Email</p>
          <el-form-item prop="email">
            <el-input v-model="ruleForm.email"></el-input>
          </el-form-item>
          <p class="f20 mt10 Cr30 mb10">Password</p>
          <el-form-item prop="pass">
            <el-input
              type="password"
              v-model="ruleForm.pass"
              autocomplete="off"
              @keyup.enter.native="login"
            ></el-input>
          </el-form-item>
        </el-form>
        <div
          class="btn tc f20 Cr30 cp"
          @click="login"
        >Continue</div>
        <p class="f20 mt20 lh30">By continuing, you agree to my Meccle's</p>
        <p class="f20 Cr30 mt10">
          <span
            class="themeColor cp"
            @click="onAgreement('SERVICE_AGREEMENT')"
          >Terms and conditions</span>

          and
          <span
            class="themeColor cp"
            @click="onAgreement('PRIVACY_AGREEMENT')"
          >Privacy policy.</span>
        </p>
        <div
          class="help f20 mt20 cp"
          @click="onforget"
          style="margin-bottom: 30px"
        >
          <!-- <img
            src="@/assets/login/right.png"
            alt
          /> -->
          Forgot your password?
        </div>

        <div
          v-show="pc_switch == 1"
          style="position: relative;"
        >
          <el-divider content-position="center">Or continue with</el-divider>

          <div class="other-lgn">
            <!-- <img
              :src="j"
              v-show="k=='google'||k=='twitter'"
              v-for="(j, k) in other_login_img"
              :key="k"
              @click="tolinks(k)"
              alt
            /> -->
            <div>
              <img
                v-show="other_login_img.google"
                :src="other_login_img.google"
                @click="tolinks('google')"
                alt
              />
            </div>
            <div style="position: relative;">
              <img
                v-show="other_login_img.twitter"
                :src="other_login_img.twitter"
                @click="tolinks('twitter')"
                alt
              />
              <twitter></twitter>
            </div>
            <div style="position: relative;">
              <img
                v-show="other_login_img.facebook"
                :src="other_login_img.facebook"
                @click="tolinks('facebook')"
                alt
              />
              <facebook></facebook>
            </div>
            <div style="display: none;">
              <img
                v-show="other_login_img.apple"
                :src="other_login_img.apple"
                @click="tolinks('apple')"
                alt
              />
            </div>
          </div>
          <!-- <facebook></facebook> -->

        </div>
        <div class="downqr">
          Download the Meccle app for the best shopping experience and get rewarded with 1 free share. Scan the QR code
          with your phone to redeem your free share now!
          <!-- <img
            src="@/assets/My/downqr.png"
            alt=""
          > -->
        </div>
      </div>
      <!-- <googleBtn></googleBtn> -->
      <div class="flex justify-between items-center mt30">
        <div class="line"></div>
        <p class="f18 Cr777">New to Meccle?</p>
        <div class="line"></div>
      </div>

      <div
        class="Create w500 mt20 tc cp"
        @click="toLink"
      >
        Create your Meccle account
      </div>
      <!-- <button @click="client">Authorize with Google</button> -->

    </div>
    <el-dialog
      :visible.sync="dialogVisible"
      width="750px"
    >
      <div v-html="agreement"></div>
      <span
        slot="footer"
        class="dialog-footer"
      >
        <el-button @click="dialogVisible = false">Cancel</el-button>
        <el-button
          type="primary"
          @click="dialogVisible = false"
        >Confirm</el-button>
      </span>
    </el-dialog>

  </div>
</template>

<script>
import { mapActions, mapState } from 'vuex'
import facebook from '@/components/login/facebook/facebook'
import twitter from '@/components/login/twitter/twitter'
import Cookies from 'js-cookie';
export default {
  name: 'login',
  data () {
    var validatePass = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('enter your PIN'))
      } else if (value.length < 6) {
        callback(new Error('The password must contain at least six characters'))
      } else {
        callback()
      }
    }
    var checkEmail = (rule, value, callback) => {
      const mailReg = /^[A-Za-z\d]+([-_.][A-Za-z\d]+)*@([A-Za-z\d]+[-.])+[A-Za-z\d]{2,5}$/
      if (!value) {
        return callback(new Error('The email cannot be empty'))
      }
      setTimeout(() => {
        if (mailReg.test(value)) {
          callback()
        } else {
          callback(new Error('Please enter the correct email format'))
        }
      }, 100)
    }
    return {
      iframeSrc: "",
      dialogVisible: false, // 用户协议展示框
      agreement: '',
      pc_switch: 0,
      other_login_img: [],
      ruleForm: {
        pass: '',
        email: ''
      },
      rules: {
        pass: [{ validator: validatePass, trigger: 'blur', required: true }],
        email: [{ validator: checkEmail, trigger: 'blur', required: true }]
      }
    }
  },
  components: { facebook, twitter },
  mounted () {
    // AppleID.auth.init({
    //   clientId: 'com.bulkbuyworld.www',
    //   scope: 'name email',
    //   redirectURI: 'https://home.meccle.com/',
    //   state: 'padding',
    //   usePopup: true
    // });
    // this.othersign()
    //监听浏览器返回
    // if (window.history && window.history.pushState) {

    // history.pushState(null, null, document.URL)

    //   window.addEventListener('popstate', this.goPageBefore)
    //   // }
    // },
    // beforeDestroy () {
    //   window.removeEventListener('popstate', this.goPageBefore)
    // },

    if (window.history && window.history.pushState) {
      history.pushState(null, null, document.URL)
      window.addEventListener('popstate', this.goPageBefore, false)
    }

  },
  destroyed () {
    window.removeEventListener('popstate', this.goPageBefore, false)
  },
  methods: {
    ...mapActions('loginInfo', ['SETLOGIN']),
    //获取uuid
    async getUUid (k, j) {
      var self = this
      let { data, code, msg } = await self.$api.auyFun.GETUSERUUID()
      if (data.code == 200) {
        localStorage.setItem('newuuid', data.data.uuid)
      }
    },
    async client () {
      let client
      var _this = this
      if (typeof (google) == "object") {
        client = await google.accounts.oauth2.initCodeClient({
          // client_id: '461018696142-pf6v6saoait4shvgr9s6ppgd3ncouqi7.apps.googleusercontent.com',
          client_id: '461876387606-prm04fca7gv2rek6k00hq83n4kub977t.apps.googleusercontent.com',
          // scope: 'profile email',
          scope: 'profile email',
          ux_mode: 'popup',
          callback: (response) => {
            // console.log(response)
            let obj = {
              device: "pc"
            }
            let response_info = {
              ...response, ...obj
            }
            _this.handleCredentialResponse(response_info)

          },
        });
        client.requestCode();
      }
    },
    async handleCredentialResponse (data) {
      // 获取回调响应的凭证数据 然后拿这个凭证给后台，后台jwt进行解析获取登录信息
      // let code = response.credential
      // JSON.stringify(options.params)
      // await api.googleLogin(code);
      // console.log(code)
      var self = this
      self.$axios({
        url: "pc/codeGoogleLogin",
        method: 'post',
        data: { data },
        success: (res) => {
          if (res.code == 200) {
            self.getUUid()//获取uuid
            message.success(res.msg)
            self.SETLOGIN(res.data.user)
            localStorage.setItem('token', res.data.token)
            sessionStorage.setItem('userInfo', JSON.stringify(res.data.user))
            Cookies.set('myCookie', res.data.token, { expires: 14 });
            Cookies.set('userInfo', JSON.stringify(res.data.user), { expires: 14 });
            if (
              decodeURI(self.$route.query.redirect) &&
              self.$route.query.redirect != undefined
            ) {
              // self.$router.go(-1)
              let str = self.$route.query.redirect
              if (str.indexOf('/categories') !== -1 || str.indexOf("/products") !== -1) {
                console.log("字符串中包含 'categories' 或者 'products' 字段");
                window.location = "https://www.meccle.com" + self.$route.query.redirect
              } else {
                console.log("字符串中不包含 'categories' 或者 'products' 字段");
                self.$router.replace({
                  path: decodeURIComponent(self.$route.query.redirect)
                })
              }
            } else {
              self.$router.replace('/')
            }
          } else {
            message.warning(res.msg)
          }

        }
      })
    },
    async onAgreement (type) {
      this.agreement = ''
      this.dialogVisible = true
      const { data, code } = await orderPay.JOIN_AGREEMENT({
        type: type
      })
      if (code == 200) this.agreement = data
    },

    async othersign () {
      let objInfo = {}
      let { data, code, msg } = await this.$api.auyFun.OTHERLOGIN(objInfo)
      if (data.code == 200) {
        this.pc_switch = data.data.pc_switch
        this.other_login_img = data.data
      } else {
        // this.$message.warning(msg)
      }
    },
    toLink () {
      this.$router.push('/register')
      // this.$router.push('/registerAccount')

    },
    // handleCredentialResponse(response) {
    // 	// 获取回调响应的凭证数据 然后拿这个凭证给后台，后台jwt进行解析获取登录信息
    // 	let code = response.credential
    // 	// await api.googleLogin(code);
    // 	console.log(code)
    // },
    tolinks (k) {
      if (k == 'google') {
        // window.location.href = 'http://www.psj001.com/pc/authorization?platformType=3'
        this.client()
      } else if (k == 'facebook') {
        // this.iframeSrc = "https://www.psj001.com/pc/facebook"
      } else {
        message({
          message: 'Under development',
          type: 'info'
        })
        // this.$message.info('Under development')
      }
    },
    goPageBefore () {

      console.log(process.env.NODE_ENV)
      if (process.env.NODE_ENV == "production") {
        window.location = "https://www.meccle.com/"
        // if(window.location.href==pcurl+"content/"){
        //   window.location=pcurl
        // }
      } else if (process.env.NODE_ENV == "test") {
        window.location = "https://test2.bulkbuyworld.com/"
      } else {
        this.$router.push('/')
      }

    },
    onforget () {
      this.$router.push('/modification')
    },
    login () {
      var self = this
      let data = {
        email: self.ruleForm.email,
        password: self.ruleForm.pass
      }
      self.$axios({
        url: "/pc/login",
        method: 'post',
        data: { data },
        success: (res) => {
          if (res.code == 200) {
            self.getUUid()
            message.success(res.msg)
            self.SETLOGIN(res.data.user)
            localStorage.setItem('token', res.data.token)
            sessionStorage.setItem('userInfo', JSON.stringify(res.data.user))
            Cookies.set('myCookie', res.data.token, { expires: 14 });
            Cookies.set('userInfo', JSON.stringify(res.data.user), { expires: 14 });
            if (
              decodeURI(self.$route.query.redirect) &&
              self.$route.query.redirect != undefined
            ) {
              let str = self.$route.query.redirect
              if (str.indexOf('/categories') !== -1 || str.indexOf("/products") !== -1) {
                console.log("字符串中包含 'categories' 或者 'products' 字段");
                window.location = "https://www.meccle.com" + self.$route.query.redirect
              } else {
                console.log("字符串中不包含 'categories' 或者 'products' 字段");
                self.$router.replace({
                  path: decodeURIComponent(self.$route.query.redirect)
                })
              }
              // self.$router.go(-1)

            } else {
              self.$router.replace('/')
            }
          } else {
            message.warning(res.msg)
          }
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-dialog__body {
  height: 50vh;
  overflow-y: auto;

  .MsoNormal {
    line-height: 20px;
  }
}

.bgImg {
  // background: url("../../assets/login/bg1.png") no-repeat center center;
  background-size: cover;
  padding: 0 170px;
  // padding-top: 70px;

  .shop {
    margin-top: 70px;

    img {
      width: 545px;
      height: 475px;
    }
  }

  .logo {
    width: 98px;
    height: 98px;
    margin-top: 50px;
  }

  .loginBox {
    width: 450px;
    border: 1px solid #c0c0c0;
    border-radius: 8px;
    // margin-top: 40px;
    padding-left: 30px;
    padding-right: 50px;
    padding-bottom: 30px;
    padding-top: 30px;

    ::v-deep .el-input__inner {
      height: 54px;
    }

    .btn {
      font-family: Arial;
      height: 56px;
      font-family: Arial;
      line-height: 56px;
      background: #f7ee0d;
      // border: 1px solid #5a08c1;
      border-radius: 30px;
    }

    .help {
      img {
        width: 16px;
        height: 16px;
      }
    }
  }

  .line {
    width: 100px;
    height: 1px;
    background: #bdacff;
  }

  .Create {
    width: 450px;
    height: 54px;
    line-height: 54px;
    background: #f7ee0d;
    // border: 1px solid #c0c0c0;
    border-radius: 8px;
    font-family: Arial;
    font-weight: 400;
    color: #1b1b1b;
    margin-top: 9px;
    margin-right: 0px;
    border-radius: 30px;
  }
}

.other-lgn {
  cursor: pointer;
  margin-top: 30px;
  text-align: center;
  height: 50px;
  display: flex;
  justify-content: space-evenly;

  img {
    width: 50px;
  }
}

.tc {
  display: block;
  margin: auto;
  margin-right: 0%;

  .mt30 {
    width: 450px;
  }
}

.Cr777 {
  color: #fff;
}

.bigindex {
  z-index: 999;
}

.rengzheng {
  text-align: center;

  img {
    width: 180px;
    margin: 15px 0;
  }
}
.downqr {
  background-color: #fff;
  width: 270px;
  padding: 15px 15px 0;
  position: absolute;
  top: 0px;
  left: -275px;
  border-radius: 5px;
  font-size: 15px;
  font-weight: bold;
  line-height: 18px;
}
</style>
