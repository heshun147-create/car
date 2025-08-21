<template>
  <div>
    <div style="display: flex;flex-wrap: wrap;justify-content: space-between;">
      <div
        class="bestitemBOX"
        v-for="(j1,k1) in shopList"
        :key="k1+'P'"
      >

        <div
          class="bestitem"
          v-show="j1.goods_img!=''"
        >
          <div class="bestitem_bb">
            <nuxt-link :to="j1.goods_name+' '+j1.goods_id | goodsnameUrl">
              <div
                class="bestitem_bb_img"
                style="position: relative;"
              > <img
                  loading="lazy"
                  :src="j1.goods_img"
                  alt=""
                  class="hover1"
                >
                <!-- <img
                  src="/img/about/free.png"
                  v-show="j1.is_free_ship==1"
                  alt=""
                  style="position: absolute;width: 80px;height: 80px;right: 0;top:0;"
                >
                <img
                  v-show="j1.is_meccle_go==1"
                  src="/img/index/Frame2.png"
                  alt=""
                  style="position: absolute;width: 100px;left: -2px;height: 23px;bottom: 3px;"
                >
                <div
                  v-show="j1.discount_rate"
                  style="position: absolute;left:4px;top:4px;width: 44px;height: 20px;"
                >
                  <img
                    src="/img/order/zekou2.png"
                    alt=""
                    style="height: 20px;width: 44px;vertical-align: middle;"
                  >
                  <span
                    style="position: absolute; left: 10px; font-size: 14px;color: #fff;font-weight: bold;width: 33px;text-align: center;line-height: 30px;"
                  >
                    {{j1.discount_rate}}%</span>
                </div>
                <div
                  class="soldout"
                  v-show="j1.goods_number==0"
                >Sold Out</div> -->
              </div>
            </nuxt-link>
            <!-- <div>
              <div
                style="text-align: left;margin-top: 3px;"
                v-show="j1.is_oversea==1"
              ><img
                  :src="j1.shipping_da"
                  alt=""
                  style="height: 24px;width: 130px;position: absolute;top: 188px;left: 8px;"
                ></div>
            </div> -->
            <div style="text-align: left;">
              <div
                class="bitm"
                style="margin-top: 3px;"
              ><img
                  loading="lazy"
                  :src="j1.icon"
                  v-show="j1.icon"
                  alt=""
                  style="height: 21.6px;
    display: inline-block;
    width: 70px;
    vertical-align: top;margin-right: 3px;"
                >{{ j1.goods_name }}</div>

              <!-- <div
                class="four_item_rate"
                style="display: flex;align-items: center;margin-bottom: 2px;"
                v-if="j1.score"
              > <el-rate
                  v-model="j1.score"
                  disabled
                  disabled-void-color="#ccc"
                  :colors="['#333','#333','#333']"
                ></el-rate>
                <div style="font-size: 14px;color:#737373;">{{ j1.score_total }}</div>
              </div> -->
              <div
                class="four_item_price"
                style="display: flex;align-items: center;
    justify-content: space-between;"
                v-show="j1.shop_price"
              >
                <div style="display: flex;justify-content: space-between;width: 80%;">
                  <!-- <span style="font-size:14px;">{{ j1.crny_symbol }}</span>  -->
                  <div><span
                      style="font-size:18px;font-weight:bold;margin-right:3px;margin-right:5px;margin-left:-2px;">{{j1.shop_price | formatCurrency}}</span>
                    <span
                      style="font-size: 12px;color: red;line-height: 16px;"
                      v-if="j1.is_oversea==1&&j1.sku_min_stock<=9&&j1.sku_min_stock>0"
                    >Only {{j1.sku_min_stock}} left!</span>
                    <!-- <span
                      v-else
                      style="font-size: 12px;color: #737373;line-height: 16px;"
                    >{{ j1.sales_num }} sold</span> -->
                  </div>

                </div>
                <!-- <div
                  style="position: relative;"
                  v-show="j1.hasSku==0?j1.goods_number==0?false:true:true"
                  @click.stop="addTOcatr(j1.hasSku,j1.goods_id,j1.suppliers_id,'f4')"
                ><img
                    src="/img/index/gocart.png"
                    alt=""
                    style="width: 30px;height: 24px;position: relative;"
                  >
                  <div
                    class="jiaobiao"
                    v-show="j1.cart_num>0"
                  >{{ j1.cart_num }}</div>
                </div> -->
              </div>
            </div>
          </div>
        </div>

        <!-- <SkeletonLoader></SkeletonLoader> -->
      </div>

    </div>
    <!-- //插件 -->
    <restCart
      :simulated="simulated"
      @closeCat="closeCat"
      :visible2="visible2"
      :fname="fname"
      :ftype="ftype"
    >
    </restCart>
  </div>
