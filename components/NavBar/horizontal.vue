<template>
  <!-- :class="opacity == 1 ? 'hiddenelement' : 'hiddenelementhidden'" -->
  <div
    ref="container"
    :class="opacity == 1 ? 'hiddenelement' : 'hiddenelementhidden'"
  >
    <!--   -->
    <div style="display:none;"><img
        src="https://dig.bulkbuyworld.com/car/uploads/17472140576438.jpg?imageView2/2/w/352"
        alt=""
      ></div>
    <div
      class=""
      :class="meccle_gifts.jian!=0?'hie':'bb_box2'"
    >
      <!-- <div id="google_translate_element"></div> -->
      <div class="bb_box">

        <div
          class="mark-f"
          v-show="hisJudge"
        ></div>
        <div
          class="mark-f1"
          v-show="hisSearch"
          @click="focuson"
        ></div>
        <div class="box-tit">
          <el-row
            type="flex"
            class="row-bg"
            style="z-index: 998;display: flex;"
            :data-content="zdiBj"
            :style="{ '--percent': zdiBj }"
          >
            <div style="width: 18%;margin-left:20px;">
              <div>
                <div class="grid-content bg-purple"></div>
                <div class="index-img">
                  <img
                    src="@/assets/home/toplogo.png"
                    class="i-img-hover"
                    @click="backHome"
                    alt
                  />
                </div>
              </div>
            </div>
            <div>
              <div class="car_type">
                <div @click="backHome">Home</div>
                <nuxt-link :to="0 | collect24">

                  <div>Cars</div>
                </nuxt-link>
                <nuxt-link to="/about">
                  <div>About us</div>
                </nuxt-link>
                <nuxt-link to="/contact">
                  <div>Contact</div>
                </nuxt-link>
              </div>
            </div>
            <div class="sosuo">
              <!-- maxlength="29" -->
              <!-- :fetch-suggestions="querySearchAsync" -->
              <!-- @focus="focus" -->
              <!-- @select="handleSelect2" -->

              <el-autocomplete
                v-model="state"
                clearable
                :fetch-suggestions="querySearchAsync"
                @select="handleSelect2"
                @focus="focus"
                @clear="blurForBug"
                @keyup.enter.native="seachFun"
                :placeholder="searchTips"
              >
                <el-button
                  round
                  slot="suffix"
                  icon="el-icon-search"
                  style="color: #fff;"
                  @click="seachFun"
                ></el-button>
                <template slot-scope="{ item }">
                  <div style="display: flex;justify-content: space-between;">
                    <div style="max-width: 165px;
    overflow: hidden;
    text-overflow: ellipsis;">{{ item.value }}</div>
                    <div @click.stop="delCheck(item)"><i class="el-icon-close"></i></div>
                  </div>
                </template>
              </el-autocomplete>
            </div>
          </el-row>
        </div>
        <!-- <div
          class="menu-box"
          :style="{ '--percent': zdiBj1 }"
        >
          <div
            class="m-b-1"
            @click="drawerFun"
            :style="{ '--percent': zdiBj1 }"
          >
            <i class="el-icon-s-unfold"></i>
            ALL
          </div>
          <div
            class="m-b-2"
            :style="{ '--percent': zdiBj1 }"
            v-for="(item, ri) in navbarList"
            :key="ri"
            @mouseover="mouseOver(item.name)"
            @mouseleave="mouseOver2(item.name)"
            @click="toHis(item, ri)"
          >
            {{ item.name }}
          </div>

          <div
            class="his-ab"
            v-show="hisJudge"
            @mouseleave="mouseleave"
            @mouseover="mouseOver('Browsing History')"
          >
            <div class="his-ab-top">Your Browsing History</div>
            <div
              class="his-ab-center"
              v-if="
					historyList.goods_history != undefined &&
					historyList.goods_history.length != 0
				"
            >
              <el-carousel
                :interval="5000"
                :height="250 + 'px'"
                :loop="false"
                arrow="never"
                indicator-position="none"
                ref="flexSel"
                :autoplay="false"
              >
                <el-carousel-item
                  v-for="k in Math.ceil(historyList.goods_history.length / 10)"
                  :key="k"
                >
                  <div class="center2-flex">
                    <div class="flex-bot">
                      <div class="f-b-1">
                        <div class="f-b-2">
                          <div
                            class="bot-1"
                            v-for="item in historyList.goods_history.slice(
												(k - 1) * 10,
												k * 10
											)"
                            :key="item.id"
                          >
                            <nuxt-link :to="item.goods_name+' '+item.goods_id | goodsnameUrl">
                              <img
                                :src="item.goods_img"
                                alt
                              />
                            </nuxt-link>
                          </div>

                        </div>
                        <div class="his-ab-bottom">
                          <el-steps finish-status="success">
                            <el-step
                              max-width="200"
                              :title="item.create_time"
                              icon="el-icon-remove"
                              v-for="item in historyList.goods_history.slice(
														(k - 1) * 10,
														k * 10
													)"
                              :key="item.id"
                            ><i
                                style="width: 25px;"
                                slot="icon"
                              ><img
                                  src="/img/about/timmer.png"
                                  alt=""
                                ></i>
                            </el-step>
                          </el-steps>
                        </div>
                      </div>
                    </div>
                  </div>
                </el-carousel-item>
              </el-carousel>
              <span @click="
                            change('prev')">
                <i class="el-icon-arrow-left"></i>
              </span>
              <span @click="change('next')">
                <i class="el-icon-arrow-right"></i>
              </span>
            </div>
          </div>
          <div
            class="free_no"
            @click="free_open"
            v-show="hide30"
          >
            <div><img
                src="/img/about/baoyou.png"
                style="vertical-align: middle;"
                alt=""
              ></div>
            <div>{{indextoivobj.notice}}</div>
          </div>
        </div> -->
      </div>
      <el-drawer
        :direction="direction"
        :visible.sync="drawer"
        :show-close="false"
        :withHeader="false"
        :before-close="handleClose"
        size="20%"
      >
        <div
          class="hmenu-nav"
          :style="{ height: `${fullHeigth - 68}px` }"
        >
          <div
            class="hmenu-nav-top"
            v-show="Object.keys(userInfo).length <= 0"
            @click="toLogin"
          >
            Sign in
          </div>
          <div
            class="hmenu-nav-top"
            v-show="Object.keys(userInfo).length > 0"
          >
            Hello, {{ userInfo.uname }}
          </div>
          <!-- <div class="hmenu-nav-top-mask"></div> -->
          <div class="hmenu-nav-center">
            <div
              class="hmenu-nav-center-cont"
              ref="barparent"
              v-bind:class="{ blue: current == 1 }"
            >
              <!-- //2-4专区 -->
              <div class="nav-list-c">
                <nuxt-link :to="0 | collect24">
                  <div
                    class="nav-c-1"
                    style="display: flex;align-items: center;justify-content: space-between;cursor: pointer;"
                  >
                    <div>2-4 days shipping</div>
                    <div class="nav-icon">
                      <i class="el-icon-arrow-right"></i>
                    </div>
                  </div>
                </nuxt-link>
                <el-divider></el-divider>
                <nuxt-link :to="1 | collect24">
                  <div
                    class="nav-c-1"
                    style="display: flex;align-items: center;justify-content: space-between;cursor: pointer;"
                  >
                    <div>9-21 days shipping</div>
                    <div class="nav-icon">
                      <i class="el-icon-arrow-right"></i>
                    </div>
                  </div>
                </nuxt-link>
              </div>
              <el-divider></el-divider>

              <!-- //通用 -->
              <div class="nav-list-c">
                <div class="nav-c-1">Shop by Department</div>
                <div
                  v-for="(item, index) in classification"
                  :key="index+'QD'"
                  @click="toItem(index, item,'F3')"
                >

                  <!-- <nuxt-link
                    :to="item.cat_name+' '+item.goods_id | goodsnameUrl"
                    target="_blank"
                  > -->
                  <div class="nav-box">
                    <div class="nav-li">{{ item.cat_name }}</div>
                    <div class="nav-icon">
                      <i class="el-icon-arrow-right"></i>
                    </div>
                  </div>
                  <!-- </nuxt-link> -->
                </div>

              </div>
              <el-divider></el-divider>
              <!-- 、、工厂 -->
              <div class="nav-list-c">
                <div
                  class="nav-c-1"
                  style="display: flex;align-items: center;justify-content: space-between;cursor: pointer;"
                  @click="tofact"
                >
                  <div>Buy wholesale directly from factories</div>
                  <div class="nav-icon">
                    <i class="el-icon-arrow-right"></i>
                  </div>
                </div>
                <div
                  class="nav-box"
                  v-for="(item, index) in classfact.slice(0,5)"
                  :key="index+'QC'"
                  @click="toItem(index, item,'F2')"
                  v-show="classfactBOE"
                >
                  <div class="nav-li">{{ item.cat_name }}</div>
                  <div class="nav-icon">
                    <!-- <i class="el-icon-arrow-right"></i> -->
                  </div>
                </div>
                <div
                  v-show="classfactBOE"
                  style="display: flex;align-items: center;box-shadow: -2px 1px 4px 2px rgb(0,0,0,0.1);cursor: pointer;"
                  @click="classfactBOE=!classfactBOE"
                >
                  <div class="nav-li">See All</div>
                  <div class="nav-icon">
                    <i class="el-icon-arrow-down"></i>
                  </div>
                </div>
                <div
                  class="nav-box"
                  v-for="(item, index) in classfact"
                  :key="index+'Qk'"
                  @click="toItem(index, item,'F2')"
                  v-show="!classfactBOE"
                >
                  <div class="nav-li">{{ item.cat_name }}</div>
                  <div class="nav-icon">
                    <!-- <i class="el-icon-arrow-right"></i> -->
                  </div>
                </div>
              </div>
              <el-divider></el-divider>
            </div>
            <div
              class="hmenu-nav-center-cont"
              ref="barparent"
              v-bind:class="{ blueSet: current != 1 }"
            >
              <div
                class="nav-back"
                @click="backTop"
              >
                <div class="nav-icon">
                  <i class="el-icon-back"></i>
                </div>
                <div class="nav-liBack">MAIN MENU</div>
              </div>
              <el-divider></el-divider>
              <div class="nav-list-c">
                <div class="nav-c-1">{{ son_cat_name }}</div>
                <!-- @click="toClass(j)" -->
                <div
                  v-for="(j, k) in classSon"
                  :key="k"
                >
                  <nuxt-link
                    :to="j.cat_name+' '+j.cat_id | collectionsnameUrl"
                    target="_blank"
                  >
                    <div class="nav-box">
                      <div class="nav-li">{{ j.cat_name }}</div>
                      <div class="nav-icon">
                        <i class="el-icon-arrow-right"></i>
                      </div>
                    </div>
                  </nuxt-link>
                </div>
                <!-- <div class="nav-box">
                <div class="nav-li">亚马逊应用商店</div>
                <div class="nav-icon">
                  <i class="el-icon-arrow-right"></i>
                </div>
              </div>
              <div class="nav-box">
                <div class="nav-li">亚马逊应用商店</div>
                <div class="nav-icon">
                  <i class="el-icon-arrow-right"></i>
                </div>
              </div>
              <div class="nav-box">
                <div class="nav-li">亚马逊应用商店</div>
                <div class="nav-icon">
                  <i class="el-icon-arrow-right"></i>
                </div>
							</div>-->
              </div>
              <el-divider></el-divider>
            </div>
          </div>
        </div>
      </el-drawer>
      <!-- //地址列表展示 -->
      <alerttwo
        ref="screenChildhear"
        :address="address"
        :ad_active="ad_active"
        @upShow="upShow"
        @upAddress="upAddress"
      >
      </alerttwo>
      <!-- //地址列表为空展示 -->
      <alertone
        @upShow="upShow"
        ref="screenChild1hear"
        :userInfo="userInfo"
        :showfa="Object.keys(userInfo).length <= 0 ? 1 : 2"
      ></alertone>

      <!-- 优惠卷提示 -->
      <!-- <luckDzpLogin
        :centerDialogVisible="centerDialogVisible"
        :jiangTimes="indexDzptime"
        :popList="popList"
      ></luckDzpLogin> -->
      <!-- <AlertpopLuckDzpLogin
        :centerDialogVisible="centerDialogVisible"
        :jiangTimes="indexDzptime"
        :popList="popList"
      /> -->
      <div class="coupp">

        <!-- <el-dialog
        title=""
        :visible.sync="centerDialogVisible"
        width="20%"
        center
        @close="centerDialogVisibleok"
      >
        <div>
          <div><img
              :src="pop_img"
              alt=""
            ></div>
          <div style="height: 35px;line-height: 35px;color:#121212;font-size:14px;font-weight:bold;text-align: center;">
            {{meccle_gifts.title}}</div>
          <div style="font-size:28px;color:#FF9900;text-align: center;font-weight:bold;margin:6px 0">
            ${{meccle_gifts.jian}} OFF
          </div>
          <div style="display: flex;
    align-items: center;
    justify-content: center;">
            <div style="color:#003D1C;font-size:14px;font-weight:bold;">Exp in</div>
            <countdown
              style="zoom: 1.2;"
              v-if="meccle_gifts.type=='time'"
              :last_time="meccle_gifts.end_time"
              :index="meccle_gifts.coupon_log_id"
              @updateindex="updateindex"
            ></countdown>
          </div>
        </div>
        <span
          slot="footer"
          class="dialog-footer"
        >
          <el-button
            type="primary"
            class="cuonpOpenok"
            @click="centerDialogVisibleok"
          >OK</el-button>
        </span>
      </el-dialog> -->
      </div>
    </div>
    <!-- <luckDzpLogin
      :centerDialogVisible="centerDialogVisible"
      :jiangTimes="indexDzptime"
      :popList="popList"
    ></luckDzpLogin> -->
  </div>
