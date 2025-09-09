<template>
  <div class="right-padding">
    <div class="right-title">{{ $t("message.user.tongyong") }}</div>
    <div>
      <div class="uniBox">
        <span class="border_left"></span>
        <span>{{ $t("message.user.yuyanshezhi") }}</span>
      </div>
      <el-select v-model="lang" class="maLF" @change="changeLang">
        <el-option
          v-for="item in options"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
        </el-option>
      </el-select>
    </div>
    <div>
      <div class="uniBox">
        <span class="border_left cColor"></span>
        <span>{{ $t("message.user.jijiafangshi") }}</span>
      </div>
      <el-select v-model="rateVal" class="maLF" @change="selectVal">
        <el-option
          v-for="item in exchangeRateData"
          :key="item.currency"
          :label="item.currency"
          :value="item.currency"
        >
        </el-option>
      </el-select>
    </div>
  </div>
</template>
<script>
import { mapGetters, mapState, mapMutations } from "vuex";
export default {
  name: "universal",
  data() {
    return {
      options: [
        {
          value: "简体中文",
          label: "简体中文",
        },
        {
          value: "English",
          label: "English",
        },
        {
          value: "繁体中文",
          label: "繁体中文",
        },
        // {
        //   value: '한국어',
        //   label: '한국어'
        // }, {
        //   value: '日本语',
        //   label: '日本语'
        // }
      ],
      value: "简体中文",
      value2: "人民币[CNY]",
      rateVal: "",
      priceOptions: [
        {
          value: "台币[TWD]",
          label: "台币[TWD]",
        },
        {
          value: "港元[HKD]",
          label: "港元[HKD]",
        },
        {
          value: "欧元[EUR]",
          label: "欧元[EUR]",
        },
        {
          value: "加币[CAD]",
          label: "加币[CAD]",
        },
        {
          value: "马币[MYR]",
          label: "马币[MYR]",
        },
        {
          value: "人民币[CNY]",
          label: "人民币[CNY]",
        },
        {
          value: "美元[USD]",
          label: "美元[USD]",
        },
        {
          value: "泰铢[THB]",
          label: "泰铢[THB]",
        },
        {
          value: "澳元[AUD]",
          label: "澳元[AUD]",
        },
        {
          value: "韩元[KRW]",
          label: "韩元[KRW]",
        },
      ],
    };
  },
  mounted() {
    this.rateVal = this.rate;
  },
  computed: {
    ...mapState(["exchangeRateData", "lang", "rate"]),
    lang: {
      get() {
        return this.$store.state.lang;
      },
      set(val) {
        this.$store.state.lang = val;
      },
    },
  },
  methods: {
    ...mapMutations["SETLANG"],
    changeLang(lang) {
      if (lang == "简体中文") {
        localStorage.setItem("localLan", "zh-CN");
      }
      if (lang === "English") {
        localStorage.setItem("localLan", "en");
      }
      if (lang === "繁体中文") {
        localStorage.setItem("localLan", "cht");
      }
      this.$store.commit("SETLANG", lang);
      location.reload();
    },
    selectVal(val) {
      let obj = {};
      this.exchangeRateData.map((item) => {
        if (item.currency == val) {
          obj = {
            val: item.currency,
            id: item.id,
          };
        }
      });
      this.$store.dispatch("setRate", obj);
    },
  },
};
</script>
<style scoped>
.universal {
  padding: 10px;
}

.uniBox {
  display: flex;
  width: 800px;
  height: 74px;
  background-color: rgba(250, 250, 250, 1);
  align-items: center;
  margin: 20px 12px 20px 0;
}

.uniBox span {
  display: inline-block;
  margin-left: 30px;
}

.border_left {
  display: inline-block;
  background-color: rgba(252, 213, 53, 1);
  width: 6px;
  height: 30px;
}

.maLF {
  margin-left: 65px;
  width: 240px;
}

.cColor {
  background-color: rgba(2, 167, 240, 1);
}
</style>
