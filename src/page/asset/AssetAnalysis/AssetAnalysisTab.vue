<template>
  <div class="min-h-screen p-8">
    <!-- Top Controls -->
    <div class="flex gap-4 mb-6">
      <select
        class="w-[200px] bg-[#f5f5f5] rounded px-4 py-2 border-none appearance-none focus:outline-none"
        style="box-shadow: none;"
      >
        <option>{{ $t("message.asset.overview.title") }}</option>
        <option>{{ $t("message.asset.fund.title") }}</option>
        <option>{{ $t("message.asset.trading.title") }}</option>
        <option>{{ $t("message.asset.financial.title") }}</option>
      </select>
      <el-date-picker
        v-model="dateRange"
        type="daterange"
        range-separator="→"
        :start-placeholder="$t('message.asset.startDate')"
        :end-placeholder="$t('message.asset.endDate')"
        format="yyyy/MM/dd"
        value-format="yyyy/MM/dd"
        class="w-[320px] bg-[#f5f5f5] rounded-2xl px-4 py-2 border-none"
        style="box-shadow: none; height: 44px;"
        popper-class="custom-date-picker"
        :prefix-icon="CalendarIcon"
      >
      </el-date-picker>
    </div>
    <!-- Stats -->
    <div class="flex gap-12 mb-8">
      <!-- 今日收益 -->
      <div class="flex flex-col items-start min-w-[180px]">
        <div class="flex items-center text-sm mb-1">
          {{ $t("message.asset.analysis.todayEarning") }}
          <span class="ml-1 text-gray-300">ⓘ</span>
        </div>
        <div class="flex items-end gap-2">
          <span class="text-black text-2xl font-semibold">$0.00</span>
          <span class="bg-green-50 text-green-400 text-xs rounded px-2 py-[2px] flex items-center">
            <span class="mr-1">↑</span>0.00%
          </span>
        </div>
      </div>
      <!-- 本月收益 -->
      <div class="flex flex-col items-start min-w-[180px]">
        <div class="flex items-center text-sm mb-1">
          {{ $t("message.asset.analysis.thisMonthEarning") }}
          <span class="ml-1 text-gray-300">ⓘ</span>
        </div>
        <div class="flex items-end gap-2">
          <span class="text-black text-2xl font-semibold">$0.00</span>
          <span class="bg-green-50 text-green-400 text-xs rounded px-2 py-[2px] flex items-center">
            <span class="mr-1">↑</span>0.25%
          </span>
        </div>
      </div>
      <!-- 余额 -->
      <div class="flex flex-col items-start min-w-[120px]">
        <div class="flex items-center text-sm mb-1">
          {{ $t("message.asset.balance") }}
        </div>
        <span class="text-black text-2xl font-semibold">$0.49</span>
      </div>
    </div>
    <!-- Cards Grid -->
    <div class="grid grid-cols-2 gap-6 mb-6">
      <!-- Card 1: Line Chart -->
      <div class="rounded-2xl border p-6 flex flex-col">
        <div class="flex flex-col items-start mb-2">
          <div class="flex flex-row items-start mb-2">
            <span class="text-gray-400 text-base">
              {{ $t("message.asset.analysis.cumulativeROI") }}
            </span>
            <el-tooltip
              class="item"
              effect="dark"
              placement="bottom"
            >
              <template #content>
                <div class="text-center leading-relaxed" style="max-width: 320px;">
                  <div class="font-bold text-lg mb-2">{{ $t("message.asset.analysis.calculateMethod") }}</div>
                  <div class="text-xs text-left">
                    * {{ $t("message.asset.analysis.calculateMethodList1") }}<br>
                    * {{ $t("message.asset.analysis.calculateMethodList2") }}<br>
                    * {{ $t("message.asset.analysis.calculateMethodList3") }}
                  </div>
                </div>
              </template>
              <span class="ml-1 text-gray-300 cursor-pointer">ⓘ</span>
            </el-tooltip>
          </div>
          <span class="text-green-400 text-3xl font-bold mr-2">+0.19%</span>
        </div>
        <div ref="chartRef1" class="w-full h-[320px]"></div>
      </div>
      <!-- Card 2: Line Chart -->
      <div class="rounded-2xl border p-6 flex flex-col">
        <div class="flex flex-col items-start mb-2">
          <div class="flex flex-row items-start mb-2">
            <span class="text-gray-400 text-base">{{ $t("message.asset.analysis.cumulativeROI") }}</span>
            <el-tooltip
              class="item"
              effect="dark"
              placement="bottom"
            >
              <template #content>
                <div class="text-center leading-relaxed" style="max-width: 320px;">
                  <div class="font-bold text-lg mb-2">{{ $t("message.asset.analysis.calculateMethod") }}</div>
                  <div class="text-xs text-left">
                    * {{ $t("message.asset.analysis.calculateMethodList1") }}<br>
                    * {{ $t("message.asset.analysis.calculateMethodList2") }}<br>
                    * {{ $t("message.asset.analysis.calculateMethodList3") }}
                  </div>
                </div>
              </template>
              <span class="ml-1 text-gray-300 cursor-pointer">ⓘ</span>
            </el-tooltip>
          </div>
          <span class="text-green-400 text-3xl font-bold mr-2">$0.00</span>
        </div>
        <div ref="chartRef2" class="w-full h-[320px]"></div>
      </div>
      <!-- Card 3: Profit/Loss -->
      <div class="rounded-2xl border p-6 flex flex-col">
        <div class="flex flex-col items-start mb-2">
          <div class="flex flex-row items-start mb-2">
            <span class="text-gray-400 text-base">
              {{ $t("message.asset.analysis.cumulativeROI") }}
            </span>
            <el-tooltip
              class="item"
              effect="dark"
              placement="bottom"
            >
              <template #content>
                <div class="text-center leading-relaxed" style="max-width: 320px;">
                  <div class="font-bold text-lg mb-2">{{ $t("message.asset.analysis.calculateMethod") }}</div>
                  <div class="text-xs text-left">
                    * {{ $t("message.asset.analysis.calculateMethodList2") }}<br>
                    * {{ $t("message.asset.analysis.calculateMethodList3") }}
                  </div>
                </div>
              </template>
              <span class="ml-1 text-gray-300 cursor-pointer">ⓘ</span>
            </el-tooltip>
          </div>
          <span class="text-green-400 text-3xl font-bold mr-2">$0.00</span>
        </div>
        <div ref="chartRef3" class="w-full h-[320px]"></div>
      </div>
      <!-- Card 4: Pie Chart -->
      <div class="rounded-2xl border p-6 flex flex-col">
        <div class="flex flex-row items-start mb-2">
          <span class="text-gray-400 text-base">
            {{ $t("message.asset.analysis.cumulativeROI") }}
          </span>
          <el-tooltip
            class="item"
            effect="dark"
            placement="bottom"
          >
            <template #content>
              <div class="text-center leading-relaxed" style="max-width: 320px;">
                <div class="font-bold text-lg mb-2">{{ $t("message.asset.analysis.calculateMethod") }}</div>
                <div class="text-xs text-left">
                  * {{ $t("message.asset.analysis.calculateMethodList4") }}<br>
                  * {{ $t("message.asset.analysis.calculateMethodList2") }}<br>
                  * {{ $t("message.asset.analysis.calculateMethodList3") }}
                </div>
              </div>
            </template>
            <span class="ml-1 text-gray-300 cursor-pointer">ⓘ</span>
          </el-tooltip>
        </div>
        <div ref="chartRef4" class="w-full h-[320px]"></div>
      </div>
    </div>
    <!-- Bottom Card: Line Chart -->
    <div class="rounded-2xl border p-6 flex flex-col">
      <div class="flex items-center mb-2">
        <div class="flex flex-col items-start mb-2">
          <div class="flex flex-row items-start mb-2">
            <span class="text-gray-400 text-base">
              {{ $t("message.asset.analysis.cumulativeROI") }}
            </span>
            <el-tooltip
              class="item"
              effect="dark"
              placement="bottom"
            >
              <template #content>
                <div class="text-center leading-relaxed" style="max-width: 320px;">
                  <div class="font-bold text-lg mb-2">{{ $t("message.asset.analysis.calculateMethod") }}</div>
                  <div class="text-xs text-left">
                    * {{ $t("message.asset.analysis.calculateMethodList5") }}<br>
                    * {{ $t("message.asset.analysis.calculateMethodList2") }}<br>
                    * {{ $t("message.asset.analysis.calculateMethodList3") }}
                  </div>
                </div>
              </template>
              <span class="ml-1 text-gray-300 cursor-pointer">ⓘ</span>
            </el-tooltip>
          </div>
          <span class="text-green-400 text-3xl font-bold mr-2">$0.50</span>
        </div>
        <div class="ml-auto flex items-center gap-2">
          <span class="text-gray-400 text-base">{{ $t("message.asset.analysis.viewAsset") }} ⓘ</span>
          <select class="rounded px-2 py-1 border-none text-xs">
            <option>{{ $t("message.asset.total") }}</option>
            <option>USDT-Tether</option>
          </select>
        </div>
      </div>
      <!-- Chart Placeholder -->
      <div ref="chartRef5" class="w-full h-[320px]"></div>
    </div>
  </div>