</template>

<script>
// import Vue from 'vue'
// import fly from '/js/linyer'
import alertone from '@/components/alertbox/alertone'
import alerttwo from '@/components/alertbox/alerttwo'
import luckDzpLogin from '@/components/alertPop/luckDzpLogin.vue'
import { mapActions, mapState } from 'vuex'
import Cookies from '@/utils/cookie'
// import countdown from '~components/countdown/countdown.vue'
// const sha256 = require("js-sha256").sha256;
export default {
  name: 'horizontal',
  props: {
    // zdiBj: String,
    hide30: {
      type: Boolean,
      default: true
    },
    searchTips: {
      type: String,
      default: "Find your car"
    },
  },
  components: { alerttwo, alertone, luckDzpLogin },
  data () {
    return {
      popList: {
        one: {},
        two: {},
        three: {},
        four: {}
      },
      is_coupon_index: 0,
      indexDzptime: 0,
      SearchTips1: "Search here...",
      centerDialogVisible: false,
      pop_img: "",
      meccle_gifts: {
        end_time: 0,
        jian: 0
      },
      open_api_auth_token: "",
      googleBol: false,
      address: [],
      ad_active: 999,
      visible: true,
      sign_alert: true,
      signSshow: true,
      munList: {
        munTip: {
          name: "My Account",
          list: [
            {
              lab: "My account",
              path: "/account"
            },
            {
              lab: "My orders",
              path: "/order"
            },
            {
              lab: "My addresses",
              path: "/address/2"
            },
            // {
            //   lab: "Coupon",
            //   path: "/discount"
            // },
            {
              lab: "Meccle Business Club",
              path: "/FactoryMember"
            },
            {
              lab: "Meccle Shares",
              path: "/haoMeccle"
            },
            {
              lab: "Give 30% OFF & EARN 10%",
              path: "/Recommendation"
            },
            {
              lab: "Change my password ",
              path: "/replacement"
            },
            {
              lab: "Delete account",
              path: "/AccountCancellation"
            },

          ]
        },
        yourTip: {
          name: "Your Lists",
          list: [
            {
              lab: "My wishlist",
              path: "/storeCollect"
            },
            {
              lab: "My favorite store",
              path: "/storeCollect"
            }
          ]
        },
        signTip: {
          name: "Sign out",
        }
      },
      true1: true,
      zdiBj: "#009946",
      zdiBj1: "#097A3C",
      restaurants: [],
      state: this.$route.query.goods_name,
      timeout: null,
      hisSearch: false,
      passIn: '',
      cat_id: 0,
      activeIndex2: '1',
      classification: [],
      classdays: [],
      classdaysBOE: false,
      classfact: [],
      classfactBOE: false,
      // userInfo: {},
      userInfoTwo: true,
      userInfo: {},
      son_cat_name: '',
      classSon: [],
      input3: '',
      active: 0,
      current: 0,
      select: '',
      drawer: false,
      innerDrawer: false,
      hisJudge: false,
      direction: 'ltr',
      historyList: {
        goods_history: []
      },
      UUID: '',
      navbarList: [],
      listData: {
        pageIndex: '0'
      },
      indextoivobj: {},
      alertNum: 1,//默认登录弹窗显示
      parentClientWidth: '',
      opacity: 1,
      previousScroll: 0,
      appCode: "",
      appCity: "",
      fullHeigth: ""
      // fullHeigth: window.innerHeight
      //   ? window.innerHeight
      //   : document.documentElement && document.documentElement.clientHeight
      //     ? document.documentElement.clientHeight
      //     : document.body.offsetHeight
    }
  },
  computed: {
    ...mapState('addressindex', ['addressCode']),
    ...mapState('addressindex', ['addressCode']),

  },
  created () {

    // this.indextoiv()
    // // this.GETCOFIGAB()
    // if (this.$storage.getLocalStorage('uuid')) {
    //   this.UUID = this.$storage.getLocalStorage('uuid')
    // } else {
    //   this.$storage.setLocalStorage('uuid', this.$uuid)
    //   this.UUID = this.$uuid
    // }
    // if (this.$storage.getLocalStorage('Applycode')) {
    //   this.appCode = this.$storage.getLocalStorage('Applycode')
    //   this.appCity = this.$storage.getLocalStorage('Applycity')
    // } else {
    // }
    // this.defautaddress()
    // this.navbar()
    // this.navbar()
    // this.getHistoryList()
    // if (!sessionStorage.getItem("userInfo")) {
    // this.getHistoryList()
    this.restaurants = this.loadAll()
    // }
    //
  },
  destroyed () {
    // this.$refs["container"].removeEventListener("scroll", this.handleScroll1);
    window.removeEventListener('scroll', this.handleScroll1);
    window.removeEventListener('beforeunload', this.handleBeforeUnload);
  },
  mounted () {
    // 在客户端渲染时读取 localStorage
    if (process.client) {
      // window.addEventListener('beforeunload', this.handleBeforeUnload);
      // console.log(localStorage.getItem('userInfo'))
      if (localStorage.getItem('newuuid') == "undefined" || localStorage.getItem('userInfo') == "") {
        this.getUUid()
      }
      if (localStorage.getItem('newuuid') !== null) {
        // userInfo存在，执行相应代码
      } else {
        // userInfo不存在，执行相应代码
        this.getUUid()
      }
      // window.addEventListener("scroll", this.handleScroll1);
      // this.UUID = this.$storage.getLocalStorage('newuuid')
      // this.fullHeigth = window.innerHeight
      //   ? window.innerHeight
      //   : document.documentElement && document.documentElement.clientHeight
      //     ? document.documentElement.clientHeight
      //     : document.body.offsetHeight
      // this.$Bus.$on('ookkk', (da) => {
      //   this.userInfo.cart_num = da
      // })

      // this.$Bus.$on('closeBg', (da) => {
      //   this.hisSearch = false
      //   this.searchTips1 = da
      // })
    }

    // this.getUser()
    var self = this

  },
  watch: {
    fullHeigth: {
      immediate: true,
      handler: function (na) { }
    },
    parentClientWidth: {
      immediate: true,
      handler: function (cn) { }
    },
    "searchTips": {
      immediate: true,
      handler (newV, oldV) {
        this.searchTips1 = newV
      },
      deep: true
    },
    // hisJudge: {
    //   immediate: true,
    //   handler (newV, oldV) {
    //     if (newV) {
    //       this.getHistoryList()
    //     }
    //     // this.value = newV
    //   },
    //   deep: true
    // },
    "addressCode": {
      immediate: true,
      handler (newV, oldV) {
        if (newV) {
          if (newV.appCode != "" || newV.address_id != "") {
            this.appCode = newV.Applycode
            this.appCity = newV.Applycity
            if (newV.address_id != "" && newV.address_id) {
              this.setaddress(newV.address_id)
            }
          } else {

          }
        } else {

        }

        // this.value = newV
      },
      deep: true
    },
  },
  methods: {
    ...mapActions('loginInfo', ['SETLOGIN', 'SETACTIVE']),
    // ...mapActions('shopCart', ['SETHISTORYLIST', 'SETUSERINFO', 'SETTABLIST']),
    // ...mapActions('loginInfo', ['SETLOGIN']),
    handleBeforeUnload (event) {
      Cookies.remove('coupon_bol');
      // 在这里可以进行一些判断或者提示操作
      // 例如，可以弹出一个确认框询问用户是否真的要关闭网页

    },
    //优惠卷倒计时
    updateindex (data) {
      if (data.timeNum == 0) {
        this.autoexp(data.index)
      }
    },
    async autoexp (k) {
      let centerDialogVisibletime = this.$storage.getLocalStorage('centerDialogVisibletime')
      var self = this
      let objInfo = {
        coupon_log_id: k ? k : 0,
      }
      self.meccle_gifts = {}
      let { data } = await self.$api.auyFun.AUTOEXP(objInfo)
      if (data.code == 200) {
        self.meccle_gifts = data.data
        self.$set(self, 'meccle_gifts', data.data)
        if (data.data.type == "time") {
          data.data.end_time = Number(data.data.end_time)
          self.indexDzptime = data.data.end_time
          if (data.data.end_time > 0 && centerDialogVisibletime != 1) {
          } else {
            self.centerDialogVisible = false
          }
        }
      }
      // await self.$api.auyFun.AUTOEXP(objInfo).then((res) => {
      //   debugger

      // })
    },
    centerDialogVisibleok () {
      this.centerDialogVisible = false
      this.$storage.setLocalStorage('centerDialogVisibletime', 1)
    },
    async getUUid (k, j) {
      var self = this
      let { data, code, msg } = await self.$api.auyFun.GETUSERUUID()
      if (data.code == 200) {
        localStorage.setItem('newuuid', data.data.uuid)
      }
    },
    // 监听页面滚动
    handleScroll1 () {
      // 获取当前的滚动距离
      var scrollTop =
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop;
      // 判断滚动条向上还是向下滚动
      // if (window.scrollY > this.previousScroll + 100) {
      //   this.opacity = 0
      // } else {
      //   this.opacity = 1
      //   // console.log('向上滚动');
      // }
      // console.log(window.scrollY, this.previousScroll)
      // if (window.scrollY == 0) {
      //   this.previousScroll = window.scrollY
      // } else {
      //   this.previousScroll = window.scrollY - 1;
      // }
      if (scrollTop > 150) {
        if (window.scrollY > this.previousScroll) {
          this.opacity = 0
        } else {
          this.opacity = 1
          // console.log('向上滚动');
        }
        this.previousScroll = window.scrollY - 1;
      }
      if (scrollTop < 150) {
        this.opacity = 1
      }
      // console.log(scrollTop, this.previousScroll)
    },
    open1 () {
      const h = this.$createElement;
      this.$notify({
        title: '标题名称',
        message: h('i', { style: 'color: teal' }, '这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案')
      });
    },
    showReminder () {
      // 在这里编写显示提示的逻辑，例如使用浏览器原生的Notification API
      if (Notification.permission === "granted") {
        new Notification("提醒", {
          body: "半小时已经过去了，别忘了休息一下！"
        });
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then(permission => {
          if (permission === "granted") {
            new Notification("提醒", {
              body: "半小时已经过去了，别忘了休息一下！"
            });
          }
        });
      }
    },
    tozone (k) {

      if (k == 1) {
        //2-4
        this.SearchTips1 = "Search 2-4 days delivery"
      } else if (k == 0) {
        //9-15
        this.SearchTips1 = "Search 9-21 days delivery"
      }
      this.drawer = !this.drawer
      this.$customJump({
        path: '/content/classifyZone',
        query: { is_oversea: k }
      })
    },

    //free_open
    free_open () {
      this.$alert(this.indextoivobj.content, this.indextoivobj.title, {
        center: true,
        confirmButtonClass: 'btnFalses',
        confirmButtonText: 'OK',
        callback: action => {
          // this.$message({
          //   type: 'info',
          //   message: `action: ${action}`
          // });
        }
      });
    },
    todisconupt () {
      this.$customJump({
        path: '/content/discount',
      })
    },
    // 通知
    async indextoiv (queryString) {
      let self = this
      let { data, code } = await self.$api.auyFun.INDEXNOTIC()
      // if (code == 200) {

      this.indextoivobj = data.data
      // this.querySearchAsync()
      // }
    },
    //删除搜索历史
    delCheck (k) {

      this.DELseach(k.value)
    },
    async DELseach (queryString) {
      var objInfo = {
        keywords: queryString,
        uuid: this.UUID
      }
      var _this = this

      let { data, code } = await _this.$api.auyFun.DELSEACHLOG(objInfo)
      if (data.code == 200) {
        _this.hisSearch = false
        _this.restaurants.forEach((j, k) => {
          if (queryString == j.value) {
            _this.restaurants.splice(k, 1)
          }
        })

        // this.querySearchAsync()
      }
    },
    //点击展开首页分类
    drawerFun () {
      this.getCategory()
      this.drawer = true
    },
    vibFun (de) {
      if (de && this.classification.length <= 0) {
        this.getCategory()
      }
    },
    gettest () {
      // 获取用户地址
      var self = this
      let orderInfo = {
        params_json: JSON.stringify(self.form)
      }
      let link = "http://192.168.110.116:8093/open/open_api_v1/log_in"
      self.$axios({
        method: "post",
        url: link,
        // data: qs.stringify(orderInfo)
        data: {
          "email": "236371812@qq.com",
          "password": "PSJ987987"
        }
        ,
        headers: { "device": "pc", 'Content-Type': 'application/json' }
      }).then((res) => {
        // password = sha256('my password');
        self.open_api_auth_token = res.open_api_auth_token
        self.postText()
      })
    },
    postText () {
      let email = "236371812@qq.com"
      let open_api_token = this.open_api_auth_token
      var time = Date.parse(new Date()).toString().substring(0, 10);
      let timestamp = time
      let nonce = time + "1"
      let sign_version = "v2"
      let signAfter = email + "&" + open_api_token + "&" + timestamp + "&" + nonce + "&" + sign_version
      // let signTer = open_api_token + "&nonce=" + nonce + "&sign_version=v2"
      let sign = sha256(signAfter)
      // console.log(sign)
      var self = this
      let orderInfo = {
        params_json: JSON.stringify(self.form)
      }
      // let datap = {
      //   "type": "email",
      //   "content": "1506396446@qq.com",
      //   "order": {
      //     "order_no": "20190510",
      //     "name": "Apple iPhone X (A1903) 64GB",
      //     "url": "xxx",
      //     "price": 8888.8,
      //     "order_at": "2019-05-10 10:10:10",
      //     "pay_at": "2019-05-10 10:15:10",
      //     "status": "paid",
      //     "remark": "xxxx",
      //     "consignee_name": "张三",
      //     "consignee_phone": "01012345",
      //     "consignee_address": "北京市大兴区",
      //     "commodit_num": 88,
      //     "commodities": [
      //       {
      //         "commodit_name": "牛奶A",
      //         "commodit_no": "NO123456",
      //         "commodit_count": 1,
      //         "commodit_fee": "46.5"
      //       }
      //     ]
      //   }
      // }
      let link = "http://192.168.110.116:8093/open/open_api_v1/customer_orders?email=236371812@qq.com&timestamp="
        + timestamp + "&sign=" + sign + "&nonce=" + nonce + "&sign_version=v2"
      self.$axios({
        method: "post",
        url: link,
        // data: qs.stringify(orderInfo)
        data: {
          "type": "id",
          "content": "4286973901",
          "order": {
            "order_no": "T2023051615948",
            "name": "Apple iPhone X (A1903) 64GB",
            "url": "xxx",
            "price": 8888.8,
            "order_at": "2019-05-10 10:10:10",
            "pay_at": "2019-05-10 10:15:10",
            "status": "paid",
            "remark": "xxxx",
            "consignee_name": "张三",
            "consignee_phone": "01012345",
            "consignee_address": "北京市大兴区",
            "commodit_num": 88,
            "commodities": [
              {
                "commodit_name": "牛奶A",
                "commodit_no": "NO123456",
                "commodit_count": 1,
                "commodit_fee": "46.5"
              }
            ]
          }
        }
        ,
        headers: { "device": "pc", 'Content-Type': 'application/json' }
      }).then((res) => {
        // password = sha256('my password');
        // console.log(res.open_api_auth_token);
        // self.open_api_auth_token = res.open_api_auth_token
        // self.postText()
      })
    },
    upShow (code, city) {
      this.appCode = code
      this.appCity = city
      // this.visible = false
      // this.getShopDetail()
    },
    selectFun (ko) {
      this.classification.forEach((j, k) => {
        if (k == ko) {
          this.cat_id = j.cat_id
        }
      })
    },
    async defautaddress () {
      let { data } = await this.$api.auyFun.DEFAULTADDRESS()
      if (data.data) {
        this.appCity = data.data.city_name
        this.appCode = data.data.post_code
      }
    },
    async setaddress (address_id) {
      let info = {
        address_id: address_id
      }
      let { data } = await this.$api.auyFun.SETSELECTADDRESS(info)
      if (data) {
        // this.appCity = data.city_name
        // this.appCode = data.post_code
      }
    },
    addressList () {
      // 获取用户地址
      this.$axios({
        url: "/pc/address/list",
        method: 'get'
      }).then((res) => {
        if (res) {
          if (res.data) {
            res.data.forEach((j, k) => {
              if (j.is_select == 1) {
                this.ad_active = k
              }
            })
          }
          this.address = res.data
          if (this.address.length != 0) {
            this.$refs['screenChildhear'].check()
          } else {
            this.$refs['screenChild1hear'].check()
          }
        }
      })
    },
    showAlert1 () {
      // 
      // this.$Bus.$emit('detailo', )
      this.addressList()

    },

    upAddress (id) {
      this.address_id = id
    },
    showPopup () {
      // this.sign_alert = this.true
      this.alertNum++
      if (this.alertNum > 3) {
        // this.sign_alert = false
      }
      // this.$refs.gogo.doShow()
      // this.sign_alert = false

    },
    loadAll () {
      return [
        { value: '三全鲜食（北新泾店）', address: '长宁区新渔路144号' },
        { value: 'Hot honey 首尔炸鸡（仙霞路）', address: '上海市长宁区淞虹路661号' },
        { value: '新旺角茶餐厅', address: '上海市普陀区真北路988号创邑金沙谷6号楼113' },
        { value: '泷千家(天山西路店)', address: '天山西路438号' }
      ]
    },
    seachFun () {
      this.hisSearch = false
      if (this.$route.path == "/factorZone") {
        this.$Bus.$emit('GetGoodsfat', '1')
        // this.$customJump({
        //   path: '/factorZone',
        //   query: { cat_id: this.cat_id, goods_name: this.state }
        // })
      } else if (this.$route.path == "/classifyZone") {
        if (this.$route.query.is_oversea == 1) {
          this.$customJump({
            path: '/content/classifyZone',
            query: { cat_id: this.cat_id, goods_name: this.state, is_oversea: 1 }
          })
        } else {
          this.$customJump({
            path: '/content/classifyZone',
            query: { cat_id: this.cat_id, goods_name: this.state, is_oversea: 0 }
          })
        }
      } else {
        if (this.state != "") {
          this.$customJump({
            path: '/categories',
            query: { goods_name: this.state }
          })
        } else {
          this.$customJump({
            path: '/categories',
          })
        }

        // let keywordslist = this.restaurants[0].suggestKeyword
        // var routeData = this.$router.resolve({
        //   path: '/categories',
        //   query: { goods_name: this.state }
        // })
        // window.open(routeData.href, '_blank')
        // this.$customJump({
        //   path: '/content/classify',
        //   query: { cat_id: this.cat_id, goods_name: this.state, keywordslist: keywordslist }
        // })
      }

    },
    //选择下拉
    handleSelect2 (item) {
      this.hisSearch = false
      if (this.$route.path == "/factorZone") {
        this.$customJump({
          query: merge(this.$route.query, { goods_name: item.value }),
        });
        // this.$customJump({
        //   path: '/factorZone',
        //   query: { cat_id: this.cat_id, goods_name: item.value }
        // })
        var _this = this
        setTimeout(() => {
          _this.$Bus.$emit('GetGoodsfat', '1')
        }, 1000)

      } else if (this.$route.path == "/classifyZone") {

        if (this.$route.query.is_oversea == 1) {
          this.$customJump({
            path: '/content/classifyZone',
            query: { cat_id: this.cat_id, goods_name: item.value, is_oversea: 1 }
          })
        } else {
          this.$customJump({
            path: '/content/classifyZone',
            query: { cat_id: this.cat_id, goods_name: item.value, is_oversea: 0 }
          })
        }
      } else {
        // var routeData = this.$router.resolve({
        //   path: '/categories',
        //   query: { goods_name: item.value }
        // })
        // window.open(routeData.href, '_blank')
        // this.$customJump({
        //   path: '/categories',
        //   query: { goods_name: item.value }
        // })
        if (item.value != "") {
          this.$customJump({
            path: '/categories',
            query: { goods_name: item.value }
          })
        } else {
          this.$customJump({
            path: '/categories',
          })
        }
        // this.$router.push({
        //   path: '/categories',
        //   query: { goods_name: item.value }
        // })
        // this.$customJump({
        //   path: '/content/classify',
        //   query: { cat_id: this.cat_id, goods_name: item.value }
        // })
      }


    },
    //删除搜索内容跟新地址关键词
    blurForBug (k) {
      this.hisSearch = false
      // this.$customJump({
      //   query: merge(this.$route.query, { goods_name: k }),
      // });
      // var _this = this
      // setTimeout(() => {
      //   _this.$Bus.$emit('GetGoodsfat', '1')
      // }, 1000)
      // 
      // 
      // this.$router.go(0)
    },

    //联想关键词
    // async querySearchAsync (queryString, cb) {
    //   var self = this
    //   if (this.$route.path == "/factorZone") {
    //     self.$customJump({
    //       query: merge(self.$route.query, { goods_name: queryString }),
    //     });
    //     var objInfo = {
    //       keywords: queryString,
    //       uuid: self.UUID,
    //       is_wholesale: 1
    //     }
    //   } else {
    //     var objInfo = {
    //       keywords: queryString,
    //       // uuid: self.UUID,
    //     }
    //   }
    //   this.$jsonp('https://open-s.alibaba.com/openservice/associationSuggestionViewService', objInfo).then(json => {
    //     // 返回数据 json， 返回的数据就是json格式
    //   }).catch(err => {
    //     console.log(err)
    //   })
    // },
    async querySearchAsync (queryString, cb) {
      console.log('querySearchAsync called with query:', queryString);
      // 确保这里没有错误地获取联想词数据
      cb([]);
    },
    //联想关键词
    async querySearchAsync1 (queryString, cb) {
      var self = this
      if (this.$route.path == "/factorZone") {
        self.$customJump({
          query: merge(self.$route.query, { goods_name: queryString }),
        });
        var objInfo = {
          keywords: queryString,
          uuid: self.UUID,
          is_wholesale: 1
        }
      } else {
        var objInfo = {
          keywords: queryString,
          uuid: self.UUID,
        }
      }
      // KEYWORDS
      // ALIBABA
      let { data } = await this.$api.auyFun.ALIBABA(objInfo)
      // if (data.length > 0) {
      //   self.restaurants = data.slice(0, 9)
      //   cb(self.restaurants)
      // } else {
      //   self.timeout = setTimeout(() => {
      //     cb([])
      //   }, 1000 * Math.random())
      // }

      if (data.data) {
        if (data.data.list.length > 0) {
          data.data.list.forEach((j, k) => {
            j.value = j.suggestKeyword
          })
          self.restaurants = data.data.list.slice(0, 9)
          cb(self.restaurants)
        } else {
          self.timeout = setTimeout(() => {
            cb([])
          }, 1000 * Math.random())
        }
      }
    },
    createStateFilter (queryString) {
      return (state) => {
        return state.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0
      }
    },

    focus () {
      // console.log(this.$route.path, this.$route.query.is_oversea)
      this.hisSearch = true
      // this.hisJudge = !this.hisJudge
    },
    focuson () {
      this.hisSearch = false
    },

    //点击开始,请求接口抽奖
    async startPlay () {
      var self = this
      let { data, code, msg } = await self.$api.auyFun.DZPDRAW()
      if (code != 200) {

      } else {
        self.indexft()
        // self.autoexp()
      }
    },
    async getUser () {
      var self = this
      var objInfo = {}
      let { data } = await self.$api.auyFun.GET_USERINFO(objInfo)
      if (data.data.length == 0) {
        data.data = {}
        self.googleBol = true
        self.munList.signTip.name = 'Sign in'
      } else {
        self.googleBol = false
        self.munList.signTip.name = 'Sign out'
        self.userInfo = data.data
        self.is_coupon_index = data.data.is_coupon
        if (data.data.is_coupon == 1) {
          self.startPlay()
        } else {
          self.indexft()
          self.autoexp()
        }
        // self.SETUSERINFO(data)
        // self.SETLOGIN(data)
        sessionStorage.setItem('coupon_bol', 1) //登录后不显示大转盘
        sessionStorage.setItem('userInfo', JSON.stringify(data.data))
      }
    },
    //首页弹窗显示
    async indexft () {
      var self = this
      let { data, code, msg } = await self.$api.auyFun.INDEXGIFTPOP()
      if (data.code != 200) {

      } else {
        self.centerDialogVisible = true
        self.popList = data.data
        // self.autoexp()
      }
    },
    backHome () {
      var _this = this
      // _this.$Bus.$emit('brotherSaid', '1')
      setTimeout(() => {
        _this.$customJump('/')
      }, 500)
    },
    signOut () {
      this.$emit('signOut')
    },
    toItemlink (j, k) {
      this.$Bus.$emit('detailo', '1')
      // if (j == "")
      this.$customJump({
        path: "/content" + k
      })
    },

    YourProfile () {
      this.$customJump({
        path: "/content/history/YourProfile"
      })
    },
    tosstocolle (j) {
      this.$Bus.$emit('detailo', '1')
      if (j == "product") this.$storage.setLocalStorage('disNane', "first")
      if (j == "store") this.$storage.setLocalStorage('disNane', "second")
      this.$Bus.$emit('storeCollect', '1')
      this.$customJump({
        path: "/content/storeCollect"
      })
    },
    toLink (k) {
      this.$Bus.$emit('detailo', '1')
      var uuid = this.$storage.getLocalStorage('newuuid')
      var acconutShower = this.$storage.getLocalStorage('acconutShower')
      if (this.munList.signTip.name == 'Sign out') {
        if (process.client) {
          // 仅在客户端执行
          localStorage.clear()
          sessionStorage.clear();
          Cookies.remove('myCookie');
          Cookies.remove('userInfo');
          Cookies.remove('centerDialogVisibletime');
        }
        sessionStorage.setItem('coupon_bol', 1)
        this.$storage.setLocalStorage('newuuid', uuid)
        this.$storage.setLocalStorage('acconutShower', acconutShower)
        this.$router.go(0)
      } else {
        if (process.client) {
          // 仅在客户端执行
          localStorage.clear()
          sessionStorage.clear();
          Cookies.remove('myCookie');
          Cookies.remove('userInfo');
          Cookies.remove('centerDialogVisibletime');
        }
        sessionStorage.setItem('coupon_bol', 1)
        this.$storage.setLocalStorage('newuuid', uuid)
        this.$storage.setLocalStorage('acconutShower', acconutShower)
        this.SETACTIVE(true)
      }
    },
    handleSelect (key, keyPath) {
      if (key != 6) {
        let path = {
          1: '',
          2: '',
          3: '/content/order',
          4: '/content/shopCartNew'
        }
        this.$customJump({
          path: path[key]
        })
      }

      // console.log(key, keyPath);
    },
    change (type) {
      // if (type == "next") {
      //   var self = this;
      //   setTimeout(() => {
      //     self.listData.pageIndex = (
      //       parseInt(self.listData.pageIndex) + 1
      //     ).toString();
      //     this.getHistoryList();
      //   }, 100);
      // }
      this.$refs['flexSel'][type]()
    },
    toDetail (k) {
      this.$customJump({
        path: '/detail',
        query: { goods_id: k }
      })

    },
    toLogin () {
      // this.$customJump({
      // 	path: '/login',
      // 	query: {
      // 		redirect: this.$router.currentRoute.fullPath
      // 	}
      // })
    },
    // post
    test () {
      var self = this

      var data = {
        myID: myID
      }
      fly.AxiosC({
        // url:"https://app.bulkbuyworld.com/app/Login/doUserLogin",
        url: self.$api.HOTEL.getlogin,
        data: {
          data
        },
        success: (res) => {
          if (res.code == 200) {
            // this.$toast(res.msg);
          }
        }
      })
    },

    //首页菜单·
    navbar () {
      var self = this
      var data = {}
      //   data = fly.initData(data);
      this.$axios({
        url: "/pc/navbar",
        method: 'get',
        params: data
      })
        .then((res) => {
          if (res.code == 200) {
            this.navbarList = res.data
          }
        })
        .catch((e) => {
          console.info(e)
        })
    },

    toenlink () {
      this.$Bus.$emit('detailo', '1')
      window.location.href = 'https://pc.bulkbuyworld.com/'
    },
    //历史记录
    async getHistoryList () {
      var self = this
      var objInfo = {
        // page: self.listData.pageIndex,
        page: 0,
        pageSize: '30'
      }
      let { data } = await self.$api.auyFun.GET_HISTORY(objInfo)
      if (self.listData.pageIndex > 0) {
        self.historyList.data.push(data.data)
      } else {
        self.historyList = data.data
        // self.more=false
      }
      // self.SETHISTORYLIST(self.historyList)

    },
    // /pc/indexCategory

    shopCategory () {
      var self = this
      var data = {
        is_page: 0
      }
      //   data = fly.initData(data);
      this.$axios({
        url: self.$api.HOTEL.shopCategory,
        method: 'get',
        params: data
      })
        .then((res) => {
          if (res.code == 200) {
            self.classification = res.data.category
            // self.classdays = res.data.oversea,
            //   self.classfact = res.data.factory,
            // self.SETTABLIST(res.data.category)
          }
        })
        .catch((e) => {
          console.info(e)
        })
    },
    //首页分类
    getCategory () {

      var self = this
      var data = {
        is_page: 0
      }
      // self.SETTABLIST([])
      //   data = fly.initData(data);
      this.$axios({
        url: "/pc/indexCategory",
        method: 'get',
        params: data
      })
        .then((res) => {
          if (res.code == 200) {
            self.classification = res.data.category
            self.classdays = res.data.oversea
            if (res.data.oversea.length > 5) {
              self.classdaysBOE = true
            }
            self.classfact = res.data.factory
            if (res.data.factory.length > 5) {
              self.classfactBOE = true
            }
            // res.data.category.unshift({ cat_name: 'All' })
            // self.SETTABLIST(res.data.classfact)
            // self.SETTABLIST(res.data.category)
          }
        })
        .catch((e) => {
          console.info(e)
        })
    },
    toClass (j) {
      if (this.current == 1) {
        this.current = 2
      } else {
        this.current = 1
      }
      this.drawer = !this.drawer
      this.$customJump({
        path: '/content/classify',
        query: { cat_id: j.cat_id }
      })
    },

    tofact () {
      this.$Bus.$emit('factor', '1')
      this.$customJump({
        path: '/content/factorZone',
      })
    },
    // toItemSet() {},
    toItem (i, eo, KK) {
      // this.getsidebar(i);
      if (KK == "F1") {

        this.drawer = !this.drawer
        this.$customJump({
          path: '/content/classifyZone',
          query: { is_oversea: 1, cat_id: eo.cat_id }

        })
      } else if (KK == "F2") {
        this.drawer = !this.drawer
        this.$Bus.$emit('factor', '1')
        this.$customJump({
          path: '/content/factorZone',
          query: { cat_id: eo.cat_id }
        })
      } else {
        if (this.current == 1) {
          this.current = 2
        } else {
          this.current = 1
        }
        this.parentClientWidth = this.$refs.barparent.clientWidth
        this.classification.forEach((j, k) => {
          if (k == i) {
            this.classSon = j.son_category
          }
        })
      }

      this.son_cat_name = eo.cat_name

      // console.log(this.parentClientWidth);
      // hmenu-nav-center
    },
    backTop (i) {
      // if (this.current == 1) {
      this.current = 2
      // } else {
      // 	this.current = 1
      // }
      // this.parentClientWidth = this.$refs.barparent.clientWidth
      // this.getsidebar(i);
      // console.log(this.parentClientWidth);
      // hmenu-nav-center
    },
    // scrollHandle(e) {
    //   ;
    //   let top = e.srcElement.scrollingElement.scrollTop; // 获取页面滚动高度
    //   console.log(top);
    // },
    mouseOver (k) {
      // setTimeout(() => {
      if (k == 'Browsing History') {
        this.hisJudge = true
        //
      } else {
        this.hisJudge = false
      }
      // }, 200)
    },
    mouseOver2 (k) {

      // if (!this.hisJudge) {
      if (k == 'Browsing History') {
        this.hisJudge = false
      }
      // }
    },
    mouseOver1 () {
      this.hisJudge = true
    },
    mouseleave () {
      this.hisJudge = !this.hisJudge

    },
    toHis (k, ri) {
      if (k.name == 'New Arrivals') {
        this.$customJump({
          path: '/content/daysDeals'
        })
      } else if (k.name == 'Customer Service') {
        this.$customJump({
          path: '/content/information'
        })
      }
      // else if (k.name == 'HAO') {
      //   this.$customJump({
      //     path: '/haoMeccle'
      //   })
      // }
      else if (k.name == 'Grand Opening') {
        // process.env.link_URL+"
        // window.location.href = "https://test2.bulkbuyworld.com/content/grandopening?store_id=" + k.other_value
        this.$customJump({
          path: '/content/grandopening',
          query: { store_id: k.other_value }
        })
      } else if (k.name == 'Buy Again') {
        this.$customJump({
          path: '/content/order'
        })
      } else if (k.name == 'Browsing History') {
        this.$customJump({
          path: '/content/history/MyBrowsingHistory'
        })
      } else if (k.name == 'My Account') {
        this.$customJump({
          path: '/content/account'
        })
      } else if (k.name == 'Sellers Hub') {
        // if (this.$storage.getLocalStorage('storetoken')) {
        this.$customJump({
          path: '/content/sellerCentral'
        })
        // } else {
        // 	this.$customJump({
        // 		path: '/sellSign'
        // 	})
        // }
      } else if (k.name == 'Download App') {
        window.open('https://download.meccle.com/', '_blank')
      } else if (k.name == 'Find Factories') {
        // this.$Bus.$emit('factor', '1')
        this.$customJump({
          path: '/content/factorZone'
        })
        // this.zhiying()
      }
      // if (k.name == 'Browsing History') {
      // 	this.$customJump({
      // 		path: '/history/MyBrowsingHistory'
      // 	})
      // } else if (k.name == 'sell') {
      // 	if (this.$storage.getLocalStorage('storetoken')) {
      // 		this.$customJump({
      // 			path: '/sellerCentral'
      // 		})
      // 	} else {
      // 		this.$customJump({
      // 			path: '/sellSign'
      // 		})
      // 	}
      // } else if (k.name == 'Days deals') {
      // 		this.$customJump({
      // 		path: '/daysDeals'
      // 	})
      // } else if (k.name == 'Buy Again') {
      // 	this.$customJump({
      // 		path: '/order'
      // 	})
      // } else if (k.name == 'wanlis Pingshile') {
      // 	this.$customJump({
      // 		path: '/history/MyFranakshaus'
      // 	})
      // }
    },
    zhiying () {
      var routeData = this.$router.resolve({
        path: '/content/fourStep'
      })
      window.open(routeData.href, '_blank')
      // this.$customJump({
      // 	path: '/fourStep'
      // })
    },

    handleClose (done) {
      this.backTop()
      done()
      // this.$confirm("还有未保存的工作哦确定关闭吗？")
      //   .then(_ => {
      //     done();
      //   })
      //   .catch(_ => {});
    },
    handleScroll () { },
    async GETCOFIGAB () {
      var self = this
      let orderInfo = {
        key: 'THEME_COLOR'
      }

      let { data, code, msg } = await self.$api.auyFun.GETCOFIGAB(orderInfo)
      if (code == 200) {
        window.this.$storage.setLocalStorage('zdiBj', data.content)
        window.this.$storage.setLocalStorage('zdiBj1', data.value)
        self.zdiBj = data.content
        self.zdiBj1 = data.value
      } else {
      }
    }
  },

}
</script>

