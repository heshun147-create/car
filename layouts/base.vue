<template>
  <div class="global">
    <NavBarHorizontal />
    <div>
      <div class="pc_top_banner">
        <img
          :src="bigdata.banner.img_pc"
          alt=""
        >
        <div
          class="pc_top_font"
          style="left: 50%; top: 50%; transform: translate(-50%, -50%); text-align: center; position: absolute;"
        >
          <div style="margin-bottom:70px;">{{bigdata.banner.title[0]}}</div>
          <div>{{bigdata.banner.title[1]}}</div>
          <div class="pc_top_select">
            <div style="display: flex; justify-content: center; align-items: center;">
              <el-form
                :inline="true"
                :model="formInline"
                class="demo-form-inline"
              >
                <el-form-item label="">
                  <el-select
                    v-model="formInline.brand"
                    placeholder="All Makes"
                    @change="onBrandChange"
                    clearable
                  >
                    <el-option
                      v-for="item in bigdata.banner.brand"
                      :key="item.value || item.brand_name"
                      :label="item.brand_name"
                      :value="item.value || item.brand_name"
                    >
                      <span style="display: flex; align-items: center;">
                        <img
                          :src="item.brand_logo"
                          alt=""
                          style="width: 24px; height: 24px; margin-right: 8px;"
                        />
                        <span>{{ item.brand_name }}</span>
                      </span>
                    </el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="">
                  <el-select
                    v-model="formInline.car_model"
                    placeholder="All Models"
                    clearable
                  >
                    <el-option
                      v-for="model in carModelOptions"
                      :key="model || model"
                      :label="model"
                      :value="model || model"
                    />
                  </el-select>
                </el-form-item>
                <el-form-item>
                  <el-button
                    type="primary"
                    @click="onSubmit"
                  >Search</el-button>
                </el-form-item>
              </el-form>
            </div>

          </div>
        </div>
      </div>
    </div>
    <div class="app-container">
      <loading v-show="loading" />
      <div class="languageImgbox">
        <div class="languageImg">
          <img
            src="@/assets/home/language.png"
            alt=""
          >
        </div>
        <div id="google_translate_element">
        </div>
      </div>

      <Nuxt class="my-main" />
      <login :sactive="sactive" />
    </div>
    <Footer />
    <BackTop />

  </div>
</template>

