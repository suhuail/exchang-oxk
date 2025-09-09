<template>
    <div ref="chart" style="width: 100%; height: 300px;"></div>
  </template>
  
  <script>
  import * as echarts from "echarts";
  
  export default {
    name: "EarningsYieldChart",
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
  
        const data = [
          ["2025/02/18", 0],
          ["2025/02/22", 0],
          ["2025/02/25", -17.31],
          ["2025/03/01", 150],
          ["2025/03/04", 380],
          ["2025/03/06", 600],
          ["2025/03/08", 769.21],
          ["2025/03/10", 500],
          ["2025/03/12", 400],
          ["2025/03/15", 450]
        ];
  
        // Find max & min points for special labeling
        const maxPoint = data.reduce((a, b) => (b[1] > a[1] ? b : a));
        const minPoint = data.reduce((a, b) => (b[1] < a[1] ? b : a));
  
        const option = {
          tooltip: {
            trigger: "axis",
            formatter: ([point]) =>
              `${point.axisValue}<br/>${point.data[1].toFixed(2)}%`
          },
          xAxis: {
            type: "category",
            data: data.map(d => d[0]),
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { color: "#888" }
          },
          yAxis: {
            type: "value",
            axisLabel: {
              formatter: val => `${val.toFixed(0)}%`
            },
            splitLine: {
              lineStyle: {
                type: "dashed"
              }
            }
          },
          grid: {
            top: 20,
            bottom: 40,
            left: 40,
            right: 20,
            containLabel: true
          },
          series: [
            {
              name: "收益率",
              type: "line",
              smooth: true,
              showSymbol: false,
              lineStyle: {
                color: "#23C865",
                width: 2
              },
              areaStyle: {
                color: "rgba(35, 200, 101, 0.1)"
              },
              data,
              markPoint: {
                data: [
                  {
                    name: "Max",
                    coord: maxPoint,
                    value: `+${maxPoint[1].toFixed(2)}%`,
                    label: {
                      color: "#23C865",
                      fontWeight: "bold"
                    },
                    itemStyle: {
                      color: "#23C865"
                    }
                  },
                  {
                    name: "Min",
                    coord: minPoint,
                    value: `${minPoint[1].toFixed(2)}%`,
                    label: {
                      color: "#EF466F",
                      fontWeight: "bold"
                    },
                    itemStyle: {
                      color: "#EF466F"
                    }
                  }
                ]
              }
            }
          ]
        };
  
        this.chart.setOption(option);
      },
      resizeChart() {
        if (this.chart) {
          this.chart.resize();
        }
      }
    }
  };
  </script>
  