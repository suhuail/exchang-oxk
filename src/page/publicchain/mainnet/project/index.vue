<template>
    <div>
        <div class="mt-[30px]">
            <p class="text-[30px] font-[500]">Alpha signals</p>
            <p class="text-[18px] text-[#929292]">通过链上交易和社媒舆情分析的实时数据，发现领先市场的 Alpha 机会</p>
        </div>
        <div class="mt-[37px] bg-[#F3F3F3] h-[1px] mx-[-190px]"></div>
        <p class="mt-[30px] font-[500] text-[20px]">市场概览</p>
        <p class="mt-[14px] text-[18px] text-[#929292]">最新 BTC 价格为 $83,514(
            <span class="text-[#E65372]">-1.31%</span>
            )，大额持有者的净流量为
            <span class="text-[#2EBD85]">+32,880.55</span> BTC(S2.748)，过去 24小时内流入和流出中心化交易所的净转账为 +24,961.28
            BTC(S2.08B)。
        </p>
        <div class="mt-[54px]">
            <div class="flex justify-between items-center">
                <el-tabs v-model="activeName">
                    <el-tab-pane v-for="item in menus" :key="item.name" :label="item.label" :name="item.name"></el-tab-pane>
                </el-tabs>
                <div class="actions">
                    <el-button type="primary">
                        <i class="fa-solid fa-clipboard-list mr-[8px]"></i>
                        反馈表</el-button>
                    <el-button type="primary">
                        <i class="pi pi-filter mr-[8px]"></i>
                        筛选</el-button>
                </div>
            </div>
        </div>
        <div class="mt-[30px]">
            <component :is="activeName"></component>
        </div>
        <div class="mx-[-130px] mt-[160px] mb-[30px]">
            <p class="text-[20px] text-black font-[500] flex items-center gap-[5px]">
                <i class="fa fa-exclamation-circle text-[16px]"></i>
               免责声明:
            </p>
            <p class="mx-[20px] text-[18px] text-black">OKX平台上提供的任何信息仅供参考，并非、也不拟作为财务建议、投资建议、财务咨询服务、交易建议或任何其他建议。0KK不保证该等信息的准确性、完整性或有用性，并且该等信息不应被视为购买或出售数字资产的要
                约。用户应自行负责确定任何交易是否合适。</p>
        </div>
    </div>
</template>

<script>
import projects from './projs.vue'
import contracts from './contracts.vue'
import tokens from './tokens.vue'
import kols from './kols.vue'
export default {
    name: "project",
    components: {
        projects,
        contracts,
        tokens,
        kols
    },
    data() {
        return {
            menus:[
                {
                    name: 'projects',
                    label: '热度趋势项目'
                },
                {
                    name: 'contracts',
                    label: '热门合约'
                },
                {
                    name: 'tokens',
                    label: 'Alpha代币'
                },
                {
                    name: 'kols',
                    label: '头部 KOL'
                }
            ],
            activeName: 'projects',
            showFilter: false,
        }
    }
}
</script>

<style scoped>
.actions /deep/ .el-button {
    background-color: transparent;
    color: black;
    border: 1px solid #F3F3F3;
    border-radius: 999px;
}
</style>
