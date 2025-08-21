<template>
  <el-dialog
    title="Claim coupon"
    :visible.sync="flag"
    :before-close="handleClose"
    width="600px"
  >
    <div class="soupn_box">
      <div
        class="list-dnew mt20"
        v-for="(item,index) in store_coupon_list"
        :key="item.coupon_id"
      >
        <div style="position: relative;">
          <img
            src="@/assets/My/yhq.png"
            alt=""
            v-show="item.is_use != 2 && item.is_lock != 2&&item.is_use != 3"
          >
          <div
            class="abs_lv"
            style="display: flex;"
          >
            <div
              style="width: 376px;"
              class="abs_lv_zuo"
              :class="{'huise':item.is_use == 2 || item.is_lock == 2||item.is_use == 3}"
            >
              <div style="display: flex;">
                <div
                  style="width: 80px;height: 80px;margin-right: 20px;"
                  v-show="item.goods_img"
                >
                  <img
                    :src="item.goods_img"
                    alt=""
                  >
                </div>
                <div>
                  <div class="lv_1">
                    <div
                      class="yichu"
                      v-show="item.c_type==1"
                    >{{ item.name }}</div>
                    <div
                      class="yichu"
                      v-show="item.c_type!=1"
                    >{{ item.goods_name }}</div>
                  </div>
                  <div class="lv_2">${{ item.jian }} Off</div>
                  <div class="lv_3"> For orders over ${{ item.man }}.</div>
                </div>
              </div>

              <div
                class="lv_4"
                v-for="(jio,kio) in item.msg"
                :key="kio+'LOP'"
              >{{jio}}</div>
              <!-- <div class="lv_5">Valid from Jul 24th 2023 - Jul 30th 2023</div> -->
            </div>
            <div
              style="width: 150px;"
              class="abs_lv_you"
            >
              <img
                v-show="item.is_receive == 1"
                src="@/assets/My/ylqq.png"
                class="past-logo"
              />
              <div
                class="abs_lv_but"
                v-show="item.is_receive == 1"
                @click="handleClosey"
              >Use coupon</div>
              <div
                class="abs_lv_but"
                v-show="item.is_receive != 1"
                @click="open(item.id, index)"
              >Claim</div>
            </div>

          </div>
        </div>
      </div>

      <!-- <div
        class="coupon flex"
        v-for="(item, index) in store_coupon_list"
        :key="item.coupon_id"
      >
        <div class="coupon-1 fff f28 tc">
          <span class="typeface">${{ parseFloat(item.jian) }}<span style="font-size: 15px">off</span></span>
          <div class="coxcox">over ${{ item.man }}</div>
        </div>
        <div class="coupon-2 flex">
          <div class=" blue">
            <p class="f34">{{ item.coupon_text }}</p>
            <p
              class="f20 mt15"
              style="margin-bottom: 5px; color: #2471cd"
            >
              {{ item.name }}
            </p>
            <div style="font-size: 12px">
              {{
							item.c_type == 1
								? 'Available in this store'
								: item.goods_id == goods_id
								? 'Available on this item'
								: 'Currently unavailable'
						}}
            </div>
            <p
              class="f12 mt15 Cr777"
              style="line-height: 13px;"
            >
              Valid period：{{ item.use_begin_time }}——{{ item.use_end_time }}
            </p>
            <div>
              <div
                class="btn tc ml10 cp bukk"
                v-show="item.is_receive == 1"
              >Claim</div>
              <div
                class="btn tc ml10 cp"
                @click="open(item.id, index)"
                v-show="item.is_receive != 1"
              >
                Claim
              </div>
            </div>
          </div>
          <img
            v-show="item.is_receive == 1"
            src="@/assets/shop/lq.png"
            alt=""
            class="acquire"
          />
        </div>
      </div> -->
    </div>
  </el-dialog>
