<template>
  <div ref="chart" style="width: 400px; height: 252px"></div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "scatterChart",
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
          formatter: function (params) {
            return `${params.seriesName}<br/>Time: ${params.data[0]}<br/>Value: ${params.data[1]}`;
          },
        },
        legend: {
          data: ["看涨期权", "看跌期权"],
        },
        xAxis: {
          type: "category",
          data: [
            "22:30",
            "01:25",
            "04:44",
            "08:24",
            "11:30",
            "14:52",
            "17:51",
            "20:44",
          ],
          boundaryGap: false,
        },
        yAxis: {
          type: "value",
          name: "Price / Other Metric",
        },
        series: [
          {
            name: "看涨期权",
            type: "scatter",
            symbolSize: 10,
            data: [
              ["22:30", 20],
              ["01:25", 10],
              ["04:44", 15],
              ["08:24", 25],
              ["11:30", 20],
              ["14:52", 15],
              ["17:51", 20],
              ["20:44", 25],
            ],
            itemStyle: {
              color: "#35E674",
            },
          },
          {
            name: "看跌期权",
            type: "scatter",
            symbolSize: 10,
            data: [
              ["22:30", 30],
              ["01:25", 5],
              ["04:44", 8],
              ["08:24", 12],
              ["11:30", 7],
              ["14:52", 6],
              ["17:51", 4],
              ["20:44", 3],
            ],
            itemStyle: {
              color: "#FF7888",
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