</template>

<script>
import * as echarts from 'echarts'
// If you use Element UI's calendar icon, import it or use a default one
// For Element UI 2.x, you can use 'el-icon-date' as a string
export default {
  name: "AssetAnalysisTab",
  data() {
    return {
      dateRange: [],
      chartInstance1: null,
      chartInstance2: null,
      chartInstance3: null,
      chartInstance4: null,
      chartInstance5: null,
      CalendarIcon: 'el-icon-date', // Use Element UI's built-in icon
    };
  },
  mounted() {
    this.$nextTick(() => {
      this.initChart();
    });
  },
  methods: {
    initChart() {
      // Dispose previous instance if exists
      if (this.chartInstance1) this.chartInstance1.dispose();
      if (this.chartInstance2) this.chartInstance2.dispose();
      if (this.chartInstance3) this.chartInstance3.dispose();
      if (this.chartInstance4) this.chartInstance4.dispose();
      if (this.chartInstance5) this.chartInstance5.dispose();
      const chartDom1 = this.$refs.chartRef1;
      const chartDom2 = this.$refs.chartRef2;
      const chartDom3 = this.$refs.chartRef3;
      const chartDom4 = this.$refs.chartRef4;
      const chartDom5 = this.$refs.chartRef5;
      if (!chartDom1 || !chartDom2 || !chartDom3 || !chartDom4 || !chartDom5) return;
      this.chartInstance1 = echarts.init(chartDom1);
      this.chartInstance2 = echarts.init(chartDom2);
      this.chartInstance3 = echarts.init(chartDom3);
      this.chartInstance4 = echarts.init(chartDom4);
      this.chartInstance5 = echarts.init(chartDom5);
      const option1 = {
        backgroundColor: 'transparent',
        grid: { left: 40, right: 20, top: 60, bottom: 40 },
        tooltip: { trigger: 'axis' },
        legend: {
          data: [
            { name: 'BTC涨跌幅', icon: 'circle' },
            { name: '累计收益率(%)', icon: 'circle' }
          ],
          right: 40,
          top: 20,
          itemWidth: 10,
          itemHeight: 10,
          textStyle: { fontSize: 16 }
        },
        xAxis: {
          type: 'category',
          data: ['2025/03/03', '', '', '', '', '', '2025/03/09'],
          axisLine: { lineStyle: { color: '#000' } },
          axisLabel: { color: '#BDBDBD', fontSize: 16 }
        },
        yAxis: {
          type: 'value',
          axisLine: { show: false },
          axisLabel: { color: '#BDBDBD', fontSize: 16, formatter: '{value}%' },
          splitLine: { lineStyle: { color: '#000', opacity: 0.3 } }
        },
        series: [
          {
            name: 'BTC涨跌幅',
            type: 'line',
            data: [2.5, -6, 1, 3.5, 2, -1, -7],
            symbol: 'circle',
            symbolSize: 8,
            lineStyle: { color: '#FFC24B', width: 2 },
            itemStyle: { color: '#FFC24B' }
          },
          {
            name: '累计收益率(%)',
            type: 'line',
            data: [0, 0, 0, 0, 0, 0, 0],
            symbol: 'none',
            lineStyle: { color: '#6CA8FF', width: 2 }
          }
        ]
      };
      const option2 = {
        backgroundColor: 'transparent',
        grid: { left: 40, right: 20, top: 60, bottom: 40 },
        tooltip: { trigger: 'axis' },
        legend: {
          data: [
            { name: '累计收益', icon: 'circle' }
          ],
          right: 40,
          top: 20,
          itemWidth: 10,
          itemHeight: 10,
          textStyle: { fontSize: 16 }
        },
        xAxis: {
          type: 'category',
          data: ['2025/03/03', '', '', '', '', '', '2025/03/09'],
          axisLine: { lineStyle: { color: '#000' } },
          axisLabel: { color: '#BDBDBD', fontSize: 16 }
        },
        yAxis: {
          type: 'value',
          axisLine: { show: false },
          axisLabel: { color: '#BDBDBD', fontSize: 16, formatter: '{value}%' },
          splitLine: { lineStyle: { color: '#000', opacity: 0.3 } }
        },
        series: [
          {
            name: '累计收益',
            type: 'line',
            data: [0, 0, 0, 0, 0, 0, 0],
            symbol: 'none',
            lineStyle: { color: '#6CA8FF', width: 2 }
          }
        ]
      };
      const option3 = {
        backgroundColor: 'transparent',
        grid: { left: 0, right: 0, top: 0, bottom: 40 },
        tooltip: { trigger: 'axis' },
        legend: { show: false },
        xAxis: {
          type: 'category',
          data: ['2025/03/03', '', '', '', '', '', '2025/03/09'],
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: { color: '#000', fontSize: 12, margin: 18 },
          splitLine: { show: false }
        },
        yAxis: {
          type: 'value',
          min: -0.05,
          max: 0.05,
          splitNumber: 2,
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: { color: '#000', fontSize: 12, margin: 12 },
          splitLine: { lineStyle: { color: '#000', opacity: 0.5, width: 1 } }
        },
        series: [
          {
            name: 'dummy',
            type: 'line',
            data: [0.05, 0.03, 0.02, 0.04, 0.05, 0.03, 0.01],
            symbol: 'none',
            lineStyle: { opacity: 0.5 }
          }
        ]
      };
      const option4 = {
        tooltip: {
          trigger: 'item'
        },
        series: [
          {
            name: '资产分布',
            type: 'pie',
            radius: ['50%', '70%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            emphasis: {
              label: {
                show: false,
                fontSize: 40,
                fontWeight: 'bold'
              }
            },
            labelLine: {
              show: false
            },
            data: [
              { value: 0.49, name: '总价值' },
            ]
          }
        ]
      };
      const option5 = {
        backgroundColor: 'transparent',
        grid: { left: 40, right: 20, top: 60, bottom: 40 },
        tooltip: { trigger: 'axis' },
        legend: {
          data: [
            { name: '合计', icon: 'circle' }
          ],
          right: 40,
          top: 20,
          itemWidth: 10,
          itemHeight: 10,
          textStyle: { fontSize: 16 }
        },
        xAxis: {
          type: 'category',
          data: ['2025/03/03', '', '', '', '', '', '2025/03/09'],
          axisLine: { lineStyle: { color: '#000' } },
          axisLabel: { color: '#BDBDBD', fontSize: 16 }
        },
        yAxis: {
          type: 'value',
          min: 0.45,
          max: 0.55,
          axisLine: { show: false },
          axisLabel: { color: '#BDBDBD', fontSize: 16, formatter: '{value}' },
          splitLine: { lineStyle: { color: '#000', opacity: 0.3 } }
        },
        series: [
          {
            name: '合计',
            type: 'line',
            data: [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
            symbol: 'none',
            lineStyle: { color: '#6CA8FF', width: 2 }
          }
        ]
      };
      this.chartInstance1.setOption(option1);
      this.chartInstance2.setOption(option2);
      this.chartInstance3.setOption(option3);
      this.chartInstance4.setOption(option4);
      this.chartInstance5.setOption(option5);
    }
  },
  beforeDestroy() {
    if (this.chartInstance1) this.chartInstance1.dispose();
    if (this.chartInstance2) this.chartInstance2.dispose();
    if (this.chartInstance3) this.chartInstance3.dispose();
    if (this.chartInstance4) this.chartInstance4.dispose();
    if (this.chartInstance5) this.chartInstance5.dispose();
  }
};
</script>

<style scoped>
/* Add any additional custom styles here if needed */
</style>