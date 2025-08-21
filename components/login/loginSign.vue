<template>
  <div class="loginsign">

    <el-dialog
      :visible.sync="visible"
      @close="handleClose"
      title="Sign in / Create account"
      center
      width="450px"
    >
      <div class="other_tips">
        <div><img
            src="/img/order/logo1.png"
            alt=""
            class="login_logo"
          ></div>
        <div class="login_we">Welcome!</div>

        <div class="other-lgn">
          <div
            class="other_flex"
            @click="tolinks('google')"
          >
            <div style="width:20%;">
              <img
                v-show="other_login_img.google"
                src="/img/order/google.png"
                alt
              />
            </div>
            <div>Continue with Google</div>
          </div>
          <div
            style="position: relative;"
            class="other_flex"
            @click="tolinks('facebook')"
          >
            <div style="width:20%;">
              <img
                v-show="other_login_img.facebook"
                src="/img/order/facebook.png"
                alt
              />
              <facebook></facebook>
            </div>
            <div>Continue with Facebook</div>
          </div>
          <div
            style="position: relative;"
            class="other_flex"
            @click="tolinks('twitter')"
          >
            <div style="width:20%;">
              <img
                v-show="other_login_img.twitter"
                src="/img/order/twitter.png"
                alt
              />
              <twitter></twitter>
            </div>
            <div>Continue with X</div>
          </div>

          <div
            style="position: relative;"
            class="other_flex"
            @click="tolinks('em')"
          >
            <div style="width:20%;">
              <img
                v-show="other_login_img.facebook"
                src="/img/order/em.png"
                alt
              />
            </div>
            <div>Continue with Email</div>
          </div>
          <div class="other_qa">
            By continuing, you agree to Meccle's <span @click="toto2">Terms and conditions </span>
            and <span @click="toto1">Privacy Policy.</span>
          </div>
          <!-- <div style="display: none;">
          <img
            v-show="other_login_img.apple"
            :src="other_login_img.apple"
            @click="tolinks('apple')"
            alt
          />
        </div> -->
        </div>

        <!-- // -->

      </div>
      <div class="tips"><img
          src="/img/order/tips.png"
          alt=""
        ></div>
    </el-dialog>

    <!-- //登录 -->
    <div class="other_sign">
      <el-dialog
        :visible.sync="visiblelogin"
        @close="handleClose"
        width="450px"
      >
        <template v-slot:title>
          <div class="custom-dialog-header">
            <!-- 返回图标 -->
            <i
              class="el-icon-arrow-left"
              @click="handleGoBack"
            ></i>
          </div>
        </template>
        <div class="other_tips">
          <div class="other_em">
            <div class="o_em_1">Sign in</div>
            <div>
              <el-form
                :model="ruleForm"
                :rules="rules"
                ref="ruleForm"
                class="demo-ruleForm"
              >
                <div class="f20 mt10 mb20 o_lo">
                  <div class="o_lo_lok">
                    <i class="el-icon-message"></i>
                  </div> Email
                </div>
                <el-form-item prop="email">
                  <el-input
                    v-model="ruleForm.email"
                    clearable
                  ></el-input>
                </el-form-item>
                <div style="position: relative;">
                  <div class="f20 mt10 Cr30 mb10 o_lo">
                    <div class="o_lo_lok">
                      <i class="el-icon-lock"></i>
                    </div>Password
                  </div>

                  <el-form-item prop="pass">
                    <el-input
                      type="password"
                      v-model="ruleForm.pass"
                      autocomplete="off"
                      @keyup.enter.native="login"
                      show-password
                      clearable
                    ></el-input>
                  </el-form-item>
                  <div
                    class="forpas"
                    @click="chagePas"
                  >Forgot password?</div>
                </div>

              </el-form>
            </div>
            <div
              class="btn tc f20 Cr30 cp"
              @click="login"
            >Sign in</div>
            <el-divider><span style="color:#A8A8A8;">or</span></el-divider>
            <div
              class="o_cara"
              @click="caradSHow"
            >Create account</div>
          </div>
          <div class="tips_mask"><img
              src="/img/order/Mask.png"
              alt=""
            ></div>
          <!-- <div class="other-lgn">
          <div class="other_qa">
            By continuing, you agree to Meccle's <span @click="toto2">Terms and conditions </span>
            and <span @click="toto1">Privacy Policy.</span>
          </div>
        </div> -->
        </div>
        <div class="tips"><img
            src="/img/order/tips.png"
            alt=""
          ></div>
      </el-dialog>
    </div>
    <!-- //注册 -->
    <div class="other_register other_sign">
      <el-dialog
        :visible.sync="visibleregister"
        @close="handleClose"
        width="450px"
      >
        <template v-slot:title>
          <div class="custom-dialog-header">
            <!-- 返回图标 -->
            <i
              class="el-icon-arrow-left"
              @click="handleGoBack"
            ></i>
          </div>
        </template>
        <div class="other_tips">
          <div class="other_em">
            <div class="o_em_1">Create an account</div>
            <div>
              <el-form
                :model="ruleForm1"
                status-icon
                :rules="rules1"
                ref="ruleForm"
                class="demo-ruleForm"
              >
                <p class="f20 mt10 Cr30 mb10">Invitation code (optional)</p>
                <el-form-item prop="">
                  <el-input v-model="ruleForm1.invit_code"></el-input>
                </el-form-item>
                <div class="f20 mt10 mb20 o_lo">
                  <div class="o_lo_lok">
                    <i class="el-icon-message"></i>
                  </div> Email
                </div>
                <el-form-item prop="email">
                  <el-input v-model="ruleForm1.email"></el-input>
                </el-form-item>
                <p class="f20 mt10 Cr30 mb10">Enter verification code</p>
                <div class="flex items-center justify-between">
                  <el-input
                    class="code"
                    type=""
                    v-model="ruleForm1.code"
                    autocomplete="off"
                  ></el-input>
                  <div class="emailCode text-center">
                    <span
                      style="height: 54px;
			width: 170px;display: block;"
                      v-if="flag"
                      @click="getEmailCode"
                    >Get verification code</span>
                    <span
                      v-else
                      style="height: 54px;
			width: 170px;display: block;"
                    >{{ time }}</span>
                  </div>
                </div>
                <div class="f20 mt10 Cr30 mb10 o_lo">
                  <div class="o_lo_lok">
                    <i class="el-icon-lock"></i>
                  </div>Password
                </div>
                <el-form-item prop="pass">
                  <el-input
                    type="password"
                    v-model="ruleForm1.pass"
                    autocomplete="off"
                  ></el-input>
                </el-form-item>
                <div class="f20 mt10 Cr30 mb10 o_lo">
                  <div class="o_lo_lok">
                    <i class="el-icon-lock"></i>
                  </div>Re-enter password
                </div>
                <el-form-item prop="checkPass">
                  <el-input
                    type="password"
                    v-model="ruleForm1.checkPass"
                    autocomplete="off"
                    @keyup.enter.native="register"
                  ></el-input>
                </el-form-item>
              </el-form>
            </div>
            <div
              class="btn tc f20 Cr30 cp"
              @click="register"
            >Continue</div>
          </div>
          <!-- <div class="tips_mask"><img
              src="/img/order/Mask.png"
              alt=""
            ></div> -->
          <div class="other-lgn">
            <div class="other_qa">
              By continuing, you agree to Meccle's <span @click="toto2">Terms and conditions </span>
              and <span @click="toto1">Privacy Policy.</span>
            </div>
          </div>
        </div>
        <div class="tips"><img
            src="/img/order/tips.png"
            alt=""
          ></div>
      </el-dialog>
    </div>

    <!-- 、、忘记密码 -->
    <div class="">
      <el-dialog
        :visible.sync="visibleChange"
        @close="handleClose"
        width="450px"
      >
        <template v-slot:title>
          <div class="custom-dialog-header">
            <!-- 返回图标 -->
            <i
              class="el-icon-arrow-left"
              @click="handleGoBack"
            ></i>
          </div>
        </template>
        <div class="other_tips">
          <div class="other_em">
            <div class="o_em_1">Change my password</div>
            <div>
              <el-form
                :model="ruleForm2"
                status-icon
                ref="ruleForm2"
                class="demo-ruleForm"
              >
                <div class="f20 mt10 mb20 o_lo">
                  <div class="o_lo_lok">
                    <i class="el-icon-message"></i>
                  </div> Email
                </div>
                <el-form-item prop="email">
                  <el-input v-model="ruleForm2.email"></el-input>
                </el-form-item>
                <p class="f20 mt10 Cr30 mb10">Enter verification code</p>
                <div class="flex items-center justify-between">
                  <!-- <el-input
                    class="code"
                    type=""
                    v-model="ruleForm2.code"
                    autocomplete="off"
                  ></el-input>
               
                  <el-button
                    :disabled=isdisabled
                    class="emailCode text-center"
                    @click="lockClick"
                  >
                    <span v-if="flag">Get verification code</span>
                    <span v-else>{{ time }}</span>
                  </el-button> -->

                  <el-input
                    class="code"
                    type=""
                    v-model="ruleForm2.code"
                    autocomplete="off"
                  ></el-input>
                  <div class="emailCode text-center">
                    <span
                      style="height: 54px;
			width: 170px;display: block;"
                      v-if="flag"
                      @click="getEmailCode2"
                    >Get verification code</span>
                    <span
                      v-else
                      style="height: 54px;
			width: 170px;display: block;"
                    >{{ time }}</span>
                  </div>
                  <!-- </el-row> -->
                  <!-- <div class="emailCode text-center" @click="getEmailCode">
							<span v-if="flag">Get verification code</span>
							<span v-else>{{ time }}</span>
						</div> -->
                </div>
                <div class="f20 mt10 Cr30 mb10 o_lo">
                  <div class="o_lo_lok">
                    <i class="el-icon-lock"></i>
                  </div>Enter new password
                </div>
                <el-form-item prop="pass">
                  <el-input
                    type="password"
                    v-model="ruleForm2.password"
                    autocomplete="off"
                    @keyup.enter.native="login"
                  ></el-input>
                </el-form-item>
              </el-form>
            </div>
            <div
              class="btn tc f20 Cr30 cp"
              @click="cheagelogin"
            >Continue</div>
          </div>
          <!-- <div class="tips_mask"><img
              src="/img/order/Mask.png"
              alt=""
            ></div> -->
          <div class="other-lgn">
            <div class="other_qa">
              By continuing, you agree to Meccle's <span @click="toto2">Terms and conditions </span>
              and <span @click="toto1">Privacy Policy.</span>
            </div>
          </div>
        </div>
        <div class="tips"><img
            src="/img/order/tips.png"
            alt=""
          ></div>
      </el-dialog>
    </div>

  </div>
