<template>
    <div>
        <div class="px-[190px] pb-[7px] bg-black">
            <div class="flex justify-between">
                <el-select v-model="network" placeholder="请选择" class="select-network">
                    <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value">
                    </el-option>
                </el-select>
                <div class="flex items-center search-input">
                    <el-input v-model="input1" size="large" placeholder="Please Input">
                        <template #prefix>
                            <div class="w-auto h-full flex items-center pl-[12px]">
                                <i class="pi pi-search text-[18px] text-white"></i>
                            </div>
                        </template>
                    </el-input>
                    <i class="pi pi-briefcase text-[24px] text-white ml-[28px] font-[300]"></i>
                </div>
            </div>
        </div>
        <div v-if="$route.path === '/publicchain/mainnet/home'"
            class="bg-[#583BFF] text-white text-[18px] flex items-center px-[190px] py-[10.5px] gap-[3px]">
            <p>🔔 广告:</p>
            <img src="/images/publicchain/xlayer-small.png" alt="x layer logo" class="w-[20px] h-[20px]" />
            <p>多链支持，无缝资产流转，Meme 币交易尽在 OKX DEX。</p>
            <a href="" class="decoration-solid underline">立即体验</a>
        </div>
        <div v-if="$route.path.includes('/publicchain/mainnet/more') === false" class="mt-[17px] mx-[190px] gap-[15px] flex flex-col xl:flex-row justify-between">
            <div class="flex items-center gap-[9px]">
                <img src="/images/publicchain/xlayer-medium.png" alt="x layer logo" class="w-[50px] h-[50px]" />
                
                <p class="font-[500] text-[20px]">X Layer 浏览器</p>
            </div>
            <MainnetMenu :menu-items="menuItems" />
        </div>
        <div class="px-[190px]">
            <router-view />
        </div>
        <MainnetFooter />
    </div>
</template>
<script>
import MainnetFooter from './footer.vue';
import MainnetMenu from './menu.vue';

export default {
    name: "mainnet",
    components: {
        MainnetFooter,
        MainnetMenu
    },
    data() {
        return {
            options: [
                {
                    value: 'xlayer',
                    label: 'X Layer'
                },
                {
                    value: 'xlayer1',
                    label: 'X Layer 1'
                },
                {
                    value: 'xlayer2',
                    label: 'X Layer 2'
                },
            ],
            network: '',
            input1: '地址/交易/区块/代币',
            langCur: [
                { label: '简体中文/HKD', lang: 'zh', cur: 'HKD', value: 'zh/HKD' },
                { label: '简体中文/CNY', lang: 'zh', cur: 'CNY', value: 'zh/CNY' },
            ],
            selectedLang: '', // v-model for el-select
            menuItems: [
                { index: "1", label: "主网", route: "/publicchain/mainnet/home" },
                {
                    index: "2",
                    label: "区块链",
                    route: "/publicchain/mainnet/blockchain",
                    children: [
                        { index: "2-1", label: "交易列表", route: "/publicchain/mainnet/blockchain/tran" },
                        { index: "2-2", label: "L1 交易列表", route: "/publicchain/mainnet/blockchain/l1tran" },
                        { index: "2-3", label: "L2 交易列表", route: "/publicchain/mainnet/blockchain/l2tran" },
                        { index: "2-4", label: "待确认交易", route: "/publicchain/mainnet/blockchain/confirmedtran" },
                        { index: "2-5", label: "区块列表", route: "/publicchain/mainnet/blockchain/block" },
                        { index: "2-6", label: "批次列表", route: "/publicchain/mainnet/blockchain/batch" },
                        { index: "2-7", label: "区块链", route: "/publicchain/mainnet/blockchain/chain" },
                    ],
                },
                {
                    index: "3",
                    label: "代币 & NFT",
                    route: "/publicchain/mainnet/token",
                    children: [
                        { index: "3-1", label: "代币", route: "/publicchain/mainnet/token/erc20" },
                        { index: "3-2", label: "NFT", route: "/publicchain/mainnet/token/nft" },
                    ],
                },
                {
                    index: "4",
                    label: "开发者",
                    route: "/publicchain/mainnet/developer",
                    children: [
                        { index: "4-1", label: "合约验证", route: "/publicchain/mainnet/developer/verification" },
                        { index: "4-2", label: "合约比对", route: "/publicchain/mainnet/developer/comparison" },
                        { index: "4-3", label: "相似合约搜索", route: "/publicchain/mainnet/developer/contractsearch" },
                        { index: "4-4", label: "字节码反编译", route: "/publicchain/mainnet/developer/decompile" },
                    ],
                },
                {
                    index: "5",
                    label: "生态",
                    route: "/publicchain/mainnet/eco",
                    children: [
                        { index: "5-1", label: "DeFi 排行榜", route: "/publicchain/mainnet/eco/defi" },
                        { index: "5-2", label: "热度趋势项目", route: "/publicchain/mainnet/eco/project" },
                    ],
                },
                {
                    index: "6",
                    label: "更多",
                    route: "/publicchain/mainnet/more",
                    children: [
                        { index: "6-1", label: "代币授权查询", route: "/publicchain/mainnet/more/authorization" },
                        { index: "6-2", label: "大额转账监控", route: "/publicchain/mainnet/more/largetransfer" },
                        { index: "6-3", label: "Gas Tracker", route: "/publicchain/mainnet/more/gastracker" },
                        { index: "6-4", label: "统计数据与图表", route: "/publicchain/mainnet/statistics" },
                    ],
                },
            ],
        }
    },
    mounted() {
        this.$nextTick(() => {
            this.network = this.options[0].value;
            if (this.langCur.length > 0) {
                this.selectedLang = this.langCur[0].value;
            }
        });
    }
}
</script>

