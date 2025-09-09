<template>
    <div ref="chart" style="width: 100%; height: 300px;"></div>
  </template>
  
  <script>
  import * as echarts from "echarts";
  
  export default {
    name: "WeeklyEarningChart",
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
  
        const weeks = ["近12周", "10周", "8周", "6周", "4周", "2周"];
        const values = [0, 0, 0, 0, 19500, -8000]; // sample values
  
        const data = values.map(value => ({
          value,
          itemStyle: {
            color: value >= 0 ? "#33C267" : "#EF466F"
          }
        }));
  
        const option = {
          tooltip: {
            trigger: "axis",
            axisPointer: {
              type: "shadow"
            },
            formatter: (params) => {
              const item = params[0];
              return `${item.axisValue}: ${item.value.toLocaleString()}`;
            }
          },
          grid: {
            left: "3%",
            right: "4%",
            bottom: "5%",
            top: "5%",
            containLabel: true
          },
          xAxis: {
            type: "category",
            data: weeks,
            axisTick: { show: false },
            axisLine: { show: false },
            axisLabel: {
              color: "#888"
            }
          },
          yAxis: {
            type: "value",
            axisLabel: {
              formatter: val => val.toLocaleString()
            },
            splitLine: {
              lineStyle: {
                type: "dashed"
              }
            }
          },
          series: [
            {
              type: "bar",
              barWidth: "30%",
              data: data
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
  