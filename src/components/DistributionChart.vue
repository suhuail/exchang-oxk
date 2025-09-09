<template>
    <div ref="chart" style="width: 100%; height: 350px;"></div>
  </template>
  
  <script>
  import * as echarts from 'echarts';
  
  export default {
    name: 'DistributionChart',
    mounted() {
      this.initChart();
      window.addEventListener("resize", this.resizeChart);
    },
    beforeDestroy() {
      if (this.chart) this.chart.dispose();
      window.removeEventListener("resize", this.resizeChart);
    },
    methods: {
      initChart() {
        this.chart = echarts.init(this.$refs.chart);
  
        const xCategories = ["1分钟", "24 小时", "5天", "15天"];
  
        const data = [
          { category: "1分钟", value: 2000 },
          { category: "1分钟", value: 3000 },
          { category: "1分钟", value: 4000 },
          { category: "1分钟", value: 1500 },
          { category: "24 小时", value: 2500 },
          { category: "24 小时", value: -6000 },
          { category: "5天", value: -2000 },
          { category: "1分钟", value: 1800 },
          { category: "1分钟", value: 1000 },
          { category: "24 小时", value: 3200 },
        ];
  
        // Separate positive/negative for different series
        const profit = data.filter(d => d.value >= 0).map(d => [d.category, d.value]);
        const loss = data.filter(d => d.value < 0).map(d => [d.category, d.value]);
  
        const option = {
          tooltip: {
            trigger: "item",
            formatter: params => `${params.value[0]}<br/>${params.value[1].toLocaleString()}`
          },
          legend: {
            data: ["盈利", "亏损"],
            bottom: 0
          },
          xAxis: {
            type: "category",
            data: xCategories,
            axisLabel: { color: "#888" },
            axisTick: { show: false },
            axisLine: { show: false }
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
              name: "盈利",
              type: "scatter",
              symbolSize: val => 20, // size based on value
              itemStyle: { color: "#33C267" },
              data: profit
            },
            {
              name: "亏损",
              type: "scatter",
              symbolSize: val => 20,
              itemStyle: { color: "#EF466F" },
              data: loss
            }
          ]
        };
  
        this.chart.setOption(option);
      },
      resizeChart() {
        if (this.chart) this.chart.resize();
      }
    }
  };
  </script>
  