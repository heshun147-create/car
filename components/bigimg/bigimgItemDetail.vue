<template>
  <div class="coupon_box">
    <el-dialog
      :visible.sync="bigimgBol"
      :before-close="handleClose"
      :closeOnClickModal='false'
      :lock-scroll="false"
      title=""
      center
      width="950px"
    >
      <div style="">
        <div class="pinlunitem">
          <div style="width: 500px;">
            <!-- <el-carousel
            indicator-position="none"
            ref="carousel"
            arrow="always"
            :initial-index="bigIndexpo"
            :autoplay="false"
            @slideChange="slideChange"
            height="600px"
          >
            <el-carousel-item
              v-for="(item,k) in bigimgArr"
              :key="k+'FG'"
            > -->
            <img
              style="height: 500px;width: 500px;"
              :src="pinlunData.comment_imgs.img_url"
            />

            <!-- </el-carousel-item>
          </el-carousel> -->
          </div>
          <!-- <div>{{pinlunData.content}}</div> -->
          <div style="padding:0 20px;">
            <div class="e-f-b-1 hi16">
              <div>
                <img
                  :src="pinlunData.headimgurl"
                  alt
                />
              </div>
              <div>{{ pinlunData.uname }}</div>
            </div>
            <div class="e-f-b-2 hi16">
              <el-rate
                v-model="pinlunData.comment_rank"
                disabled
                show-score
                text-color="#333"
                disabled-void-color="#ccc"
                :colors="['#333','#333','#333']"
              ></el-rate>

              <!-- <div style="margin-left: 10px;color: rgb(161, 93, 30);">Verified Purchase</div> -->
            </div>
            <div
              class="e-f-b-3 hi16"
              style="font-weight: bold; line-height: 28px"
            >
              {{ pinlunData.title }}
            </div>
            <div class="e-f-b-3 hi16">Reviewed on {{ pinlunData.add_time }}</div>
            <div
              class="e-f-b-4 hi16"
              style="margin:3px 0"
            >{{ pinlunData.goods_attr }}</div>
            <div
              class="e-f-b-5 hi16"
              v-html="pinlunData.content"
            ></div>
          </div>
        </div>
        <div class="bigswiper">
          <el-carousel
            indicator-position="none"
            height="78px"
            arrow="always"
            :initial-index="selArrindex"
            :autoplay="false"
            ref="carouselside"
            @change="slideChange"
          >
            <el-carousel-item
              v-for="(k, j) in Math.ceil(bigimgArr.length / 10)"
              :key="j"
            >
              <div style="display:flex;padding:0 80px;">
                <div
                  style="width: 70px;margin:1px;height: 70px;"
                  v-for="(jtem, s) in bigimgArr.slice((k - 1) * 10, k * 10)"
                  :key="s"
                >
                  <!-- @click="bigimgBol=true" -->
                  <div :class="selIndex==s?'boddss':''"> <img
                      style="width:100%;height: 66px;object-fit: cover;"
                      :src="jtem.comment_imgs.img_url"
                      @click="bigimgBoladmin(jtem.comment_imgs.img_url,s)"
                    /></div>
                </div>
              </div>

            </el-carousel-item>
          </el-carousel>
        </div>
      </div>

    </el-dialog>
  </div>
</template>

