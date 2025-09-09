<template>
    <div ref="chart" style="width: 600px; height: 400px"></div>
  </template>
  
  <script>
  import * as echarts from "echarts";
  
  export default {
    name: "DonutChart",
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
          { value: 49.10, name: "PEPE" },
          { value: 17.07, name: "其他" },
          { value: 15.87, name: "ETH" },
          { value: 7.49, name: "TRB" },
          { value: 5.69, name: "DOGE" },
          { value: 4.79, name: "SUI" },
        ];
  
        const option = {
          tooltip: {
            trigger: "item",
            formatter: "{b}: {d}%",
          },
          legend: {
            orient: "vertical",
            right: 10,
            top: "center",
            textStyle: {
              fontSize: 14,
            },
          },
          color: [
            "#377CFF", // PEPE (blue)
            "#1DAAB3", // 其他
            "#1DA15D", // ETH
            "#8BC34A", // TRB
            "#F4C441", // DOGE
            "#F1844A", // SUI
          ],
          series: [
            {
              name: "Token Share",
              type: "pie",
              radius: ["50%", "70%"], // donut shape
              avoidLabelOverlap: false,
              label: {
                show: true,
                position: "center",
                formatter: "PEPE\n49.10%",
                fontSize: 18,
                fontWeight: "bold",
                color: "#666",
              },
              emphasis: {
                label: {
                  show: true,
                  fontSize: 22,
                  fontWeight: "bold",
                },
              },
              labelLine: {
                show: false,
              },
              data,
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
  