<template>
  <div id="defi-echart" ref="chart" :style="{ width: chartWidth + 'px', height: chartHeight + 'px' }"></div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "echart4Defi",
  data() {
    return {
      dataTypes: ['liquidStaking', 'lending', 'dexes', 'restaking', 'cdp', 'liquidRestaking', 'yield', 'rwa', 'derivatives', 'basisTrading', 'others'],
      fillColors: ['#B298FE', '#BDBAFB', '#C8BEFD', '#BDBAFB', '#A1BFFF', '#8BE1DB', '#95E1A1', '#ECFFCA', '#FED978', '#FDF0A8', '#FDA8F0', '#F0FDA8'],
      lineColors: ['#9C7AFE', '#BBA4FF', '#C9B7FF', '#62B0F3', '#86ADFF', '#7FDA8D', '#7FDA8D', '#DAF0B4', '#FFCF74', '#FDEC8E', '#FD8EEC', '#8EFDEC'],

      ratio: 1540 / 480,
    };
  },

  computed: {
    chartWidth() {
      return window.screen.width - 190 * 2;
    },
    chartHeight() {
      return Math.floor(this.chartWidth / this.ratio);
    }
  },
  mounted() {
    this.initChart();
    window.addEventListener("resize", this.resizeChart.bind(this));
  },
  beforeDestroy() {
    if (this.chart) {
      this.chart.dispose();
    }
    window.removeEventListener("resize", this.resizeChart.bind(this));
  },
  methods: {
    initChart() {
      this.chart = echarts.init(this.$refs.chart);

      this.chart.setOption({
        title: { text: 'TVL(锁仓量)', textStyle: { fontSize: 16, fontWeight: '400', fontFamily: 'PingFang HK' } },
        color: this.fillColors,
        // radius: 0.5,
        grid: { top: "50px", left: "70px", right: "10px", bottom: "80px" },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross',
            label: { backgroundColor: '#6a7985' }
          }
        },
        legend: {
          bottom: 0,
          orient: 'horizontal',
          data: this.dataTypes.map((item, idx) => ({ name: item, color:'transparent', lineStyle: { color: this.lineColors[idx] } })),
        },
        toolbox: {
          feature: {
            saveAsImage: {},
          }
        },
        dataZoom: [
          {
            type: 'slider',
            show: true,
            xAxisIndex: [0],
            height: 30,
            bottom: 25,
            start: 0,
            end: 100,
            backgroundColor: '#D8DAF8',
            fillerColor: '#C2CBF688',
            handleSize: '100%',
            handleStyle: {
              // color: '#4285F4',                 // Handle fill
              borderColor: '#4285F4'         // Handle border
            }
          },
          {
            type: 'inside',
            xAxisIndex: 0,
            start: 0,
            end: 100
          },
        ],
        xAxis: {
          type: 'category',
          axisLabel: {
            fontWeight: 400,
            fontSize: 14,
            color: '#929292',
          },
          axisLine: { show: false },
          axisTick: { show: false },
          boundaryGap: false,
          nameLocation: 'center',
          data: ['2024/04/03', '2024/05/01', '2024/05/29', '2024/06/26', '2024/07/24', '2024/08/21', '2024/09/18', '2024/10/16', '2024/11/13', '2024/12/11', '2025/01/08', '2025/02/05', '2025/03/05', '2024/05/01'],
        },
        yAxis: {
          type: 'value',
          min: 0,
          max: Math.ceil(300 / 10) * 10,
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: {
            fontWeight: 400,
            fontSize: 15,
            color: '#929292',
            formatter: (val, ind) => !val ? 0 : Number(val).toFixed(2) + 'B',
          },
          splitLine: {
            show: true,
            lineStyle: {
              color: '#ECECEC',  // 🔧 set to your desired horizontal line color
              width: 1,
              type: 'solid'      // or 'dashed' / 'dotted'
            }
          }
        },
        series: this.dataTypes.map((item, i) => {
          return {
            name: item,
            type: 'line',
            symbol: 'none',
            smooth: true,
            stack: 'a',
            areaStyle: { color: this.fillColors[i], opacity: 1 },
            lineStyle: { color: this.lineColors[i] },
            // emphasis: {
            //   focus: 'series'
            // },
            data: i ? Array.from({ length: 14 }).fill(18 * Math.random()) : Array.from({ length: 14 }, () => 130)
          }
        })
      });
    },
    resizeChart() {
      console.log(window.screen.width, window.screen.height)
      if (this.chart) {
        this.chart.resize({
          width: window.screen.width - 190 * 2,
          height: Math.floor((window.screen.width - 190 * 2) / this.ratio)
        });
        this.$refs.chart.style.width = window.screen.width - 190 * 2 + 'px';
        this.$refs.chart.style.height = Math.floor((window.screen.width - 190 * 2) / this.ratio) + 'px';
      }
    },
  },
};
</script>