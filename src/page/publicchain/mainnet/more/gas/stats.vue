<template>
    <div class="px-[30px] pt-[33px] pb-[40px] border-[1px] border-[#F3F3F3] rounded-[10px]">
        <div class="w-full flex justify-between">
            <div class="flex gap-[9px] gas-stats-menu">
                <el-button class="selected">Gas 价格均值</el-button>
                <el-button>Gas 价格历史走势</el-button>
            </div>
            <div class="flex gap-[10px] items-center">
                <a class="flex gap-[3px] items-center"><i class="pi pi-info-circle text-[#929292] text-[18px]"></i>
                    <p class="text-[#432CCA] text-[18px]">高速</p>
                </a>
                <div class="w-[1.4px] h-full bg-[#F3F3F3]">&nbsp;</div>
                <a>
                    <p class="text-black text-[18px]">极速</p>
                </a>
            </div>
        </div>
        <p class="mt-[15px] text-[18px] text-[#929292]">根据您的时区 UTC+8 自动调整</p>
        <div class="mt-[15px] w-full flex justify-between">
            <HeatMapChart :yLabel="days" :xLabel="hours" :mapData="mapData" :aspectRatio="2.3" />
        </div>
    </div>
</template>
<script>
import HeatMapChart from '@/components/heatMapChart.vue'
export default {
    name: 'gas-stats',
    components: {
        HeatMapChart
    },
    data() {
        return {
            days: [
                "星期日,03/30",
                "星期一,03/31",
                "星期二,04/01",
                "星期三,04/02",
                "星期四,04/03",
                "星期五,04/04",
                "星期六,04/05",
            ],
            hours: Array.from({ length: 24 }, (_, i) =>
                i.toString().padStart(2, "0")
            ),
            mapData: Array.from({ length: 7 * 24 }, (_, i) =>
                ([Math.floor(i / 7), i % 7, Math.floor(Math.random() * 5 + 5)])
            ),
        }
    },
}
</script>
<style>
.el-button.selected {
    background-color: #000;
    color: #fff;
    border: none;
    border-radius: 5px;
    font-weight: normal;
    font-size: 18px;
    padding-top: 13px;
    padding-bottom: 13px;
}
.el-button {
    background-color: #F3F3F3;
    color: #000;
    border: none;
    border-radius: 5px;
    font-size: 18px;
    padding: 13px;
}
</style>