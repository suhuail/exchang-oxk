<template>
  <div ref="chart" style="width: 400px; height: 270px"></div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "barLineChart",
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
      const times = [];
      const lineData = [];
      const barData = [];
      const base = new Date(2025, 4, 22, 0, 0, 0); // 2025-05-22 00:00

      for (let i = 0; i < 60; i++) {
        const time = new Date(base.getTime() + i * 60 * 1000); // every minute
        const label = time.toTimeString().slice(0, 5); // "HH:MM"
        times.push(label);
        lineData.push(29 + Math.sin(i / 10) * 0.5 + i * 0.01); // simulated 持仓量
        barData.push(Math.random() * 2); // simulated 成交量
      }

      const option = {
        tooltip: {
          trigger: "axis",
        },
        legend: {
          data: ["持仓量", "成交量"],
        },
        grid: {
          left: "15%",
          right: "15%",
          bottom: "15%",
        },
        xAxis: {
          type: "category",
          data: times,
          axisLabel: {
            interval: 10, // show every 5th label
          },
        },
        yAxis: [
          {
            type: "value",
            name: "持仓量",
            position: "left",
            axisLabel: {
              formatter: "{value} 亿",
            },
            gridLine: {
              show: false,
            },
          },
          {
            type: "value",
            name: "成交量",
            position: "right",
            axisLabel: {
              formatter: "{value} 亿",
            },
            gridLine: {
              show: false,
            },
          },
        ],
        series: [
          {
            name: "持仓量",
            type: "line",
            yAxisIndex: 0,
            data: lineData,
            smooth: true,
            symbol: "circle",
            symbolSize: 6,
            lineStyle: {
              color: "#8c9eff",
            },
            itemStyle: {
              color: "#8c9eff",
            },
          },
          {
            name: "成交量",
            type: "bar",
            yAxisIndex: 1,
            data: barData,
            barWidth: 5,
            itemStyle: {
              color: "#fbc02d",
            },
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