</template>

<script>
import facebook from '@/components/login/facebook/facebook'
import twitter from '@/components/login/twitter/twitter'
import Cookies from '@/utils/cookie'
import { mapActions, mapState } from 'vuex'
export default {
  props: {
    sactive: {
      type: Boolean,
      default: false
    }
  },
  components: { facebook, twitter },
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
    // 、、注册
    var checkName = (rule, value, callback) => {
      if (!value) {
        return callback(new Error('The name cannot be empty'))
      } else callback()
    }
    var validatePass1 = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('Please fill in your password'))
      } else if (value.length < 6) {
        callback(new Error('The password must contain at least six characters'))
      } else {
        if (this.ruleForm1.checkPass !== '') {
          this.$refs.ruleForm1.validateField('checkPass')
        }
        callback()
      }
    }
    var validatePass2 = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('Please enter your password here again'))
      } else if (value !== this.ruleForm1.pass) {
        callback(new Error('The passwords are inconsistent'))
      } else {
        callback()
      }
    }
    var checkEmail1 = (rule, value, callback) => {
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
    var checkValidation = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('Please verify security first'))
      } else if (value.length < 5) {
        callback(new Error('Enter the correct verification code'))
      } else {
        if (this.ruleForm1.checkPass !== '') {
          this.$refs.ruleForm1.validateField('checkPass')
        }
        callback()
      }
    }
    return {
      visible: false,
      visiblelogin: false,//登录
      visibleregister: false,//注册
      visibleChange: false,//忘记密码
      Applycode: "",
      plz: false,
      city: "",
      chectBol: true,
      city_name: "",
      post_code: "",
      showfa: 1,
      other_login_img: [],
      ruleForm: {
        pass: '',
        email: ''
      },
      rules: {
        pass: [{ validator: validatePass, trigger: 'blur', required: true }],
        email: [{ validator: checkEmail, trigger: 'blur', required: true }]
      },
      falgg: true,
      dialogVisible: false, // 用户协议展示框
      agreement: '',
      randomCode: 0,
      timer: null,
      time: '',
      flag: true,
      ruleForm1: {
        pass: '',
        checkPass: '',
        invit_code: '',
        email: '',
        validation: '',
        code: ''
      },
      rules1: {
        pass: [{ validator: validatePass1, trigger: 'blur' }],
        checkPass: [{ validator: validatePass2, trigger: 'blur' }],
        name: [{ validator: checkName, trigger: 'blur' }],
        email: [{ validator: checkEmail1, trigger: 'blur' }],
        validation: [{ validator: checkValidation, trigger: 'blur' }]
      },
      ruleForm2: {
        password: '',
        email: '',
        code: '',
        validation: ''
      },
    }
  },
  computed: {
    only () {
      return Math.round(Math.random() * Date.parse(new Date()))
    }
  },
  created () {
    // if (localStorage.getItem('Applycity')) {
    //   this.chectBol = false
    // }
  },
  mounted () {
    // this.othersign()
    if (process.client) {
      this.Applycode = localStorage.getItem('Applycode') ? localStorage.getItem('Applycode') : ""
      if (localStorage.getItem('Applycity')) {
        this.chectBol = false
      }
      if (localStorage.getItem('userInfo')) {
        this.showfa = 1
      } else {
        this.showfa = 2
      }
    }
  },
  watch: {
    'sactive': {
      handler (newV, oldV) {
        this.visible = newV
      },
      deep: true
    },
  },
  methods: {
    ...mapActions('addressindex', ['SETADDRESSCODE']),
    ...mapActions('loginInfo', ['SETLOGIN', 'SETACTIVE']),
    handleClose (k) {
      this.SETACTIVE(false)
    },
    handleGoBack () {
      this.visiblelogin = false//登录
      this.visibleregister = false//注册
      this.visibleChange = false//忘记密码
      this.visible = true
    },
    //获取uuid
    async getUUid (k, j) {
      var self = this
      let { data, code, msg } = await self.$api.auyFun.GETUSERUUID()
      if (data.code == 200) {
        localStorage.setItem('newuuid', data.data.uuid)
      }
    },
    //注册
    caradSHow () {
      this.visiblelogin = false
      this.visibleregister = true
    },
    register () {
      let data = {
        email: this.ruleForm1.email,
        password: this.ruleForm1.pass,
        enter_password: this.ruleForm1.checkPass,
        invit_code: this.ruleForm1.invit_code,
        email_code: this.ruleForm1.code
      }
      this.$axios({
        url: "/pc/register",
        method: 'post',
        data: data,
      }).then((res) => {
        if (res) {
          if (res.code == 200) {
            // this.mailchimpedel(res.data.user.user_id, res.data.user.email)
            this.$message.success(res.msg)
            this.visibleregister = false
            this.visiblelogin = true
          } else this.$message.warning(res.msg)
        }
      })
    },
    getEmailCode () {
      if (this.falgg) {
        this.falgg = false
        this.$api.auyFun.EMAILCODE({
          email: this.ruleForm1.email,
          verify_code: this.ruleForm1.validation,
          id: this.only
        })
          .then((res) => {
            if (res.data.code == 200) {
              this.$message.success(res.data.msg)
              const TIME_COUNT = 60
              this.flag = false
              if (!this.flag) {
                const mailReg =
                  /^[A-Za-z\d]+([-_.][A-Za-z\d]+)*@([A-Za-z\d]+[-.])+[A-Za-z\d]{2,5}$/
                if (mailReg.test(this.ruleForm1.email)) {
                } else
                  this.$message.warning('Please enter the correct email address')
                this.time = TIME_COUNT
                this.flag = false
                this.timer = setInterval(() => {
                  if (this.time > 0 && this.time <= TIME_COUNT) {
                    this.time--
                  } else {
                    this.falgg = true
                    this.flag = true
                    clearInterval(this.timer) // 清除定时器
                    this.timer = null
                  }
                }, 1000)
              }
            } else {
              this.falgg = true
              this.$message.warning(res.data.msg)
            }
          })
      }
    },
    //登录
    login () {
      var self = this
      let data = {
        email: self.ruleForm.email,
        password: self.ruleForm.pass
      }
      self.$axios({
        url: "/pc/login",
        method: 'post',
        data: data,
      }).then((res) => {
        if (res.code == 200) {
          self.getUUid()
          self.$message.success(res.msg)
          self.visiblelogin = false
          // self.SETLOGIN(res.data.user)
          localStorage.setItem('token', res.data.token)
          sessionStorage.setItem('userInfo', JSON.stringify(res.data.user))
          Cookies.set('myCookie', res.data.token, { expires: 14 });
          Cookies.set('userInfo', JSON.stringify(res.data.user), { expires: 14 });
          self.$router.go(0)
        } else {
          self.$message.warning(res.msg)
        }
      })
    },
    //忘记密码
    chagePas () {
      this.visiblelogin = false
      this.visibleChange = true
    },
    cheagelogin () {
      delete this.ruleForm2.validation
      this.$api.auyFun.EDITPWD(this.ruleForm2).then((res) => {
        debugger
        if (res.data.code == 200) {
          this.$message.success(res.data.msg)
          this.visibleChange = false
          this.visiblelogin = true

        } else {
          this.$message.warning(res.data.msg)
        }
      })
    },
    getEmailCode2 () {
      if (this.ruleForm2.email == "") {
        this.$message.warning("Please fill in the email address")
        return
      }
      const TIME_COUNT = 60
      this.flag = false

      if (!this.flag) {
        const mailReg = /^[A-Za-z\d]+([-_.][A-Za-z\d]+)*@([A-Za-z\d]+[-.])+[A-Za-z\d]{2,5}$/
        if (mailReg.test(this.ruleForm2.email)) {
          this.$api.auyFun.EMAILCODE({
            email: this.ruleForm2.email,
            verify_code: this.ruleForm2.validation,
            id: this.only
          })
            .then((res) => {
              if (res.data.code == 200) {
                this.isdisabled = true
                this.$message.success(res.data.msg)
              } else this.$message.warning(res.data.msg)
            })
        } else this.$message.warning('Please enter the correct email address')
        this.time = TIME_COUNT
        this.flag = false
        this.timer = setInterval(() => {
          if (this.time > 0 && this.time <= TIME_COUNT) {
            this.time--
          } else {
            this.flag = true
            this.isdisabled = false
            clearInterval(this.timer) // 清除定时器
            this.timer = null
          }
        }, 1000)
      }
    },
    async othersign () {
      let objInfo = {}
      let { data, code, msg } = await this.$api.auyFun.OTHERLOGIN(objInfo)
      if (data.code == 200) {
        this.pc_switch = data.data.pc_switch
        this.other_login_img = data.data
      } else {
        // this.$this.$message.warning(msg)
      }
    },
    tolinks (k) {
      if (k == 'google') {
        // window.location.href = 'http://www.psj001.com/pc/authorization?platformType=3'
        this.client()
      } else if (k == 'facebook') {
        // this.iframeSrc = "https://www.psj001.com/pc/facebook"
      } else if (k == "em") {
        this.visible = false
        this.visiblelogin = true
      } else {
        // this.$message({
        //   this.$message: 'Under development',
        //   type: 'info'
        // })
        // this.$this.$message.info('Under development')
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
        url: "/pc/codeGoogleLogin",
        method: 'post',
        data: data,
      }).then((res) => {
        if (res.code == 200) {
          self.getUUid()//获取uuid
          self.$message.success(res.data.msg)
          // self.SETLOGIN(res.data.data.user)
          localStorage.setItem('token', res.data.token)
          sessionStorage.setItem('userInfo', JSON.stringify(res.data.user))
          Cookies.set('myCookie', res.data.token, { expires: 14 });
          Cookies.set('userInfo', JSON.stringify(res.data.user), { expires: 14 });
          self.visible = false
          self.$router.go(0)
        } else {
          self.$message.warning(res.data.msg)
        }
      })
    },


    Changeto () {
      this.chectBol = true
    },

    async codelist () {
      // var self = this
      // plz //显示zipcode错误提示
      //chectBol 显示输入的zipcode是否存在
      if (this.Applycode.length == 5) {
        var objInfo = {
          code: this.Applycode,
        }
        let { data } = await this.$api.auyFun.CODELIST(objInfo)
        if (data.data.length > 0) {
          this.chectBol = false
          this.city = data.data[0].city
          this.plz = false
          localStorage.setItem('Applycode', data.data[0].code)
          localStorage.setItem('Applycity', data.data[0].city)
        } else {
          this.plz = true
        }
      } else {
        this.plz = true
      }

    },
    check () {
      if (localStorage.getItem('Applycity')) {
        this.chectBol = false
        this.Applycode = localStorage.getItem('Applycode')
      }
      this.visible = !this.visible
    },
    toaddress () {
      this.$customJump({
        path: '/content/address/2'
      })
    },
    doneUp () {
      // this.$emit('upShow', localStorage.getItem('Applycode'), localStorage.getItem('Applycity'))
      // this.check()
      var _this = this
      _this.check()
      if (localStorage.getItem('Applycode')) {
        _this.$emit('upShow', localStorage.getItem('Applycode'), localStorage.getItem('Applycity'))
        var obj = {
          Applycode: localStorage.getItem('Applycode'),
          Applycity: localStorage.getItem('Applycity'),
          address_id: _this.address_id
        }
        _this.SETADDRESSCODE(obj)
      } else {
        _this.$emit('upShow', _this.post_code, _this.city_name)
        var obj = {
          Applycode: _this.post_code,
          Applycity: _this.city_name,
          address_id: _this.address_id
        }
        _this.SETADDRESSCODE(obj)
      }

    },

    toto1 () {
      this.$customJump({
        path: '/content/Privacy-policy',
      })
    },
    toto2 () {
      this.$customJump({
        path: '/content/termsAndConditions',
      })
    },
  },
}
</script>

