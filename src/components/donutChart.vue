<template>
  <div ref="chart" style="width: 400px; height: 270px"></div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "donutChart",
  mounted() {
    this.initChart();
    window.addEventListener("resize", this.resizeChart);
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

      const option = {
        tooltip: {
          trigger: "item",
          formatter: "{b}: {d}%",
        },
        legend: {
          orient: "horizontal",
          left: "center",
          textStyle: {
            fontSize: 10,
          },
          data: ["看涨买入", "看涨卖出", "看跌买入", "看跌卖出"],
        },
        series: [
          {
            name: "交易类型",
            type: "pie",
            radius: ["50%", "70%"], // donut style
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: "center",
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 18,
                fontWeight: "bold",
              },
            },
            labelLine: {
              show: false,
            },
            data: [
              { value: 25, name: "看涨买入", itemStyle: { color: "#00e676" } },
              { value: 25, name: "看涨卖出", itemStyle: { color: "#69f0ae" } },
              { value: 25, name: "看跌买入", itemStyle: { color: "#ff8a80" } },
              { value: 25, name: "看跌卖出", itemStyle: { color: "#f48fb1" } },
            ],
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
