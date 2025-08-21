<template>
  <div class="app-container1">
    <div class="app-tobox">
      <div class="app-tips">{{ tips }}</div>
      <div
        class="app-tips2"
        @click="seemore"
        v-show="tips"
      >More</div>
    </div>
    <div
      class="swiper"
      @mouseenter="mouseEnter"
      @mouseleave="mouseLeave"
    >
      <swiper
        ref="mySwiper"
        :options="swiperOptions"
        v-if="bestList.length>0"
      >
        <swiper-slide
          v-for="(j1,k1) in bestList"
          :key="k1+'P'"
        >
          <div class="bestitem">
            <nuxt-link
              :to="j1.cat_name+' '+j1.cat_id | collectionsnameUrl"
              target="_blank"
            >
              <div style="width: 150px;height: 150px;border-radius: 50%;background-color: #fff;"> <img
                  :src="j1.cat_img"
                  alt=""
                  :data-card="j1.cat_id"
                ></div>
              <div
                class="bitm"
                :data-card="j1.cat_id"
              >{{ j1.cat_name }}</div>
            </nuxt-link>
          </div>
        </swiper-slide>

      </swiper>
    </div>
    <!-- <div class="swiper">
      <div
        v-swiper:mySwiper="swiperOptions"
        class="myswiper"
        v-if="bestList.length>0"
        @mouseenter="mouseEnter"
        @mouseleave="mouseLeave"
      >
        <div
          v-for="(j1,k1) in bestList"
          :key="k1+'P'"
        >
          <div class="bestitem">
            <div style="width: 150px;height: 150px;border-radius: 50%;background-color: #fff;"> <img
                :src="j1.cat_img"
                alt=""
                :data-card="j1.cat_id"
              ></div>
            <div
              class="bitm"
              :data-card="j1.cat_id"
            >{{ j1.cat_name }}</div>
          </div>
        </div>
      </div>
    </div> -->
  </div>
</template>