</template>
<script>
// import { orderPay } from '@/api'
export default {
  props: {
    dialogVisible: {
      type: Boolean,
      default: false
    },
    goods_id: {
      type: String,
      default: ""
    },
    store_coupon_list: {
      type: Array,
      default: () => []
    }
  },
  data () {
    return {
      flag: false
    }
  },
  watch: {
    dialogVisible (val) {
      this.flag = val
    }
  },
  methods: {
    handleClose (done) {
      this.$emit('onDone') // 通知父组件关闭弹窗
      done()
    },
    handleClosey () {
      this.$emit('onDone')
    },
    open (coupon_id, i) {
      // 领取优惠券
      this.$confirm('Claim coupon?', 'Please confirm', {
        confirmButtonText: 'Confirm',
        cancelButtonText: 'Cancel',
        type: 'success'
      }).then(() => {
        let { data, code, msg } = this.$api.auyFun.RECETIVE(coupon_id)
        if (data.code == 200) {
          this.$set(this.store_coupon_list[i], 'is_receive', 1)
          this.$message.success(data.msg)
        }
        // orderPay
        //   .RECETIVE({
        //     coupon_id
        //   })
        //   .then((res) => {
        //     if (res.code == 200) {
        //       this.$set(this.store_coupon_list[i], 'is_receive', 1)
        //       this.$message.success(res.msg)
        //     }
        //   })
      })
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-dialog {
  width: 520px;
  height: 610px;
  overflow-y: auto;

  .coupon {
    width: 459px;
    height: 143px;
    background: url("../../assets/shop/bj.png") no-repeat center center;
    background-size: 100% 100%;

    .coupon-1 {
      position: relative;
      width: 180px;
      text-align: center;
      span {
        font-size: 40px;
        line-height: 130px;
        font-family: SourceHanSansSC;
        font-weight: 500;
      }
    }

    .coupon-2 {
      width: 295px;
      position: relative;
      padding: 0 40px;
      .btn {
        /* width: 25px; */
        /* height: 85px; */
        /* padding-top: 13px; */
        color: #ff761b;
        border: 1px solid #ff761b;
        border-radius: 10px;
        height: 28px;
        line-height: 28px;
        margin-top: 10px;
        // width: 25px;
        // height: 85px;
        // padding-top: 13px;
        // color: #ff761b;
        // border: 1px solid #ff761b;
        // border-radius: 10px;
      }

      .acquire {
        width: 104px;
        height: 104px;
        right: 2px;
        top: 11px;
        position: absolute;
      }
    }
  }
}
.coxcox {
  position: absolute;
  bottom: 15px;
  width: 100%;
  font-size: 15px;
}
.bukk {
  color: #909090 !important;
  border-color: #888 !important;
}
.soupn_box {
  width: 540px;
  // overflow-y: auto;
}
::v-deep .el-dialog__body {
  // height: 35vh;
  overflow-y: auto;
  max-height: 520px;
}

.abs_lv {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  .abs_lv_you {
    position: relative;
    left: 6px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .abs_lv_zuo {
    padding: 18px 0 18px 31px;
    .lv_1 {
      font-size: 16px;
      color: #a15d1e;
      margin-bottom: 12px;
    }
    .yichu {
      text-overflow: ellipsis;
      max-width: 240px;
      overflow: hidden;
      white-space: nowrap;
    }
    .lv_2 {
      font-size: 40px;
      color: #a15d1e;
      margin-bottom: 10px;
      font-weight: bold;
    }
    .lv_3 {
      font-size: 16px;
      color: #a15d1e;
      margin-bottom: 12px;
    }
    .lv_4 {
      font-size: 13px;
      color: #262626;
      line-height: 18px;
      overflow: hidden;
      max-width: 330px;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .lv_5 {
      font-size: 13px;
      color: #262626;
      line-height: 18px;
      text-overflow: ellipsis;
    }
  }
  .abs_lv_but {
    width: 90%;
    left: 5%;
    font-size: 13px;
    font-weight: bold;
    color: #a15d1e;
    background-color: #fffdd2;
    padding: 16px;
    border-radius: 30px;
    text-align: center;
    cursor: pointer;
    position: relative;
  }
  .past-logo {
    width: 80px;
    height: 80px;
    position: absolute;
    right: 5px;
    top: 2px;
  }
}
.huise {
  opacity: 0.5;
}
</style>