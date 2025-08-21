<template>
  <div class="con-big">
    <!-- <div
      style="height: 30px;width: 30px;background-color:blue;"
      @click="dianji"
    >122</div> -->
    <div class="home-center globalBox">
      <!-- 第一部分 -->
      <div
        class="con-swiper"
        style="margin-bottom: 40px; padding-top: 30px;"
      >
        <el-col>
          <el-carousel
            :interval="10000"
            :height="bannerHeight + 'px'"
            arrow="always"
            ref="carousel"
            indicator-position="none"
          >
            <el-carousel-item
              v-for="(item, index) in con_img"
              :key="index+'o'"
            >
              <img
                :src="item.ad_img"
                alt
                style="cursor: pointer;"
                @click="toGolink(item.ad_link)"
              />
            </el-carousel-item>
          </el-carousel>
        </el-col>
      </div>
      <div
        class=""
        @click="todiscount"
        v-show="contData.kuozhan.img"
      >
        <div style="cursor: pointer;"><img
            :src="contData.kuozhan.img"
            alt=""
            style="width: 100%;border-radius: 20px 20px 0 0;"
          ></div>
      </div>

      <!-- //新增 -->
      <div
        class="newzeng"
        @click="toabout"
        style="justify-content: space-between;border-radius:0 0 20px 20px;"
        v-show="contData.kuozhan.img"
      >
        <div style="display:flex;align-items: baseline;">
          <div><img
              src="/img/index/zuanshi.png"
              alt=""
              style="width: 16px;"
            ></div>
          <div style="font-size:13px;font-weight:bold;">About Meccle | User Security | Earn Meccle Shares</div>
        </div>

        <div style="font-size:13px;">See more ></div>
      </div>

      <!-- 2-4or 9-15部分 -->
      <div
        style="margin-bottom: 20px; margin-top:20px;"
        v-if="contData.oversea_goods"
      >
        <div class="five_box">
          <fiveIndex
            :dataObj="contData.oversea_goods.list[0]"
            :type="1"
            @addTOcatr="addTOcatr"
          />
          <fiveIndex
            :dataObj="contData.oversea_goods.list[1]"
            :type="0"
            @addTOcatr="addTOcatr"
          />
        </div>
      </div>
      <!-- Shop by category -->
      <div
        style="margin-bottom: 20px;background: #fff;border-radius:20px;padding:0 15px;"
        v-if="contData.shop_category"
      >
        <!-- <shopswiper
          :bestList="contData.shop_category.list.slice(0,contData.shop_category.list.length-1)"
          :tips="contData.shop_category.title"
        ></shopswiper> -->
      </div>
      <!-- //图片 -->
      <div style="margin:20px 0;">
        <div class="app-tobox">
          <!-- <div class="app-tips">{{contData.meccle_gifts.title}}</div> -->
        </div>
        <div
          style="position: relative;cursor: pointer;"
          @click="tosharemeccle"
        ><img
            :src="contData.meccle_gifts.list.img_pc"
            alt=""
            style="cursor: pointer;border-radius: 20px;"
          ></div>
        <!-- <div
          style="position: relative;cursor: pointer;"
          v-else
        ><img
            src="/img/about/cougif2.png"
            alt=""
          >
          <div style="position: absolute;
    text-align: center;
    top: 15px;
    left: 400px;">
            <div style="font-weight: bold; color: #FFB200;margin-bottom: 3px;">$ {{ contData.meccle_gifts.list.jian }}
              OFF</div>
 
            <div
              v-show="contData.meccle_gifts.list.type=='date'"
              style="color: #003D1C;font-weight: bold;font-size: 14px;"
            >Exp in
              <span
                style="color: #fff;background-color: #003D1C;display: inline-block;height: 20px;line-height: 20px;padding: 0 3px;"
              >{{ contData.meccle_gifts.list.end_time }}</span>
            </div>
          </div>
        </div> -->
      </div>

      <div
        style="margin-bottom: 22px;"
        v-if="contData.weihuo"
      >
        <img
          :src="contData.weihuo.list.img_url"
          alt=""
          style="cursor: pointer;"
          @click="togrop(contData.weihuo.list)"
        >
      </div>
      <!-- Applies to everything on Meccle! -->
      <div
        style="margin-bottom: 40px;background: #fff;border-radius:20px;padding: 15px;"
        v-if="contData.special_offer.list.length>0"
      >
        <div>
          <div class="app-tobox">
            <div><img
                style="width: 400px;"
                :src="contData.special_offer.img"
                alt=""
              ></div>
            <div
              class="app-tips2"
              v-show="contData.special_offer.img"
              @click="teshu"
            >More</div>
          </div>
          <div>
            <div
              class="app-tips"
              style="font-size: 12px;margin-top: 0px;color: #333;font-weight: bold;margin-left:10px"
            >{{contData.special_offer.title}}</div>
          </div>
        </div>
        <div class="six_box">
          <div
            class="four_item"
            v-for="(item,k) in contData.special_offer.list"
            :key="k+'Q'"
            @click="toDetail(item.goods_id)"
          >
            <div
              class="four_item_pro"
              style="position: relative;"
            ><img
                :src="item.goods_img"
                alt=""
                class="hover1"
              ><img
                src="/img/about/free.png"
                v-show="item.is_free_ship==1"
                alt=""
                style="position: absolute;width: 80px;height: 80px;right: 0;"
              >
              <img
                v-show="item.is_meccle_go==1"
                src="/img/index/Frame2.png"
                alt=""
                style="position: absolute;width: 100px;left: -3px;height: 23px;bottom: 0px;"
              >
              <div
                v-show="item.discount_rate"
                style="position: absolute;left:4px;top:4px;width: 44px;
    height: 20px;
   "
              >
                <img
                  src="/img/order/zekou2.png"
                  alt=""
                  style="height: 20px;width: 44px;vertical-align: middle;"
                >
                <span style="position: absolute;
                                    left: 10px;
                                    font-size: 14px;
                                    color: #fff;
                                    font-weight: bold;
                                    width: 33px;
                                    line-height: 21px;
                                    text-align: center;">
                  {{item.discount_rate}}%</span>
              </div>
            </div>
            <div>
              <div
                style="text-align: left;margin-top: 3px;"
                v-show="item.is_oversea==1"
              ><img
                  :src="item.shipping_da"
                  alt=""
                  style="height: 24px;
    width: 205px;
    position: absolute;
    top: 190px;
    left: -31px;"
                ></div>
            </div>
            <div
              class="bitm"
              style="margin-top: 3px;"
            ><img
                :src="item.icon"
                v-show="item.icon"
                alt=""
                style="height: 21.6px;
    display: inline-block;
    width: 70px;
    vertical-align: top;margin-right: 3px;"
              >{{ item.goods_name }}</div>
            <div
              class="four_item_rate"
              style="display: flex;align-items: center;"
              v-if="item.score"
            >
              <el-rate
                v-model="item.score"
                disabled
                disabled-void-color="#ccc"
                :colors="['#333','#333','#333']"
              ></el-rate>
              <div style="font-size: 14px;color:#737373;">{{ item.score_total }}</div>
            </div>
            <div
              class="four_item_price"
              style="display: flex;justify-content: space-between;align-items: center;"
              v-show="item.shop_price"
            >
              <div style="display: flex;align-items: center;">
                <div><span style="font-size:14px;">{{ item.crny_symbol }}</span> <span
                    style="font-size:18px;font-weight:bold;margin-right:3px;margin-right:5px;margin-left:-4px;"
                  >{{item.shop_price}}</span>
                  <span
                    style="font-size: 12px;color: red;line-height: 16px;"
                    v-if="item.is_oversea==1&&item.sku_min_stock<=9&&item.sku_min_stock>0"
                  >Only {{item.sku_min_stock}} left!</span>
                  <span
                    v-else
                    style="font-size: 12px;color: #737373;line-height: 16px;"
                  >{{ item.sales_num }} sold</span>

                </div>
              </div>
              <div
                style="position: relative;"
                v-show="item.hasSku==0?item.goods_number==0?false:true:true"
                @click.stop="addTOcatr(item.hasSku,item.goods_id,item.suppliers_id,'f21')"
              ><img
                  src="/img/index/gocart.png"
                  alt=""
                  style="width: 30px;height: 24px;position: relative;"
                >
                <div
                  class="jiaobiao"
                  v-show="item.cart_num>0"
                >{{ item.cart_num }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- best deals -->
      <div
        style="margin-bottom: 40px;background: #fff;border-radius:20px;padding:0 15px;"
        v-if="contData.premier.list.length>0"
      >
        <div class="app-tobox">
          <div class="app-tips">{{contData.premier.title}}</div>
          <div
            class="app-tips2"
            @click="funis_Premier"
            v-show="contData.premier.title"
          >More</div>
        </div>
        <div class="six_box">
          <div
            class="four_item"
            v-for="(item,k) in contData.premier.list"
            :key="k+'Q'"
            @click="toDetail(item.goods_id)"
          >
            <div
              class="four_item_pro"
              style="position: relative;"
            ><img
                :src="item.goods_img"
                alt=""
                class="hover1"
              ><img
                src="/img/about/free.png"
                v-show="item.is_free_ship==1"
                alt=""
                style="position: absolute;width: 80px;height: 80px;right: 0;"
              >
              <img
                v-show="item.is_meccle_go==1"
                src="/img/index/Frame2.png"
                alt=""
                style="position: absolute;width: 100px;left: -3px;height: 23px;bottom: 0px;"
              >
              <div
                v-show="item.discount_rate"
                style="position: absolute;left:4px;top:4px;width: 44px;
    height: 20px;
   "
              >
                <img
                  src="/img/order/zekou2.png"
                  alt=""
                  style="height: 20px;width: 44px;vertical-align: middle;"
                >
                <span style="position: absolute;
                                    left: 10px;
                                    font-size: 14px;
                                    color: #fff;
                                    font-weight: bold;
                                    width: 33px;
                                    line-height: 21px;
                                    text-align: center;">
                  {{item.discount_rate}}%</span>
              </div>
            </div>
            <div>
              <div
                style="text-align: left;margin-top: 3px;"
                v-show="item.is_oversea==1"
              ><img
                  :src="item.shipping_da"
                  alt=""
                  style="height: 24px;
    width: 205px;
    position: absolute;
    top: 190px;
    left: -31px;"
                ></div>
            </div>
            <div
              class="bitm"
              style="margin-top: 3px;"
            ><img
                :src="item.icon"
                v-show="item.icon"
                alt=""
                style="height: 21.6px;
    display: inline-block;
    width: 70px;
    vertical-align: top;margin-right: 3px;"
              >{{ item.goods_name }}</div>
            <div
              class="four_item_rate"
              style="display: flex;align-items: center;"
              v-if="item.score"
            >
              <el-rate
                v-model="item.score"
                disabled
                disabled-void-color="#ccc"
                :colors="['#333','#333','#333']"
              ></el-rate>
              <div style="font-size: 14px;color:#737373;">{{ item.score_total }}</div>
            </div>
            <div
              class="four_item_price"
              style="display: flex;justify-content: space-between;align-items: center;"
              v-show="item.shop_price"
            >
              <div style="display: flex;align-items: center;">
                <div><span style="font-size:14px;">{{ item.crny_symbol }}</span> <span
                    style="font-size:18px;font-weight:bold;margin-right:3px;margin-right:5px;margin-left:-4px;"
                  >{{item.shop_price}}</span>
                  <span
                    style="font-size: 12px;color: red;line-height: 16px;"
                    v-if="item.is_oversea==1&&item.sku_min_stock<=9&&item.sku_min_stock>0"
                  >Only {{item.sku_min_stock}} left!</span>
                  <span
                    v-else
                    style="font-size: 12px;color: #737373;line-height: 16px;"
                  >{{ item.sales_num }} sold</span>

                </div>
              </div>
              <div
                style="position: relative;"
                v-show="item.hasSku==0?item.goods_number==0?false:true:true"
                @click.stop="addTOcatr(item.hasSku,item.goods_id,item.suppliers_id,'f21')"
              ><img
                  src="/img/index/gocart.png"
                  alt=""
                  style="width: 30px;height: 24px;position: relative;"
                >
                <div
                  class="jiaobiao"
                  v-show="item.cart_num>0"
                >{{ item.cart_num }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 工厂部分 -->
      <div
        class="fact-box zidingbj"
        style="margin:0px 0 40px 0"
        :style="{ '--percent':contData.factory_goods.bg_color }"
        v-if="contData.factory_goods"
      >
        <div><img
            :src="contData.factory_goods.img"
            alt=""
            @click="tofactorZone"
            style="margin-bottom: -3px;cursor: pointer;"
          ></div>
        <div style="background-color: #fff;border-radius:10px;">

          <div
            class="four_box"
            style="padding:10px 13px;"
          >
            <div
              class="four_item"
              v-for="(item,k) in contData.premier.list"
              :key="k+'Q'"
              @click="toDetail(item.goods_id)"
            >
              <div
                class="four_item_pro"
                style="position: relative;"
              ><img
                  :src="item.goods_img"
                  alt=""
                  class="hover1"
                ><img
                  src="/img/about/free.png"
                  v-show="item.is_free_ship==1"
                  alt=""
                  style="position: absolute;width: 80px;height: 80px;right: 0;"
                >
                <img
                  v-show="item.is_meccle_go==1"
                  src="/img/index/Frame2.png"
                  alt=""
                  style="position: absolute;width: 100px;left: -3px;height: 23px;bottom: 0px;"
                >
                <div
                  v-show="item.discount_rate"
                  style="position: absolute;left:4px;top:4px;width: 44px;
    height: 20px;
   "
                >
                  <img
                    src="/img/order/zekou2.png"
                    alt=""
                    style="height: 20px;width: 44px;vertical-align: middle;"
                  >
                  <span style="position: absolute;
                                    left: 10px;
                                    font-size: 14px;
                                    color: #fff;
                                    font-weight: bold;
                                    width: 33px;
                                    line-height: 21px;
                                    text-align: center;">
                    {{item.discount_rate}}%</span>
                </div>
              </div>
              <div>
                <div
                  style="text-align: left;margin-top: 3px;"
                  v-show="item.is_oversea==1"
                ><img
                    :src="item.shipping_da"
                    alt=""
                    style="height: 24px;
    width: 205px;
    position: absolute;
    top: 190px;
    left: -31px;"
                  ></div>
              </div>
              <div
                class="bitm"
                style="margin-top: 3px;"
              ><img
                  :src="item.icon"
                  v-show="item.icon"
                  alt=""
                  style="height: 21.6px;
    display: inline-block;
    width: 70px;
    vertical-align: top;margin-right: 3px;"
                >{{ item.goods_name }}</div>
              <div
                class="four_item_rate"
                style="display: flex;align-items: center;"
                v-if="item.score"
              >
                <el-rate
                  v-model="item.score"
                  disabled
                  disabled-void-color="#ccc"
                  :colors="['#333','#333','#333']"
                ></el-rate>
                <div style="font-size: 14px;color:#737373;">{{ item.score_total }}</div>
              </div>
              <div
                class="four_item_price"
                style="display: flex;justify-content: space-between;align-items: center;"
                v-show="item.shop_price"
              >
                <div style="display: flex;align-items: center;">
                  <div><span style="font-size:14px;">{{ item.crny_symbol }}</span> <span
                      style="font-size:18px;font-weight:bold;margin-right:3px;margin-right:5px;margin-left:-4px;"
                    >{{item.shop_price}}</span>
                    <span
                      style="font-size: 12px;color: red;line-height: 16px;"
                      v-if="item.is_oversea==1&&item.sku_min_stock<=9&&item.sku_min_stock>0"
                    >Only {{item.sku_min_stock}} left!</span>
                    <span
                      v-else
                      style="font-size: 12px;color: #737373;line-height: 16px;"
                    >{{ item.sales_num }} sold</span>

                  </div>
                </div>
                <div
                  style="position: relative;"
                  v-show="item.hasSku==0?item.goods_number==0?false:true:true"
                  @click.stop="addTOcatr(item.hasSku,item.goods_id,item.suppliers_id,'f21')"
                ><img
                    src="/img/index/gocart.png"
                    alt=""
                    style="width: 30px;height: 24px;position: relative;"
                  >
                  <div
                    class="jiaobiao"
                    v-show="item.cart_num>0"
                  >{{ item.cart_num }}</div>
                </div>
              </div>
            </div>
          </div>
          <div
            class="fact_bot"
            style="padding:10px 18px;"
          >
            <div style="display: flex;
    align-items: center;">
              <div
                class="ziidng"
                v-show="contData.factory_goods.title_one"
                style="font-size:20px;color:#1986EA;font-weight: bold;cursor: pointer;"
                :style="{ '--percent':contData.factory_goods.title_one_color }"
                @click="toFactoryMember"
              >{{contData.factory_goods.title_one}}</div>
              <div
                class=""
                style="font-size:14px;color:#5A5958;text-decoration: line-through;margin-left:6px;"
                v-show="contData.factory_goods.title_two"
              >{{contData.factory_goods.title_two}}</div>
            </div>

            <div
              class=""
              style="padding:0 80px;
height: 40px;
background: #F2F2F2;
border-radius: 90px 90px 90px 90px;
opacity: 1;
color: #003D1C;
border: 1px solid #009946;text-align:center;line-height:40px;cursor: pointer;"
              @click="tofactorZone"
            >{{contData.factory_goods.title_vip}}</div>
          </div>
        </div>
      </div>

      <!-- 第六部分 -->
      <!-- Buy directly from factories -->
      <div
        style="margin-bottom: 40px;background: #fff;border-radius:20px;padding: 15px;"
        v-if="contData.factory_category"
      >
        <div class="app-tobox">
          <div class="app-tips">{{contData.factory_category.title}}</div>
          <div
            class="app-tips2"
            @click="tofactorZone"
            v-show="contData.factory_category.title"
          >More</div>
        </div>
        <div class="four_box">
          <div
            class="four_item"
            v-for="(item,k) in contData.premier.list"
            :key="k+'Q'"
            @click="toDetail(item.goods_id)"
          >
            <div
              class="four_item_pro"
              style="position: relative;"
            ><img
                :src="item.goods_img"
                alt=""
                class="hover1"
              ><img
                src="/img/about/free.png"
                v-show="item.is_free_ship==1"
                alt=""
                style="position: absolute;width: 80px;height: 80px;right: 0;"
              >
              <img
                v-show="item.is_meccle_go==1"
                src="/img/index/Frame2.png"
                alt=""
                style="position: absolute;width: 100px;left: -3px;height: 23px;bottom: 0px;"
              >
              <div
                v-show="item.discount_rate"
                style="position: absolute;left:4px;top:4px;width: 44px;
    height: 20px;
   "
              >
                <img
                  src="/img/order/zekou2.png"
                  alt=""
                  style="height: 20px;width: 44px;vertical-align: middle;"
                >
                <span style="position: absolute;
                                    left: 10px;
                                    font-size: 14px;
                                    color: #fff;
                                    font-weight: bold;
                                    width: 33px;
                                    line-height: 21px;
                                    text-align: center;">
                  {{item.discount_rate}}%</span>
              </div>
            </div>
            <div>
              <div
                style="text-align: left;margin-top: 3px;"
                v-show="item.is_oversea==1"
              ><img
                  :src="item.shipping_da"
                  alt=""
                  style="height: 24px;
    width: 205px;
    position: absolute;
    top: 190px;
    left: -31px;"
                ></div>
            </div>
            <div
              class="bitm"
              style="margin-top: 3px;"
            ><img
                :src="item.icon"
                v-show="item.icon"
                alt=""
                style="height: 21.6px;
    display: inline-block;
    width: 70px;
    vertical-align: top;margin-right: 3px;"
              >{{ item.goods_name }}</div>
            <div
              class="four_item_rate"
              style="display: flex;align-items: center;"
              v-if="item.score"
            ><el-rate
                v-model="item.score"
                disabled
                disabled-void-color="#ccc"
                :colors="['#333','#333','#333']"
              ></el-rate>
              <div style="font-size: 14px;color:#737373;">{{ item.score_total }}</div>
            </div>
            <div
              class="four_item_price"
              style="display: flex;justify-content: space-between;align-items: center;"
              v-show="item.shop_price"
            >
              <div style="display: flex;align-items: center;">
                <div><span style="font-size:14px;">{{ item.crny_symbol }}</span> <span
                    style="font-size:18px;font-weight:bold;margin-right:3px;margin-right:5px;margin-left:-4px;"
                  >{{item.shop_price}}</span>
                  <span
                    style="font-size: 12px;color: red;line-height: 16px;"
                    v-if="item.is_oversea==1&&item.sku_min_stock<=9&&item.sku_min_stock>0"
                  >Only {{item.sku_min_stock}} left!</span>
                  <span
                    v-else
                    style="font-size: 12px;color: #737373;line-height: 16px;"
                  >{{ item.sales_num }} sold</span>

                </div>
              </div>
              <div
                style="position: relative;"
                v-show="item.hasSku==0?item.goods_number==0?false:true:true"
                @click.stop="addTOcatr(item.hasSku,item.goods_id,item.suppliers_id,'f21')"
              ><img
                  src="/img/index/gocart.png"
                  alt=""
                  style="width: 30px;height: 24px;position: relative;"
                >
                <div
                  class="jiaobiao"
                  v-show="item.cart_num>0"
                >{{ item.cart_num }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 第7部分 -->
      <div
        style="margin-bottom: 40px;background: #fff;border-radius:20px;padding:0 15px;"
        v-if="contData.similar_goods"
      >
        <div class="app-tobox">
          <div class="app-tips">{{contData.similar_goods.title}}</div>
          <!-- <div class="app-tips2">More</div> -->
        </div>
        <div class="six_box">
          <div
            class="four_item"
            v-for="(item,k) in contData.premier.list"
            :key="k+'Q'"
            @click="toDetail(item.goods_id)"
          >
            <div
              class="four_item_pro"
              style="position: relative;"
            ><img
                :src="item.goods_img"
                alt=""
                class="hover1"
              ><img
                src="/img/about/free.png"
                v-show="item.is_free_ship==1"
                alt=""
                style="position: absolute;width: 80px;height: 80px;right: 0;"
              >
              <img
                v-show="item.is_meccle_go==1"
                src="/img/index/Frame2.png"
                alt=""
                style="position: absolute;width: 100px;left: -3px;height: 23px;bottom: 0px;"
              >
              <div
                v-show="item.discount_rate"
                style="position: absolute;left:4px;top:4px;width: 44px;
    height: 20px;
   "
              >
                <img
                  src="/img/order/zekou2.png"
                  alt=""
                  style="height: 20px;width: 44px;vertical-align: middle;"
                >
                <span style="position: absolute;
                                    left: 10px;
                                    font-size: 14px;
                                    color: #fff;
                                    font-weight: bold;
                                    width: 33px;
                                    line-height: 21px;
                                    text-align: center;">
                  {{item.discount_rate}}%</span>
              </div>
            </div>
            <div>
              <div
                style="text-align: left;margin-top: 3px;"
                v-show="item.is_oversea==1"
              ><img
                  :src="item.shipping_da"
                  alt=""
                  style="height: 24px;
    width: 205px;
    position: absolute;
    top: 190px;
    left: -31px;"
                ></div>
            </div>
            <div
              class="bitm"
              style="margin-top: 3px;"
            ><img
                :src="item.icon"
                v-show="item.icon"
                alt=""
                style="height: 21.6px;
    display: inline-block;
    width: 70px;
    vertical-align: top;margin-right: 3px;"
              >{{ item.goods_name }}</div>
            <div
              class="four_item_rate"
              style="display: flex;align-items: center;"
              v-if="item.score"
            >
              <el-rate
                v-model="item.score"
                disabled
                disabled-void-color="#ccc"
                :colors="['#333','#333','#333']"
              ></el-rate>
              <div style="font-size: 14px;color:#737373;">{{ item.score_total }}</div>
            </div>
            <div
              class="four_item_price"
              style="display: flex;justify-content: space-between;align-items: center;"
              v-show="item.shop_price"
            >
              <div style="display: flex;align-items: center;">
                <div><span style="font-size:14px;">{{ item.crny_symbol }}</span> <span
                    style="font-size:18px;font-weight:bold;margin-right:3px;margin-right:5px;margin-left:-4px;"
                  >{{item.shop_price}}</span>
                  <span
                    style="font-size: 12px;color: red;line-height: 16px;"
                    v-if="item.is_oversea==1&&item.sku_min_stock<=9&&item.sku_min_stock>0"
                  >Only {{item.sku_min_stock}} left!</span>
                  <span
                    v-else
                    style="font-size: 12px;color: #737373;line-height: 16px;"
                  >{{ item.sales_num }} sold</span>

                </div>
              </div>
              <div
                style="position: relative;"
                v-show="item.hasSku==0?item.goods_number==0?false:true:true"
                @click.stop="addTOcatr(item.hasSku,item.goods_id,item.suppliers_id,'f21')"
              ><img
                  src="/img/index/gocart.png"
                  alt=""
                  style="width: 30px;height: 24px;position: relative;"
                >
                <div
                  class="jiaobiao"
                  v-show="item.cart_num>0"
                >{{ item.cart_num }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 第8部分 -->
      <div
        style="margin-bottom: 40px;background: #fff;border-radius:20px;padding: 15px;"
        v-if="contData.best_goods"
      >
        <div class="app-tobox">
          <div class="app-tips">{{contData.best_goods.title}}</div>
          <div
            class="app-tips2"
            @click="tosort"
            v-show="contData.best_goods.title"
          >More</div>
        </div>
        <!-- <bestswiper :bestList="contData.best_goods.list"></bestswiper> -->
      </div>
      <!-- 第9部分 -->
      <div
        style="margin-bottom: 40px;background: #fff;border-radius:20px;padding:0 15px;"
        v-if="contData.products_week"
      >
        <div class="app-tobox">
          <div class="app-tips">{{contData.products_week.title}}</div>
          <!-- <div class="app-tips2">More</div> -->
        </div>
        <div class="eight_box">
          <div
            class="four_item_maek"
            v-for="(item,k) in contData.products_week.list"
            :key="k+'L'"
            @click="toDetail(item.goods_id)"
          >
            <div><img
                :src="item.goods_img"
                alt=""
                class="hover1"
              ></div>
            <div class="four_item_name">{{item.goods_name}}</div>
            <div class="four_item_price">{{item.crny_symbol }}{{item.shop_price}}</div>
          </div>
        </div>
      </div>
      <!-- 、Fast Delivery Premium Home Collection、 -->
      <div
        style="margin-bottom: 40px;background: #fff;border-radius:20px;padding:0 15px;"
        v-if="contData.fast_deliver.list.length>0"
      >
        <div class="app-tobox">
          <div class="app-tips">{{contData.fast_deliver.title}}</div>
          <div
            class="app-tips2"
            @click="fast_technology"
            v-show="contData.fast_deliver.title"
          >More</div>
        </div>
        <div class="six_box">
          <div
            class="four_item"
            v-for="(item,k) in contData.fast_deliver.list"
            :key="k+'Q'"
            @click="toDetail(item.goods_id)"
          >
            <div
              class="four_item_pro"
              style="position: relative;"
            ><img
                :src="item.goods_img"
                alt=""
                class="hover1"
              ><img
                src="/img/about/free.png"
                v-show="item.is_free_ship==1"
                alt=""
                style="position: absolute;width: 80px;height: 80px;right: 0;"
              >
              <img
                v-show="item.is_meccle_go==1"
                src="/img/index/Frame2.png"
                alt=""
                style="position: absolute;width: 100px;left: -3px;height: 23px;bottom: 0px;"
              >
              <div
                v-show="item.discount_rate"
                style="position: absolute;left:4px;top:4px;width: 44px;
    height: 20px;
   "
              >
                <img
                  src="/img/order/zekou2.png"
                  alt=""
                  style="height: 20px;width: 44px;vertical-align: middle;"
                >
                <span style="position: absolute;
                                    left: 10px;
                                    font-size: 14px;
                                    color: #fff;
                                    font-weight: bold;
                                    width: 33px;
                                    line-height: 21px;
                                    text-align: center;">
                  {{item.discount_rate}}%</span>
              </div>
            </div>
            <div>
              <div
                style="text-align: left;margin-top: 3px;"
                v-show="item.is_oversea==1"
              ><img
                  :src="item.shipping_da"
                  alt=""
                  style="height: 24px;
    width: 205px;
    position: absolute;
    top: 190px;
    left: -31px;"
                ></div>
            </div>
            <div
              class="bitm"
              style="margin-top: 3px;"
            ><img
                :src="item.icon"
                v-show="item.icon"
                alt=""
                style="height: 21.6px;
    display: inline-block;
    width: 70px;
    vertical-align: top;margin-right: 3px;"
              >{{ item.goods_name }}</div>
            <div
              class="four_item_rate"
              style="display: flex;align-items: center;"
              v-if="item.score"
            >
              <el-rate
                v-model="item.score"
                disabled
                disabled-void-color="#ccc"
                :colors="['#333','#333','#333']"
              ></el-rate>
              <div style="font-size: 14px;color:#737373;">{{ item.score_total }}</div>
            </div>
            <div
              class="four_item_price"
              style="display: flex;justify-content: space-between;align-items: center;"
              v-show="item.shop_price"
            >
              <div style="display: flex;align-items: center;">
                <div><span style="font-size:14px;">{{ item.crny_symbol }}</span> <span
                    style="font-size:18px;font-weight:bold;margin-right:3px;margin-right:5px;margin-left:-4px;"
                  >{{item.shop_price}}</span>
                  <span
                    style="font-size: 12px;color: red;line-height: 16px;"
                    v-if="item.is_oversea==1&&item.sku_min_stock<=9&&item.sku_min_stock>0"
                  >Only {{item.sku_min_stock}} left!</span>
                  <span
                    v-else
                    style="font-size: 12px;color: #737373;line-height: 16px;"
                  >{{ item.sales_num }} sold</span>

                </div>
              </div>
              <div
                style="position: relative;"
                v-show="item.hasSku==0?item.goods_number==0?false:true:true"
                @click.stop="addTOcatr(item.hasSku,item.goods_id,item.suppliers_id,'f21')"
              ><img
                  src="/img/index/gocart.png"
                  alt=""
                  style="width: 30px;height: 24px;position: relative;"
                >
                <div
                  class="jiaobiao"
                  v-show="item.cart_num>0"
                >{{ item.cart_num }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 、科技板块、 -->
      <div
        style="margin-bottom: 40px;background: #fff;border-radius:20px;padding:0 15px;"
        v-if="contData.tech_gadgets_zone.list.length>0"
      >
        <div class="app-tobox">
          <div class="app-tips">{{contData.tech_gadgets_zone.title}}</div>
          <div
            class="app-tips2"
            @click="funis_technology"
            v-show="contData.tech_gadgets_zone.title"
          >More</div>
        </div>
        <div class="six_box">
          <div
            class="four_item"
            v-for="(item,k) in contData.premier.list"
            :key="k+'Q'"
            @click="toDetail(item.goods_id)"
          >
            <div
              class="four_item_pro"
              style="position: relative;"
            ><img
                :src="item.goods_img"
                alt=""
                class="hover1"
              ><img
                src="/img/about/free.png"
                v-show="item.is_free_ship==1"
                alt=""
                style="position: absolute;width: 80px;height: 80px;right: 0;"
              >
              <img
                v-show="item.is_meccle_go==1"
                src="/img/index/Frame2.png"
                alt=""
                style="position: absolute;width: 100px;left: -3px;height: 23px;bottom: 0px;"
              >
              <div
                v-show="item.discount_rate"
                style="position: absolute;left:4px;top:4px;width: 44px;
    height: 20px;
   "
              >
                <img
                  src="/img/order/zekou2.png"
                  alt=""
                  style="height: 20px;width: 44px;vertical-align: middle;"
                >
                <span style="position: absolute;
                                    left: 10px;
                                    font-size: 14px;
                                    color: #fff;
                                    font-weight: bold;
                                    width: 33px;
                                    line-height: 21px;
                                    text-align: center;">
                  {{item.discount_rate}}%</span>
              </div>
            </div>
            <div>
              <div
                style="text-align: left;margin-top: 3px;"
                v-show="item.is_oversea==1"
              ><img
                  :src="item.shipping_da"
                  alt=""
                  style="height: 24px;
    width: 205px;
    position: absolute;
    top: 190px;
    left: -31px;"
                ></div>
            </div>
            <div
              class="bitm"
              style="margin-top: 3px;"
            ><img
                :src="item.icon"
                v-show="item.icon"
                alt=""
                style="height: 21.6px;
    display: inline-block;
    width: 70px;
    vertical-align: top;margin-right: 3px;"
              >{{ item.goods_name }}</div>
            <div
              class="four_item_rate"
              style="display: flex;align-items: center;"
              v-if="item.score"
            > <el-rate
                v-model="item.score"
                disabled
                disabled-void-color="#ccc"
                :colors="['#333','#333','#333']"
              ></el-rate>
              <div style="font-size: 14px;color:#737373;">{{ item.score_total }}</div>
            </div>
            <div
              class="four_item_price"
              style="display: flex;justify-content: space-between;align-items: center;"
              v-show="item.shop_price"
            >
              <div style="display: flex;align-items: center;">
                <div><span style="font-size:14px;">{{ item.crny_symbol }}</span> <span
                    style="font-size:18px;font-weight:bold;margin-right:3px;margin-right:5px;margin-left:-4px;"
                  >{{item.shop_price}}</span>
                  <span
                    style="font-size: 12px;color: red;line-height: 16px;"
                    v-if="item.is_oversea==1&&item.sku_min_stock<=9&&item.sku_min_stock>0"
                  >Only {{item.sku_min_stock}} left!</span>
                  <span
                    v-else
                    style="font-size: 12px;color: #737373;line-height: 16px;"
                  >{{ item.sales_num }} sold</span>

                </div>
              </div>
              <div
                style="position: relative;"
                v-show="item.hasSku==0?item.goods_number==0?false:true:true"
                @click.stop="addTOcatr(item.hasSku,item.goods_id,item.suppliers_id,'f21')"
              ><img
                  src="/img/index/gocart.png"
                  alt=""
                  style="width: 30px;height: 24px;position: relative;"
                >
                <div
                  class="jiaobiao"
                  v-show="item.cart_num>0"
                >{{ item.cart_num }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 第10部分 -->
      <div style="margin-bottom: 40px;background: #fff;border-radius:20px;padding:0 15px;">
        <div class="app-tobox">
          <div class="app-tips">{{contData.recommended_goods.title}}</div>
          <!-- <div
            class="app-tips2"
            @click="seemore"
          >More</div> -->
        </div>
        <!-- //kaishi -->
        <!-- <bestswiper :bestList="contData.recommended_goods.list"></bestswiper> -->
        <div style="display: flex;flex-wrap: wrap;">
          <div
            class="bestitemBOX"
            v-for="(j1,k1) in debingList"
            :key="k1+'P'"
          >
            <div
              class="bestitem"
              @click="toDetail(j1.goods_id,'Waterfall')"
              v-show="j1.goods_img!=''"
            >
              <div class="bestitem_bb">
                <div
                  class="bestitem_bb_img"
                  style="position: relative;"
                > <img
                    loading="lazy"
                    :src="j1.goods_img"
                    alt=""
                    class="hover1"
                  ><img
                    src="/img/about/free.png"
                    v-show="j1.is_free_ship==1"
                    alt=""
                    style="position: absolute;width: 80px;height: 80px;right: 0;top:0;"
                  >
                  <img
                    v-show="j1.is_meccle_go==1"
                    src="/img/index/Frame2.png"
                    alt=""
                    style="position: absolute;width: 100px;left: -4px;height: 23px;bottom: 3px;"
                  >
                  <div
                    v-show="j1.discount_rate"
                    style="position: absolute;left:4px;top:4px;width: 44px;
    height: 20px;
   "
                  >
                    <img
                      src="/img/order/zekou2.png"
                      alt=""
                      style="height: 20px;width: 44px;vertical-align: middle;"
                    >
                    <span style="position: absolute;
                                    left: 10px;
                                    font-size: 14px;
                                    color: #fff;
                                    font-weight: bold;
                                    width: 33px;
                                    line-height: 21px;
                                    text-align: center;">
                      {{j1.discount_rate}}%</span>
                  </div>
                  <div
                    class="soldout"
                    v-show="j1.goods_number==0"
                  >Sold Out</div>
                </div>
                <div>
                  <div
                    style="text-align: left;margin-top: 3px;"
                    v-show="j1.is_oversea==1"
                  ><img
                      :src="j1.shipping_da"
                      alt=""
                      style="height: 24px;
    width: 205px;
    position: absolute;
    top: 183px;
    left: -41px;"
                    ></div>
                </div>
                <div style="text-align: left;">
                  <div
                    class="bitm"
                    style="margin-top: 3px;"
                  ><img
                      loading="lazy"
                      :src="j1.icon"
                      v-show="j1.icon"
                      alt=""
                      style="height: 21.6px;
    display: inline-block;
    width: 70px;
    vertical-align: top;margin-right: 3px;"
                    >{{ j1.goods_name }}</div>

                  <!-- <div
                    style="font-size: 12px;color: #737373;line-height: 16px;"
                    v-show="j1.goods_name"
                  >{{ j1.sales_num }} sold</div> -->
                  <div
                    class="four_item_rate"
                    style="display: flex;align-items: center;margin-bottom: 2px;"
                    v-if="j1.score"
                  > <el-rate
                      v-model="j1.score"
                      disabled
                      disabled-void-color="#ccc"
                      :colors="['#333','#333','#333']"
                    ></el-rate>
                    <div style="font-size: 14px;color:#737373;">{{ j1.score_total }}</div>
                  </div>
                  <div
                    class="four_item_price"
                    style="display: flex;align-items: center;
    justify-content: space-between;"
                    v-show="j1.shop_price"
                  >
                    <div style="display: flex;justify-content: space-between;width: 80%;">
                      <div><span style="font-size:14px;font-weight:bold;">{{ j1.crny_symbol }}</span> <span
                          style="font-size:18px;font-weight:bold;margin-right:3px;margin-right:5px;margin-left:-4px;"
                        >{{j1.shop_price}}</span>
                        <span
                          style="font-size: 12px;color: red;line-height: 16px;"
                          v-if="j1.is_oversea==1&&j1.sku_min_stock<=9&&j1.sku_min_stock>0"
                        >Only {{j1.sku_min_stock}} left!</span>
                        <span
                          v-else
                          style="font-size: 12px;color: #737373;line-height: 16px;"
                        >{{ j1.sales_num }} sold</span>
                      </div>

                    </div>
                    <div
                      style="position: relative;"
                      v-show="j1.hasSku==0?j1.goods_number==0?false:true:true"
                      @click.stop="addTOcatr(j1.hasSku,j1.goods_id,j1.suppliers_id,'f4')"
                    ><img
                        src="/img/index/gocart.png"
                        alt=""
                        style="width: 30px;height: 24px;position: relative;"
                      >
                      <div
                        class="jiaobiao"
                        v-show="j1.cart_num>0"
                      >{{ j1.cart_num }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            style="text-align: center;
    margin: auto;
    margin-top: 20px;
    background-color: #f2f2f2;
    color:#003D1C;
    padding: 12px;
    border-radius: 20px;
    width: 200px;
    border: 1px solid #009946;
    cursor: pointer;"
            v-show="page==5"
            @click="toClickmorew"
          >
            See more
          </div>
        </div>
        <!-- //jieshu -->
      </div>
    </div>
    <!-- //插件 -->
    <restCart
      :simulated="simulated"
      @closeCat="closeCat"
      :visible2="visible2"
      :fname="fname"
      :ftype="ftype"
    >
    </restCart>
    <luckDzpLogin
      :centerDialogVisible="centerDialogVisible"
      :jiangTimes="indexDzptime"
      :popList="popList"
    />
  </div>
</template>
<script>
import { mapActions, mapState } from 'vuex'
import luckDzpLogin from '@/components/alertPop/luckDzpLogin'
import shopswiper from './swiper/index'
import bestswiper from './swiper/banner'
import fiveIndex from './fiveItem/fiveIndex'
import restCart from '@/components/restCart/restCart.vue'
// import { self.$api.auyFun } from '@/api'
// import { message } from '@/utils/resetMessage'
// import { debounce } from 'lodash-es';
export default {
  async asyncData ({ app }) {
    debugger
    let con_img = []
    try {
      await app.$axios({
        url: "pc/adList",
        method: 'get',
        params: data
      })
        .then((res) => {
          debugger
          if (res.code == 200) {
            return { con_img: data };
          }
        })
        .catch((e) => {
          console.info(e)
        })
      // const { status, data } = await app.$apiGetCart();
      // if (status === 0) {
      //   return { list: data };
      // }
    } catch (error) {
      debugger
    }
    return { con_img };
  },
  name: '',
  components: { shopswiper, fiveIndex, bestswiper, restCart, luckDzpLogin },
  data () {
    return {
      contData: {
        factory_goods: {
          list: [],
          title_one: "",
          title_two: ""
        },
        shop_category: {
          list: [],
          title: ""
        },
        factory_category: {
          list: [1, 2, 3, 4, 5],
          title: ""
        },
        best_goods: {
          list: [1, 2, 3, 4, 5, 6],
          title: ""
        },
        products_week: {
          list: [1, 2, 3],
          title: ""
        },
        recommended_goods: {
          list: [1, 2, 3, 4, 5, 6],
          title: ""
        },
        special_offer: {
          list: [1, 2, 3, 4, 5],
          title: "",
          img: ""
        },
        premier: {
          list: [1, 2, 3, 4, 5],
          title: "",
        },
        similar_goods: {
          list: [1, 2, 3, 4, 5],
          title: ""
        },
        tech_gadgets_zone: {
          list: [1, 2, 3, 4, 5],
          title: ""
        },
        fast_deliver: {
          list: [1, 2, 3, 4, 5],
          title: ""
        },

        kuozhan: {
          img: "",

        },
        meccle_gifts: {
          list: {
          },
          title: ""
        }
        // oversea_goods: {
        //   list: [1, 2, 3, 4, 5],
        //   title: ""
        // }
      },
      con_img: [],//首页轮播图
      bannerHeight: 285,
      bestList: [],
      page: 0,
      flg: true,
      debingList: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      isLoading: false,
      simulated: {},
      visible2: false,
      fname: "",
      ftype: 0,
      clickmore: true,
      popList: {
        one: {},
        two: {},
        three: {}
      },
      indexDzptime: 0,
      centerDialogVisible: false,

    }
  },
  computed: {
    ...mapState('loginInfo', ['couponInfo', 'userInfo']),
    is_conpon () {
      return this.$store.state.loginInfo.userInfo
    },
  },
  watch: {},
  created () {
    //首页轮播
    // this.adList()
    this.getIndex()
    // this.autoexp()
  },
  mounted () {
    // this.indexft()
    this.autoexp()
    //监听页面滚动
    window.addEventListener("scroll", this.handleScroll1);

  },
  destroyed () {
    window.removeEventListener("scroll", this.handleScroll1);
  },
  methods: {
    ...mapActions('loginInfo', ['SETCOUPONINFO']),


    //首页弹窗显示
    async indexft () {
      var self = this
      let { data, code, msg } = await self.$api.auyFun.INDEXGIFTPOP()
      if (code != 200) {

      } else {
        self.centerDialogVisible = true
        self.popList = data
        // self.autoexp()
      }
    },
    async autoexp (k) {
      // let centerDialogVisibletime = localStorage.getItem('centerDialogVisibletime')
      var self = this
      let objInfo = {
        coupon_log_id: k ? k : 0,
      }
      self.meccle_gifts = {}
      await self.$api.auyFun.AUTOEXP(objInfo).then((res) => {
        if (res.code == 200) {
          self.meccle_gifts = res.data
          self.$set(self, 'meccle_gifts', res.data)
          if (res.data.type == "time") {
            res.data.end_time = Number(res.data.end_time)
            self.indexDzptime = res.data.end_time
            if (res.data.end_time > 0 && centerDialogVisibletime != 1) {
              // if (self.is_coupon_index == 1) {

              // }
              // self.$Bus.$emit('opencustom', 1)

              // self.pop_img = res.data.pop_img
              // self.cuonpOpen(res.data.pop_img)
            } else {
              self.centerDialogVisible = false
            }
          }
        }
      })
    },
    //首页记录埋点

    async addaction (buryingPoint) {
      // var self = this
      // let objInfo = {
      //   from_page: "",
      //   current_page: "",
      //   area: "",
      //   id_value: "",
      //   value_type: ""
      // }
      await self.$api.auyFun.ADDACTION(buryingPoint).then((res) => {
      })
    },
    //优惠卷倒计时
    updateindex (data) {
      if (data.timeNum == 0) {
        this.autoexp(data.index)
      }
    },
    async autoexp (k) {
      var self = this
      let objInfo = {
        coupon_log_id: k,

      }
      await self.$api.auyFun.AUTOEXP(objInfo).then((res) => {
        if (res.code == 200) {
          self.contData.meccle_gifts.list = res.data
          if (res.data.type == "time") {
            res.data.end_time = Number(res.data.end_time)
          }
        }
      })
    },
    tosharemeccle () {
      this.$router.push({
        path: '/content/cash',
      })
    },
    toFactoryMember () {
      this.$router.push({
        path: '/content/FactoryMember',
      })
    },
    closeCat (data) {
      //底部轮播
      if (data) {
        if (data.fname == "f4") {
          this.updateF4(data)
        } else if (data.fname == "f3") {
          this.updateF3(data, data.ftype)
        } else if (data.fname == "f2") {
          this.updateF2(data)
        } else if (data.fname == "f21") {
          this.updateF21(data)
        } else if (data.fname == "f5") {
          this.updateF5(data)
        } else if (data.fname == "f51") {
          this.updateF51(data)
        }
      }
      this.visible2 = false
    },
    //跟新F4的购物车
    updateF4 (data) {
      this.debingList.forEach((j, k) => {
        if (data.goods_id == j.goods_id) {
          j.cart_num = data.this_goods_num
        }
      })
    },
    updateF3 (data, type) {
      console.log(this.contData.oversea_goods)
      if (type == 1) {
        this.contData.oversea_goods.list[0].goods.forEach((j, k) => {
          if (data.goods_id == j.goods_id) {
            j.cart_num = data.this_goods_num
          }
        })
      } else {
        this.contData.oversea_goods.list[1].goods.forEach((j, k) => {
          if (data.goods_id == j.goods_id) {
            j.cart_num = data.this_goods_num
          }
        })
      }
    },
    updateF2 (data) {
      this.contData.special_offer.list.forEach((j, k) => {
        if (data.goods_id == j.goods_id) {
          j.cart_num = data.this_goods_num
        }
      })
    },
    updateF21 (data) {
      this.contData.premier.list.forEach((j, k) => {
        if (data.goods_id == j.goods_id) {
          j.cart_num = data.this_goods_num
        }
      })
    },
    updateF5 (data) {
      this.contData.tech_gadgets_zone.list.forEach((j, k) => {
        if (data.goods_id == j.goods_id) {
          j.cart_num = data.this_goods_num
        }
      })
    },
    updateF51 (data) {
      this.contData.fast_deliver.list.forEach((j, k) => {
        if (data.goods_id == j.goods_id) {
          j.cart_num = data.this_goods_num
        }
      })
    },

    // addCart: debounce(async function (k, o, f, type) {
    //   let _this = this
    //   let objInfo = {
    //     goods_id: k,
    //     goods_num: 1,
    //     product_id: 0,
    //     suppliers_id: o
    //   }
    //   let { data, code, msg } = await self.$api.auyFun.GET_ADDCART(objInfo)
    //   if (code != 200) {
    //     message.warning(msg)
    //   } else {

    //     if (f == 'f4') {
    //       this.updateF4(data)
    //     } else if (f == "f3") {
    //       this.updateF3(data, type)
    //     } else if (f == "f2") {
    //       this.updateF2(data, type)
    //     } else if (f == "f21") {
    //       this.updateF21(data, type)
    //     } else if (f == "f5") {
    //       this.updateF5(data)
    //     } else if (f == "f51") {
    //       this.updateF51(data)
    //     }
    //     _this.$Bus.$emit('ookkk', data.cart_num)
    //     message.success(msg)
    //   }
    // }, 800),
    // async addCart (k, o, f, type) {
    //   let _this = this
    //   let objInfo = {
    //     goods_id: k,
    //     goods_num: 1,
    //     product_id: 0,
    //     suppliers_id: o
    //   }
    //   let { data, code, msg } = await self.$api.auyFun.GET_ADDCART(objInfo)
    //   if (code != 200) {
    //     message.warning(msg)
    //   } else {
    //     if (f == 'f4') {
    //       this.updateF4(data)
    //     } else if (f == "f3") {
    //       this.updateF3(data, type)
    //     } else if (f == "f5") {
    //       this.updateF5(data)

    //     }
    //     _this.$Bus.$emit('ookkk', data.cart_num)
    //     message.success(msg)
    //   }
    // },
    //添加购物车
    addTOcatr (j, k, o, f, type) {
      // if (j == 1) {
      this.getShopDetail(k, f, type)
      // } else {
      //   this.addCart(k, o, f, type)
      // }
    },
    getShopDetail (k, f, type) {
      var self = this
      var data = {
        goods_id: k,
      }
      //   data = fly.initData(data);
      this.$axios({
        url: self.$api.HOTEL.goodsSku,
        method: 'get',
        params: data
      })
        .then((res) => {
          if (res.code == 200) {
            self.simulated = res.data
            self.simulated.difference = res.data.product_list
            res.data.format.forEach((j, k) => {
              j.show_name = ''
            })
            self.simulated.specifications = res.data.format
            self.visible2 = true
            self.fname = f
            self.ftype = type
            // self.contData = res.data;
          }
        })
        .catch((e) => {
          console.info(e)
        })
    },
    toabout () {
      this.$router.push("/content/AboutUs")
    },
    todiscount () {

      if (this.is_conpon.is_coupon == 1) {
        // this.$emit('updateStu', true)

        // localStorage.setItem('centerDialogVisibletime', 1)

      } else {
        this.$router.push("/content/discount")
      }

    },
    //10 Recommended deals for you
    seemore () {
      this.$router.push({
        path: '/content/classify',
      })
    },
    //8  Best selling products
    tosort () {

      this.$router.push({
        path: '/content/classifyZone',
        query: { sort: 5, max_price: 5 }
      })
    },
    //6 Special Offers
    teshu () {
      let buryingPoint = {
        from_page: "index",
        current_page: "",
        area: "$10FreeShipping",
        id_value: "",
        value_type: ""
      }
      this.addaction(buryingPoint)
      this.$router.push({
        path: '/content/classifyZone',
        query: { specialoffer: 1 }
      })
    },
    funis_technology () {
      this.$router.push({
        path: '/content/classifyZone',
        query: { is_technology: 1 }
      })
    },
    fast_technology () {
      this.$router.push({
        path: '/content/classifyZone',
        query: { fast_deliver: 1 }
      })
    },
    funis_Premier () {
      this.$router.push({
        path: '/content/classifyZone',
        query: { is_preferred: 1 }
      })
    },
    //4 Buy directly from factories
    tofactorZone () {
      let buryingPoint = {
        from_page: "index",
        current_page: "",
        area: "Wholesale",
        id_value: "",
        value_type: ""
      }
      this.addaction(buryingPoint)
      this.$router.push({
        path: '/content/factorZone'
      })
    },
    //轮播
    toGolink (k) {
      if (k) {
        this.$router.push({
          path: '/' + k
        })
      }

    },
    // 链接类型  1-站内链接  2-站外链接  3-跳指定商品ID  99=股份页面  98=商业会员页面  97=工厂商品页面  96=2-4天页面  95-分类页面 94-店铺
    // 广告图
    togrop (k) {
      if (k.link_type == 94) {
        this.$router.push({
          path: '/stores',
          query: { store: k.value_id }
        })
      } else if (k.link_type == 95) {
        this.$router.push({
          path: '/classify',
          query: { cat_id: k.value_id }
        })
      } else if (k.link_type == 96) {
        this.$router.push({
          path: '/classifyZone?is_oversea=1'
        })
      } else if (k.link_type == 98) {
        this.$router.push({
          path: '/FactoryMember',
        })
      } else if (k.link_type == 97) {
        this.$router.push({
          path: '/factorZone',
        })
      } else if (k.link_type == 99) {
        this.$router.push({
          path: '/haoMeccle',
        })
      }
    },
    toDetail (k, m) {
      if (m == "$10FreeShipping") {
        let buryingPoint = {
          from_page: "index",
          current_page: "",
          area: "$10FreeShipping",
          id_value: k,
          value_type: 1
        }
        this.addaction(buryingPoint)
      } else if (m == "Waterfall") {
        let buryingPoint = {
          from_page: "index",
          current_page: "",
          area: "Waterfall",
          id_value: k,
          value_type: 1
        }
        this.addaction(buryingPoint)
      }
      var routeData = this.$router.resolve({
        path: '/detail',
        query: { goods_id: k }
      })
      window.open(routeData.href, '_blank')
      // if (k) {
      //   this.$router.push({
      //     path: '/detail',
      //     query: { goods_id: k }
      //   })
      // }

    },
    //4
    toclass (k) {
      if (k) {
        this.$router.push({
          path: '/factorZone',
          query: { cat_id: k }
        })
      }

    },
    // 工厂
    toclassfa (k) {
      let buryingPoint = {
        from_page: "index",
        current_page: "",
        area: "Wholesale",
        id_value: k,
        value_type: 1
      }
      this.addaction(buryingPoint)
      this.$router.push({
        path: '/detailFa',
        query: { goods_id: k }
      })
    },
    toClickmorew () {
      this.clickmore = true
      this.page = (
        parseInt(this.page) + 1
      ).toString();
      this.debing()
    },
    handleScroll1 () {
      // 获取当前的滚动距离
      // var scrollTop =
      //   window.pageYOffset ||
      //   document.documentElement.scrollTop ||
      //   document.body.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop
      const clientHeight = document.documentElement.clientHeight
      let juli = scrollHeight - scrollTop - clientHeight
      if (this.page == 5) {
        this.clickmore = false
      }
      if (juli < 1500 && this.page < 20 && !this.isLoading && this.clickmore) {
        this.page = (
          parseInt(this.page) + 1
        ).toString();
        this.debing()
      }
    },
    //无限滚动
    async debing () {
      this.isLoading = true
      // 获取商品筛选条件数据
      let params = {
        page: this.page,
        pz: 25,
      }
      // ESGETLIST
      // if (this.cat_id) params.cat_id = this.cat_id
      // else params.goods_name = this.goods_name
      await self.$api.auyFun.INDEXGOODSLIST(params).then((res) => {
        this.isLoading = false
        if (res.code == 200) {
          if (this.page == 1) {
            this.debingList = []
            this.debingList = this.debingList.concat(res.data.data);
          } else {
            this.debingList = this.debingList.concat(res.data.data);
          }
          // if (this.debingList.length % 5 === 0) {
          // } else {
          //   let ap = this.debingList.length % 5;
          //   let ad = 5 - ap
          //   console.log(ap)
          //   var irem = { name: "", goods_img: "", cat_name: "" };
          //   for (let i = 0; i < ad; i++) {
          //     this.debingList.push(irem);
          //   }
          // }
          // console.log(this.debingList)
        }

      })
    },
    //首页
    getIndex () {
      var self = this
      var data = {}
      //   data = fly.initData(data);
      this.$axios({
        url: "pc/indexV3_2",
        method: 'get',
        params: {}
      })
        .then((res) => {
          if (res.code == 200) {
            self.contData = res.data
            // if (res.data.meccle_gifts.list.type == "time") {
            //   res.data.meccle_gifts.list.end_time = Number(res.data.meccle_gifts.list.end_time)
            // }
            // console.log(res.data.meccle_gifts.list.end_time)
            // self.SETCOUPONINFO(res.data.coupon_tips)
          }
        })
        .catch((e) => {
          console.info(e)
        })
    },
    //首页轮播
    adList () {
      var self = this
      var data = {
        mark: 'index_top',
        num: 6
      }
      //   data = fly.initData(data);
      this.$axios({
        url: "pc/adList",
        method: 'get',
        params: data
      })
        .then((res) => {
          if (res.code == 200) {
            self.con_img = res.data
          }
        })
        .catch((e) => {
          console.info(e)
        })
    },
  }
}
</script>
<style lang='scss' scoped>
.con-big {
  background-color: #f5f5f5;
  min-width: 1220px;
  padding-bottom: 60px;
}
img:not([src]) {
  opacity: 0 !important;
}
.home-center {
  // display: flex;
  // justify-content: center;
  margin: auto;
}
.newzeng {
  background-color: #fff;
  padding: 9px;
  // margin: 15px 0;
  display: flex;
  align-items: center;
  cursor: pointer;
  border-radius: 5px;
  margin-top: -3px;
  img {
    margin-right: 4px;
    vertical-align: middle;
  }
  color: #009946;
}
.con-swiper {
  height: 285px;
  img {
    border-radius: 20px;
    object-fit: fill;
  }
}
//kaishi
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
.six_box {
  display: flex;
  justify-content: space-between;
  .four_item {
    width: 230px;
    padding: 10px;
    background-color: #fff;
    border-radius: 10px;
    cursor: pointer;
    img {
      width: 100%;
      // height: 210px;
    }
    .four_item_pro {
      overflow: hidden;
      height: 210px;
      img {
        height: 210px;
      }
    }
    .four_item_name {
      height: 33px;
      line-height: 16px;
      margin-top: 8px;
      font-size: 14px;
      margin-bottom: 8px;
      // font-weight: bold;
      display: -webkit-box; /**对象作为伸缩盒子模型展示**/
      -webkit-box-orient: vertical; /**设置或检索伸缩盒子对象的子元素的排列方式**/
      -webkit-line-clamp: 2; /**显示的行数**/
      overflow: hidden; /**隐藏超出的内容**/
    }
    .four_item_price {
      font-size: 20px;
      font-weight: bold;
    }
    .four_item_icon {
      height: 31px;
      img {
        width: 95px;
        height: 22px;
        margin-top: 6px;
      }
    }
  }
  .four_item_maek {
    width: 395px;
    padding: 10px;
    background-color: #fff;
    border-radius: 10px;
    img {
      width: 100%;
      height: 375px;
    }
  }
}
.four_item {
  position: relative;
}
.eight_box {
  display: flex;
  justify-content: space-between;
  .four_item {
    position: relative;
    width: 230px;
    padding: 10px;
    background-color: #fff;
    border-radius: 10px;
    cursor: pointer;
    img {
      width: 100%;
      // height: 210px;
    }
    .four_item_pro {
      height: 210px;
      overflow: hidden;
      img {
        height: 210px;
      }
    }
  }
  .four_item_price {
    font-size: 20px;
    font-weight: bold;
  }
  .four_item_name {
    height: 43px;
    line-height: 21px;
    margin-top: 8px;
    font-size: 14px;
    // font-weight: bold;
    display: -webkit-box; /**对象作为伸缩盒子模型展示**/
    -webkit-box-orient: vertical; /**设置或检索伸缩盒子对象的子元素的排列方式**/
    -webkit-line-clamp: 2; /**显示的行数**/
    overflow: hidden; /**隐藏超出的内容**/
  }
  .four_item_maek {
    width: 395px;
    padding: 10px;
    background-color: #fff;
    border-radius: 10px;
    img {
      width: 100%;
      height: 375px;
    }
  }
}
.bestitem_bb_img {
  overflow: hidden;
}
.four_box {
  display: flex;
  justify-content: space-between;
  .four_item {
    position: relative;
    width: 230px;
    padding: 10px;
    background-color: #fff;
    border-radius: 10px;
    height: 285px;
    cursor: pointer;
    img {
      width: 100%;
      height: 210px;
    }
    .four_item_pro {
      height: 210px;
      overflow: hidden;
      img {
        height: 210px;
      }
    }
    .four_item_name {
      height: 43px;
      line-height: 21px;
      margin-top: 8px;
      font-size: 20px;
      // font-weight: bold;
      display: -webkit-box; /**对象作为伸缩盒子模型展示**/
      -webkit-box-orient: vertical; /**设置或检索伸缩盒子对象的子元素的排列方式**/
      -webkit-line-clamp: 2; /**显示的行数**/
      overflow: hidden; /**隐藏超出的内容**/
    }
  }
  .four_item_maek {
    width: 395px;
    padding: 10px;
    background-color: #fff;
    border-radius: 10px;
    img {
      width: 100%;
      height: 375px;
    }
  }
}

.five_box {
  display: flex;
  justify-content: space-between;
}
//公用部分列表开始
.bestitemBOX {
  width: 20%;
  // flex: 1;
  margin-bottom: 10px;

  text-align: center;
}
.bestitem {
  padding: 10px;
  height: 337px;
  // min-width: 174px;
  border-radius: 5px;
  background-color: #fff;
  margin: 0 6px;
  .bestitem_bb {
    position: relative;
    cursor: pointer;
  }
  // margin-right: 29px;
  img {
    height: 211.8px;
    width: 211.8px;
    // background-color: #fff;
    // width: 150px;
    // height: 150px;
    // border-radius: 50%;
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

.hover1:hover {
  transform: scale(1.1);
  transition: transform 0.5s ease;
}
.jiaobiao {
  position: absolute;
  top: -9px;
  right: -6px;
  min-width: 20px;
  height: 20px;
  padding: 1px 4px;
  border-radius: 10px;
  background-color: #009946;
  border: 1px solid #fff;
  color: #fff;
  font-size: 12px;
  text-align: center;
  line-height: 18px;
  font-weight: 500;
  z-index: 20;
}
.soldout {
  position: absolute;
  right: 1px;
  bottom: 3px;
  background-color: rgba(85, 85, 85, 0.5);
  color: #fff;
  font-size: 12px;
  padding: 4px;
}
.fact-box {
  // background-color: #1986ea;
  padding: 20px;
}
.ziidng {
  color: var(--percent);
}
.zidingbj {
  background-color: var(--percent);
}
.fact_bot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.DISplay {
  display: block;
}
</style>
<style>
.el-rate__icon {
  font-size: 16px !important;
  margin-right: 0px !important;
}
.el-rate {
  line-height: 12px !important;
}
img {
  /* object-fit: unset !important; */
}
</style>