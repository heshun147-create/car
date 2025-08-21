<template>
  <!-- <no-ssr> -->
  <div class="global">
    <Header />
    <!-- <div class="app-container">
      <div class="app-cont"> -->
    <div class="languageImgbox">
      <div class="languageImg">
        <img
          src="@/assets/home/language.png"
          alt=""
        >
      </div>
      <div id="google_translate_element"></div>
    </div>
    <Nuxt />
    <login :sactive="sactive" />

    <!-- </div>
    </div> -->
    <Footer />
    <BackTop />

  </div>
  <!-- </no-ssr> -->
</template>

<script>
import Cookies from '@/utils/cookie'
import login from '@/components/login/loginSign'
export default {
  data () {
    return {}
  },
  components: { login },
  computed: {
    sactive () {
      return this.$store.state.loginInfo.sactive
    },
  },
  // 设置head信息
  head () {
    return {
      title: "mecclecar",
      meta: [
        { hid: 'keywords', name: 'mecclecar', content: "car export, electric vehicles, hybrid vehicles, petrol vehicles, global car shipping, Volkswagen, Geely, BYD, Li Car, car dealership, international car export, buy cars online, export cars worldwide, electric car export, hybrid car export, petrol car export, car export services, worldwide car shipping, vehicle export, international car sales, best car export service, global vehicle transport, overseas car dealership, buy electric car online, buy hybrid car online, buy petrol car online, Meccecar car export, vehicle export companies, car export to [your countries], top car brands export" },
        { hid: 'description', name: 'mecclecar', content: "car export, electric vehicles, hybrid vehicles, petrol vehicles, global car shipping, Volkswagen, Geely, BYD, Li Car, car dealership, international car export, buy cars online, export cars worldwide, electric car export, hybrid car export, petrol car export, car export services, worldwide car shipping, vehicle export, international car sales, best car export service, global vehicle transport, overseas car dealership, buy electric car online, buy hybrid car online, buy petrol car online, Meccecar car export, vehicle export companies, car export to [your countries], top car brands export" }
      ]
    }
  },
  mounted () {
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
    toggleTranslate () {
      // 获取谷歌翻译的下拉菜单元素
      const selectElement = document.querySelector('.goog-te-combo');
      if (selectElement) {
        debugger
        // 模拟下拉菜单的点击事件，以显示语言选择菜单
        selectElement.click();
      }
    }
  }
}
</script>
<style lang="scss" >
.app-container {
  width: 1200px;
  background: #fff;
  margin: 1px auto 0;
  @media screen and (max-width: 1200px) {
    width: 100%;
    min-width: 1200;
    // padding: 0 14px;
  }
  .app-cont {
    width: 100%;
    min-height: calc(100vh - 65px - 80px - 15px);
    display: flex;
    justify-content: center;
    background: rgba(255, 255, 255, 1);
    box-shadow: 0 3px 3px rgba(0, 0, 0, 0.03);
    border-radius: 5px;
  }
}
.mt15 {
  margin-top: 15px;
}
.mt15new {
  line-height: 30px;
}
.f16 {
  font-size: 16px;
}
.cp {
  cursor: pointer;
}
#google_translate_element {
  img {
    display: none;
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
.goog-te-gadget {
  display: inline-block;
  // position: fixed;
  z-index: 222;
  right: 50px;
  top: 17px;
}
.goog-te-gadget-simple {
  background-color: transparent !important;
  /* border-left: 1px solid #D5D5D5; */
  /* border-top: 1px solid #9B9B9B; */
  /* border-bottom: 1px solid #E8E8E8; */
  /* border-right: 1px solid #D5D5D5; */
  border: none !important;
  font-size: 14px;
  display: inline-block;
  padding-top: 1px;
  padding-bottom: 2px;
  cursor: pointer;
}
.VIpgJd-ZVi9od-xl07Ob-lTBxed {
  color: #fff !important;
}
.VIpgJd-ZVi9od-xl07Ob-lTBxed span:nth-of-type(2) {
  /* 在这里添加你想要的样式 */
  display: none;
}
.VIpgJd-ZVi9od-xl07Ob-lTBxed span:nth-of-type(3) {
  /* 在这里添加你想要的样式 */
  display: none;
}
// .goog-te-gadget-icon {
//   display: none;
// }
// #custom-translate-button {
//   background-color: #007bff;
//   color: white;
//   padding: 10px 20px;
//   border: none;
//   border-radius: 5px;
//   cursor: pointer;

//   &:hover {
//     background-color: #0056b3;
//   }
// }
// /* 修改下拉菜单的背景颜色 */
// .goog-te-combo {
//   background-color: #f8f9fa;
//   color: #212529;
//   border: 1px solid #ced4da;
//   padding: 0.375rem 0.75rem;
//   border-radius: 0.25rem;
// }

// /* 修改下拉菜单选项的背景颜色和文字颜色 */
// .goog-te-combo option {
//   background-color: #fff;
//   color: #212529;
// }
// #google_translate_element {
//   display: inline-block;
//   margin: 10px;
// }
// /* 修改提示框的背景颜色和文字颜色 */
// .goog-tooltip {
//   background-color: #343a40;
//   color: #fff;
//   border: none;
//   border-radius: 0.25rem;
//   padding: 0.5rem;*/
// }

// /* 修改提示框箭头的颜色 */
// .goog-tooltip-arrow {
//   border-top-color: #343a40;
// }
.languageImg {
  // display: inline-block;
  // position: fixed;
  // z-index: 222;
  // right: 110px;
  // top: 22px;
  width: 20px;
  height: 20px;
}
</style>