<style scoped lang="scss" >
.row-bg {
  // background-color: #131921;
  background-color: var(--percent);
  height: 68px;
  // line-height: 68px;
  min-width: 1220px;
}

.menu-box {
  position: relative;
  display: flex;
  // height: 44px;
  // line-height: 44px;
  background-color: var(--percent);
  // padding: 0 55px;
  font-size: 14px;
  color: #ffffff;
  cursor: pointer;
  z-index: 908;
  width: 100%;
  // min-width: 1368px;
  .free_no {
    right: 30px;
    display: flex;
    align-items: center;
    font-size: 12px;
    position: absolute;
    height: 49px;
    color: #f7ee0d;
    img {
      width: 20px;
      margin-right: 5px;
    }
  }
  // min-width: 365px;
  // border: 1px solid #ffffff;
}

.m-b-1 {
  margin-left: 23px;
  // border: 1px solid #232f3e;
  // background-color: var(--percent);
  border: 1px solid var(--percent);
  // padding: 8px;
  border-radius: 3px;
  line-height: 48px;
  font-size: 13px;
}

.m-b-2 {
  margin-left: 2px;
  // background-color: var(--percent);
  border: 1px solid var(--percent);
  padding: 10px;
  border-radius: 3px;
  font-size: 13px;
}

