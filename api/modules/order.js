import axios from 'axios';
import qs from 'qs'
import Vue from "vue";
// import fly from "../../../static/js/linyer";
import { message} from '@/utils/resetMessage';
import router from "@/router";
class orderPay {
    constructor() {
        this.createOrder = '/pc/order/createOrder' //创建订单
        this.confirmOrder = '/pc/order/confirmOrder' //确定订单
        this.pay = '/pc/order/pay' // 订单支付
        this.payList = '/pc/order/payListV3_4' //支付列表
        this.orderList = '/pc/order/list' // 订单列表/pc/order/show
        this.showDetail = '/pc/order/show' // 订单详情
        this.personal = '/pc/user/personal' // 用户个人主页
        this.edit = '/pc/user/editInfo' // 修改用户信息
        this.uploadimage64 = '/pc/uploadimage64' // 图片上传
        this.emailCode = '/pc/sendCodeEmail' // 获取邮箱验证码
        this.editPwd = '/pc/editPwd' // 修改密码
        this.resetPwd = '/pc/user/resetPwd' // 重置密码
        this.addressShow = '/pc/address/show' // 地址详情
        this.cancelOrder = '/pc/order/cancelOrder' // 取消订单
        this.cancelAllOrder = '/pc/order/cancelAllOrder' // 取消订单
        this.information = '/pc/user/information' // 个人主页信息获取
        this.editInfo = '/pc/user/editInfo' // 修改用户主页
        this.shopNav = '/pc/shop/nav' // 商家商品分类导航
        this.shopInfo = '/pc/shop/info' // 商家信息
        this.shopGlist = '/pc/goods/esGetList' // 商家商品
        // this.daysdetail = '/pc/index/daysdetail' // 今日特价'/pc/goods/esGetList'
        this.daysdetail = '/pc/goods/esGetList' // 今日特价'/pc/goods/esGetList'
        this.messageList = '/pc/user/messageList' // 消息
        this.getCommentGoods = '/pc/order/getCommentGoods' // 获取评论商品信息
        this.addComment = '/pc/addComment' // 评论商品/pc/order/getRefund
        this.getRefund = '/pc/order/getRefund' // 退款相关/pc/cancelOrder
        this.received = '/pc/order/received' // 退款相关/pc/order/refundReason
        this.refundReason = '/pc/order/refundReason' // 退款相关/pc/order/afterSale
        this.afterSale = '/pc/order/afterSale' // 退款相关
        this.join_agreement = '/pc/join_agreement' // 商家入驻协议/pc/coupon/receive
        this.receive = '/pc/coupon/receive' // 领取优惠券/pc/coupon/orderCouponList
        this.orderCouponList = '/pc/coupon/orderCouponList' // 领取优惠券
        this.fillShipping = '/pc/order/fillShipping' // 填写退货运单号/pc/order/resettingSale
        this.resettingSale = '/pc/order/resettingSale' // 填写退货运单号/pc//order/refundLogistics
        this.refundLogistics = '/pc/order/refundLogistics' // 填写退货运单号/pc//order/refundLogistics/pc/order/cancelAfterSale
        this.cancelAfterSale = '/pc/order/cancelAfterSale' // 填写退货运单号/pc//order/refundLogistics
        this.reviewOrderList = '/pc/order/reviewOrderList'  //  未评价/已评价订单列表/v3/pc/order/listV3_3
        this.neworderlist = '/pc/order/listV3_4'  //  未评价/已评价订单列表/v3
        this.showV3_4 = '/pc/order/showV3_4'  //  未评价/已评价订单列表/v3
        this.extendDelivery = '/pc/order/extendDelivery'  //延长收货
        this.extendDelivery = '/pc/order/refundOrderList'  //延长收货
    }
    EXTENDDELIVERY(params) {
        return axios(this.extendDelivery, {
            method: 'post',
            data: qs.stringify(params),
        })
    }
    EXTENDELIVERY(params) {
        return axios(this.extendDelivery, {
        requireHead: true,
        method: 'get',
        params,
        });
        }
    OREDERDETAILS(params) {
        return axios(this.showV3_4, {
        requireHead: true,
        method: 'get',
        params,
        });
        }
    NEWORDERLIST(params) {
        return axios(this.neworderlist, {
        requireHead: true,
        method: 'get',
        params,
        });
        }
    REVIEWORDERLIST(params) {
        return axios(this.reviewOrderList, {
        requireHead: true,
        method: 'get',
        params,
        });
        }
            // 退款相关
            CANCELAFETR(params) {
                return axios(this.cancelAfterSale, {
                    method: 'post',
                    data: qs.stringify(params),
                })
            }
            // 订单优惠券
            RESFUNLOG(params){
                return axios(this.refundLogistics, {
                    method: 'get',
                    params,
                })
            }
        // 退款相关
        RESETTING(params) {
            return axios(this.resettingSale, {
                method: 'post',
                data: qs.stringify(params),
            })
        }
    // 退款相关
    FILLSHIPPING(params) {
        return axios(this.fillShipping, {
            method: 'post',
            data: qs.stringify(params),
        })
    }
        // 订单优惠券
        ORDERCOUPONLIST(params){
            return axios(this.orderCouponList, {
                method: 'get',
                params,
            })
        }
    // 退款相关
    RECETIVE(params) {
        return axios(this.receive, {
            method: 'post',
            data: qs.stringify(params),
        })
    }
    // 商家入驻协议
    JOIN_AGREEMENT(params){
        return axios(this.join_agreement, {
            method: 'get',
            params,
        })
    }

