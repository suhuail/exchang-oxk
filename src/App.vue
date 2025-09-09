<template>
  <div id="app">
    <!-- 客服 -->
    <div v-if="show_kefu === false" class="service-box">
      <img
        src="./assets/newImages/home/service.png"
        alt=""
        width="60px"
        height="60px"
        @click="click_kefu"
      />
    </div>
    <div v-if="show_kefu === true" class="kefu">
      <VueDragResize
        :isActive="true"
        :w="432"
        :h="620"
        v-on:resizing="resize"
        class="kefu-tuozhuai"
        @activated="activateEv"
        :isResizable="false"
        v-on:dragging="resize"
      >
        <div class="kefu-title">
          <span>{{ $t("message.home.home43") }}</span>
          <img
            src="./assets/newImages/promote/Group609.png"
            @click="show_kefu = false"
          />
        </div>
        <div class="kegu-nrkegu-nr">
          <!-- <iframe name="na" class="embed-responsive-item" :src="kefu_url"></iframe> -->
          <chat ref="chat" />
          <!-- <input type="text" ref="input"> -->
        </div>
      </VueDragResize>
    </div>
    <lang-pup ref="langPup" />
    <router-view v-if="isRouterAlive" class="view"></router-view>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import VueDragResize from "vue-drag-resize";
import Chat from "@/components/chat";
import langPup from "@/page/login/components/langPup.vue";

export default {
  name: "App",
  data() {
    return {
      isRouterAlive: true,
      tuozhuaizuobiao: {
        width: 0,
        height: 0,
        top: 0,
        left: 0,
      },
      show_kefu: false,
      kefu_url: "",
      host_url: "",
      language: "",
    };
  },
  components: { VueDragResize, Chat, langPup },
  computed: {
    ...mapGetters(["existToken"]),
  },
  mounted() {
    // 默认需设置为简体中文，否则请求返回的错误信息目前不提示
    if (localStorage.getItem("localLan") == null) {
      localStorage.setItem("localLan", "zh-CN");
      // this.$store.state.leng = 'en'
      this.$store.commit("SETLANG", "zh-CN");
      location.reload();
    }
    //www.hotcoinpro.com
    //this.host_url = 'www.hotcoinpro.com'
    this.host_url = window.location.hostname;
    if (localStorage.getItem("localLan") == "en") {
      this.language = "en";
    } else if (localStorage.getItem("localLan") == "cht") {
      this.language = "CN";
    } else if (localStorage.getItem("localLan") == "zh-CN") {
      this.language = "zh-CN";
    }
    // 添加全局事件
    window.showLangPup = () => {
      if (this.$refs.langPup && this.$refs.langPup.OnShowAndClose) {
        this.$refs.langPup.OnShowAndClose();
      }
    };
  },
  methods: {
    ...mapActions([
      "currencyDetail",
      "exchangerateData",
      "getExchangerateuserconfig",
    ]),
    //拖拽事件
    resize(newRect) {
      this.tuozhuaizuobiao.width = newRect.width;
      this.tuozhuaizuobiao.height = newRect.height;
      this.tuozhuaizuobiao.top = newRect.top;
      this.tuozhuaizuobiao.left = newRect.left;
    },
    activateEv() {
      // 结局文本框无法输入的问题
      if (this.$refs["chat"] && this.$refs["chat"].$refs["input"]) {
        this.$refs["chat"].$refs["input"].focus();
      }
    },
    click_kefu() {
      if (this.kefu_url) {
        window.open(this.kefu_url);
      } else {
        this.show_kefu = true;
      }
    },
    getKefu() {
      this.$fetch("api/syspara!getSyspara.action", {
        code: "customer_service_url",
      }).then((res) => {
        this.kefu_url = res.data.customer_service_url;
      });
    },
    showLangPup() {
      console.log('点击了语言按钮', this.$root.$refs.langPup);
      if (this.$root.$refs.langPup && this.$root.$refs.langPup.OnShowAndClose) {
        this.$root.$refs.langPup.OnShowAndClose();
      }
    }
  },
  created() {
    this.currencyDetail();
    this.exchangerateData();
    this.getKefu();
    this.getExchangerateuserconfig();
  },
};
</script>

<style>
#app {
  min-height: 100vh;
  overflow-x: visible;
}
body {
  margin: 0;
  font-family: "PingFang HK", -apple-system, BlinkMacSystemFont,
    "Helvetica Neue", Helvetica, Arial, sans-serif !important;
}
/* 客服 */
.service-box {
  position: fixed;
  right: 15px;
  bottom: 1px;
  cursor: pointer;
  z-index: 9999;
}
.vdr.active:before {
  display: none;
}
</style>
<style scoped>
.kefu {
  position: fixed;
  right: 500px;
  top: 200px;
  cursor: pointer;
  z-index: 3;
}
.embed-responsive-item {
  width: 100%;
  height: 100%;
  border: none;
}
.kefu-title {
  width: 100%;
  height: 61px;
  position: relative;
  text-align: center;
  background: linear-gradient(
    90.3deg,
    rgba(45, 45, 53, 0.71) 0.21%,
    #23232e 99.83%
  );
  border-radius: 10px 10px 0px 0px;
}
.kegu-nrkegu-nr {
  width: 100%;
  height: 559px;
}
.kefu-title span {
  text-align: center;
  font-style: normal;
  font-weight: 400;
  font-size: 20px;
  line-height: 61px;
  color: #ffffff;
}
.kefu-title img {
  position: absolute;
  width: 30px;
  height: 30px;
  right: 21px;
  top: 16px;
}
.kefu-tuozhuai {
  box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.5);
  outline: none;
  background: #ffffff;
  border-radius: 10px;
}
.text-mutedblack {
  color: #929292 !important;
}
</style>