<style scoped lang="scss">
.tips {
  position: absolute;
  right: -225px;
  width: 230px;
  bottom: 0;
}
.nolist {
  width: 326px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  background: #f4ce71;
  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.1);
  border-radius: 8px 8px 8px 8px;
  font-size: 14px;
  font-weight: bold;
  margin: auto;
  // position: fixed;
  margin-top: 70px;
  cursor: pointer;
}

.big-add-list {
  position: relative;
  text-align: center;
}

.add-tips {
  font-size: 14px;
  color: #4d4d4d;
  line-height: 16px;
  word-break: break-word;
}

.Applycode_sty {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  ::v-deep.el-input__inner {
    height: 30px;
    line-height: 30px;
  }
}
.Applycode_sty_1 {
  border: 1px solid #d3d3d3;
  border-radius: 6px;
  height: 30px;
  line-height: 30px;
  width: 100px;
  text-align: center;
  margin-left: 20px;
  cursor: pointer;
}
.Applycode_sty_2 {
  width: 80%;
}
.app_abs {
  position: absolute;
  top: 60px;
  font-size: 12px;
  color: red;
  left: 3px;
}
.deliver {
  padding: 15px;
  background-color: #edfdff;
  box-shadow: inset 0 0 0 3px #007185;
  border-radius: 7px;
  color: #333;
}
.list-4 {
  text-align: right;
  margin-top: 12px;
}
::v-deep .el-dialog {
  border-radius: 20px;
}
::v-deep .el-dialog__header {
  padding: 15px 20px 10px;
  border-bottom: 1px solid #e3e3e3 !important;
}
::v-deep .el-dialog__body {
  text-align: center;
  height: 500px;
}
.other_sign ::v-deep .el-dialog__body {
  text-align: center;
  height: 660px !important;
}
// .other_register ::v-deep .el-dialog__body {
//   text-align: center;
//   height: 74vh !important;
// }

