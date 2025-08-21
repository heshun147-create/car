<template>
  <div class="foot-bgbox">
    <div class="foot-car">
      <div class="foot-bot">
        <div class="foot-bot_le"><img
            src="@/assets/home/toplogo.png"
            alt=""
          ></div>
        <div class="foot-bot_ri">
          <div @click="tolinkUrl(3)"><img
              src="@/assets/home/iins.png"
              alt=""
              style="width:25px;"
            ></div>
          <div @click="tolinkUrl(2)"><img
              src="@/assets/home/yt.png"
              alt=""
              style="width:25px;"
            ></div>
          <div @click="tolinkUrl(1)"><img
              src="@/assets/home/tk.png"
              alt=""
              style="width:25px;"
            ></div>

        </div>
      </div>
      <div class="foot-info">
        <div>
          <div class="dows">
            <div><img
                src="@/assets/home/ios.png"
                alt=""
              ></div>
            <div><img
                src="@/assets/home/android.png"
                alt=""
              ></div>
          </div>

        </div>
        <div style="margin-top: 20px;">
          <div class="foot-info-tt">
            <div style="margin-right:15px;">Email <span style="text-decoration: underline;">customer@meccle.com</span>
            </div>
            <div>Whatsapp <span style="text-decoration: underline;">+61 452218871</span> </div>

          </div>
          <div>© 2025 Meccle. All Rights Reserved</div>
        </div>

      </div>

      <!-- <div>
        Whatsapp: +61 452 218 871
      </div>
      <div>
        Email: customer@meccle.com
      </div>
      <div>Instagram: Mecclecarsales</div>
      <div>Tiktok: Mecclecarsales</div>
      <div>Youtube: Mecclecarsales</div> -->
    </div>

    <!-- <div class="foot-bg">
      <div
        class="foot-item"
        v-for="(j, k) in bottomInfo"
        :key="k"
      >
        <div
          class="item-1 no"
          style="font-weight: bold;"
          @click="toLLINK(j.name)"
        >{{ j.name }}</div>
        <div
          class="item-1"
          v-for="(j1, k1) in j.list"
          :key="k1"
        >
          <span
            style="font-weight: bold;"
            @click="tolink(j1.path, j1.name)"
            v-if="j1.name=='Exchange of Australia Listed Entity [NSX: HAO]'"
          >{{ j1.name }}</span>
          <span
            @click="tolink(j1.path, j1.name)"
            v-else
          >{{ j1.name }}</span>
        </div>
        <div v-show="j.name=='Download'">
          <div class="dosss">
            <img
              @click="todows('Android')"
              src="~/assets/home/dowanios.png"
              alt=""
            >
            <img
              @click="todows('ios')"
              src="~/assets/home/dowanzuo.png"
              alt=""
            >
          </div>
        </div>

      </div>
    </div> -->

    <!-- <div class="copyRight">
      Meccle.com owned and operated by Bulkbuyworld L.L.C. 2023/ Haodex Ltd. For support customer@meccle.com.
    </div> -->
  </div>
</template>

