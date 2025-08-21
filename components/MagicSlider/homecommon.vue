<template>
  <div>
    <restCart
      :simulated="simulated"
      @closeCat="closeCat"
      :visible2="visible2"
      :fname="fname"
      :ftype="ftype"
    >
    </restCart>
    <div style="margin-bottom: 40px;background: #fff;border-radius:20px;padding: 15px;">
      <div v-if="contData.img">
        <div class="app-tobox">
          <div><img
              style="width: 400px;"
              :src="contData.img"
              alt=""
            ></div>
          <div
            class="app-tips2"
            @click="teshu(contData)"
          >More</div>
        </div>
        <div>
          <div
            class="app-tips"
            style="font-size: 12px;margin-top: 0px;color: #333;font-weight: bold;margin-left:10px"
          >{{contData.title}}</div>
        </div>
      </div>
      <div
        class="app-tobox"
        v-else
      >
        <div class="app-tips">{{contData.title}}</div>
        <div
          class="app-tips2"
          @click="teshu(contData)"
          v-show="contData.title"
        >More</div>
      </div>
      <div class="six_box">
        <div
          v-for="(item,k) in contData.list"
          :key="k+'Q'"
        >

          <div class="four_item">
            <nuxt-link
              :to="item.goods_name+' '+item.goods_id | goodsnameUrl"
              target="_blank"
            >
              <div
                class="four_item_pro"
                style="position: relative;"
              ><img
                  :src="item.goods_img"
                  alt=""
                  class="hover1"
                ><img
                  src="/img/about/free.png"
                  v-show="item.is_free_ship==1"
                  alt=""
                  style="position: absolute;width: 80px;height: 80px;right: 0;"
                >
                <img
                  v-show="item.is_meccle_go==1"
                  src="/img/index/Frame2.png"
                  alt=""
                  style="position: absolute;width: 100px;left: -3px;height: 23px;bottom: 0px;"
                >
                <div
                  v-show="item.discount_rate"
                  style="position: absolute;left:4px;top:4px;width: 44px;
    height: 20px;
   "
                >
                  <img
                    src="/img/order/zekou2.png"
                    alt=""
                    style="height: 20px;width: 44px;vertical-align: middle;"
                  >
                  <span
                    style="position: absolute;left: 10px;font-size: 14px;color: #fff;font-weight: bold;width: 33px;text-align: center;"
                  >
                    {{item.discount_rate}}%</span>
                </div>
              </div>
            </nuxt-link>
            <div>
              <div
                style="text-align: left;margin-top: 3px;"
                v-show="item.is_oversea==1"
              ><img
                  :src="item.shipping_da"
                  alt=""
                  style="height: 24px;width: 205px;position: absolute;top: 190px;left: -31px;"
                ></div>
            </div>
            <div
              class="bitm"
              style="margin-top: 3px;"
            ><img
                :src="item.icon"
                v-show="item.icon"
                alt=""
                style="height: 21.6px;
    display: inline-block;
    width: 70px;
    vertical-align: top;margin-right: 3px;"
              >{{ item.goods_name }}</div>
            <div
              class="four_item_rate"
              style="display: flex;align-items: center;"
              v-if="item.score"
            >
              <el-rate
                v-model="item.score"
                disabled
                disabled-void-color="#ccc"
                :colors="['#333','#333','#333']"
              ></el-rate>
              <div style="font-size: 14px;color:#737373;">{{ item.score_total }}</div>
            </div>
            <div
              class="four_item_price"
              style="display: flex;justify-content: space-between;align-items: center;"
              v-show="item.shop_price"
            >
              <div style="display: flex;align-items: center;">
                <div><span style="font-size:14px;">{{ item.crny_symbol }}</span> <span
                    style="font-size:18px;font-weight:bold;margin-right:3px;margin-right:5px;margin-left:-4px;"
                  >{{item.shop_price}}</span>
                  <span
                    style="font-size: 12px;color: red;line-height: 16px;"
                    v-if="item.is_oversea==1&&item.sku_min_stock<=9&&item.sku_min_stock>0"
                  >Only {{item.sku_min_stock}} left!</span>
                  <span
                    v-else
                    style="font-size: 12px;color: #737373;line-height: 16px;"
                  >{{ item.sales_num }} sold</span>

                </div>
              </div>
              <div
                style="position: relative;"
                v-show="item.hasSku==0?item.goods_number==0?false:true:true"
                @click.stop="addTOcatr(item.hasSku,item.goods_id,item.suppliers_id,'f21')"
              ><img
                  src="/img/index/gocart.png"
                  alt=""
                  style="width: 30px;height: 24px;position: relative;"
                >
                <div
                  class="jiaobiao"
                  v-show="item.cart_num>0"
                >{{ item.cart_num }}</div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
    <!-- //插件 -->

  </div>