.login_logo {
  width: 90px;
  height: 90px;
}
.login_we {
  font-size: 24px;
  line-height: 50px;
  font-weight: bold;
  color: #333;
}
.other-lgn {
  cursor: pointer;
  margin-top: 30px;
  text-align: center;
  height: 50px;
  // display: flex;
  justify-content: space-evenly;
  width: 70%;
  margin: auto;

  img {
    width: 30px;
    vertical-align: middle;
    padding: 8px 0;
  }
  .other_flex {
    display: flex;
    align-items: center;
    background-color: #f2f2f2;
    border: 1px solid #d9d9d9;
    border-radius: 25px;
    /* text-align: center; */
    padding-left: 40px;
    margin-bottom: 14px;
    cursor: pointer;
  }
}
.other_qa {
  font-size: 12px;
  line-height: 18px;
  margin-top: 20px;
  span {
    color: #097a3c;
    cursor: pointer;
  }
}
.tips_mask {
  position: absolute;
  left: 0;
  bottom: -14px;
}
.other_em {
  padding: 0 40px;
  text-align: left;
  .o_em_1 {
    font-size: 24px;
    font-weight: bold;
    color: #333;
  }
}
.o_lo {
  display: flex;
  align-items: center;
  color: rgb(115, 115, 115);
  .o_lo_lok {
    margin-right: 6px;
  }
}
::v-deep .el-input__inner {
  -webkit-appearance: none;
  background-color: #f2f2f2;
  border-radius: 25px;
  border: none;
  box-sizing: border-box;
  color: #606266;
  display: inline-block;
  font-size: inherit;
  height: 40px;
  line-height: 40px;
  outline: 0;
  padding: 0 15px;
  transition: border-color 0.2s cubic-bezier(0.645, 0.045, 0.355, 1);
  width: 100%;
}
.btn {
  font-family: Arial;
  height: 40px;
  font-family: Arial;
  line-height: 40px;
  background: #f7ee0d;
  // border: 1px solid #5a08c1;
  border-radius: 25px;
  text-align: center;
  margin-top: 40px;
}
.o_cara {
  line-height: 45px;
  height: 45px;
  text-align: center;
  border-radius: 25px;
  border: 1px solid #d9d9d9;
  margin-bottom: 40px;
  cursor: pointer;
}
.other_tips {
  // margin-bottom: 60px;
}
.emailCode {
  height: 40px;
  width: 170px;
  line-height: 40px;
  background: #f7ee0d;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  text-align: center;
  margin-left: 20px;
}
.forpas {
  position: absolute;
  top: 70px;
  right: 0;
  color: rgb(9, 122, 60);
  cursor: pointer;
  font-size: 12px;
}
</style>