.borderPus {
  // border: 1px solid #ffffff;
}

.m-b-2:hover {
  border: 1px solid #ffffff;
  border-radius: 3px;
}

.m-b-1:hover {
  border: 1px solid #ffffff;
  border-radius: 3px;
}

.hmenu-nav {
  position: relative;
  min-width: 365px;
}

.hmenu-nav-top {
  // position: absolute;
  background-color: #131921;
  height: 68px;
  color: #ffffff;
  font-size: 19px;
  font-weight: 700;
  width: 100%;
  top: 0;
  padding: 0 30px;
  line-height: 68px;
}

.hmenu-nav-top-mask {
  position: relative;
  height: 68px;
}

.el-drawer__header {
  padding: 0;
}

.hmenu-nav-center {
  padding: 38px 52px;
  position: relative;
  overflow-x: hidden;
  height: 100%;
  -webkit-overflow-scrolling: touch;
}

.hmenu-nav-center-cont {
  padding-top: 7px;
  padding-bottom: 30px;
  margin: 0;
  position: absolute;
  right: 0;
  left: 0;
  top: 0;
  bottom: 0;
  overflow: scroll;
  will-change: transform;
  visibility: visible;
  //  transform: translate3d(-100%, 0, 0);
  transition: all 0.25s linear;
}

