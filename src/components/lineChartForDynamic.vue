<template>
  <div ref="chart" :style="{ width: width, height: height }"></div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "ProfitChart",
  data() {
    return {
      chart: null,
    };
  },
  props: {
    width: {
      type: String,
      default: "640px",
    },
    height: {
      type: String,
      default: "40px",
    },
  },
  mounted() {
    this.initChart();
  },
  methods: {
    initChart() {
      const el = this.$refs.chart;
      this.chart = echarts.init(el);

      const data = [
        -0.7, -0.7, -0.7, -0.7, -0.7, -0.5, 0, 0.5, 0.8, 0.8, 0.9, 1, 1.2, 1.2,
      ];

      this.chart.setOption({
        xAxis: {
          type: "category",
          boundaryGap: false,
          show: true,
        },
        yAxis: {
          type: "value",
          splitLine: { show: false },
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: { show: false },
        },
        grid: {
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
        },
        series: [
          {
            type: "line",
            data,
            smooth: true,
            symbol: "rect",
            showSymbol: false,
            itemStyle: {
              color: function (params) {
                return params.value < 0 ? "red" : "green"; // Color cubes based on value
              },
            },
            lineStyle: {
              width: 3,
              color:
                data.length > 1 && Math.max(...data) - Math.min(...data) !== 0
                  ? new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: Math.max(
                          0,
                          1 -
                            Math.abs(Math.min(...data)) /
                              (Math.max(...data) - Math.min(...data))
                        ),
                        color: "#00e701",
                      }, // Adjusted dynamically
                      {
                        offset: Math.min(
                          1,
                          1 -
                            Math.abs(Math.min(...data)) /
                              (Math.max(...data) - Math.min(...data))
                        ),
                        color: "#e9113c",
                      },
                    ])
                  : "",
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "#00e701",
                },
                {
                  offset: 0.6,
                  color: "#00000000",
                },
                {
                  offset: 1,
                  color: "#e9113c",
                },
              ]),
            },
          },
        ],
        visualMap: [
          {
            show: false,
            dimension: 0,
            pieces: [
              {
                gt: 0,
                lte: 5,
                color: "#ff416c",
              },
              {
                gt: 5,
                color: "#00ff99",
              },
            ],
          },
        ],
      });
    },
  },
  beforeDestroy() {
    if (this.chart) {
      this.chart.dispose();
    }
  },
};
</script>
