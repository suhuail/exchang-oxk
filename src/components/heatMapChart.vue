<template>
    <div ref="chartRef" class="w-full min-h-[100px]" :style="{ height: this.height + 'px' }"></div>
</template>

<script>
import * as echarts from "echarts";

export default {
    name: "ActivityHeatmap",
    props: {
        xLabel: { type: Array, default: () => [] },
        yLabel: { type: Array, default: () => [] },
        mapData: { type: Array, default: () => [] },
        minValue: { type: Number, default: 5 },
        maxValue: { type: Number, default: 10 },
        aspectRatio: { type: Number, default: 2.1 }
    },
    data() {
        return {
            chartInstance: null,
            height: 200,
        };
    },
    mounted() {
        this.initChart();
        this.resizeChart();
        window.addEventListener("resize", this.resizeChart);
    },
    beforeDestroy() {
        if (this.chartInstance) {
            window.removeEventListener("resize", this.resizeChart);
            this.chartInstance.dispose();
        }
    },
    methods: {
        // Generate mock data (replace with real data if needed)
        initChart() {
            if (!this.$refs.chartRef) return;
            this.chartInstance = echarts.init(this.$refs.chartRef);

            this.chartInstance.setOption({
                tooltip: {
                    position: "top",
                    formatter: (params) => {
                        const [hour, day, value] = params.value;
                        return `${this.yLabel[day]}<br/>${this.xLabel[hour]}:00 - ${+this.xLabel[hour] + 1}:00<br/>Value: ${value}`;
                    },
                },
                grid: {
                    top: "0px",
                    left: this.yLabel.length * 15 + "px",
                    right: "0px",
                    bottom: "70px",
                },
                xAxis: {
                    type: "category",
                    data: this.xLabel,
                    splitArea: { show: true },
                    axisLine: { show: false },
                    axisTick: { show: false },
                    axisLabel: {
                        formatter: (value, index) => {
                            return index % 3 === 0 ? value : "";
                        }
                    }
                },
                yAxis: {
                    type: "category",
                    data: this.yLabel,
                    splitArea: { show: true },
                    axisLine: { show: false },
                    axisTick: { show: false },
                },
                visualMap: {
                    type: 'continuous',
                    min: this.minValue,
                    max: this.maxValue,
                    calculable: true,
                    orient: "horizontal",
                    left: "center",
                    bottom: "0px",
                    inRange: {
                        color: ["#D3CBFF", "#432CCA"],
                    },
                    itemWidth: 13,           // Thickness of bar
                    itemHeight: 200,         // Length of bar
                    handleIcon: 'rect',
                    // text: [this.maxValue.toString(), this.minValue.toString()],   // Custom labels
                },
                graphic: [
                    {
                        type: 'text',
                        left: 'center',
                        bottom: 25, // adjust to be above visualMap
                        style: {
                            text: '(Hours)',
                            fill: '#000',
                            textAlign: 'center'
                        }
                    }
                ],
                series: [
                    {
                        name: "Activity",
                        type: "heatmap",
                        data: this.mapData,
                        label: {
                            show: false,
                        },
                        itemStyle: {
                            borderWidth: 1.5,             // ← adds visible gap
                            borderColor: "white",
                        },
                        emphasis: {
                            itemStyle: {
                                shadowBlur: 5,
                                shadowColor: "rgba(0,0,0,0.3)",
                            },
                        },
                    },
                ],
            });
        },
        resizeChart() {
            if (!this.chartInstance) return;
            this.height = this.$refs.chartRef.clientWidth / this.aspectRatio;
            this.$nextTick(() => {
                this.chartInstance.resize();
            });
        },
    },
};
</script>