<template>
    <div>
        <p class="my-[28px] text-[26px] font-[500]">统计数据与图表</p>
        <div class="mx-[-190px] h-[1px] border-[1px] border-[#F3F3F3]"></div>
        <div class="flex flex-col lg:flex-row">
            <div class="flex flex-row lg:flex-col pt-[20px] pr-[15px] gap-[16px] sticky top-[90px] self-start">
                <div v-for="item in menuItems" :key="item.name" class="w-[212px] h-[50px] px-[20px] py-[12px] cursor-pointer hover:bg-[#F8F7FF]"
                    :class="activeMenuItem === item.name ? 'text-[#432CCA] bg-[#F8F7FF]' : 'text-black bg-white'">
                    <p class="text-[18px] font-[500]" @click="handleMenuItemClick(item)">{{ item.label }}</p>
                </div>
            </div>
            <div class="flex-1 px-[30px] py-[20px] border-l-[1px] border-[#F3F3F3] flex flex-col gap-[46px]">
                <div id="market">
                    <p class="text-[20px] font-[500]">市场数据</p>
                    <div class="mt-[13px] grid grid-cols-3 gap-[30px]">
                        <div v-for="item in marketItems" :key="item.name"
                            class="px-[20px] py-[16px] flex flex-col gap-[27px]">
                            <p class="text-[18px] text-black">{{ item.label }}</p>
                            <Echart4Stats :xLabel="item.xLabel" :yLabel="item.yLabel" :chartData="item.chartData" />
                        </div>
                    </div>
                </div>
                <div id="chain">
                    <p class="text-[20px] font-[500]">链上数据</p>
                    <div class="mt-[13px] grid grid-cols-3 gap-[30px]">
                        <div v-for="item in chainItems" :key="item.name"
                            class="px-[20px] py-[16px] flex flex-col gap-[27px]">
                            <p class="text-[18px] text-black">{{ item.label }}</p>
                            <Echart4Stats :xLabel="item.xLabel" :yLabel="item.yLabel" :chartData="item.chartData" />
                        </div>
                    </div>
                </div>
                <div id="network">
                    <p class="text-[20px] font-[500]">网络数据</p>
                    <div class="mt-[13px] grid grid-cols-3 gap-[30px]">
                        <div v-for="item in networkItems" :key="item.name"
                            class="px-[20px] py-[16px] flex flex-col gap-[27px]">
                            <p class="text-[18px] text-black">{{ item.label }}</p>
                            <Echart4Stats :xLabel="item.xLabel" :yLabel="item.yLabel" :chartData="item.chartData" />
                        </div>
                    </div>
                </div>
                <div id="head">
                    <p class="text-[20px] font-[500]">头部数据</p>
                    <div class="mt-[13px] grid grid-cols-3 gap-[30px]">
                        <div v-for="item in headItems" :key="item.name"
                            class="px-[20px] py-[16px] flex flex-col gap-[27px]">
                            <p class="text-[18px] text-black">{{ item.label }}</p>
                            <Echart4Stats :xLabel="item.xLabel" :yLabel="item.yLabel" :chartData="item.chartData" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import Echart4Stats from './stats/echart4Stats.vue';
export default {
    name: 'statistics',
    components: {
        Echart4Stats
    },
    data() {
        return {
            activeMenuItem: 'market',
            menuItems: [
                { index: "1", label: "市场数据", name: "market" },
                { index: "2", label: "链上数据", name: "chain" },
                { index: "3", label: "网络数据", name: "network" },
                { index: "4", label: "头部数据", name: "head" },
            ],
            marketItems: ["OKB价格(USD) 走势图", "OKB 市值(USD)走势图"].map((label, index) => ({
                index: index + 1,
                label: label,
                xLabel: Array.from({ length: 50 }).map((_, i) => {
                    const base = new Date('2024/03/31');
                    base.setDate(base.getDate() + i * 7);
                    const year = base.getFullYear();
                    const month = String(base.getMonth() + 1).padStart(2, '0');
                    const day = String(base.getDate()).padStart(2, '0');
                    return `${year}/${month}/${day}`;
                }),
                yLabel: Array.from({ length: 10 }).map((_, i) => i * 10),
                chartData: Array.from({ length: 50 }).map((_, i) => Math.random()).reduce((arr, cur) => { arr.push(cur < 0.5 ? Number(arr[arr.length - 1] + cur * 5) : Number(arr[arr.length - 1] - cur * 5)); return arr }, [100])
            })),
            chainItems: ["日交易数走势图", "ERC-20 代币转账数走势图", "地址数走势图",
                "平均区块大小走势图", "平均区块大小走势图", "平均 Gas 价格走势图",
                "平均 Gas 限额走势图", "总 Gas 消耗走势图", "区块数量及奖励走势图",
                "活跃地址数走势图", "ERC-20 活跃地址数走势图", "平均交易手续费走势图"].map((label, index) => ({
                    index: index + 1,
                    label: label,
                    xLabel: Array.from({ length: 50 }).map((_, i) => {
                        const base = new Date('2024/03/31');
                        base.setDate(base.getDate() + i * 7);
                        const year = base.getFullYear();
                        const month = String(base.getMonth() + 1).padStart(2, '0');
                        const day = String(base.getDate()).padStart(2, '0');
                        return `${year}/${month}/${day}`;
                    }),
                    yLabel: Array.from({ length: 10 }).map((_, i) => i * 10),
                    chartData: Array.from({ length: 50 }).map((_, i) => Math.random()).reduce((arr, cur) => { arr.push(cur < 0.5 ? Number(arr[arr.length - 1] + cur * 5) : Number(arr[arr.length - 1] - cur * 5)); return arr }, [100])
                })),
            networkItems: ["网络交易费走势图"].map((label, index) => ({
                index: index + 1,
                label: label,
                xLabel: Array.from({ length: 50 }).map((_, i) => {
                    const base = new Date('2024/03/31');
                    base.setDate(base.getDate() + i * 7);
                    const year = base.getFullYear();
                    const month = String(base.getMonth() + 1).padStart(2, '0');
                    const day = String(base.getDate()).padStart(2, '0');
                    return `${year}/${month}/${day}`;
                }),
                yLabel: Array.from({ length: 10 }).map((_, i) => i * 10),
                chartData: Array.from({ length: 50 }).map((_, i) => Math.random()).reduce((arr, cur) => { arr.push(cur < 0.5 ? Number(arr[arr.length - 1] + cur * 5) : Number(arr[arr.length - 1] - cur * 5)); return arr }, [100])
            })),
            headItems: ["DEX 交易行为"].map((label, index) => ({
                index: index + 1,
                label: label,
                xLabel: Array.from({ length: 50 }).map((_, i) => {
                    const base = new Date('2024/03/31');
                    base.setDate(base.getDate() + i * 7);
                    const year = base.getFullYear();
                    const month = String(base.getMonth() + 1).padStart(2, '0');
                    const day = String(base.getDate()).padStart(2, '0');
                    return `${year}/${month}/${day}`;
                }),
                yLabel: Array.from({ length: 10 }).map((_, i) => i * 10),
                chartData: Array.from({ length: 50 }).map((_, i) => Math.random()).reduce((arr, cur) => { arr.push(cur < 0.5 ? Number(arr[arr.length - 1] + cur * 5) : Number(arr[arr.length - 1] - cur * 5)); return arr }, [100])
            })),
        }
    },
    methods: {
        handleMenuItemClick(item) {
            this.activeMenuItem = item.name;
            document.getElementById(item.name).scrollIntoView({ behavior: 'smooth' });
        },
    },
}
</script>