<script>
// import { auyFun, sell } from '~static/api'
export default {
  name: 'footer-block',
  props: {},
  data () {
    return {
      QRcode: [],
      bottomInfo: [
        {
          name: "",
          list: [
            {
              name: "About Meccle",
              path: '/AboutUs'
            },
            {
              name: "Contact us",
              path: '/contactUs'
            },

            {
              name: "Download App",
              path: ""
            },
            {
              name: "Sellers hub",
              path: "/sellerCentral"
            },
            {
              name: "Meccle membership",
              path: "/FactoryMember"
            },

            // {
            //   name: 'Get to Know Us',
            //   path: '/AboutUs'
            // },

          ]
        },
        {
          name: "",
          list: [
            {
              name: 'My orders',
              path: '/order'
            },
            {
              name: 'My account',
              path: '/account'
            },
            {
              name: 'Privacy policy'
              // path: '/introduce'
            },
            { name: 'Terms and conditions' },
            { name: 'Returns/ refund policy' },
            // {
            //   name: 'Customer service',
            //   path: ''
            // },
          ]
        },

        {
          name: "Download",
          list: [
            // { name: 'Help Center' },
            // {
            //   name: 'My Account',
            //   path: '/account'
            // },
            // {
            //   name: 'My Order',
            //   path: '/order'
            // }
            // { name: 'Return & Replacement' }
          ]
        },
        {
          name: "",
          list: [
            { name: 'Meccle is a wholly-owned subsidiary of Australian public company Haodex Ltd (ACN 623392325), a National Stock Exchange of Australia listed entity [NSX: HAO].' },
          ]
        },
      ]
    }
  },
  computed: {},
  created () {
    // this.GETCOFIGAB()
    // this.GETCONFIGList()
  },
  mounted () { },
  watch: {},
  methods: {
    async GETCOFIGAB () {
      var self = this
      let orderInfo = {
        key: 'THEME_COLOR'
      }
      let { data, code, msg } = await auyFun.GETCOFIGAB(orderInfo)
      if (code == 200) {
        window.localStorage.setItem('zdiBj', data.content)
        window.localStorage.setItem('zdiBj1', data.value)
        self.zdiBj = data.content
        self.zdiBj1 = data.value
      } else {
      }
    },
    async GETCONFIGList () {
      let orderInfo = {
        key: 'ANDROID_QR_CODE,IOS_QR_CODE'
      }
      let { data, code, msg } = await auyFun.GETCONFIG(orderInfo)
      if (code == 200) {
        this.QRcode = data
      }
    },
    toLLINK (k) {
      if (k == "In association with Haodex Ltd, National Stock ") {
        window.open('https://www.nsx.com.au/summary/HAO', '_blank')
      }
    },
    tolink (path, name) {
      if (name == 'Download App') {
        //新页面打开详情
        window.open('https://download.meccle.com/', '_blank')
      } else if (name == "Privacy policy") {
        this.top1()

      } else if (name == "Returns/ refund policy") {
        this.top4()
      } else if (name == "Terms and conditions") {
        this.top2()
      } else if (name == "Exchange of Australia Listed Entity [NSX: HAO]") {
        window.open('https://www.nsx.com.au/summary/HAO', '_blank')
      } else if (name == "Customer service") {
        window.open('https://meccle.udesk.cn/im_client/?web_plugin_id=189951&agent_id=89431&group_id=83740&language=en-us', '_blank')
      } else {
        this.$customJump("/content" + path)
      }
      // this.$customJump(path)
    },
    tolinkUrl (kk) {
      if (kk == "1") {
        window.open('https://www.tiktok.com/@mecclecarsales', '_blank')
      } else if (kk == "3") {
        window.open('https://www.instagram.com/mecclecarsales', '_blank')
      }
      else {
        window.open('https://www.youtube.com/@MeccleCarSales', '_blank')
      }
    },
    todows (kk) {
      if (kk == "ios") {
        window.open('https://apps.apple.com/cn/app/bulkbuyworld/id1624648796', '_blank')
      } else {
        window.open('https://play.google.com/store/apps/details?id=com.bulkbuyworld.app.psj.psjstore', '_blank')
      }
    },
    top2 () {
      var routeData = this.$router.resolve({
        path: '/termsAndConditions',
      })
      window.open(routeData.href, '_blank')
      // termsAndConditions
      // window.open('https://www.meccle.com/terms-and-conditions.html', '_blank')
      // 
    },
    top1 () {
      var routeData = this.$router.resolve({
        path: '/Privacy-policy',
      })
      window.open(routeData.href, '_blank')
      //  window.open('https://www.meccle.com/privacy-policy.html', '_blank')
    },
    top4 () {
      var routeData = this.$router.resolve({
        path: '/refund-and-returns-policy',
      })
      window.open(routeData.href, '_blank')
    }
  },
  components: {}
}
</script>

<style scoped lang="scss">
.foot-bgbox {
  // height: 200px;

  background-color: #097a3c;
  min-width: 1220px;
  z-index: 1000;
}
.foot-car {
  color: #fff;
  text-align: center;
  padding: 20px 20px 8px 20px;
}
.foot-bg {
  width: 100%;
  color: #ffffff;
  display: flex;
  justify-content: space-between;
  // align-items: center;
  min-width: 1000px;
  /* width: 100%; */
  /* margin: 100px; */
  // padding: 80px 100px 0 100px;
  margin: auto;
  padding: 50px 0;
  max-width: 1200px;
  // border: 1px solid #000;
  font-size: 14px;
}

.QRcode {
  width: 330px;
  height: 170px;
  display: flex;
  justify-content: space-around;
  // border: 1px solid #000;
}

.QRcode .item {
  height: 170px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  // border: 1px solid #000;
}

.QRcode .item img {
  width: 120px;
  height: 120px;
  border-radius: 15px;
}

.QRcode .item span {
  display: block;
  height: 40px;
  width: 120px;
  line-height: 20px;
  text-align: center;
  font-size: 15px;
  width: 100px;
  // border: 1px solid #000;
  word-wrap: break-word;
}

.item-1 {
  margin-bottom: 15px;
  line-height: 20px;
  max-width: 330px;
  // width: 300px;
  // text-align: center;
  cursor: pointer;
}

.el-divider {
  background-color: #7b7b7b;
  position: relative;
}

.copyRight {
  width: 100%;
  text-align: center;
  color: #ffffff;
  padding-bottom: 20px;
  padding-top: 20px;
  background-color: #171a18;
}
.dosss {
  // display: flex;
  img {
    width: 180px;
    margin-right: 20px;
    cursor: pointer;
    display: block;
    margin-bottom: 12px;
  }
}
.no {
  opacity: 0;
  display: none;
}
.foot-bot {
  display: flex;
  justify-content: space-between;
  padding: 0 130px;
  padding-bottom: 20px;
  border-bottom: 1px solid #bfbfbf;
  .foot-bot_le {
    img {
      width: 169px;
    }
  }
  .foot-bot_ri {
    display: flex;
    img {
      width: 25px;
      cursor: pointer;
      margin-right: 10px;
      object-fit: contain;
      height: 100%;
    }
  }
}
.foot-info {
  display: flex;
  justify-content: space-between;
  padding: 0 130px;
  font-size: 12px;
  margin-top: 10px;
  .dows {
    display: flex;
    div {
      width: 90px;
      margin-left: 20px;
    }
  }
  .foot-info-tt {
    display: flex;
  }
}
</style>