.his-ab {
  position: absolute;
  width: 100%;
  padding: 10px 35px;
  height: 320px;
  background-color: #ffffff;
  z-index: 3;
  color: #333333;
  // top: 48px;
  top: 41px;
  min-width: 1800px;
  z-index: 9999;
}

.his-ab-top {
  font-size: 18px;
  padding: 10px;
}

.flex-bot {
  display: flex;
  justify-content: space-between;
  height: 250px;
}

.bot-1 {
  width: 160px;
  margin-right: 20px;
  // background-color: red;
}

.his-ab-bottom {
  margin-top: 20px;
  padding: 0 70px;
  zoom: 0.9;
}

.his-ab-bottom ::v-deep .el-step {
  max-width: 200px;
}

.f-b-1 {
  width: 100%;
}

.f-b-2 {
  padding: 0 30px;
  display: flex;
  // justify-content: space-around;
  height: 180px;
  // width: 160px;
}

.nav-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  font-size: 14px;
}

.nav-box:hover {
  background-color: #f3f3f3;
}
.bb_box {
  min-width: 1250px;
  position: fixed;
  width: 100%;
  z-index: 80;
}
.bb_box2 {
  position: relative;
  height: 68px;
}
.hie {
  position: relative;
  height: 75px;
}
.HGAOO {
  // opacity: 0;
}

