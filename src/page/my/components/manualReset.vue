<template>
  <div>
    <!-- status 1为审核中，2为审核通过，3为审核未通过 -->
    <template v-if="status != 1">
      <el-dialog
        :title="$t('message.user.rengongchongzhi')"
        :visible.sync="visible"
        :close-on-click-modal="false"
        @close="handClose"
        width="40%"
        center
      >
        <div>
          <p>{{ $t("message.user.shimingrenzhengtupianshangchuan") }}</p>
          <div style="display: flex">
            <div class="text-center">
              <el-upload
                class="avatar-uploader"
                :action="`${nowUrl}/wap/public/uploadimg!execute.action`"
                accept=".jpg,.jpeg,.png,.gif.JPG,.JPEG,.PNG,.GIF"
                :show-file-list="false"
                :on-success="handelDoucumentsFront"
                :on-error="onErrorUpload"
                :before-upload="beforeAvatarUpload"
              >
                <img v-if="idimg_1" :src="oneImg" class="avatar" />
                <i v-else class="el-icon-plus avatar-uploader-icon"></i>
              </el-upload>
              <p>{{ $t("message.user.zhengjianzhengmian") }}</p>
            </div>
            <div class="text-center" style="margin: 0 10px">
              <el-upload
                class="avatar-uploader"
                :action="`${nowUrl}/wap/public/uploadimg!execute.action`"
                accept=".jpg,.jpeg,.png,.gif.JPG,.JPEG,.PNG,.GIF"
                :show-file-list="false"
                :on-success="handelDoucumentsBack"
                :on-error="onErrorUpload"
                :before-upload="beforeAvatarUpload"
              >
                <img v-if="idimg_2" :src="twoImg" class="avatar" />
                <i v-else class="el-icon-plus avatar-uploader-icon"></i>
              </el-upload>
              <p>{{ $t("message.user.zhengjianfanmian") }}</p>
            </div>
            <div class="text-center">
              <el-upload
                class="avatar-uploader"
                :action="`${nowUrl}/wap/public/uploadimg!execute.action`"
                accept=".jpg,.jpeg,.png,.gif.JPG,.JPEG,.PNG,.GIF"
                :show-file-list="false"
                :on-success="holdIdCardSuccess"
                :on-error="onErrorUpload"
                :before-upload="beforeAvatarUpload"
              >
                <img v-if="idimg_3" :src="threeImg" class="avatar" />
                <i v-else class="el-icon-plus avatar-uploader-icon"></i>
              </el-upload>
              <p>{{ $t("message.user.shouchizhengjianzhao") }}</p>
            </div>
          </div>
        </div>
        <div class="margin-top-bottom20">
          <el-radio-group v-model="selectType">
            <el-radio :label="0">{{
              $t("message.user.chongzhizijinmima")
            }}</el-radio>
            <el-radio :label="1">{{
              $t("message.user.chongzhigugeyouxiang")
            }}</el-radio>
            <el-radio :label="2">{{
              $t("message.user.chongzhishoujihao")
            }}</el-radio>
            <el-radio :label="3">{{
              $t("message.user.chongzhiyouxiang")
            }}</el-radio>
          </el-radio-group>
        </div>
        <div v-if="selectType == 0">
          <div>
            <p>{{ $t("message.user.zijinmima") }}</p>
            <el-input
              type="password"
              v-model="safePassword"
              :placeholder="$t('message.user.qsr_zijinmima6wei')"
              show-password
            ></el-input>
          </div>
          <div>
            <p>{{ $t("message.user.querenxinmima") }}</p>
            <el-input
              type="password"
              v-model="newSafePassword"
              :placeholder="$t('message.user.qingquerenxinmima')"
              show-password
            ></el-input>
          </div>
        </div>
        <div v-if="selectType != 0">
          <p>{{ $t("message.user.beizhuxinxi") }}</p>
          <el-input
            v-model="note"
            :placeholder="$t('message.user.qsr_beizhuxinxi')"
          ></el-input>
        </div>
        <div class="text-center">
          <el-button type="primary" class="margin-top20" @click="confirmBtn">{{
            $t("message.user.queren")
          }}</el-button>
        </div>
      </el-dialog>
    </template>
    <template v-if="status == 1">
      <el-dialog
        :title="$t('message.user.rengongchongzhi')"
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
    isShowManual: {
      // 弹窗是否展示
      type: Boolean,
      default: false,
    },
    status: {
      type: Number,
      default: null,
    },
    selectType: {
      type: Number,
      default: null,
    },
  },
  data() {
    return {
      nowUrl: "",
      safePassword: "",
      newSafePassword: "",
      note: "",
      //selectType:0, //选中的类型
      idnumber: "", //证件号码
      idimg_1: "", //证件正面
      idimg_2: "", //证件背面
      idimg_3: "", //手持身份证
      oneImg: "",
      twoImg: "",
      threeImg: "",
      // status:null, //审核状态
    };
  },
  computed: {
    visible: {
      get() {
        return this.isShowManual;
      },
      set(val) {
        this.$emit("update:isShowManual", false);
      },
    },
  },
  mounted() {
    //获取域名
    this.nowUrl = "https://" + window.location.hostname;
  },
  methods: {
    beforeAvatarUpload(file) {
      let types = [
        "image/jpeg",
        "image/jpg",
        "image/gif",
        "image/bmp",
        "image/png",
      ];
      const isImage = types.includes(file.type);
      const isJPG = file.type === "image/jpeg";
      const isLt5M = file.size / 1024 / 1024 < 5;

      if (!isImage) {
        this.$message.error(this.$t("message.user.shangchuan1"));
      }
      if (!isLt5M) {
        this.$message.error(this.$t("message.user.shangchuan2"));
      }
      return isImage && isLt5M;
    },
    //上传正面
    handelDoucumentsFront(res, file) {
      this.oneImg =
        this.nowUrl +
        "/wap/public/showimg!showImg.action?imagePath=" +
        res.data;
      this.idimg_1 = res.data;
    },
    //上传背面
    handelDoucumentsBack(res, file) {
      this.twoImg =
        this.nowUrl +
        "/wap/public/showimg!showImg.action?imagePath=" +
        res.data;
      this.idimg_2 = res.data;
    },
    //手持身份证
    holdIdCardSuccess(res, file) {
      this.threeImg =
        this.nowUrl +
        "/wap/public/showimg!showImg.action?imagePath=" +
        res.data;
      this.idimg_3 = res.data;
    },
    onErrorUpload() {
      this.$message.warning(this.$t("message.user.shangchuan3"));
    },
    //人工重置
    confirmBtn() {
      if (this.selectType == 0 && !this.safePassword && !this.newSafePassword) {
        this.$message.warning(this.$t("message.user.shangchuan4"));
        return;
      }

      if (this.selectType != 0 && !this.note) {
        this.$message.warning(this.$t("message.user.shangchuan5"));
        return;
      }

      if (!this.idimg_1 && !this.idimg_2 && !this.idimg_3) {
        this.$message.warning(this.$t("message.user.shangchuan6"));
        return;
      }

      if (this.newSafePassword != this.safePassword) {
        this.$message.warning(this.$t("message.user.liangcimimabuyizhi"));
        return;
      }

      this.$fetch("api/user!set_safeword_apply.action", {
        idcard_path_front: this.idimg_1,
        idcard_path_back: this.idimg_2,
        idcard_path_hold: this.idimg_3,
        operate: this.selectType,
        safeword: this.safePassword,
        safeword_confirm: this.newSafePassword,
        remark: this.note,
      }).then((res) => {
        if (res.code == "0") {
          this.$message.success(this.$t("message.user.tijiaochenggong"));
          this.$parent.closeManual();
          this.$parent.getManualInfo();
        }
      });
    },
    handClose() {
      this.safePassword = "";
      this.newSafePassword = "";
      this.note = "";
    },
  },
};
</script>

<style>
.text-center {
  text-align: center;
}
</style>
