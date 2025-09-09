<template>
  <div>
    <div class="bg-black px-[150px] pt-[57px]">
      <div class="flex flex-col gap-[120px]">
        <div class="flex items-end justify-between">
          <div class="flex flex-col gap-[35px]">
            <p class="text-[72px]/[94px] text-white font-[500]">
              {{ $t("message.discover.tradingSquare") }}
            </p>
            <p class="text-[24px]/[31px] text-white">
              <span class="text-[#929292]">{{
                $t("message.discover.totalAssetValuation")
              }}</span
              ><span>0.00USDT</span>
            </p>
            <el-button type="primary" class="w-[140px] h-[67px]">{{
              $t("message.discover.my")
            }}</el-button>
          </div>
          <div
            class="flex justify-between items-center w-[620px] h-[210px] rounded-[20px] bg-[#121212] px-[40px] py-[45px]"
          >
            <div class="flex flex-col gap-[22px]">
              <p class="text-[28px]/[36px] font-[500] text-white">
                {{ $t("message.discover.tradingSquareText") }}
              </p>
              <p class="text-[20px] text-[#929292] word-break break-words">
                {{ $t("message.discover.tradingSquareText2") }}
              </p>
            </div>
            <img src="/images/trading.png" alt="" class="w-[154px] h-[154px]" />
          </div>
        </div>
        <div class="flex flex-col gap-[20px]">
          <div class="flex justify-between items-center">
            <div class="flex items-center gap-[18px]">
              <span
                v-for="(item, index) in tabs"
                :key="index"
                :class="[
                  'text-[20px]/[27px] text-[#929292] cursor-pointer pb-[10px]',
                  activeTab === item.value
                    ? 'text-white border-white border-b-[2px]'
                    : '',
                ]"
                @click="handleTabClick(item.value)"
              >
                {{ item.name }}
              </span>
            </div>
            <div class="flex gap-[28px] items-center">
              <img src="/images/book.svg" alt="" class="w-[30px] h-[30px]" />
              <img src="/images/movie.svg" alt="" class="w-[30px] h-[30px]" />
              <el-input
                v-model="input"
                placeholder="请输入内容"
                class="w-[315px] custom-input"
              >
                <i slot="prefix" class="el-input__icon el-icon-search"></i>
              </el-input>
            </div>
          </div>
          <div>
            <component :is="activeTab"></component>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import titleSmall from "@/components/titleSmall.vue";
import hot from "./hot.vue";
import contractFollow from "./contractFollow.vue";
import spotFollow from "./spotFollow.vue";
import strategy from "./strategy.vue";
import more from "./more.vue";
export default {
  name: "tradingSquare",
  components: {
    titleSmall,
    hot,
    contractFollow,
    spotFollow,
    strategy,
    more,
  },
  data() {
    return {
      tabs: [
        {
          name: this.$t("message.discover.hot"),
          value: "hot",
        },
        {
          name: this.$t("message.discover.contractFollow"),
          value: "contractFollow",
        },
        {
          name: this.$t("message.discover.spotFollow"),
          value: "spotFollow",
        },
        {
          name: this.$t("message.discover.strategy"),
          value: "strategy",
        },
        {
          name: this.$t("message.discover.more"),
          value: "more",
        },
      ],
      activeTab: "hot",
      input: "",
    };
  },
  methods: {
    handleTabClick(value) {
      this.activeTab = value;
    },
  },
};
</script>
<style scoped>
.el-button {
  background-color: #b9f547;
  color: #000;
  border-radius: 30px;
  font-size: 20px;
}

.white-button {
  background-color: #fff;
  color: #000;
}
.el-input__inner {
  background-color: #1a1a1a !important;
  color: #fff !important;
}
</style>
