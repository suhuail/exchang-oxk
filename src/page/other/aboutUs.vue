<template>
  <div>
    <div class="text-title">{{ $t("message.user.aboutus") }}</div>
    <div class="content-view-box text-content" v-html="dataInfo.content">
      <!-- <p>{{ $t('message.user.aboutusonetext') }}</p>
            <p>{{ $t('message.user.aboutustwotext') }}</p> -->
    </div>
  </div>
</template>
<script>
import Axios from "@/api/currency/currency";
export default {
  data() {
    return {
      dataInfo: {},
    };
  },
  mounted() {
    this.getAboutUsFun();
  },
  methods: {
    //获取帮助中心
    getAboutUsFun() {
      let language = localStorage.getItem("localLan");
      if (language == "cht") {
        language = "CN";
      }
      let obj = {
        content_code: "020",
        language: language,
      };
      Axios.getAboutUs(obj).then((res) => {
        if (res.code == "0") {
          this.dataInfo = res.data;
        }
      });
    },
  },
};
</script>

<style scoped>
.text-title {
  text-align: center;
  font-size: 18px;
  padding: 30px 0;
  font-weight: bold;
}

.text-content > p {
  margin: 20px 0;
}
</style>
