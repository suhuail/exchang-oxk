<template>
  <div ref="chart" style="width: 400px; height: 252px"></div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "VarChart",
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

      const data1 = [
        ["2023-01-01 12:30:00", 10],
        ["2023-01-01 13:10:00", 70],
        ["2023-01-01 14:00:00", 16],
        ["2023-01-01 15:00:00", 50],
        ["2023-01-01 16:00:00", 30],
        ["2023-01-01 16:30:00", 90],
      ];
      const data2 = [
        ["2023-01-01 12:30:00", 15],
        ["2023-01-01 13:10:00", 63],
        ["2023-01-01 14:00:00", 12],
        ["2023-01-01 15:00:00", 60],
        ["2023-01-01 16:00:00", 35],
        ["2023-01-01 16:30:00", 30],
      ];

      const option = {
        tooltip: {
          trigger: "axis",
        },
        legend: {
          data: ["USDT 场外溢价", "USDC 场外溢价"],
        },
        color: ["#6AE468", "#EF7687"],
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          containLabel: true,
        },
        xAxis: {
          type: "time",
          min: new Date("2023-01-01 12:00:00").getTime(),
          max: new Date("2023-01-01 17:00:00").getTime(),
          splitLine: {
            show: false,
          },
          axisLabel: {
            formatter: function (value) {
              const date = new Date(value);
              const hours = date.getHours().toString().padStart(2, "0");
              return `${hours}:00`;
            },
          },
          boundaryGap: false,
        },
        yAxis: {
          type: "value",
        },
        series: [
          {
            name: "USDT 场外溢价",
            type: "bar",
            stack: "Total1",
            data: data1,
          },
          {
            name: "USDC 场外溢价",
            type: "bar",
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
