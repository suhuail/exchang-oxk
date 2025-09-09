<template>
  <div
    ref="chart"
    :id="mainIndex"
    class="main-box"
    :style="{ height: currentHeight, width: currentWidth }"
  ></div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "barLineChart",
  mounted() {
    this.initChart();
    window.addEventListener("resize", this.resizeChart);
  },
  computed: {
    mainIndex() {
      return `main${this.index}`;
    },
  },
  props: {
    ratio: {
      type: Number,
      default: 0,
    },
    currentHeight: {
      type: String,
      default: "80px",
    },
    currentWidth: {
      type: String,
      default: "100%",
    },
    index: {
      type: Number,
      default: 0,
    },
  },
  beforeDestroy() {
    if (this.chart) {
      this.chart.dispose();
    }
    window.removeEventListener("resize", this.resizeChart);
  },
  methods: {
    initChart() {
      this.chart = echarts.init(this.$refs.chart);
      const width = document.querySelector(".main-box").clientWidth;
      const height = document.querySelector(".main-box").clientHeight;
      this.$refs.chart.style.width = width + "px";
      this.$refs.chart.style.height = height + "px";

      function randomData() {
        now = new Date(+now + oneDay);
        value = value + Math.random() * 100 - Math.random() * 80;
        return {
          name: now.toString(),
          value: [
            [now.getFullYear(), now.getMonth() + 1, now.getDate()].join("/"),
            Math.round(value),
          ],
        };
      }

      let data = [];
      let now = new Date(1997, 9, 3);
      let oneDay = 24 * 3600 * 1000;
      let value = Math.random() * 100;
      for (var i = 0; i < 12; i++) {
        data.push(randomData().value[1]);
      }

      let option = {
        grid: {
          top: "0px",
          left: "0px",
          right: "0px",
          bottom: "0px",
        },
        xAxis: {
          show: false,
          type: "category",
          data: [
            "10:00",
            "11:15",
            "12:30",
            "13:45",
            "15:00",
            "16:15",
            "17:30",
            "18:45",
            "20:00",
            "21:15",
            "22:30",
            "23:45",
          ],
        },
        yAxis: {
          show: false,
          type: "value",
          boundaryGap: [0, "100%"],
        },
        series: [
          {
            name: "Fake Data",
            color: "#5656FF",
            type: "line",
            showSymbol: false,
            data: data,
          },
        ],
      };
      this.chart.setOption(option);
    },
    resizeChart() {
      if (this.chart) {
        this.chart.resize();
      }
    },
  },
};
</script>

<style scoped>
.main-box {
  width: 100%;
}
</style>
