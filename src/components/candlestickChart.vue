<template>
  <div ref="chart" style="width: 100%; height: 400px"></div>
</template>

<script>
import echarts from "echarts";

export default {
  name: "CandlestickChart",
  mounted() {
    this.initChart();
  },
  methods: {
    initChart() {
      const chart = echarts.init(this.$refs.chart);

      // Replace with your actual candlestick data
      const data = [
        // ['date', open, close, low, high]
        ["2024-03-19 20:00", 83000, 83500, 82800, 83600],
        ["2024-03-20 02:00", 83500, 84500, 83400, 84600],
        ["2024-03-20 08:00", 84500, 87000, 84400, 87500],
        ["2024-03-20 14:00", 87000, 85000, 84900, 87200],
        // ... add more data as needed
      ];

      // Order lines and labels
      const orderLevels = [
        { price: 84963.8, label: "初始订单", color: "#19b887" },
        { price: 84403.1, label: "加仓单 #1", color: "#19b887" },
        { price: 83842.3, label: "加仓单 #2", color: "#19b887" },
        { price: 83281.6, label: "加仓单 #3", color: "#19b887" },
        { price: 82720.8, label: "加仓单 #4", color: "#19b887" },
      ];
      function generateHourlyCandles(startDate, hours, startPrice) {
        const data = [];
        let prevClose = startPrice;
        let date = new Date(startDate);

        for (let i = 0; i < hours; i++) {
          // Simulate price movement
          const open = prevClose;
          const high = open + Math.random() * 300;
          const low = open - Math.random() * 300;
          const close = low + Math.random() * (high - low);

          // Format date as 'YYYY-MM-DD HH:mm'
          const dateStr = date.toISOString().slice(0, 16).replace("T", " ");

          data.push([dateStr, open, close, low, high]);

          // Prepare for next bar
          prevClose = close;
          date.setHours(date.getHours() + 1);
        }
        return data;
      }

      // Example usage:
      const candles = generateHourlyCandles("2024-03-19T20:00:00", 50, 82000);

      const option = {
        animation: false,
        xAxis: {
          type: "category",
          data: candles.map((item) => item[0]),
          axisLine: { onZero: false },
        },
        yAxis: {
          scale: true,
          position: "right",
        },
        series: [
          {
            type: "candlestick",
            data: candles.map((item) => item.slice(1)),
            itemStyle: {
              color: "#00da3c", // up candle color
              color0: "#ec0000", // down candle color
              borderColor: "#00da3c",
              borderColor0: "#ec0000",
            },
          },
        ],
        grid: {
          left: "10%",
          right: "10%",
          bottom: "15%",
        },
        tooltip: {
          trigger: "axis",
        },
        // Draw horizontal lines for each order
        graphic: orderLevels
          .map((order, idx) => [
            {
              type: "line",
              shape: {
                x1: 0,
                y1: 0,
                x2: 1,
                y2: 0,
              },
              position: [0, 0],
              scale: [1, 1],
              style: {
                stroke: order.color,
                lineWidth: 1,
                lineDash: [4, 4],
              },
              // Use echarts coordinate system
              invisible: false,
              z: 10,
              $action: "replace",
              // Use echarts coordinate transform
              // (see below for how to position at y=order.price)
              // We'll use markLine instead for easier positioning
            },
          ])
          .flat(),
        markLine: {
          symbol: "none",
          label: {
            show: true,
            position: "end",
            formatter: (params) => {
              const order = orderLevels.find((o) => o.price === params.value);
              return order ? `${order.label}\n${order.price}` : params.value;
            },
            color: "#fff",
            backgroundColor: "#19b887",
            padding: [4, 8],
            borderRadius: 4,
          },
          lineStyle: {
            type: "dashed",
            color: "#19b887",
          },
          data: orderLevels.map((order) => ({
            yAxis: order.price,
            lineStyle: {
              color: order.color,
              width: 1,
              type: "dashed",
            },
            label: {
              backgroundColor: order.color,
              color: "#fff",
              fontWeight: "bold",
              borderRadius: 4,
              padding: [4, 8],
              formatter: `${order.label}\n${order.price}`,
            },
          })),
        },
      };

      chart.setOption(option);
      this.chart = chart;
    },
  },
  beforeDestroy() {
    if (this.chart) {
      this.chart.dispose();
    }
  },
};
</script>
