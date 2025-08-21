<template>
  <div class="app-container">
    <div class="app-tobox">
      <div class="app-tips">{{ tips }}</div>
      <div
        class="app-tips2"
        @click="seemore"
        v-show="tips"
      >More</div>
    </div>
    <div class="swiper">
      <!-- <swiper
        ref="mySwiper"
        :options="swiperOptions"
      > -->
      <div
        v-swiper:mySwiper="swiperOptions"
        class="myswiper"
      >
        <div
          v-for="item in Math.ceil(bestList.length / 7)"
          :key="item"
        >

          <!-- :style="{backgroundImage: 'url('+require('@/assets/shop/yh.png')+')'}" -->
          <div
            v-for="(j1,k1) in bestList.slice(
													(item - 1) * 7,
													item* 7
												)"
            :key="k1+'P'"
            class="bestitem"
            @click="toclass(j1.cat_id)"
          >
            <div style="width: 150px;height: 150px;border-radius: 50%;background-color: #fff;"> <img
                :src="j1.cat_img"
                alt=""
              ></div>
            <div class="bitm">{{ j1.cat_name }}</div>
          </div>
        </div>
        <div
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
        </div>
      </div>
    </div>
  </div>
</template>

<script>
//导入swiper

export default {
  name: 'beifen',
  props: {
    bestList: Array,
    tips: String
  },
  data () {
    return {
      swiperOptions: {
        // speed: 5000, //匀速时间
        // freeMode: true,
        // // loop: true,
        // autoplay: {
        //   delay: 0,
        //   stopOnLastSlide: false,
        //   disableOnInteraction: false,
        //   pauseOnMouseEnter: true,
        // },
        pagination: {
          el: '.swiper-pagination',    //与slot="pagination"处 class 一致
          clickable: true,
          type: 'progressbar'         //轮播按钮支持点击
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev'
        },
        // itemlist: this.bestList.slice(
        //   (item - 1) * 4,
        //   item * 4
        // )
      }
    };
  },
  created () { },
  methods: {
    toclass (k) {
      if (k) {
        this.$router.push({
          path: '/classify',
          query: { cat_id: k }
        })
      }

    },
    seemore () {
      this.$router.push({
        path: '/classify',
      })
    }
  },
  components: {

  },
};
</script>

<style lang="scss" scoped>
img:not([src]) {
  opacity: 0 !important;
}
.app-container {
  .swiper {
    width: 100%;
    height: 246px;
    margin-bottom: 10px;
    .swiper-container {
      width: 100%;
      height: 246px;

      .swiper-slide {
        width: 100%;
        height: 100%;
        // padding-bottom: 28.1%;
        background-size: cover;
        background-position: center center;
        background-repeat: no-repeat;

        /* Center slide text vertically */
        display: -webkit-box;
        display: -ms-flexbox;
        display: -webkit-flex;
        display: flex;

        // -webkit-justify-content: center;
        // justify-content: center;
        -webkit-box-align: center;
        -ms-flex-align: center;
        -webkit-align-items: center;
        align-items: center;
        // padding: 0 60px;
        img {
          // height: 436px;
        }
      }
      .swiper-wrapper {
        height: 436px;
      }
      .swiper-pagination {
        top: 239px;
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
  min-width: 174px;
  width: 174px;
  // flex: 1;
  margin-bottom: 10px;
  padding: 10px;
  text-align: center;
  // margin-right: 29px;
  img {
    // background-color: #fff;
    width: 150px;
    height: 150px;
    border-radius: 50%;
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
  }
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
</style>