</template>
<script>
// import { auyFun, orderPay } from '@/api'
// import { message } from '@/utils/resetMessage'
import restCart from '@/components/restCart/restCart.vue'
export default {
  name: 'publicList',
  props: {
    // 商品数据
    shopList: {
      type: Array,
      default: () => []
    },
    business_type: '',
    init: '',
    /* 
          type = 1  为可删除按钮  
          type = 2 为可添加购物车按钮 
        */
    type: {
      type: Number,
      default: 2
    }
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
  watch: {
    shopList: {
      handler (newV, oldV) {
        if (newV) {
          if (newV.length % 4 === 0) {
          } else {
            let ap = newV.length % 4;
            let ad = 4 - ap

            var irem = { name: "", goods_img: "", cat_name: "" };
            for (let i = 0; i < ad; i++) {
              newV.push(irem);
            }
          }
          this.shopList = newV
        }
      },
      immediate: true
    }

  },
  created () {

  },
  mounted () {
    this.userInfo = this.$storage.getLocalStorage('userInfo')
      ? this.$storage.getLocalStorage('userInfo')
      : {}
    // if (newV.length % 6 === 0) {
    // } else {
    //   let ap = newV.length % 6;
    //   let ad = 6 - ap
    //   console.log(ap)
    //   var irem = { name: "", goods_img: "", cat_name: "" };
    //   for (let i = 0; i < ad; i++) {
    //     newV.push(irem);
    //   }
    // }
  },
  methods: {
    // onRemove (item) {
    //   this.$emit('onRemove', item.id)
    // },
    closeCat (data) {
      //更新没购物车数来那个角标
      if (data) {
        this.update(data)
      }
      this.visible2 = false
    },
    update (data) {
      this.$emit('update', data)
    },
    toDetail (k) {
      var routeData = this.$router.resolve({
        path: '/detail',
        query: { goods_id: k }
      })
      window.open(routeData.href, '_blank')
    },
    async mailchimpadd (k, o, cart_id) {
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
        _this.mailchimpadd(k, o, data.data.cart_id)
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
      if (this.$storage.getLocalStorage('userInfo')) {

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

        })
      }
    },
    //添加购物车
    addTOcatr (j, k, o, f, type) {
      // if (j == 1) {
      this.getShopDetail(k, f, type)
      // } else {
      //   this.addCart(k, o, f, type)
      // }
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
    }
  }
}
</script>
<style lang='scss' scoped>
.bestitemBOX {
  width: 25%;
  // flex: 1;
  margin-bottom: 10px;

  text-align: center;
}
.bestitem_bb_img {
  overflow: hidden;
}
.bestitem {
  padding: 10px;
  // height: 367px;
  // border: 1px solid #e1e1e1;
  // background-color: #fff;
  // min-width: 174px;

  background-color: #fff;
  .bestitem_bb {
    position: relative;
    cursor: pointer;
  }
  // margin-right: 29px;
  img {
    height: 218.8px;
    max-height: 218.8px;
    width: 218.8px;
    // background-color: #fff;
    // width: 150px;
    // height: 150px;
    // border-radius: 50%;
    // margin-top: 10px;
  }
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
    margin-bottom: 8px;
  }
}
.img :hover {
  zoom: 1.1;
}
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
.soldout {
  position: absolute;
  right: 1px;
  bottom: 3px;
  background-color: rgba(85, 85, 85, 0.5);
  color: #fff;
  font-size: 12px;
  padding: 4px;
}
.btn {
  width: 332px;
  height: 41px;
  line-height: 41px;
  background: #f7ee0d;
  border-radius: 4px;
}
.DISplay {
  display: block;
}
img {
  object-fit: contain;
}
</style>