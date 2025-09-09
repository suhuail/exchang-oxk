<template>
  <div class="w-full flex flex-col gap-4 items-center p-8 border rounded-[20px]">
    <div class="w-full flex justify-between items-center">
      <div :class="['flex flex-col', showGraphBelow ? 'w-full' : 'w-2/3']">
        <div class="flex items-center gap-2">
          <span class="text-[24px]">{{$t('message.asset.overview.totalAssets')}}</span>
          <i class="pi pi-eye" style="color: #929292"></i>
        </div>
        <p class="text-[44px]">0.84</p>
        <div class="flex items-center gap-1">
          <p class="text-[18px]">{{$t('message.asset.overview.todayProfit')}}</p>
          <p class="text-[18px] text-[#31BD65]">₮0.03(-2.14%)</p>
        </div>
        <div class="w-full flex items-center gap-3 mt-6">
          <button
            v-for="(item, index) in viewOptionItems"
            :key="index"
            @click="activeViewIndex = index"
            :class="[
              'rounded-full border border-[#EAECEF] px-6 py-2',
              activeViewIndex === index
                ? 'bg-black text-white'
                : 'text-black bg-white',
            ]"
          >
            {{ item }}
          </button>
        </div>
        <!-- Graph below view options if showGraphBelow -->
        <div v-if="showGraphBelow" class="w-full" style="width: 100%; height: 220px; margin-top: 24px;">
          <div ref="chartRef" style="width: 100%; height: 100%;"></div>
        </div>
      </div>
      <!-- Graph in right panel if not showGraphBelow -->
      <div
        class="w-1/3 h-full border flex justify-center items-center rounded-md"
        v-if="!showGraphBelow"
      >
        <div ref="chartRef" style="width: 100%; height: 220px;"></div>
      </div>
    </div>
    <button @click="toggleGraphPosition">
      <i class="pi pi-chevron-down"></i>
    </button>
  </div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "TotalAssetValuation",
  data() {
    return {
      activeViewIndex: 0,
      viewOptionItems: [
        this.$t('message.asset.deposit'),
        this.$t('message.asset.swap'),
        this.$t('message.asset.withdraw'),
        this.$t('message.asset.transferFunds')
      ],
      showGraphBelow: false,
      chartInstance: null,
    };
  },
  mounted() {
    this.$nextTick(() => {
      this.initChart();
    });
  },
  watch: {
    showGraphBelow() {
      this.$nextTick(() => {
        this.initChart();
      });
    },
  },
  methods: {
    toggleGraphPosition() {
      this.showGraphBelow = !this.showGraphBelow;
    },
    initChart() {
      // Dispose previous instance if exists
      if (this.chartInstance) {
        this.chartInstance.dispose();
      }
      const chartDom = this.$refs.chartRef;
      if (!chartDom) return;
      this.chartInstance = echarts.init(chartDom);
      const option = {
        grid: { left: 40, right: 20, top: 20, bottom: 40 },
        xAxis: {
          type: "category",
          data: [
            "01:00",
            "05:40",
            "10:30",
            "15:20",
            "20:10"
          ],
          axisLine: { lineStyle: { color: "#333" } },
          axisLabel: { color: "#fff" }
        },
        yAxis: {
          type: "value",
          min: 0.84,
          max: 0.845,
          splitNumber: 1,
          axisLine: { show: false },
          axisLabel: {
            color: "#fff",
            formatter: function (value) {
              return "₮" + value.toFixed(2);
            }
          },
          splitLine: { show: false }
        },
        series: [
          {
            data: [0.8442, 0.8442, 0.8442, 0.8442, 0.8442],
            type: "line",
            smooth: true,
            lineStyle: { color: "#31BD65", width: 2 },
            symbol: "none"
          }
        ],
        tooltip: { show: false },
        backgroundColor: "transparent"
      };
      this.chartInstance.setOption(option);
    }
  },
  beforeDestroy() {
    if (this.chartInstance) {
      this.chartInstance.dispose();
    }
  }
};
</script>