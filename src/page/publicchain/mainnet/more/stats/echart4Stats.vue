<template>
    <div ref="chartRef" class="min-h-[100px]" :style="{ height: this.height + 'px' }"></div>
</template>

<script>
import * as echarts from 'echarts';

export default {
    name: 'echart4Stats',
    props: {
        chartData: { type: Array, default: () => [] },
        xLabel: { type: Array, default: () => [] },
        yLabel: { type: Array, default: () => [] },
    },
    data() {
        return {
            chart: null,
            height: 300,
            aspectRatio: 1.5,
        };
    },
    mounted() {
        this.initChart();
        this.resizeChart();
        window.addEventListener("resize", this.resizeChart);
    },
    methods: {
        initChart() {
            if (!this.$refs.chartRef) return;
            this.chart = echarts.init(this.$refs.chartRef);
            const option = {
                title: {},
                tooltip: {
                    trigger: 'axis'
                },
                grid: {
                    left: '0',
                    right: '0',
                    bottom: '0',
                    top: '0',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: this.xLabel,
                    axisLine: { show: false },
                    axisTick: { show: false },
                },
                yAxis: {
                    type: 'value',
                    splitLine: {
                        lineStyle: {
                            type: 'dashed'
                        }
                    },
                    axisLabel: { show: false },
                    axisLine: { show: false },
                    axisTick: { show: false },
                },
                series: [
                    {
                        type: 'line',
                        smooth: true,
                        data: this.chartData,
                        lineStyle: {
                            color: '#8B91FF'
                        },
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                { offset: 0, color: '#8B91FF33' },
                                { offset: 1, color: '#73737300' }
                            ])
                        },
                        symbol: 'none'
                    }
                ]
            };

            this.chart.setOption(option);
            window.addEventListener('resize', this.chart.resize);
        },
        resizeChart() {
            if (!this.chart) {
                this.$nextTick(() => {
                    this.resizeChart();
                });
                return;
            } else {
                this.height = this.$refs.chartRef.clientWidth / this.aspectRatio;
                this.$nextTick(() => {
                    this.chart.resize();
                });
            }
        },
    },
    beforeDestroy() {
        if (this.chart) {
            window.removeEventListener('resize', this.chart.resize);
            this.chart.dispose();
        }
    }
};
</script>

<style scoped>
/* Optional styling */
</style>