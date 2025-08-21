<template>
  <div>
    <el-dialog
      :visible.sync="visible"
      title="Choose your location"
      center
      width="450px"
      @close="close"
    >
      <div>
        <div class="add-tips">
          Delivery options and delivery speeds may vary for different locations
        </div>
        <div
          class=""
          style="min-height: 180px;"
        >
          <div
            class="add-list"
            :class="{ adactive: ad_active_por == k }"
            v-for="(j, k) in address"
            :key="k + 'L'"
            @click="toadSel(j, k)"
          >
            <div class="list-1">{{ j.address_name }}</div>
            <div
              class="list-2"
              v-show="j.is_default == 1"
            >Default address</div>
          </div>
        </div>
        <div
          class="list-3"
          @click="toaddress"
        >Manage address book</div>
        <div style="position: relative;">
          <el-divider>or enter a US zip code</el-divider>
          <div v-show="chectBol">
            <div class="Applycode_sty">
              <div class="Applycode_sty_2"> <el-input
                  v-model="Applycode"
                  maxlength="5"
                ></el-input></div>
              <div
                class="Applycode_sty_1"
                @click="codelist"
              >Apply</div>
            </div>
            <div
              class="app_abs"
              v-show="plz"
            >Please enter a valid US zip code</div>
          </div>
          <div
            class="deliver"
            v-show="!chectBol"
          >
            <span>Deliver to </span><span style="font-weight: bold;margin: 0 6px;">{{Applycode}}</span><span
              style="color: #007185;font-weight: bold;cursor: pointer;"
              @click="Changeto"
            >Change</span>
          </div>

        </div>

        <div class="list-4">
          <el-button
            type="warning"
            size="mini"
            @click="doneUp"
          >Done</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>

import { mapActions, mapState } from 'vuex'
export default {
  props: {
    address: Array,
    ad_active: {
      type: Number,
      default: 0
    }
  },
  data () {
    return {
      visible: false, ad_active_por: this.ad_active,
      Applycode: "",
      plz: false,
      city: "",
      chectBol: true,
      city_name: "",
      post_code: "",
      address_id: ""
    }
  },
  computed: {},
  created () {
    // if (localStorage.getItem('Applycity')) {
    //   this.chectBol = false
    // }
  },
  mounted () {
    if (process.client) {
      this.Applycode = localStorage.getItem('Applycode') ? localStorage.getItem('Applycode') : ""
      if (localStorage.getItem('Applycity')) {
        this.chectBol = false
      }
    }
  },
  watch: {
    ad_active (val) {
      this.ad_active_por = val //
    }
  },
  methods: {
    ...mapActions('addressindex', ['SETADDRESSCODE']),
    // 
    Changeto () {
      this.chectBol = true
    },
    async codelist () {
      // var self = this
      // plz //显示zipcode错误提示
      //chectBol 显示输入的zipcode是否存在
      if (this.Applycode.length == 5) {
        var objInfo = {
          code: this.Applycode,
        }
        let { data } = await this.$api.auyFun.CODELIST(objInfo)
        if (data.data.length > 0) {
          this.chectBol = false
          this.city = data.data[0].city
          this.plz = false
          localStorage.setItem('Applycode', data.data[0].code)
          localStorage.setItem('Applycity', data.data[0].city)
          this.ad_active_por = 99
          this.cansel()
        } else {
          this.plz = true
        }
      } else {
        this.plz = true
      }

    },
    toaddress () {
      this.$customJump({
        path: '/address/2'
      })
    },
    check () {
      if (localStorage.getItem('Applycity')) {
        this.chectBol = false
        this.Applycode = localStorage.getItem('Applycode')
      }
      this.visible = !this.visible
    },
    close () {
      // this.$emit('upShow1')
    },
    toadSel (j, k) {
      this.ad_active_por = k
      this.$emit('upAddress', j.address_id)
      this.address_id = j.address_id
      this.chectBol = true
      this.plz = false
      this.Applycode = ""
      this.post_code = j.post_code
      this.city_name = j.city_name
      localStorage.setItem('Applycode', "")
      localStorage.setItem('Applycity', "")
    },

    async cansel () {
      let { data } = await auyFun.CANCELSELECT()

    },
    doneUp () {
      var _this = this
      _this.check()
      if (localStorage.getItem('Applycode')) {
        _this.$emit('upShow', localStorage.getItem('Applycode'), localStorage.getItem('Applycity'))
        var obj = {
          Applycode: localStorage.getItem('Applycode'),
          Applycity: localStorage.getItem('Applycity'),
          address_id: _this.address_id
        }
        _this.SETADDRESSCODE(obj)
      } else {
        _this.$emit('upShow', _this.post_code, _this.city_name)
        var obj = {
          Applycode: _this.post_code,
          Applycity: _this.city_name,
          address_id: _this.address_id
        }
        _this.SETADDRESSCODE(obj)
      }

      // this.visible = false
    }
  },
  components: {}
}
</script>

<style scoped lang="scss">
.add-tips {
  font-size: 12px;
  color: #4d4d4d;
  line-height: 14px;
  word-break: break-word;
}

.add-list {
  cursor: pointer;
  margin-top: 12px;
  padding: 12px;
  border: 1px solid #e6e6e6;
  border-radius: 3px;

  .list-1 {
    font-size: 12px;
    line-height: 15px;
    font-weight: bold;
  }

  .list-2 {
    font-size: 12px;
    line-height: 15px;
    font-weight: bold;
    color: #808080;
    margin-top: 10px;
  }
}

.list-3 {
  margin-top: 12px;
  color: #1986ea;
  font-size: 12px;
  cursor: pointer;
}

.list-4 {
  text-align: right;
  margin-top: 12px;
}

.adactive {
  border-color: #ff9900;
  background-color: #fff9f0;
}
.Applycode_sty {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  ::v-deep.el-input__inner {
    height: 30px;
    line-height: 30px;
  }
}
.Applycode_sty_1 {
  border: 1px solid #d3d3d3;
  border-radius: 6px;
  height: 30px;
  line-height: 30px;
  width: 100px;
  text-align: center;
  margin-left: 20px;
  cursor: pointer;
}
.Applycode_sty_2 {
  width: 80%;
}
.app_abs {
  position: absolute;
  top: 60px;
  font-size: 12px;
  color: red;
  left: 3px;
}
.deliver {
  padding: 15px;
  background-color: #edfdff;
  box-shadow: inset 0 0 0 3px #007185;
  border-radius: 7px;
  color: #333;
}
</style>
