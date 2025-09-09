<template>
  <div ref="chart" style="width: 400px; height: 270px"></div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "twoBarLineChart",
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
          trigger: "axis",
        },
        legend: {
          data: ["看涨持仓量", "看跌持仓量", "看涨成交量", "看跌成交量"],
          textStyle: {
            fontSize: 10,
          },
        },
        grid: {
          left: "10%",
          right: "10%",
          bottom: "10%",
        },
        xAxis: {
          type: "category",
          data: ["20250314", "20250321", "20250627", "20250704", "20250711"],
        },
        yAxis: [
          {
            type: "value",
            name: "持仓量",
            position: "left",
            axisLabel: {
              formatter: "{value}",
            },
          },
          {
            type: "value",
            name: "成交量",
            position: "right",
            axisLabel: {
              formatter: "{value}",
            },
          },
        ],
        series: [
          {
            name: "看涨持仓量",
            type: "line",
            yAxisIndex: 0,
            data: [6000, 5000, 2000, 1000, 1200],
            symbol: "circle",
            itemStyle: {
              color: "#12E366",
            },
            lineStyle: {
              color: "#12E366",
            },
          },
          {
            name: "看跌持仓量",
            type: "line",
            yAxisIndex: 0,
            data: [6200, 5300, 2100, 1100, 1300],
            symbol: "circle",
            itemStyle: {
              color: "#f06292",
            },
            lineStyle: {
              color: "#f06292",
            },
          },
          {
            name: "看涨成交量",
            type: "bar",
            yAxisIndex: 1,
            data: [500, 400, 800, 200, 300],
            itemStyle: {
              color: "#12E366",
            },
            barWidth: 10,
          },
          {
            name: "看跌成交量",
            type: "bar",
            yAxisIndex: 1,
            data: [550, 420, 850, 250, 320],
            itemStyle: {
              color: "#f06292",
            },
            barWidth: 10,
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
