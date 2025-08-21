<template>
  <div class="container">
    <img
      src="/img/index/CC1A.png"
      class="image1"
      :class="{ 'start-animation': animateImage1,'none':animateImage2 }"
    >
    <img
      src="/img/index/CC2A.png"
      class="image2"
      :class="{ 'show': animateImage2 }"
    >
    <!-- <button @click="startAnimation">开始动画</button> -->
  </div>
</template>

<script>
export default {
  props: {
    animaBol: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      animateImage1: false,
      animateImage2: false
    };
  },
  watch: {
    animaBol: {
      handler (newV, oldV) {
        let _this = this
        if (newV) {
          setTimeout(() => {
            _this.startAnimation()
          }, 500);
        }
      },
      immediate: true
    },
  },

  created () {


  },
  methods: {
    startAnimation () {
      // 设置动画开始
      this.animateImage1 = true;

      // 设置第二张图片显示
      setTimeout(() => {
        this.animateImage2 = true;
      }, 2000); // 等待第一张图片动画完成后显示第二张图片
    }
  }
};
</script>

<style>
.container {
  position: relative;
  margin: auto;
  width: 550px; /* 设置容器的宽度 */
  /* 设置容器的高度 */
}

/* 初始状态下，第二张图片隐藏 */
.image2 {
  display: none;
  transform: scale(0); /* 初始状态下，大小为0 */
}

/* 定义翻转动画 */
@keyframes flip {
  0% {
    transform: rotateY(0deg); /* 初始状态：不翻转 */
  }

  100% {
    transform: rotateY(720deg); /* 结束状态：完全翻转 */
    /* display: none; */
    /* visibility: hidden;
		opacity: 0; */
    /* position: absolute; */
  }
}

/* 在动画结束后隐藏第一张图片并显示第二张图片 */

/* 定义第二张图片的缩放动画 */
@keyframes zoomIn {
  0% {
    transform: scale(0); /* 初始状态：大小为0 */
  }
  100% {
    transform: scale(1); /* 结束状态：放大到原本大小 */
  }
}

/* 应用缩放动画到第二张图片 */
.show {
  display: block;
  animation: zoomIn 0.5s forwards; /* 使用0.5秒的动画效果 */
}

/* 添加开始动画的类 */
.start-animation {
  animation: flip 2s forwards; /* 使用2秒的动画效果 */
}
.none {
  display: none;
}
</style>
