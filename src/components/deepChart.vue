<template>
  <div id="deep">
    <vue-depth-chart :data="data" :customizeOptions="options" :theme="theme" />
  </div>
</template>

<script>
import "vue-depth-chart";
export default {
  name: "deepChart",
  props: {
    deepBuy: {
      type: Array,
      default() {
        return [];
      },
    },
    deepSell: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  mounted() {
  },
  watch: {
    deepBuy(val) {
      this.data.buy=val
    },
    deepSell(val) {
       this.data.sell=val
    },
  },
  data() {
    // var buy = this.deepBuy.map((val) => {
    //   return { price: val.price, amount: val.amount };
    // });
    // var sell = this.deepSell.map((val) => {
    //   return { price: val.price, amount: val.amount };
    // });
    return {
      options: {
        width: 1042,
        height: 385,
        gridLineColor: "#020202",
        // bgColor:'#121212'
      },
      theme: "night",
      data: {
        buy: [],
        sell: [],
      },
    };
  },
};
</script>
<style scoped>
@import "~vue-depth-chart/dist/vue-depth-chart.css";
</style>