    // 创建订单
    CREATEORDER(data) {
        return new Promise(resolve => {
            fly.AxiosC({
                url: this.createOrder,
                method: 'post',
                data: {
                    data
                },
                success: res => {
                    resolve(res);
                }
            });
        })
    }
    // 退款相关
    AFTERSALE(params) {
        return axios(this.afterSale, {
            method: 'post',
            data: qs.stringify(params),
        })
    }
    // 退款相关
    RECEIVED(params) {
        return axios(this.received, {
            method: 'post',
            data: qs.stringify(params),
        })
    }
    // 退款相关
    REFUNDREASON(params) {
        return axios(this.refundReason, {
            method: 'get',
            params,
        })
    }
    // 退款相关
    GETREFUND(params) {
        return axios(this.getRefund, {
            method: 'get',
            params,
        })
    }
    // 确认订单
    CONFIRMORDER(params) {
        return axios(this.confirmOrder, {
            method: 'POST',
            data: qs.stringify(params),
        })
    }
    // 确认订单
    SHOWDETAIL(params) {
        return axios(this.showDetail, {
            method: 'get',
            params,
        })
    }

    // 订单支付
    PAY(data) {
        return new Promise(resolve => {
            fly.AxiosC({
                url: this.pay,
                method: 'post',
                data: {
                    data
                },
                success: res => {
                    resolve(res);
                }
            });
        })
    }

    // 订单列表
    ORDERLIST(params) {
        return axios(this.orderList, {
            method: 'get',
            params,
        })
    }

    //支付列表
    PAYLIST(params) {
        return axios(this.payList, {
            method: 'get',
            params,
        })
    }

    //用户个人主页
    PERSONAL(params) {
        return axios(this.personal, {
            method: 'get',
            params,
        })
    }

    //修改用户信息
    EDIT(params) {
        return axios(this.edit, {
            method: 'post',
            params,
        })
    }

    //图片上传
    UPLOADIMAGE64(params) {
        return axios(this.uploadimage64, {
            method: 'post',
            data: qs.stringify(params),
        })
    }

    //邮箱验证码
    EMAILCODE(params) {
        return axios(this.emailCode, {
            method: 'get',
            params: params,
        })
    }

    //邮箱验证码
    EDITPWD(params) {
        return axios(this.editPwd, {
            method: 'post',
            data: qs.stringify(params),
        })
    }

    //地址详情
    ADDRESSSHOW(params) {
        return axios(this.addressShow, {
            method: 'get',
            params: params,
        })
    }

    //取消订单
    CANCELORDER(params) {
        return axios(this.cancelOrder, {
            method: 'post',
            data: qs.stringify(params),
        })
    }
        //取消所有订单
        ALLCANCELORDER(params) {
            return axios(this.cancelAllOrder, {
                method: 'post',
                data: qs.stringify(params),
            })
        }
    

    //个人主页信息获取
    INFORMATION(params) {
        return axios(this.information, {
            method: 'get',
            params: params,
        })
    }

    // 修改用户主页
    EDITINFO(params) {
        return axios(this.editInfo, {
            method: 'post',
            data: qs.stringify(params),
        })
    }

    // 商家商品分类导航
    SHOPNAV(params) {
        return axios(this.shopNav, {
            method: 'get',
            params: params,
        })
    }

    // 商家信息
    SHOPINFO(params) {
        return axios(this.shopInfo, {
            method: 'get',
            params: params,
        })
    }

    // 商家信息
    SHOPGLIST(params) {
        return axios(this.shopGlist, {
            method: 'get',
            params: params,
        })
    }

    // 商家信息
    DAYSDETAIL(params) {
        return axios(this.daysdetail, {
            method: 'get',
            params: params,
        })
    }

    // 消息
    MESSAGELIST(params) {
        return axios(this.messageList, {
            method: 'get',
            params: params,
        })
    }

    // 获取评论商品信息
    GETCOMMENTGOODS(params) {
        return axios(this.getCommentGoods, {
            method: 'get',
            params: params,
        })
    }

    // 评论商品
    ADDCOMMENT(params) {
        return axios(this.addComment, {
            method: 'post',
            data: qs.stringify(params),
        })
    }

    // 重置密码
    RESETPWD(params) {
        return axios(this.resetPwd, {
            method: 'post',
            data: qs.stringify(params),
        })
    }

};
export default new orderPay();