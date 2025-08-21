<template>
  <div>
    <el-dialog
      :visible.sync="visible"
      title="Choose your location"
      center
      width="450px"
    >
      <!-- <div>
				<div class="add-tips">
					Delivery options and delivery speeds may vary for different locations
				</div>
				<div class="" style="min-height: 180px">
					<div
						class="add-list"
						:class="{ adactive: ad_active == k }"
						v-for="(j, k) in address"
						:key="k + 'L'"
						@click="toadSel(j, k)"
					>
						<div class="list-1">{{ j.address_name }}</div>
						<div class="list-2" v-show="j.is_default == 1">Default address</div>
					</div>
				</div>
				<div class="list-3">Manage address book</div>
				<div class="list-4"><el-button type="warning" size="mini">Done</el-button></div>
			</div> -->
      <div class="big-add-list">
        <div class="add-tips">
          Ship options and delivery speeds may vary for different locations
        </div>
        <div
          class="nolist"
          v-show="showfa == 1"
          @click="tologin"
        >
          Sign in to see your address
        </div>
        <div
          class="nolist"
          v-show="showfa != 1"
          @click="toaddress"
        >
          Please add your address
        </div>
      </div>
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
      <!-- <div class="yushou"><img :src="agrImg" alt="" /></div>
			<div class="yushou1" v-html="agreement"></div> -->
      <!-- <span slot="footer" class="dialog-footer">
				<el-button @click="dialogVisible = false">Cancel</el-button>
				<el-button type="primary" @click="dialogVisible = false">Confirm</el-button>
			</span> -->
    </el-dialog>
  </div>
</template>

<script>
import { mapActions, mapState } from 'vuex'
export default {
  props: {

  },
  data () {
    return {
      visible: false,
      Applycode: "",
      plz: false,
      city: "",
      chectBol: true,
      city_name: "",
      post_code: "",
      showfa: 1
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
      if (localStorage.getItem('userInfo')) {
        this.showfa = 1
      } else {
        this.showfa = 2
      }
    }
  },
  watch: {},
  methods: {
    ...mapActions('addressindex', ['SETADDRESSCODE']),
    ...mapActions('loginInfo', ['SETACTIVE']),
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
        } else {
          this.plz = true
        }
      } else {
        this.plz = true
      }

    },
    check () {
      if (localStorage.getItem('Applycity')) {
        this.chectBol = false
        this.Applycode = localStorage.getItem('Applycode')
      }
      this.visible = !this.visible
    },
    toaddress () {
      this.$customJump({
        path: '/content/address/2'
      })
    },
    doneUp () {
      // this.$emit('upShow', localStorage.getItem('Applycode'), localStorage.getItem('Applycity'))
      // this.check()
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

    },
    tologin () {
      this.SETACTIVE(true)
    }
  },
  components: {}
}
</script>

<style scoped lang="scss">
.nolist {
  width: 326px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  background: #f4ce71;
  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.1);
  border-radius: 8px 8px 8px 8px;
  font-size: 14px;
  font-weight: bold;
  margin: auto;
  // position: fixed;
  margin-top: 70px;
  cursor: pointer;
}

.big-add-list {
  position: relative;
  text-align: center;
}

.add-tips {
  font-size: 14px;
  color: #4d4d4d;
  line-height: 16px;
  word-break: break-word;
}

::v-deep .el-dialog__body {
  // height: 25vh !important;
  overflow-y: auto;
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
.list-4 {
  text-align: right;
  margin-top: 12px;
}
</style>
