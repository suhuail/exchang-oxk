<template>
  <div>
    <!-- 状态为1时：已提交申请，未审核， 0:未认证，3:认证失败， 2:认证成功
            未认证或已认证时显示 -->
    <template v-if="identifyStatus != 1">
      <el-dialog
        :title="$t('message.user.gaojirenzheng')"
        :visible.sync="visible"
        :close-on-click-modal="false"
        @close="handClose"
        width="40%"
        center
      >
        <div v-if="identifyStatus == 2" class="flex-space">
          <p>{{ $t("message.user.gaojirenzheng") }}</p>
          <div>
            <img
              src="../../../assets/newImages/sucess-yellow.png"
              width="25px"
              height="25px"
            />
            <span class="identify-text">{{
              $t("message.user.yirenzheng")
            }}</span>
          </div>
        </div>
        <div>
          <p>{{ $t("message.user.gongzuodizhi") }}</p>
          <el-input
            v-model="work_place"
            :placeholder="$t('message.user.qsr_nindegongzuodizhi')"
          ></el-input>
        </div>
        <div>
          <p>{{ $t("message.user.jiatingdizhi") }}</p>
          <el-input
            v-model="home_place"
            :placeholder="$t('message.user.qsr_nindejiatingdizhi')"
          ></el-input>
        </div>
        <div>
          <p>{{ $t("message.user.yubenrenguanxi") }}</p>
          <el-input
            v-model="relatives_relation"
            :placeholder="$t('message.user.yubenrenguanxibitian')"
          ></el-input>
        </div>
        <div>
          <p>{{ $t("message.user.qinshuxingming") }}</p>
          <el-input
            v-model="relatives_name"
            :placeholder="$t('message.user.qsr_qinshuxingmingbitian')"
          ></el-input>
        </div>
        <div>
          <p>{{ $t("message.user.qingshudizhi") }}</p>
          <el-input
            v-model="relatives_place"
            :placeholder="$t('message.user.qsr_qinshudizhibitian')"
          ></el-input>
        </div>
        <div>
          <p>{{ $t("message.user.qinshudianhua") }}</p>
          <el-input
            v-model="relatives_phone"
            :placeholder="$t('message.user.qsr_qinshudianhuabitian')"
          ></el-input>
        </div>
        <div class="text-center">
          <el-button
            type="primary"
            class="margin-top20"
            @click="applyBtn"
            v-if="identifyStatus != 2"
            >{{ $t("message.user.shenqingrenzheng") }}</el-button
          >
        </div>
      </el-dialog>
    </template>
    <template v-if="identifyStatus == 1">
      <el-dialog
        :title="$t('message.user.gaojirenzheng')"
        :visible.sync="visible"
        :close-on-click-modal="false"
        width="30%"
        center
      >
        <div class="text-center">
          <img
            src="../../../assets/newImages/sucess-yellow.png"
            width="100px"
            height="100px"
          />
          <p style="font-size: 20px">
            <b>{{ $t("message.user.tijiaochenggong") }}</b>
          </p>
          <p>
            {{ $t("message.user.chang14") }}
          </p>
        </div>
      </el-dialog>
    </template>
  </div>
</template>
<script>
export default {
  props: {
    isShowAdvance: {
      // 弹窗是否展示
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      work_place: "",
      home_place: "",
      relatives_relation: "",
      relatives_name: "",
      relatives_place: "",
      relatives_phone: "",
      identifyStatus: "",
    };
  },
  computed: {
    visible: {
      get() {
        return this.isShowAdvance;
      },
      set(val) {
        this.$emit("update:isShowAdvance", false);
      },
    },
  },
  mounted() {
    if (this.$store.state.token) {
      this.getIdentify();
    }
  },
  methods: {
    //获取用户实名认证信息
    getIdentify() {
      this.$fetch("api/kycHighLevel!get.action").then((res) => {
        this.identifyStatus = res.data.status;
        if (res.data.status == 2) {
          this.work_place = res.data.work_place;
          this.home_place = res.data.home_place;
          this.relatives_relation = res.data.relatives_relation;
          this.relatives_name = res.data.relatives_name;
          this.relatives_place = res.data.relatives_place;
          this.relatives_phone = res.data.relatives_phone;
        }
      });
    },
    //申请认证
    applyBtn() {
      if (
        !this.work_place &&
        !this.home_place &&
        !this.relatives_relation &&
        !this.relatives_name &&
        !this.relatives_place &&
        !this.relatives_phone
      ) {
        this.$message.warning(this.$t("message.login.qsr_wanzhengdexinxi"));
        return;
      }

      this.$fetch("api/kycHighLevel!apply.action", {
        work_place: this.work_place,
        home_place: this.home_place,
        relatives_relation: this.relatives_relation,
        relatives_name: this.relatives_name,
        relatives_place: this.relatives_place,
        relatives_phone: this.relatives_phone,
      }).then((res) => {
        if (res.code == "0") {
          this.$message.success(this.$t("message.user.tijiaochenggong"));
          this.getIdentify();
        }
      });
    },
    handClose() {},
  },
};
</script>