</template>
<script>
import restCart from '@/components/restCart/restCart.vue'
export default {
  name: '',
  props: {
    contData: {
      type: Object,
      default: {},
    },
    upName: String,
    tips: String
  },
  components: { restCart },
  data () {
    return {
      userInfo: {},
      simulated: {},
      visible2: false,
      fname: "",
      ftype: 0
    }
  },
  computed: {},
  watch: {},
  created () {

  },
  mounted () {
    this.userInfo = this.$storage.getLocalStorage('userInfo')
      ? this.$storage.getLocalStorage('userInfo')
      : {}
  },

  methods: {
    closeCat (data) {
      //更新没购物车数来那个角标
      if (data) {
        data.upName = this.upName
        this.update(data)
      }
      this.visible2 = false
    },
    update (data) {
      this.$emit('updatehome', data)
    },
    toDetail (k) {
      var routeData = this.$router.resolve({
        path: '/detail',
        query: { goods_id: k }
      })
      window.open(routeData.href, '_blank')
    },
    async mailchimpadd (k, o, cart_id) {
      debugger
      let _this = this
      let objInfo = {
        goods_id: k,
        goods_num: 1,
        product_id: 0,
        suppliers_id: o,
        cart_id: cart_id
      }
      let { data, code, msg } = await _this.$api.auyFun.MAILCHIMPADD(objInfo)
    },
    async addCart (k, o, f, type) {
      let _this = this
      let objInfo = {
        goods_id: k,
        goods_num: 1,
        product_id: 0,
        suppliers_id: o
      }
      let { status, data } = await _this.$api.auyFun.GET_ADDCART(objInfo)
      if (data.code != 200) {
        message.warning(data.msg)
      } else {
        // _this.mailchimpadd(k, o, data.data.cart_id)
        let datobj = {
          goods_id: objInfo.goods_id,
          goods_num: objInfo.goods_num,
          product_id: objInfo.product_id,
          suppliers_id: objInfo.suppliers_id,
          cart_id: data.data.cart_id
        }
        _this.mataStatistics(datobj)
        _this.$emit('update', data.data)
        _this.$Bus.$emit('ookkk', data.data.cart_num)
        message.success(data.msg)
      }
    },
    mataStatistics (datobj) {
      var self = this
      let em = self.$sha256(self.userInfo.email)
      let ph = self.$sha256(self.userInfo.mobile_phone)
      let userAgent = navigator.userAgent;
      let clientIpAddress = self.userInfo.ip;
      let timestamp = Math.floor(new Date().getTime() / 1000)
      self.$axios({
        method: "post",
        url: "https://graph.facebook.com/v17.0/832685061480710/events?access_token=EAAYolWRudJgBO69UKBuKqn9GqCsXpP3ccQYbn2l4IDiuGMTc7ZB4qZBxP68nZAAngeRS1dkfSpOuYVt3H3OYXVb2xI6apQF6ZCmZBNxdYZAQ7tPHcdoz0lar0uZAyZALqXA3geb5xKFYMMhunrMg1R421v8CGkKbLLNVrBGM1mZCNtPnPtZCVB0J45TXrddQu2chFPXAZDZD",
        data: {
          "data": [
            {
              "event_name": "AddToCart",
              "event_time": timestamp,
              "action_source": "website",
              "event_id": datobj.cart_id,
              "user_data": {
                "em": em,
                "ph": ph,
                // "client_ip_address": "254.254.254.254", "client_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:63.0) Gecko/20100101 Firefox/63.0"
                "client_ip_address": clientIpAddress,
                "client_user_agent": userAgent
              },
              "custom_data": {
                "content_ids": datobj.goods_id,
                "content_num": datobj.goods_num,
                "content_product_id": datobj.product_id,
                "content_suppliers_id": datobj.suppliers_id
              }
            },
          ],
          "test_event_code": self.$TESTCODE
        },
      }).then((res) => {
        console.log(res.data);
      })
    },
    //添加购物车
    addTOcatr (j, k, o, f, type) {
      if (j == 1) {
        this.getShopDetail(k, f, type)
      } else {
        this.addCart(k, o, f, type)
      }
    },
    getShopDetail (k, f, type) {
      var self = this
      var data = {
        goods_id: k,
      }
      this.$axios({
        url: "/pc/goods/goodsSku",
        method: 'get',
        params: data
      })
        .then((res) => {
          if (res.code == 200) {
            self.simulated = res.data
            self.simulated.difference = res.data.product_list
            res.data.format.forEach((j, k) => {
              j.show_name = ''
            })
            self.simulated.specifications = res.data.format
            self.visible2 = true
            self.fname = f
            self.ftype = type
            // self.contData = res.data;
          }
        })
        .catch((e) => {
          console.info(e)
        })
    },
    // addTOcatr () { },
    teshu (key) {
      debugger
      // this.$router.push(k)
      if (this.upName == "premier") {
        this.$router.push("categories/" + key.mark)
      } else if (this.upName == "fast_deliver") {
        // this.$customJump({
        //   path: '/content/classifyZone',
        //   query: { fast_deliver: 1 }
        // })
        this.$router.push("categories/" + key.mark)
      } else {
        let buryingPoint = {
          from_page: "index",
          current_page: "",
          area: "$10FreeShipping",
          id_value: "",
          value_type: ""
        }
        this.addaction(buryingPoint)
        this.$customJump({
          path: '/content/classifyZone',
          query: { specialoffer: 1 }
        })
      }

    },
    //首页记录埋点
    tosharemeccle () {
      this.$customJump({
        path: '/content/cash',
      })
    },
    async addaction (buryingPoint) {
      await this.$api.ADDACTION(buryingPoint).then((res) => {
      })
    },
  }
}
</script>
<style lang='scss' scoped>
.jiaobiao {
  position: absolute;
  top: -9px;
  right: -6px;
  min-width: 20px;
  height: 20px;
  padding: 1px 4px;
  border-radius: 10px;
  background-color: #009946;
  border: 1px solid #fff;
  color: #fff;
  font-size: 12px;
  text-align: center;
  line-height: 18px;
  font-weight: 500;
  z-index: 20;
}
//kaishi
.bitm {
  height: 45px;
  line-height: 22px;
  text-overflow: -o-ellipsis-lastline;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
}
.hover1:hover {
  transform: scale(1.1);
  transition: transform 0.5s ease;
}
.app-tobox {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.app-tips {
  font-size: 20px;
  font-weight: bold;
  line-height: 30px;
  margin-top: 20px;
  margin-bottom: 20px;
  color: #003d1c;
}
.app-tips2 {
  font-size: 14px;
  padding: 3px 5px;
  border: 1px solid #009946;
  color: #003d1c;
  border-radius: 15px;
  margin-left: 15px;
  cursor: pointer;
}
.six_box {
  display: flex;
  justify-content: space-between;
  .four_item {
    width: 230px;
    padding: 10px;
    background-color: #fff;
    border-radius: 10px;
    cursor: pointer;
    img {
      width: 100%;
      // height: 210px;
    }
    .four_item_pro {
      overflow: hidden;
      height: 210px;
      img {
        height: 210px;
      }
    }
    .four_item_name {
      height: 33px;
      line-height: 16px;
      margin-top: 8px;
      font-size: 14px;
      margin-bottom: 8px;
      // font-weight: bold;
      display: -webkit-box; /**对象作为伸缩盒子模型展示**/
      -webkit-box-orient: vertical; /**设置或检索伸缩盒子对象的子元素的排列方式**/
      -webkit-line-clamp: 2; /**显示的行数**/
      overflow: hidden; /**隐藏超出的内容**/
    }
    .four_item_price {
      font-size: 20px;
      font-weight: bold;
    }
    .four_item_icon {
      height: 31px;
      img {
        width: 95px;
        height: 22px;
        margin-top: 6px;
      }
    }
  }
  .four_item_maek {
    width: 395px;
    padding: 10px;
    background-color: #fff;
    border-radius: 10px;
    img {
      width: 100%;
      height: 375px;
    }
  }
}
.four_item {
  position: relative;
}
img {
  object-fit: contain;
}
</style>