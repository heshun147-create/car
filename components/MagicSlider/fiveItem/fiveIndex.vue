<template>
  <div class="five_flex">
    <!-- <div class="f_f_1">
      <div style="margin-right: 10px;"><img
          src="~static/img/index/fenji.png"
          alt=""
        ></div>
      <div></div>
    </div> -->
    <div class="f_f_2">
      <nuxt-link :to="type | collect24">
        <img
          :src="dataObj.img"
          alt=""
          style="cursor: pointer;"
        >
      </nuxt-link>
      <div
        class="f_msg"
        @click="tozone"
      >{{dataObj.msg}}</div>
    </div>
    <div class="f_f_3">
      <div
        v-for="(item,p) in dataObj.goods"
        :key="p+'IO'"
      >

        <div class="ff_3_1">
          <nuxt-link
            :to="item.goods_name+' '+item.goods_id | goodsnameUrl"
            target="_blank"
          >
            <div
              class="ff_3_1_q"
              style="position: relative;"
            ><img
                :src="item.goods_img"
                alt=""
              ><img
                src="/img/about/free.png"
                v-show="item.is_free_ship==1"
                alt=""
                style="position: absolute;width: 52px;height: 52px;right: 0;"
              >
              <img
                :src="item.shipping_zhong"
                alt=""
                style="position: absolute;height: 20px;bottom: 4px;left:0;"
              >
            </div>
          </nuxt-link>
          <div>
            <div class="cj-2">{{item.goods_name}}</div>
            <div style="font-size: 12px;color: #737373;line-height: 16px;">{{ item.sales_num }} sold</div>
            <div
              class="cj-3"
              style="font-weight: bold;display: flex;justify-content: space-between;"
            >
              <div> <span style="font-size:12px;">{{ item.crny_symbol }}</span> <span
                  style="margin-left:-3px;">{{item.shop_price}}</span> </div>
              <div
                style="position: relative;"
                v-show="item.hasSku==0?item.goods_number==0?false:true:true"
                @click.stop="addTOcatr1(item.hasSku,item.goods_id,item.suppliers_id,'f3')"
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
    <nuxt-link :to="type | collect24">
      <div
        class="f_f_4"
        @click="tozone"
      >See more</div>
    </nuxt-link>
    <restCart
      :simulated="simulated"
      @closeCat="closeCat"
      :visible2="visible2"
      :fname="fname"
      :ftype="ftype"
      :upName="'oversea_goods'"
    >
    </restCart>
  </div>
</template>
<script>
import restCart from '@/components/restCart/restCart.vue'
export default {
  name: '',
  props: {
    type: Number,
    upName: String,
    dataObj: {
      type: Object,
      default: {}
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
  watch: {},
  created () {

  },
  mounted () {
    console.log(this.dataObj.goods)
    this.userInfo = this.$storage.getLocalStorage('userInfo')
      ? this.$storage.getLocalStorage('userInfo')
      : {}
  },
  activated () {

  },
  methods: {
    async addaction (buryingPoint) {
      var self = this
      await this.$api.auyFun.ADDACTION(buryingPoint).then((res) => {
      })
    },
    toDetail (k) {
      if (k) {
        if (this.type == 1) {
          //2-4
          let buryingPoint = {
            from_page: "index",
            current_page: "",
            area: "2DaysShipping",
            id_value: k,
            value_type: "1"
          }
          this.addaction(buryingPoint)
        } else {
          let buryingPoint = {
            from_page: "index",
            current_page: "",
            area: "9DaysShipping",
            id_value: k,
            value_type: "1"
          }
          this.addaction(buryingPoint)
        }
        this.$router.push({
          path: '/detail',
          query: { goods_id: k }
        })
      }

    },
    //添加购物车
    addTOcatr1 (j, k, o, f, type) {
      if (j == 1) {
        this.getShopDetail(k, f, type)
      } else {
        this.addCart(k, o, f, type)
      }
    },
    // addTOcatr1 (j, k, o, f) {

    //   this.$emit('addTOcatr', j, k, o, f, this.type)
    // },
    closeCat (data) {
      //更新没购物车数来那个角标
      if (data) {
        data.upName = this.upName
        data.hometype = this.type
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
        _this.$message.warning(data.msg)
      } else {
        _this.mailchimpadd(k, o, data.data.cart_id)
        let datobj = {
          goods_id: objInfo.goods_id,
          goods_num: objInfo.goods_num,
          product_id: objInfo.product_id,
          suppliers_id: objInfo.suppliers_id,
          cart_id: data.data.cart_id
        }
        _this.$emit('update', data.data)
        _this.$Bus.$emit('ookkk', data.data.cart_num)
        _this.$message.success(data.msg)
        _this.mataStatistics(datobj)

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
    tozone () {
      if (this.type == 1) {
        //2-4
        let buryingPoint = {
          from_page: "index",
          current_page: "",
          area: "2DaysShipping",
          id_value: "",
          value_type: ""
        }
        this.addaction(buryingPoint)
      } else {
        //9-15
        let buryingPoint = {
          from_page: "index",
          current_page: "",
          area: "9DaysShipping",
          id_value: "",
          value_type: ""
        }
        this.addaction(buryingPoint)
      }
      // this.$router.push({
      //   path: '/classifyZone',
      //   query: { is_oversea: this.type }
      // })
    }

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
.five_flex {
  width: 600px;
  padding: 20px 20px;
  background-color: #fff;
  border-radius: 20px;
  border: 1px solid #f1f1f1;
  .f_f_1 {
    color: #003d1c;
    font-weight: bold;
    font-size: 20px;
    margin: 15px 6px;
    display: flex;
    align-items: center;
  }
  .f_f_2 img {
    height: 150px;
    width: 100%;
  }
  .f_f_2 {
    position: relative;
  }
  .f_msg {
    position: absolute;
    top: 60px;
    color: #fff;
    left: 50px;
    width: 450px;
    font-size: 16px;
    line-height: 18px;
  }
  .f_f_4 {
    width: 200px;
    height: 30px;
    line-height: 30px;
    text-align: center;
    background: #f2f2f2;
    border-radius: 90px 90px 90px 90px;
    opacity: 1;
    border: 1px solid #009946;
    color: #003d1c;
    margin: auto;
    margin-top: 20px;
    cursor: pointer;
  }
  .f_f_3 {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    .ff_3_1 {
      width: 270px;
      display: flex;
      margin-top: 10px;
      cursor: pointer;
      .ff_3_1_q img {
        width: 120px;
        height: 120px;
        margin-right: 10px;
        border-radius: 5px;
      }
      .cj-1 {
        img {
          width: 113px;
        }
      }
      .cj-2 {
        width: 140px;
        font-size: 14px;
        line-height: 16px;
        margin-bottom: 8px;
        display: -webkit-box; /**对象作为伸缩盒子模型展示**/
        -webkit-box-orient: vertical; /**设置或检索伸缩盒子对象的子元素的排列方式**/
        -webkit-line-clamp: 3; /**显示的行数**/
        overflow: hidden; /**隐藏超出的内容**/
      }
    }
  }
}
</style>