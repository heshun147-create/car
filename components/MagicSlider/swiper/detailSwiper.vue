<template>
  <div class="swiper-container">
    <swiper :options="swiperOptions">
      <swiper-slide
        v-for="(item, index) in list"
        :key="index"
      >
        <!-- 这里放置轮播项的内容，比如图片、文字等 -->
        <!-- <img :src="item.imageUrl"> -->
        <div class="box_1_sw">
          <div class="imgfc">
            <img
              class="imgfc_img"
              :src="item.head_img"
              alt=""
            >
          </div>
          <div><span style="margin-left:5px;">{{item.msg}}</span></div>
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script>
// import { swiper, swiperSlide } from 'vue-awesome-swiper';
// import 'swiper/css/swiper.css';

export default {
  components: {
    // swiper,
    // swiperSlide
  },
  props: {
    list: {
      type: Array,
      default: []
    },
  },
  data () {
    return {
      // 轮播项数据，这里假设是一个包含图片URL的数组
      items: [1, 2, 3, 4, 5, 6, 7, 8],
      swiperOptions: {
        // 设置为竖向轮播
        direction: 'vertical',
        // 开启循环模式，实现无极效果
        loop: true,
        // 设置自动轮播的间隔时间（单位：毫秒），这里设置为3000毫秒，即3秒
        autoplay: {
          delay: 10
        },
        // 其他可选设置，比如设置滑动速度等
        speed: 2000,
        slidesPerView: 3,
      }
    };
  },
  mounted () {
    console.log(this.list)
  }
};
</script>

<style scoped>
.swiper-container {
  width: 100%;
  height: 100px; /* 根据需要设置轮播容器的高度 */
}
.box_1_sw {
  display: flex;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 20px;
  text-align: center;
  margin-bottom: 5px;
  color: #fff;
  /* width: 100%; */
  font-size: 12px;
  /* padding-left: 10px; */
  padding: 0 10px;
  width: auto !important;

  /* height: 35px; */
}
.imgfc {
  width: 20px;
  height: 20px;
  margin-right: 5px;
}
.imgfc_img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  /* vertical-align: middle; */
}
</style>