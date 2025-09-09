<!-- 首页 -->
<template>
  <div class="home-box">
    <div class="introduce-box">
      <div class="introduce-background content-view-box">
        <div class="introduce-title-box">
          <h3>{{ $t("message.home.title") }}</h3>
          <p class="font-size18" style="color: #b3b7c1; padding-top: 10px">
            {{ $t("message.home.chang1") }}
          </p>
          <div class="input-box" v-if="sptoken == null">
            <input
              :placeholder="
                $t('message.home.shouji') + '/' + $t('message.login.youxiang')
              "
              class="input-style"
            />
            <button
              class="font-size20 theme-button"
              style="
                width: 130px;
                font-weight: 400;
                height: 50px;
                line-height: 50px;
                position: relative;
                top: 3px;
              "
              @click="goRouter('/register')"
            >
              {{ $t("message.home.zhuce") }}
            </button>
          </div>
        </div>
      </div>
    </div>
    <!-- 介绍行情部分 -->
    <div class="mark-background">
      <div class="content-view-box">
        <div class="introduce-market">
          <div
            class="mouse-cursor"
            v-for="(item, index) in symbolList"
            :key="index"
            @click="goDetail(item.symbol)"
          >
            <div class="flex-row-center">
              <div class="font-size18">{{ item.name }}</div>
              <div class="margin-left10 red" v-if="item.change_ratio < 0">
                {{ item.change_ratio }}%
              </div>
              <div class="margin-left10 green" v-if="item.change_ratio > 0">
                {{ item.change_ratio }}%
              </div>
            </div>
            <h4 class="font-size22">{{ item.close }}</h4>
            <p class="font-size14">$ {{ item.close }}</p>
          </div>
        </div>
      </div>
    </div>
    <!-- banner -->
    <div>
      <div
        class="content-view-box banner-box"
        v-if="language == 'zh-CN' || language == 'CN'"
      >
        <img
          src="../../assets/newImages/home/banner1-zh.png"
          alt=""
          @click="goRouter('/fundMa')"
        />
        <img
          src="../../assets/newImages/home/banner2-zh.png"
          alt=""
          @click="goRouter('/fundMakc')"
        />
      </div>
      <div class="content-view-box banner-box" v-if="language == 'en'">
        <img
          src="../../assets/newImages/home/banner1-en.png"
          alt=""
          @click="goRouter('/fundMa')"
        />
        <img
          src="../../assets/newImages/home/banner2-en.png"
          alt=""
          @click="goRouter('/fundMakc')"
        />
      </div>
    </div>
    <!-- 公告 -->
    <div>
      <notice-bar></notice-bar>
    </div>
    <!-- 行情列表 -->
    <div>
      <div class="market-box content-view-box">
        <h3
          class="black-color font-size40 font-bold"
          style="margin-top: 70px; margin-bottom: 50px"
        >
          {{ $t("message.home.home1") }}
        </h3>
        <div class="market-title">
          <p>{{ $t("message.home.home2") }}</p>
          <p>{{ $t("message.home.home3") }}</p>
          <p>{{ $t("message.home.home4") }}</p>
          <p>{{ $t("message.home.home5") }}</p>
          <p></p>
        </div>
        <div
          class="market-content font-size20"
          v-for="(item, index) in list"
          :key="index"
          @click="goDetail(item.symbol)"
        >
          <div class="flex-row-center">
            <el-image
              :src="`${ConfigURL.HOST_URL}/symbol/${item.symbol}.png`"
              class="el-img-style"
            >
              <div slot="error" class="image-slot">
                <img
                  :src="`${ConfigURL.HOST_URL}/symbol/noCoins.png`"
                  class="el-img-style"
                />
              </div>
            </el-image>
            <div class="margin-left10">{{ item.name }}</div>
          </div>
          <div>$ {{ item.close }}</div>
          <div class="red" v-if="item.change_ratio < 0">
            {{ item.change_ratio }} %
          </div>
          <div class="green" v-if="item.change_ratio > 0">
            {{ item.change_ratio }} %
          </div>
          <div>$ {{ item.volume }}</div>
          <div class="text-right">
            <button class="light-grey-button">
              {{ $t("message.home.home6") }}
            </button>
          </div>
        </div>
        <div
          class="text-center font-size20 linght-grey-color margin-top50 mouse-cursor"
          @click="checkMore"
        >
          <span>{{ $t("message.home.home7") }}</span>
          <svg
            style="margin-left: 10px"
            width="10"
            height="17"
            viewBox="0 0 10 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              style="fill: #707a8a"
              d="M3.2597e-09 3.14658C0.762071 2.34353 1.52386 1.54046 2.28574 0.737305C4.85709 3.44754 7.42864 6.15828 10 8.86851C7.42864 11.5788 4.85709 14.2895 2.28574 16.9997C1.52386 16.1967 0.762071 15.3937 1.8743e-08 14.5904C1.80022 12.6929 3.60034 10.7957 5.42843 8.86851C3.57752 6.91747 1.78886 5.03213 3.2597e-09 3.14658Z"
            />
          </svg>
        </div>
      </div>
    </div>
    <!-- 随时开启交易 -->
    <div class="trade-background">
      <div class="trade-box content-view-box">
        <div class="trade-content-box">
          <div class="left-trade">
            <h3 class="font-size40" style="line-height: 40px">
              {{ $t("message.home.chang2") }}
            </h3>
            <p
              class="linght-grey-color font-size18"
              style="margin: 40px 0 !important"
            >
              {{ $t("message.home.home8") }}
            </p>
            <div class="margin-top30 trade-button-box">
              <div
                class="flex-row-center yellow-div-box justify-center"
                @click="goApp()"
              >
                <img
                  src="../../assets/newImages/home/iphone.png"
                  alt=""
                  width="14px"
                  height="17px"
                />
                <span>iphone</span>
              </div>
              <div
                class="flex-row-center yellow-div-box justify-center"
                @click="goApp()"
              >
                <img
                  src="../../assets/newImages/home/android.png"
                  alt=""
                  width="16px"
                  height="17px"
                />
                <span>Android</span>
              </div>
              <div
                class="code-view flex-row-center justify-center"
                @mouseover="showQr"
                @mouseleave="hideQr"
              >
                <img src="../../assets/newImages/home/code.png" alt="" />
                <transition name="text-slide-fade">
                  <div class="qr-box" v-show="showCode">
                    <img src="../../assets/newImages/home/code-box.png" />
                    <img
                      src="../../../public/images/dw.png"
                      alt=""
                      class="qr-image"
                    />
                  </div>
                </transition>
              </div>
            </div>
            <div class="margin-top20 trade-button-box" @click="goApp()">
              <div class="flex-row-center line-div-box justify-center">
                <img
                  src="../../assets/newImages/home/white-iphone.png"
                  alt=""
                  width="14px"
                  height="17px"
                />
                <span>Mac OS</span>
              </div>
              <div class="flex-row-center line-div-box justify-center">
                <img
                  src="../../assets/newImages/home/white-windows.png"
                  alt=""
                  width="17px"
                  height="17px"
                />
                <span>Windows</span>
              </div>
            </div>
          </div>
          <div
            class="right-trade"
            style="position: relative; margin-left: 50px"
          >
            <img
              src="../../assets/newImages/home/trade4.png"
              alt=""
              width="656px"
              height="340px"
            />
          </div>
        </div>
      </div>
    </div>
    <!-- 初学者指南 -->
    <div class="guide-box">
      <div class="content-view-box">
        <div class="left-guide">
          <h3 class="font-size40 black-color" style="padding: 30px 0">
            {{ $t("message.home.home9") }}
          </h3>
          <div class="left-icon-box">
            <div class="flex-row-center guide-text-box">
              <img
                src="../../assets/newImages/home/guide-icon1.png"
                alt=""
                width="120px"
                height="120px"
              />
              <div class="guide-text">
                <h4 class="font-size22">{{ $t("message.home.home11") }}</h4>
                <p class="linght-grey-color font-size20">
                  {{ $t("message.home.home12") }}
                </p>
              </div>
            </div>
            <div class="flex-row-center guide-text-box">
              <img
                src="../../assets/newImages/home/guide-icon2.png"
                alt=""
                width="120px"
                height="120px"
              />
              <div class="guide-text">
                <h4 class="font-size22">{{ $t("message.home.home13") }}</h4>
                <p class="linght-grey-color font-size20">
                  {{ $t("message.home.home14") }}
                </p>
              </div>
            </div>
            <div class="flex-row-center guide-text-box">
              <img
                src="../../assets/newImages/home/guide-icon3.png"
                alt=""
                width="120px"
                height="120px"
              />
              <div class="guide-text">
                <h4 class="font-size22">{{ $t("message.home.home15") }}</h4>
                <p class="linght-grey-color font-size20">
                  {{ $t("message.home.home16") }}
                </p>
              </div>
            </div>
            <div class="flex-row-center guide-text-box">
              <img
                src="../../assets/newImages/home/guide-icon4.png"
                alt=""
                width="120px"
                height="120px"
              />
              <div class="guide-text">
                <h4 class="font-size22">{{ $t("message.home.home17") }}</h4>
                <p class="linght-grey-color font-size20">
                  {{ $t("message.home.home18") }}
                </p>
              </div>
            </div>
          </div>
          <button
            class="theme-button journey-btn"
            style="margin-top: 50px"
            @click="goRouter('/register')"
          >
            {{ $t("message.home.home42") }}
          </button>
        </div>
      </div>
    </div>
    <!-- 帮助中心 -->
    <div class="help-background">
      <div class="content-view-box" style="padding-top: 60px">
        <h3 class="font-size40 white-color">
          {{ $t("message.user.bangzhuzhongxin") }}
        </h3>
        <div class="help-box">
          <div class="left-help">
            <h4 class="font-size22 white-color">FAQ</h4>
            <div
              class="help-content"
              v-for="item in helpData"
              :key="item.id"
              @click="helpBtn(item)"
            >
              <div class="flex-space mouse-cursor">
                <h4 class="font-size22">{{ item.title }}</h4>
                <svg
                  v-if="!item.isShow"
                  width="17"
                  height="10"
                  viewBox="0 0 17 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    style="fill: #ffffff"
                    d="M13.8534 -1.02053e-07C14.6565 0.762071 15.4595 1.52386 16.2627 2.28574C13.5525 4.85709 10.8417 7.42864 8.13149 10C5.42115 7.42864 2.71051 4.85709 0.000277058 2.28574C0.803336 1.52386 1.60629 0.76207 2.40955 -5.86797e-07C4.30707 1.80022 6.20429 3.60034 8.13149 5.42843C10.0825 3.57752 11.9679 1.78886 13.8534 -1.02053e-07Z"
                  />
                </svg>
                <svg
                  v-else
                  width="17"
                  height="10"
                  viewBox="0 0 17 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    style="fill: #ffffff"
                    d="M13.8534 10C14.6565 9.23793 15.4595 8.47614 16.2627 7.71426C13.5525 5.14291 10.8417 2.57136 8.13149 1.57625e-06C5.42115 2.57136 2.71051 5.14291 0.000277058 7.71426C0.803336 8.47614 1.60629 9.23793 2.40955 10C4.30707 8.19978 6.20429 6.39966 8.13149 4.57157C10.0825 6.42248 11.9679 8.21114 13.8534 10Z"
                  />
                </svg>
              </div>
              <transition name="text-slide-fade">
                <p
                  v-show="item.isShow"
                  class="font-size16 white-color"
                  v-html="item.content"
                ></p>
              </transition>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 货币之旅 -->
    <div class="currency-box" style="padding-bottom: 150px">
      <div class="content-view-box">
        <h3
          class="font-size40 margin-top50 font-bold black-color"
          style="padding-top: 50px"
        >
          {{ $t("message.home.j13") }}
        </h3>
        <div class="currency-content">
          <div>
            <div class="text-center">
              <img src="../../assets/newImages/home/Group1.png" alt="" />
            </div>
            <p class="text-center">{{ $t("message.home.home20") }}</p>
            <div
              class="linght-grey-color currency-text"
              :class="language == 'en' ? 'text-left' : 'text-center'"
            >
              <p>{{ $t("message.home.home21") }}</p>
              <p>{{ $t("message.home.home22") }}</p>
              <p>{{ $t("message.home.home23") }}</p>
              <p>{{ $t("message.home.home24") }}</p>
            </div>
          </div>
          <div>
            <div class="text-center">
              <img src="../../assets/newImages/home/Group2.png" alt="" />
            </div>
            <p class="text-center">{{ $t("message.home.home25") }}</p>
            <div
              class="linght-grey-color currency-text"
              :class="language == 'en' ? 'text-left' : 'text-center'"
            >
              <p>{{ $t("message.home.home26") }}</p>
              <p>{{ $t("message.home.home27") }}</p>
              <p>{{ $t("message.home.home28") }}</p>
              <p>{{ $t("message.home.home29") }}</p>
            </div>
          </div>
          <div>
            <div class="text-center">
              <img src="../../assets/newImages/home/Group3.png" alt="" />
            </div>
            <p class="text-center">{{ $t("message.home.home30") }}</p>
            <div
              class="linght-grey-color currency-text"
              :class="language == 'en' ? 'text-left' : 'text-center'"
            >
              <p>{{ $t("message.home.home31") }}</p>
              <p>{{ $t("message.home.home32") }}</p>
              <p>{{ $t("message.home.home33") }}</p>
              <p>{{ $t("message.home.home34") }}</p>
            </div>
          </div>
          <div>
            <div class="text-center">
              <img src="../../assets/newImages/home/Group4.png" alt="" />
            </div>
            <p class="text-center">{{ $t("message.home.home35") }}</p>
            <div
              class="linght-grey-color currency-text"
              :class="language == 'en' ? '' : 'text-center'"
            >
              <p>{{ $t("message.home.home36") }}</p>
              <p>{{ $t("message.home.home37") }}</p>
              <p>{{ $t("message.home.home38") }}</p>
              <p>{{ $t("message.home.home39") }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 交易平台 -->
    <div class="trade-background-view">
      <div class="content-view-box text-center" style="padding: 100px 0">
        <div
          class="font-size40 white-color"
          style="padding-bottom: 20px !important"
        >
          {{ $t("message.home.home40") }}
        </div>
        <div
          class="font-size16"
          style="margin-bottom: 60px !important; color: #c8d1e0"
        >
          {{ TITLE }}
          {{ $t("message.home.home41") }}
        </div>
        <div class="button-box">
          <button
            type="primary"
            class="button-width font-size20 theme-button"
            @click="goRouter('/register')"
          >
            {{ $t("message.home.home42") }}
          </button>
        </div>
      </div>
    </div>

    <!-- footer -->
    <footer-view></footer-view>
  </div>
</template>

<script>
import NoticeBar from "./noticeBar.vue";
import { mapGetters } from "vuex";
import ConfigURL from "@/config/index";

const math = require("mathjs");
export default {
  components: { NoticeBar },
  data() {
    return {
      ConfigURL,
      timer: null, //定时器
      symbolList: [],
      list: [],
      sptoken: "",
      showCode: false,
      language: "en",
      helpData: [
        {
          isShow: false,
        },
      ],
      host_url: "", //域名
    };
  },
  computed: {
    ...mapGetters(["existToken"]),
  },
  mounted() {
    this.host_url = window.location.hostname;

    if (this.$route.query.usercode) {
      localStorage.setItem("usercode", this.$route.query.usercode);
    }
    this.getSymbol();
    this.sptoken = localStorage.getItem("spToken");
    if (localStorage.getItem("localLan") == "en") {
      this.language = "en";
    }
    if (localStorage.getItem("localLan") == "cht") {
      this.language = "CN";
    }
    if (localStorage.getItem("localLan") == "zh-CN") {
      this.language = "zh-CN";
    }
    this.getHelpInfo();
  },
  beforeDestroy() {
    clearInterval(this.timer);
  },
  methods: {
    mathDatarandom(val) {
      var a = Number(val);
      var b = Math.round(Math.random() * 10) / 100;
      var data = math.format(a + b, 6);
      return data;
    },
    goRouter(parmas) {
      this.$router.push(parmas);
    },
    //币种列表
    getSymbol() {
      this.$fetch("api/item!list.action", { market: "" }).then((res) => {
        clearInterval(this.timer);
        this.timer = setInterval(() => {
          this.symbol = res.data
            .map((val) => {
              return val.symbol;
            })
            .join(",");
          this.getList(this.symbol);
        }, 500);
      });
    },
    //币种行情列表
    getList(symbol) {
      this.$fetch("api/hobi!getRealtime.action", { symbol: symbol }).then(
        (res) => {
          this.symbolList = res.data.slice(0, 5);
          for (var i = 0; i < this.symbolList.length; i++) {
            var jiage = +this.symbolList[i]["close"] * 10000;
            jiage = jiage / 10000;
            this.symbolList[i]["close"] = jiage.toFixed(4);
          }
          this.list = res.data.slice(0, 8);
          for (var i = 0; i < this.list.length; i++) {
            var jiage = +this.list[i]["close"] * 10000;
            jiage = jiage / 10000;
            this.list[i]["close"] = jiage.toFixed(4);
          }
        }
      );
    },
    goDetail(symbol) {
      this.$router.push(`/trade/${symbol}`);
    },
    //帮助中心图标切换
    helpBtn(item) {
      item.isShow = !item.isShow;
    },
    getHelpInfo() {
      this.$fetch("api/cms!list.action", {
        model: "help_center",
        language: this.language,
      }).then((res) => {
        this.helpData = res.data.slice(0, 5);
      });
    },
    showQr() {
      this.showCode = true;
    },
    hideQr() {
      this.showCode = false;
    },
    checkMore() {
      this.$router.push({
        path: "/market",
      });
    },
    goApp() {
      if (this.language == "en") {
        window.location.href = "https://" + this.host_url + "/app.html";
      } else if (this.language == "CN") {
        window.location.href = "https://" + this.host_url + "/app-ft.html";
      } else if (this.language == "zh-CN") {
        window.location.href = "https://" + this.host_url + "/app-cn.html";
      }
    },
  },
};
</script>

<style scoped>
@import url("./index.css");
</style>
