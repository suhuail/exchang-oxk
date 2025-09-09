<template>
  <!-- 数字输入框组件 -->
  <div class="code-num-box">
    <div class="code-input-main">
      <div
        class="code-input-main-item"
        :class="[seat == index ? 'on' : '']"
        v-for="(item, index) in codeList"
        :key="index"
        @click="onClick(index)"
      >
        {{ code[index] || "" }}
      </div>
      <input
        class="code-input-input"
        ref="input"
        v-model="code"
        :maxlength="codeLength"
        type="tel"
      />
    </div>
    <div class="clean">
      <span @click.stop="onClean" class="mouse-cursor">{{
        $t("message.user.qingchu")
      }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: "VueVercode",
  props: {
    codeLength: {
      default: 6,
      type: Number,
    },
  },
  data() {
    return {
      codeList: [],
      code: "",
      seat: 0,
    };
  },
  mounted() {
    // 定义一个数组用于循环
    this.codeList = new Array(this.codeLength).fill("");
  },
  watch: {
    // 截取字符长度
    code() {
      if (this.code.length <= 0) {
        this.seat = 0;
      } else {
        this.seat += 1;
      }
      if (this.code.length > this.codeLength) {
        this.code = this.code.substring(0, this.codeLength);
      }
      this.$emit("returnresult", this.code);
    },
  },
  methods: {
    getCode() {
      return this.code;
    },
    onClean() {
      //清除
      this.code = "";
    },
    onClick(index) {
      this.seat = index;
    },
  },
};
</script>
<style scoped>
.code-num-box {
  display: flex;
}
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none !important;
  margin: 0;
}

.code-input-main {
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  position: relative;
  padding: 20px 0 0;
}

.code-input-input {
  height: 45px;
  width: 100%;
  position: absolute;
  border: none;
  outline: none;
  color: transparent;
  background-color: transparent;
  text-shadow: 0 0 0 transparent;
  caret-color: transparent;
  opacity: 0;
}

.code-input-main-item {
  width: 45px;
  height: 45px;
  line-height: 45px;
  margin-right: 6px;
  padding: 0;
  opacity: 0.8;
  border: solid #ccc 1px;
  text-align: center;
  font-size: 14px;
  color: #323232;
  border-radius: 3px;
}
.on {
  border: 1px solid #0e88ef;
}
.clean {
  width: 100%;
  box-sizing: border-box;
  text-align: right;
  color: #0e88ef;
  font-size: 12px;
  padding: 0 10px;
  font-size: 16px;
  position: relative;
  top: 30px;
}
</style>
