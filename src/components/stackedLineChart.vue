<template>
  <div ref="chart" style="width: 400px; height: 252px"></div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "StackedLineChart",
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

      const data1 = [99.3, 99.2, 99.5, 99.2, 99.1, 99.4, 99.3];
      const data2 = [99.7, 99.8, 99.9, 99.6, 99.5, 99.7, 99.6];
      const allData = data1.concat(data2);
      const minY = Math.min(...allData);
      const maxY = Math.max(...allData);
      const option = {
        tooltip: {
          trigger: "axis",
        },
        legend: {
          data: ["USDT 场外溢价", "USDC 场外溢价"],
        },
        color: ["#F6B142", "#8B90F8"],
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: ["12:10", "13:00", "14:00", "15:00", "16:00", "17:00"],
        },
        yAxis: {
          type: "value",
          min: minY,
          max: maxY,
        },
        series: [
          {
            name: "USDT 场外溢价",
            type: "line",
            stack: "Total1",
            data: data1,
          },
          {
            name: "USDC 场外溢价",
            type: "line",
            stack: "Total2",
            data: data2,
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
