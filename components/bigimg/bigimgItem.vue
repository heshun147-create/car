<template>
  <div class="coupon_box">
    <el-dialog
      :visible.sync="bigimgBol"
      :before-close="handleClose"
      :closeOnClickModal='false'
      title=""
      :lock-scroll="false"
      center
      width="800px"
    >
      <div>
        <!-- <el-carousel
          indicator-position="none"
          ref="carousel"
          :autoplay="false"
          height="500px"
        >
          <el-carousel-item
            v-for="(item,k) in bigimgArr"
            :key="k+'FG'"
          > -->
        <div class="adimg_pop_sty"> <img :src="adimg_pop" /></div>

        <!-- </el-carousel-item>
        </el-carousel> -->
        <div class="bigswiper">
          <el-carousel
            :key="bigimgBol"
            indicator-position="none"
            height="78px"
            arrow="always"
            :initial-index="selArrindex"
            :autoplay="false"
            ref="carouselside"
            @change="slideChange"
          >
            <el-carousel-item
              v-for="(k, j) in Math.ceil(bigimgArr.length / 8)"
              :key="j"
            >
              <div style="display:flex;padding:0 80px;">
                <div
                  style="width: 70px;margin:1px;height: 70px;"
                  v-for="(jtem, s) in bigimgArr.slice((k - 1) * 8, k * 8)"
                  :key="s"
                >
                  <!-- @click="bigimgBol=true" -->
                  <div
                    v-if="jtem.img_url"
                    :class="selIndex==s?'boddss':''"
                  > <img
                      style="width:100%;height: 66px;object-fit: cover;"
                      :src="jtem.img_url"
                      @click="bigimgBoladmin(jtem.img_url,s)"
                    /></div>
                  <div
                    v-else
                    :class="selIndex==s?'boddss':''"
                  > <img
                      style="width:100%;height: 66px;object-fit: cover;"
                      :src="jtem"
                      @click="bigimgBoladmin(jtem,s)"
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
import timeing from '@/components/alertPop/timeing.vue'
import { auyFun, sell } from '@/api'
import { mapActions, mapState } from 'vuex'
export default {
  name: "bigimgItem",
  props: {
    bigimgBol: {
      type: Boolean,
      default: false
    },
    bigimgArr: Array,
    adimg: ""

  },
  data () {
    return {
      selIndex: 0,//选中的side
      selArrindex: 0,//选中的item
      orderPoBol: false,
      adimg_pop: ""

    }
  },
  computed: {

  },
  destroyed () {
  },
  created () {

  },
  mounted () {

  },
  watch: {
    bigimgBol: {
      handler (newV, oldV) {
        this.adimg_pop = this.adimg
      },
    },
    adimg: {
      handler (newV, oldV) {
        if (newV) {

          this.selArrindex = 0
          this.bigimgArr.forEach((j, k) => {
            if (j.img_url == newV) {
              // this.selIndex = newV

              // this.selArrindex = Math.ceil(k / 8) - 1
              if (k > 8) {
                this.selIndex = k - 8
              } else {
                this.selIndex = k
              }
              // this.pinlunData = j

            }
          })
        }
      },
    }
  },
  methods: {
    bigimgBoladmin (img, selIndex) {
      this.selIndex = selIndex
      if (this.bigimgArr[this.selArrindex * 8 + selIndex].img_url) {
        this.adimg_pop = this.bigimgArr[this.selArrindex * 8 + selIndex].img_url
      } else {
        this.adimg_pop = this.bigimgArr[this.selArrindex * 8 + selIndex]
      }

    },
    // 轮播图滑动事件
    slideChange (index) {
      this.selIndex = 0
      this.selArrindex = index
      this.adimg_pop = this.bigimgArr[index * 8].img_url

    },
    handleClose () {
      this.selIndex = 0//选中的side
      this.selArrindex = 0//选中的item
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
  components: { timeing }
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
.adimg_pop_sty {
  height: 530px;
  margin-bottom: 5px;
}
</style>