<script>
//导入swiper
var vm = null;
export default {
  components: {
    // VueAwesomeSwiper
  },
  // 
  name: 'shopswiper',
  props: {
    bestList: {
      type: Array,
      default: [1, 2, 3, 4, 5, 6, 7, 8]
    },
    tips: String
  },
  data () {
    return {
      originalSpeed: 0,
      swiperOptions: {
        speed: 5000, //匀速时间
        freeMode: true,
        loop: true,
        autoplay: {
          delay: 0,
          stopOnLastSlide: false,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
        on: {
          click: (e, k) => {
            vm.handleClickCard(e)
          }
        },
        slidesPerView: 7,
        centeredSlides: true,
      }
    };
  },
  created () {
    vm = this
  },
  mounted () {
    // this.$nextTick(() => {
    //   this.$refs.mySwiper.swiperInstance = this.$refs.mySwiper.swiper; // 获取 Swiper 实例
    // });
    // this.$nextTick(() => {
    //   this.$refs.mySwiper.swiper = this.$refs.swiper.mySwiper;
    // });
    // let this_swiper = this.$refs.mySwiper.swiper
    // this_swiper.el.onmouseover = function () {
    //   console.log(1)
    //   this_swiper.autoplay.stop()
    // }
    // this_swiper.el.onmouseout = function () {
    //   console.log(2)
    //   this_swiper.autoplay.start();
    // }
  },

  methods: {
    handleClickCard (e) {
      let cardDataJSON = e.target.getAttribute('data-card')
      if (cardDataJSON) {
        this.toclass(cardDataJSON)
      }
      // console.log(e.target.dataset.card, e.target.getAttribute('data-card'))
      // let cardData = JSON.parse(cardDataJSON)
      // console.log(cardData)
    },
    mouseEnter () {
      // debugger
      // this.$refs.mySwiper.swiper.setTransition(20);
      this.$refs.mySwiper.swiper.autoplay.stop();
      this.$refs.mySwiper.swiper.setTranslate(this.$refs.mySwiper.swiper.getTranslate());//鼠标移入立刻停止滚动
      this.originalSpeed = this.$refs.mySwiper.swiper.params.speed; // 保存原始速度
      this.$refs.mySwiper.swiper.params.speed = 0; // 暂时设置速度为 0
    },

    mouseLeave () {

      // this.$refs.mySwiper.swiper.autoplay.start();
      this.$refs.mySwiper.swiper.params.speed = this.originalSpeed; // 恢复原始速度
      this.$refs.mySwiper.swiper.autoplay.start(); // 恢复自动播放
      this.$refs.mySwiper.swiper.update(); // 更新 Swiper 实例
      this.$refs.mySwiper.swiper.slideNext(); // 强制跳到下一张幻灯片
    },
    async addaction (buryingPoint) {
      var self = this
      await self.$api.auyFun.ADDACTION(buryingPoint).then((res) => {
      })
    },
    toclass (k) {
      if (k) {
        let buryingPoint = {
          from_page: "index",
          current_page: "",
          area: "Categories",
          id_value: k,
          value_type: "2"
        }
        this.addaction(buryingPoint)
        // this.$customJump({
        //   path: '/content/classify',
        //   query: { cat_id: k }
        // })
      }

    },
    seemore () {
      this.$customJump({
        path: '/content/classify',
      })
    }
  },

};
</script>

<style lang="scss" scoped>
img:not([src]) {
  opacity: 0 !important;
}
.swiper::v-deep .swiper-container.swiper-wrapper {
  -webkit-transition-timing-function: linear; /*之前是ease-out*/
  -moz-transition-timing-function: linear;
  -ms-transition-timing-function: linear;
  -o-transition-timing-function: linear;
  transition-timing-function: linear;
  margin: 0 auto;
}
.app-container1 {
  width: 1200px;
  background: #fff;
  margin: 1px auto 0;
}
// .app-container {
// 	.swiper {
// 		width: 100%;
// 		height: 246px;
// 		margin-bottom: 10px;
// 		.swiper-container {
// 			width: 100%;
// 			height: 246px;

// 			.swiper-slide {
// 				width: 100%;
// 				height: 100%;
// 				// padding-bottom: 28.1%;
// 				background-size: cover;
// 				background-position: center center;
// 				background-repeat: no-repeat;

// 				/* Center slide text vertically */
// 				display: -webkit-box;
// 				display: -ms-flexbox;
// 				display: -webkit-flex;
// 				display: flex;

// 				// -webkit-justify-content: center;
// 				// justify-content: center;
// 				-webkit-box-align: center;
// 				-ms-flex-align: center;
// 				-webkit-align-items: center;
// 				align-items: center;
// 				// padding: 0 60px;
// 				img {
// 					// height: 436px;
// 				}
// 			}
// 			.swiper-wrapper {
// 				height: 436px;
// 			}
// 			.swiper-pagination {
// 				top: 239px;
// 				.swiper-pagination-progressbar {
// 					background: #4d4d4d !important;
// 				}
// 				.swiper-pagination-progressbar-fill {
// 					background: #4d4d4d !important;
// 				}
// 				.swiper-pagination-bullet-active {
// 					background-color: #f29b76;
// 				}
// 			}

// 			::v-deep.swiper-pagination-progressbar {
// 				.swiper-pagination-progressbar-fill {
// 					background: #4d4d4d !important;
// 				}
// 			}
// 		}
// 		// .swiper-pagination-progressbar {
// 		// 	background: #4d4d4d !important;
// 		// }
// 	}
// }
.bestitem {
  min-width: 174px;
  width: 174px;
  // flex: 1;
  margin-bottom: 10px;
  padding: 10px;
  text-align: center;
  cursor: pointer;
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
<style >
.swiper-wrapper {
  transition-timing-function: linear !important;
}
</style>
