<template>
    <div ref="chart" style="width: 100%; height: 400px;"></div>
  </template>
  
  <script>
  import * as echarts from 'echarts';
  
  export default {
    name: 'FlatPercentageChart',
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
  
        const data = [
          ['2025-01-01', 0],
          ['2025-01-15', 0],
          ['2025-02-01', 0],
          ['2025-02-15', 0],
          ['2025-03-01', 0],
          ['2025-04-28', 0]
        ];
  
        const option = {
          tooltip: {
            trigger: 'axis',
            formatter: params => {
              const val = params[0].value[1];
              return `${params[0].axisValue}<br/>${val.toFixed(2)}%`;
            }
          },
          xAxis: {
            type: 'time',
            axisLabel: {
              formatter: val => {
                const d = new Date(val);
                return `${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getDate().toString().padStart(2, '0')}`;
              },
              color: '#999'
            },
            splitLine: { show: false }
          },
          yAxis: {
            type: 'value',
            axisLabel: {
              formatter: val => `${val.toFixed(2)}%`
            },
            min: -10,
            max: 10,
            splitLine: {
              lineStyle: {
                type: 'dashed'
              }
            }
          },
          grid: {
            left: '5%',
            right: '5%',
            top: '10%',
            bottom: '15%',
            containLabel: true
          },
          series: [{
            type: 'line',
            data,
            smooth: true,
            showSymbol: true,
            symbolSize: 8,
            lineStyle: {
              color: '#23C865',
              width: 2
            },
            itemStyle: {
              color: '#23C865'
            },
            label: {
              show: true,
              formatter: ({ data }) => `+${data[1].toFixed(2)}%`,
              position: 'top',
              color: '#23C865',
              fontSize: 12
            }
          }]
        };
  
        this.chart.setOption(option);
      },
      resizeChart() {
        if (this.chart) this.chart.resize();
      }
    }
  };
  </script>
  