<script>
import Cookies from '@/utils/cookie'
import login from '@/components/login/loginSign'
export default {
  name: 'BaseLayouts',
  data () {
    return {
      loading: true,
      showLogin: false,
      bigdata: {
        banner: {
          img_pc: '',
          title: [],
          brand: [
          ]
        }
      },
      formInline: {
        brand: '',
        car_model: ""
      },
      carModelOptions: [],
      options: [{
        value: '选项1',
        label: '黄金糕'
      }, {
        value: '选项2',
        label: '双皮奶'
      }, {
        value: '选项3',
        label: '蚵仔煎'
      }, {
        value: '选项4',
        label: '龙须面'
      }, {
        value: '选项5',
        label: '北京烤鸭'
      }],
      value1: [],
      value2: []
    }
  },
  components: { login },
  computed: {
    sactive () {
      return this.$store.state.loginInfo.sactive
    },
  },
  watch: {
    '$route': {
      handler () {
        this.renderLoading()
      },
      immediate: true,
      deep: true
    },
    // 'sactive': {
    //   handler (newV, oldV) {
    //     this.showLogin = newV
    //   },
    //   deep: true
    // },
  },
  created () {
    this.renderLoading()
    // this.getUUid()
  },
  mounted () {
    this.getCARINDEXV2()
    this.$store.dispatch('loginInfo/SETACTIVE', false);
    const script = document.createElement('script');
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    const initGoogleTranslate = () => {
      if (window.google && window.google.translate && window.google.translate.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: "en,ru,ar,fr",
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE
          },
          'google_translate_element'
        );
        watchLangAttributeChange();
      } else {
      }
    };
    // 监听 html 标签的 lang 属性变化
    const watchLangAttributeChange = () => {
      const htmlElement = document.documentElement; // 获取 <html> 标签
      let lastLang = htmlElement.lang || 'en'; // 初始语言

      // 创建 MutationObserver 实例
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.attributeName === 'lang') {
            const newLang = htmlElement.lang;
            if (newLang && newLang !== lastLang) {
              console.log('语言切换为：', newLang);
              lastLang = newLang;
              // 存入 Vuex
              this.$store.commit('SET_LANG', newLang);
              Cookies.set('NewLang', newLang, { expires: 14 });
              // 在这里处理语言切换后的逻辑
            }
          }
        });
      });

      // 配置观察选项：监听属性变化
      observer.observe(htmlElement, { attributes: true });
    };
    script.onload = () => {
      window.googleTranslateElementInit = initGoogleTranslate;
      initGoogleTranslate();
    };
    script.onerror = function (error) {
    };
    document.body.appendChild(script);
  },

  methods: {
    onSubmit () { },
    /**
     * 品牌切换时触发，重置车型选项
     */
    onBrandChange (val) {
      debugger
      // 根据选中的品牌，筛选出对应的车型
      const selectedBrand = this.bigdata.banner.brand.find(
        item => (item.value || item.brand_name) === val
      );
      // 如果品牌有车型列表，则赋值给 carModelOptions，否则置空
      this.carModelOptions = selectedBrand && selectedBrand.car_model ? selectedBrand.car_model : [];
      // 重置已选车型
      this.formInline.car_model = '';
    },
    async getCARINDEXV2 () {
      var self = this
      const dataBox = {

      }
      const { status, data } = await self.$api.auyFun.CARINDEXV2(dataBox)
      if (status === 200) {
        self.bigdata = data.data
        console.log(data.data)

      }
    },
    toggleTranslate () {
      // 获取谷歌翻译的下拉菜单元素
      const selectElement = document.querySelector('.goog-te-combo');
      if (selectElement) {
        // 模拟下拉菜单的点击事件，以显示语言选择菜单
        selectElement.click();
      }
    },
    //获取uuid
    async getUUid (k, j) {
      var self = this
      let { data, code, msg } = await self.$api.auyFun.GETUSERUUID()
      if (data.code == 200) {
        localStorage.setItem('newuuid', data.data.uuid)
      }
    },
    renderLoading () {
      this.loading = true
      const timer = setTimeout(() => {
        this.loading = false
      }, 1500)

      this.$once('hook:beforeDestroy', () => {
        clearInterval(timer)
        this.loading = true
      })
    }
  },
  head () {
    return {
      link: [
        {
          rel: 'icon',
          type: 'image/x-icon',
          href: ''
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.content {
  background: #000;
  div {
    height: 40px;
    background-color: aquamarine;
    margin-bottom: 10px;
  }
}
.languageImgbox {
  display: flex;
  position: fixed;
  right: 170px;
  top: 21px;
  z-index: 999;
  align-items: center;
}
.languageImg {
  // display: inline-block;
  // position: fixed;
  // z-index: 222;
  // right: 110px;
  // top: 22px;
  width: 20px;
  height: 20px;
}
.pc_top_banner {
  position: relative;
}
.pc_top_font {
  position: absolute;
  font-size: 48px;
  font-weight: bold;
  // line-height: 70px;
  // width: 200px;
  color: #fff;
}
.pc_top_select {
  margin-top: 400px;
  background-color: #fff;
  padding: 20px 30px;
  border-radius: 20px;
  display: flex;
  justify-content: center; // 水平居中
  align-items: center; // 垂直居中
  .bat {
    background-color: #009946;
    border-radius: 5px;
    padding: 5px;
  }
}

/* 下拉框边框为绿色 */
::v-deep .el-select .el-input__inner {
  border-color: #009946 !important;
}

/* 下拉框聚焦时边框为绿色 */
::v-deep .el-select .el-input.is-focus .el-input__inner,
::v-deep .el-select .el-input__inner:focus {
  border-color: #009946 !important;
  box-shadow: 0 0 0 2px rgba(0, 153, 70, 0.1);
}

/* 下拉箭头为绿色 */
::v-deep .el-select .el-input__suffix .el-select__caret {
  color: #009946 !important;
  fill: #009946 !important;
}

/* Search按钮为绿色 */
::v-deep .el-button--primary {
  background-color: #009946 !important;
  border-color: #009946 !important;
}
::v-deep .el-button--primary:hover,
::v-deep .el-button--primary:focus {
  background-color: #00b85a !important;
  border-color: #00b85a !important;
}

/* 去除 el-form-item 的下边距 */
::v-deep .el-form-item {
  margin-bottom: 0 !important;
}
</style>