<script>
// import { swiper, swiperSlide } from 'vue-awesome-swiper'
// import VueAwesomeSwiper from 'vue-awesome-swiper'
// import 'swiper/dist/css/swiper.css'
import { auyFun, sell } from '@/api'
import { mapActions, mapState } from 'vuex'
var vm = null;
export default {
  name: "bigimgItemdetail",
  components: {

    // VueAwesomeSwiper
  },
  props: {
    bigimgBol: {
      type: Boolean,
      default: false
    },
    bigimgArr: Array,
    bigIndex: Number,
    adimg: String

  },
  data () {
    return {
      selIndex: 0,//选中的side
      selArrindex: 0,//选中的item
      bigIndexpo: 0,
      pinlunData: {
        comment_imgs: {
          img_url: ""
        }
      },//品论信息
      swiperOpt: {
        // freeMode: true,
        slidesPerView: 10,
        loop: true, //循环
        initialSlide: 0, //初始索引
        spaceBetween: 16, //间距
        on: {
          click: (e, k) => {
            vm.handleClickCard(e)
          }
        },
      },

      orderPoBol: false,

    }
  },
  computed: {

  },
  destroyed () {
  },
  created () {
    vm = this
  },
  mounted () {
    console.log(this.bigIndex)
    // this.$refs.carousel.setActiveItem(this.bigIndex);
  },
  watch: {
    bigimgBol: {
      handler (newV, oldV) {
        if (newV) {

          this.orderPoBol = true
        } else {
          this.orderPoBol = false
        }
      },
    },
    bigIndex: {
      handler (newV, oldV) {
        if (newV) {
        }
      },
    },
    adimg: {
      handler (newV, oldV) {
        if (newV) {
          this.bigimgArr.forEach((j, k) => {
            if (j.comment_imgs.img_url == newV) {
              // this.selIndex = newV
              this.pinlunData = j

              this.selArrindex = Math.ceil(k / 10) - 1
              if (k > 10) {
                this.selIndex = k - 10
              } else {
                this.selIndex = k
              }
              // this.pinlunData = j
              console.log(this.pinlunData)
              console.log(k, "0-0000")
            }
          })
        }
      },
    }
  },
  methods: {
    bigimgBoladmin (img, selIndex) {
      this.selIndex = selIndex
      this.bigimgArr.forEach((j, k) => {
        if (j.comment_imgs.img_url == img) {
          this.pinlunData = j
        }
      })
    },
    // 轮播图滑动事件
    slideChange (index) {
      this.selIndex = 0
      this.pinlunData = this.bigimgArr[index * 10]
      console.log(this.selArrindex)
      // this.bigimgArr.forEach((j, k) => {
      //   if (k == index) {
      //     this.pinlunData = j
      //   }
      // })

      // this.activeIndex = this.$refs.mySwiperdel.swiper.realIndex
      // console.log('阿啦啦啦啦啦', this.$refs.mySwiperdel.swiper.realIndex)
      // console.log("轮播图当前展示项的真实下标", this.activeIndex)
    },

    handleClickCard (e) {
      let cardDataJSON = e.target.getAttribute('data-card')
      console.log(cardDataJSON)
    },
    handleClose () {
      this.bigIndexpo = 0
      this.$emit('closeBIGIMG')
      // sessionStorage.setItem('coupon_bol', 1)
      // this.visible = false
    },

    Changeto () {
      this.chectBol = true
    },
    check () {
      this.visible = !this.visible
    },
    toaddress () {
      this.$router.push({
        path: '/address/2'
      })
    },
    tologin () {
      this.$router.push({
        path: '/login',
        query: { redirect: this.$router.currentRoute.fullPath }
      })
    }
  },
  beforeDestroy () {
    // clearInterval(this.timer); // 组件销毁前清除定时器
  },
}
</script>

<style scoped lang="scss">
.coupon_box {
  padding: 10px;
  ::v-deep.el-dialog {
    margin-top: 10px !important;
    height: "100vh";
  }
  ::v-deep.el-carousel__item {
    overflow: auto !important;
  }
}
.coupon_box::v-deep .el-dialog__header {
  background: #f1f1f1;
  padding: 30px;
  // padding: 10px;
}
.Collect_1 {
  width: 100%;
  height: 40px;
  font-size: 18px;
  font-weight: 400;
  color: #121212;
  line-height: 40px;
  background-color: #ffe736;
  border-radius: 20px;
  text-align: center;
  margin-top: 30px;
  cursor: pointer;
}
.img-code {
  display: flex;
  align-items: center;
  // justify-content: center;
}
.img-img {
  // height: 40px;
  line-height: 40px;
  margin-left: 20px;
  cursor: pointer;
}
.code_tips {
  text-align: right;
  font-size: 12px;
  margin-top: -78px;
  cursor: pointer;
  color: #1986ea;
  line-height: 26px;
  position: absolute;
  right: 0;
}
.ok_sur {
  width: 70%;
  height: 40px;
  line-height: 40px;
  text-align: center;
  background: #f7ee0d;
  border-radius: 90px 90px 90px 90px;
  margin: auto;
  margin-top: 25px;
  cursor: pointer;
}
.msmm {
  padding: 0 30px 20px;
}
.msmm ::v-deep.el-form--label-top .el-form-item__label {
  padding: 0px !important;
  font-weight: bold;
  line-height: 30px !important;
}
.msmm ::v-deep.el-form-item {
  margin-bottom: 0 !important;
}
// .msmm ::v-deep.el-input-group__prepend {
// 	border-radius: 5px 0 0 5px !important;
// }
::-webkit-scrollbar {
  display: none;
}
.pinlunitem {
  display: flex;
}
.bigswiper {
  width: 100%;
  height: 70px;
}
.bestitem {
  width: 50px;
}
.boddss {
  border: 2px solid red;
  height: 70px;
}
.e-f-b-1 {
  display: flex;
  align-items: center;
}

.e-f-b-1 img {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  margin-right: 10px;
}

.hi16 {
  font-size: 14px;
  line-height: 20px;
  color: #333 !important;
}

.e-f-b-6 img {
  width: 88px;
  height: 88px;
  margin-right: 10px;
}

.e-f-b-6 {
  display: flex;
  margin: 10px 0;
}

.e-f-b-7 {
  line-height: 26px;
  margin-bottom: 10px;
}

.e-f-b-5 {
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 15;

  width: 350px;
  word-break: break-word;
}
</style>