.nav-back {
  padding-right: 20px;
  padding-left: 36px;
  padding-top: 13px;
  font-size: 18px;
  font-weight: 700;
  line-height: 24px;
  color: #111;
  padding-bottom: 5px;
  display: flex;
  cursor: pointer;
}

.nav-li {
  padding-right: 20px;
  padding-left: 36px;
  padding-top: 14px;
  padding-bottom: 14px;
}

.nav-liBack {
  padding-right: 20px;
  padding-left: 36px;
}

.nav-list-c {
  margin: 0 10px 0 0;
}

.nav-c-1 {
  padding-right: 20px;
  padding-left: 36px;
  padding-top: 13px;
  font-size: 18px;
  font-weight: 700;
  line-height: 24px;
  color: #111;
  padding-bottom: 5px;
}

.blue {
  transform: translate3d(-100%, 0, 0);
  transition: all 0.25s linear;

  // transform: translateX(150px);
}

.blueSet {
  transform: translate3d(100%, 0, 0);
  transition: all 0.25s linear;
}

.el-divider--horizontal {
  margin: 10px 0;
}

.mark-f {
  position: fixed;
  z-index: 99;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.3);
  width: 100%;
  height: 100%;
}

.mark-f1 {
  position: fixed;
  z-index: 99;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.3);
  width: 100%;
  height: 100%;
}

