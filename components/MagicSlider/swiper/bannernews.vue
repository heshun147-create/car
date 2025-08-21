<template>
  <div class="app-container1">
    <div class="">
      <!-- v-swiper:mySwiper="swiperOptions" -->
      <div class="myswiper">
        <!-- <swiper
        ref="mySwiper"
        :options="swiperOptions"
      > -->
        <div
          v-for="item in Math.ceil(bestList.length / 3)"
          :key="item"
          style="display: flex"
        >

          <!-- :style="{backgroundImage: 'url('+require('@/assets/shop/yh.png')+')'}" -->
          <div
            v-for="(j1,k1) in bestList.slice(
													(item - 1) * 3,
													item* 3
												)"
            :key="k1+'P'"
            class="bestitem"
          >
            <a
              :href="j1.url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <!-- <nuxt-link
              :to="{ path: j1.url,external: true  }"
              target="_blank"
              rel="noopener noreferrer"
            > -->
              <div>

                <div class="bestitem_bb">
                  <div class="bestitem_bb_img"> <img
                      :src="j1.img"
                      alt=""
                    >
                    <img
                      src="@/assets/home/openews.png"
                      alt=""
                      class="openews"
                    >
                  </div>
                  <div class="bitm">{{ j1.title }}</div>
                  <div class="four_item_price"><span style="font-size: 14px; color: #666666;">{{j1.news_time}} </span>
                  </div>
                </div>
              </div>
            </a>
            <!-- </nuxt-link> -->
          </div>
        </div>
        <!-- <div
          class="swiper-pagination"
          slot="pagination"
        ></div>
        <div
          class="swiper-button-prev swiper-button-white"
          slot="button-prev"
        >
          <img
            style="width: 40px;height: 40px;"
            src="@/assets/shop/ly1.png"
            alt=""
          >
        </div>
        <div
          class="swiper-button-next swiper-button-white"
          slot="button-next"
        >
          <img
            style="width: 40px;height: 40px;"
            src="@/assets/shop/ly2.png"
            alt=""
          >
        </div> -->
      </div>
      <!-- </swiper> -->
    </div>
  </div>
</template>

<script>
//导入swiper

export default {
  name: 'banner',
  props: {
    bestList: Array,
  },
  data () {
    return {
      swiperOptions: {
        pagination: {
          el: '.swiper-pagination',    //与slot="pagination"处 class 一致
          clickable: true,
          type: 'progressbar'         //轮播按钮支持点击
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev'
        }
      }
    };
  },
  created () { },
  methods: {
    upImg () { },
    toDetail (k) {
      if (k) {
        this.$router.push({
          path: '/detail',
          query: { goods_id: k }
        })
      }

    },
  },
  components: {
    formattedmarket () {
      // 创建 Intl.NumberFormat 实例
      const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
      });
      // 调用实例的 format 方法格式化价格
      return formatter.format(this.detailInfo.market_price);
    },
  },
};
</script>

<style lang="scss" scoped>
img:not([src]) {
  opacity: 0 !important;
}
.app-container {
  .myswiper {
    width: 100%;
    // height: 300px;
    margin-bottom: 10px;
    .swiper-container {
      width: 100%;
      height: 310px;

      .swiper-slide {
        width: 100%;
        height: 100%;
        padding-bottom: 28.1%;
        background-size: cover;
        background-position: center center;
        background-repeat: no-repeat;

        /* Center slide text vertically */
        display: -webkit-box;
        display: -ms-flexbox;
        display: -webkit-flex;
        display: flex;

        // -webkit-box-align: center;
        // -ms-flex-align: center;
        // -webkit-align-items: center;
        // align-items: center;
        img {
          // height: 436px;
        }
      }
      .swiper-wrapper {
        height: 270px;
      }
      .swiper-pagination {
        top: 300px;
        .swiper-pagination-progressbar {
          background: #4d4d4d !important;
        }
        .swiper-pagination-progressbar-fill {
          background: #4d4d4d !important;
        }
        .swiper-pagination-bullet-active {
          background-color: #f29b76;
        }
      }

      ::v-deep.swiper-pagination-progressbar {
        .swiper-pagination-progressbar-fill {
          background: #4d4d4d !important;
        }
      }
    }
    // .swiper-pagination-progressbar {
    // 	background: #4d4d4d !important;
    // }
  }
}

.bestitem {
  // width: 174px;
  // background-color: #fff;
  flex: 1;
  max-width: 196px;
  // margin-bottom: 10px;
  padding: 10px;
  text-align: center;
  cursor: pointer;
  .bestitem_bb {
    background-color: #fff;
    border-radius: 5px;
    height: 272px;
    .bestitem_bb_img {
      position: relative;
      width: 150px;
      margin: auto;
      img {
        width: 100%;
        height: 150px;
        // border-radius: 50%;
        // margin-top: 10px;
      }
      .openews {
        position: absolute;
        width: 28px;
        right: 0;
        top: 0;
        height: 28px;
      }
    }

    .bitm {
      line-height: 16px;
      text-overflow: -o-ellipsis-lastline;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 5;
      line-clamp: 5;
      -webkit-box-orient: vertical;
      text-align: left;
      padding: 0px 10px;
      font-size: 14px;
      margin-top: 6px;
      // height: 80px;
    }
  }
  // margin-right: 29px;
}

.four_item_price {
  font-size: 20px;
  margin-top: 6px;
  font-weight: bold;
  text-align: left;
  padding: 0 10px;
  line-height: 20px;
}
</style>