<style scoped>
.search-input /deep/ .el-input {
    width: 520px;
    height: 42px;
}

.search-input /deep/ .el-input input {
    background-color: #1A1A1A;
    border: none;
    border-radius: 16px;
    padding-left: 45px !important;
    font-size: 15px;
    color: #fff;
}

.el-select.select-network /deep/ .el-input input {
    background-color: transparent;
    border: none;
    color: #fff;
}

.el-select /deep/ .el-input input {
    background-color: transparent;
    border: solid 1px #1e1e1e;
    border-radius: 0px;
    width: 222px;
    height: 42px;
    padding-left: 45px;
    padding-right: 45px;
}

.subtitle2 {
    font-weight: 400;
    font-size: 20px;
    color: #929292;
}
</style>

<style>
.el-table {
    font-size: 18px;
    color: black;
}

.el-table .el-table__header-wrapper {
    border-top: solid 1px #F3F3F3;
}

.el-table .el-table__row td {
    padding: 0;
}

.el-table .el-table__row .cell {
    display: flex;
    align-items: center;
    min-height: 70px;
    padding: 0;
}

.el-table .el-table__header-wrapper .cell {
    color: black;
    font-weight: 400;
    padding: 0;
    min-height: 62px;
    line-height: 62px;
}

.el-table .el-table__header-wrapper .el-table__header .el-table__cell .cell {
    padding-left: 0px;
    padding-right: 0px;
}

.el-pagination {
    display: flex;
    align-items: center;
}

.el-pagination .el-pager {
    display: flex;
    align-items: center;
    gap: 20px;
}

.el-pagination .el-pager li {
    font-size: 20px;
    color: black !important;
    font-weight: 400;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.el-pagination .el-pager li.active {
    font-size: 20px;
    color: white !important;
    font-weight: 400;
    background-color: black;
    border-radius: 50%;
}

.el-pagination .btn-prev,
.el-pagination .btn-next {
    color: black;
    font-weight: 400;
}

.el-pagination .btn-prev i,
.el-pagination .btn-next i {
    font-size: 16px;
}

.select-page .el-select input {
    border: none;
    padding-left: 100px;
    font-size: 18px;
    color: black;
}
</style>