.index-img img {
  width: 141px;
  height: 32px;
  border: 1px solid rgba(0, 0, 0, 0);
  zoom: 1.2;
  margin: auto;
}

.i-img-hover:hover {
  // border: 1px solid #ffffff;
  cursor: pointer;
}

.index-img {
  /* padding: 10px; */
  display: flex;
  align-items: center;
  /* line-height: 68px; */
  height: 68px;
  padding-left: 33px;
}

.el-icon-arrow-left {
  position: absolute;
  font-size: 50px;
  color: #bfbebe;
  top: 100px;
  left: 20px;
  z-index: 2;
  cursor: pointer;
}

.his-ab-center ::v-deep .el-icon-arrow-right {
  position: absolute;
  font-size: 50px;
  color: #bfbebe;
  top: 100px;
  right: 20px;
  z-index: 2;
  cursor: pointer;
}

.top-tips ::v-deep .el-menu.el-menu--horizontal {
  border: 0;
}

.t-t-1 {
  // display: flex;
  line-height: 30px;
}

.t-t-1-2 {
  line-height: 20px;
  max-width: 119px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.top-tips {
  ::v-deep .el-menu-item {
    display: flex;
    align-items: center;
    // font-size: 12px;
    position: relative;
  }

  ::v-deep .el-submenu__title {
    display: flex;
    align-items: center;
    padding: 0 10px;
  }
}

.sosuo {
  position: absolute;
  width: 300px;
  min-width: 300px;
  right: 350px;
  margin-top: 14px;
  ::v-deep input::-webkit-input-placeholder {
    color: #cdcbcb;
  }
  ::v-deep .el-input__suffix {
    right: 0px !important;
  }
  ::v-deep .el-input__clear {
    position: absolute;
    right: 64px !important;
    font-size: 17px;
    color: #009946;
  }
  ::v-deep input::-moz-placeholder {
    /* Mozilla Firefox 19+ */
    color: #cdcbcb;
  }
  ::v-deep input:-moz-placeholder {
    /* Mozilla Firefox 4 to 18 */
    color: #cdcbcb;
  }
  ::v-deep input:-ms-input-placeholder {
    /* Internet Explorer 10-11 */
    color: #cdcbcb;
  }
  ::v-deep .el-input__inner:focus {
    border-color: #dcdfe6;
  }
  ::v-deep .el-input--suffix {
    min-width: 120px;
    width: 100%;
    text-align: center;
  }

  ::v-deep .el-input__inner {
    // border: 1px solid #131921;
    border-right: 0;
    border-left: 0;
    background-color: #fff;
    color: #009946;
    border-radius: 20px !important;
    padding: 0 100px 0 20px;
  }

  ::v-deep .el-button {
    // border: 1px solid #131921;
    // border-radius: 0 4px 4px 0;
    height: 40px;
    // padding: 1px 20px;
    background-color: #ff9900;
    font-size: 16px;
    line-height: none;
  }

  ::v-deep .el-input-group__append {
    // border: 0;
  }

  ::v-deep .el-autocomplete {
    width: 100%;
  }
}

.cart_top_img {
  position: relative;
  width: 24px;
  height: 24px;
  vertical-align: text-bottom;
  top: 1px;
}

.cart_img_icon {
  position: absolute;
  /* top: -11px; */
  font-size: 12px;
  /* left: 34px; */
  color: #f08804;
  font-weight: 700;
  width: 30px;
  height: 30px;
  text-align: center;
  line-height: 30px;
  top: 3px;
  left: 21px;
}

.en-img {
  width: 74px;
  height: 48px;
  // zoom: 0.4;
  transform: scale(0.4);
  transform-origin: 0.4;
  -moz-transform: scale(0.4);
  -moz-transform-origin: 0.4;
}
.en-img2 {
  width: 30px;
  // height: 48px;
  // // zoom: 0.4;
  // transform: scale(0.4);
  // transform-origin: 0.4;
  // -moz-transform: scale(0.4);
  // -moz-transform-origin: 0.4;
}
.en-img1 {
  width: 49px;
  // height: 48px;
  // zoom: 0.4;
  transform: scale(0.4);
  transform-origin: 0.4;
  -moz-transform: scale(0.4);
  -moz-transform-origin: 0.4;
}
.top-tit ::v-deep.el-submenu__title {
  height: 68px !important;
  // padding-top: 10px;
}

.top-tit ::v-deep.el-menu-item {
  height: 68px !important;
  padding: 0 10px;
  // padding-top: 10px;
}
.top-tit ::v-deep.el-popover {
  padding: 0;
}
.top-tit :deep(.el-button) {
  display: inline-block;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  background: #009946;
  border: 1px solid #dcdfe6;
  color: #fff;
  -webkit-appearance: none;
  text-align: center;
  box-sizing: border-box;
  outline: 0;
  margin: 0;
  transition: 0.1s;
  font-weight: 500;
  height: 68px;
  font-size: 14px;
  border-radius: 4px;
  border: none;
  padding: 5px !important;
}
.top-tit ::v-deep.el-button:hover {
  background: #097a3c;
}
.top-bock {
  width: 80px;
  height: 68px;
  display: inline-block;
  float: left;
}
.menu_content {
  display: flex;
  align-items: center;
  font-weight: bold;
  justify-content: space-around;
}
.el-menu-demo {
  height: 68px;
}
::v-deep .el-dialog__header {
  // background: #f1f1f1;
  // padding: 10px;
}

::v-deep .el-dialog__body {
  // height: 35vh;
  overflow-y: auto;
  padding: 10px 20px !important;
}
::v-deep.el-dialog__headerbtn .el-dialog__close {
  color: #333 !important;
}
::v-deep .el-dialog {
  border-radius: 10px;
  overflow: hidden;
}

.hiddenelement {
  opacity: 1;
  // animation: showAnimation 0.2s forwards; /* 添加动画效果 */
  // z-index: 998;
}

.hiddenelementhidden {
  opacity: 0;
  pointer-events: none;
  // transform: translate(0px, -121px);
  // animation: hideAnimation 0.2s forwards; /* 添加动画效果 */
}

@keyframes hideAnimation {
  0% {
    // opacity: 1;
    display: block;
  }
  100% {
    // opacity: 0;
    display: none;
  }
}
@keyframes showAnimation {
  0% {
    // opacity: 0;
    display: none;
  }
  100% {
    // opacity: 1;
    display: block;
  }
}
</style>
<style lang='scss' >
.el-popper[x-placement^="bottom"] {
  margin-top: 0 !important;
}
.message-popover {
  padding: 0 !important;
}
.munList_box {
  .munTip_box {
    padding: 0 30px 6px 10px;
    border-bottom: 1px solid #d3d3d3;
    .munTip_box_name {
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
      margin-bottom: 5px;
      color: #333;
    }
    .munTip_box_list {
      font-size: 12px;
      margin-left: 10px;
      line-height: 25px;
      cursor: pointer;
    }
    .munTip_box_list:hover {
      color: #f08804;
      text-decoration: underline;
    }
  }
}
.word_sign {
  width: 168px;
  line-height: 36px;
  height: 36px;
  background: #f7ee0d;
  border-radius: 4px 4px 4px 4px;
  text-align: center;
  margin: auto;
  margin-bottom: 6px;
}
.sign_al_one {
  padding: 10px;
  border: 1px solid #d3d3d3;
  border-radius: 4px;
  font-size: 12px;
  margin-bottom: 8px;
  font-weight: bold;
}
.sign_al_two {
  font-size: 12px;
  margin-bottom: 8px;
  font-weight: bold;
}
.coupp ::v-deep .el-dialog__header {
  // background: #fff !important;
  padding: 0px !important;
}

/* //car */
.car_type {
  display: flex;
  width: 500px;
  align-items: center;
  line-height: 68px;
  font-size: 18px;
  color: #fff;
  div {
    margin-right: 30px;
    cursor: pointer;
  }
}
</style>

<style >
.btnFalses {
  width: 200px !important;
  background-color: #ff9900 !important;
  border-color: #ff9900 !important;
  border-radius: 15px !important;
}
.el-menu.el-menu--horizontal {
  border: 0 !important;
}
.top-tit ::v-deep.el-button {
  display: inline-block;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  background: #009946;
  border: 1px solid #dcdfe6;
  color: #fff;
  -webkit-appearance: none;
  text-align: center;
  box-sizing: border-box;
  outline: 0;
  margin: 0;
  transition: 0.1s;
  font-weight: 500;
  height: 68px;
  font-size: 14px;
  border-radius: 4px;
  border: none;
  padding: 5px !important;
}
.el-menu--horizontal > .el-menu-item {
  height: 68px !important;
  line-height: 68px !important;
}
.bbok {
  width: 400px;
  display: inline-block;
}
.el-menu--horizontal > .el-menu-item.is-active {
  border: none !important;
}
.el-input-group__prepend {
  /* color: #fff !important; */
  background-color: #fff !important;
  border-radius: 20px 0 0 20px !important;
}

.el-input-group__append {
  /* background-color: #33ad6b !important; */
  border-radius: 0 20px 20px 0 !important;
}
.soltsousuo {
  display: inline-block;
  background-color: #333;
}
</style>
<style  lang='scss'>
.cuonpOpenok {
  width: 241px;
  height: 36px;
  background: #f7ee0d !important;
  border-radius: 90px 90px 90px 90px !important;
  border: none !important;
  color: #333 !important;
}
#google_translate_element {
  img {
    display: none;
  }
}
.goog-te-gadget {
  display: inline-block;
  // position: fixed;
  z-index: 222;
  right: 50px;
  top: 17px;
}
.goog-te-gadget-simple {
  background-color: transparent !important;
  /* border-left: 1px solid #D5D5D5; */
  /* border-top: 1px solid #9B9B9B; */
  /* border-bottom: 1px solid #E8E8E8; */
  /* border-right: 1px solid #D5D5D5; */
  border: none !important;
  font-size: 14px;
  display: inline-block;
  padding-top: 1px;
  padding-bottom: 2px;
  cursor: pointer;
}
.VIpgJd-ZVi9od-xl07Ob-lTBxed {
  color: #fff !important;
}
.VIpgJd-ZVi9od-xl07Ob-lTBxed span:nth-of-type(2) {
  /* 在这里添加你想要的样式 */
  display: none;
}
.VIpgJd-ZVi9od-xl07Ob-lTBxed span:nth-of-type(3) {
  /* 在这里添加你想要的样式 */
  display: none;
}
</style>
