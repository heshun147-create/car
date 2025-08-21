<template>
  <div>
    <div
      class="daojishi"
      style="display: flex;align-items: center;"
    >
      <div>{{ h }}</div>:
      <div>{{ m }}</div>:
      <div>{{ s }}</div>
    </div>
    <!-- <div>{{ firstVisitTime }}</div> -->
  </div>
</template>

<script>
export default {
  data () {
    return {
      firstVisitTime: this.loadFirstVisitTime(), // 从本地存储加载第一次访问时间
      timer: undefined, //定时器
      result: "", //倒计时显示
      h: "",
      m: "",
      s: ""
    }
  },
  mounted () {
    this.startTime() //调用定时器
  },
  beforeDestroy () {
    //页面销毁清除定时器
    clearInterval(this.timer)
  },
  methods: {
    loadFirstVisitTime () {
      const storedTime = this.$storage.getLocalStorage('firstVisitTime');
      if (storedTime) {
        return parseInt(storedTime);
      } else {
        const currentTime = new Date().getTime();
        this.$storage.setLocalStorage('firstVisitTime', currentTime.toString());
        return currentTime;
      }
    },
    //获取当前时间的24小时倒计时
    countDown (orderTime, countTime) {
      let now = new Date();         // 获取当前时间
      const countdownTime = countTime - (now - orderTime) //剩余的时间，越来越少
      // console.log(countdownTime)
      if (countdownTime <= 0) {
        const currentTime = new Date().getTime();
        this.$storage.setLocalStorage('firstVisitTime', currentTime.toString());
      }

      let h = parseInt(countdownTime / 1000 / 60 / 60 % 24)
      let m = parseInt(countdownTime / 1000 / 60 % 60)
      let s = Math.floor(countdownTime / 1000 % 60)

      this.h = h > 9 ? h : '0' + h;
      this.m = m > 9 ? m : '0' + m;
      this.s = s > 9 ? s : '0' + s;
      this.result = h + '时' + m + '分' + s + '秒';
      return this.result;
    },
    startTime () {
      // let order_time = new Date(); //订单时间
      // let order_time = this.firstVisitTime + 24 * 60 * 60 * 1000
      // let count_time = 24 * 60 * 60 * 1000 //倒计时24小时毫秒数;
      let order_time = this.firstVisitTime + 24 * 60 * 60 * 1000
      let count_time = 24 * 60 * 60 * 1000 //倒计时24小时毫秒数;
      // 循环执行
      this.timer = setInterval(() => {
        this.countDown(order_time, count_time)
      }, 1000)
    },
  }
}
</script>
<style scoped lang="scss">
.daojishi {
  margin-left: 10px;
  div {
    font-size: 12px;
    background-color: #003d1c;
    color: #fff;
    // padding: 5px;
    width: 24px;
    height: 24px;
    line-height: 24px;
    border-radius: 2px;
    text-align: center;
    margin: 0 2px;
  }
}
</style>


