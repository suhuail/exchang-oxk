<template>
    <div class="mt-[67px] defi">
        <p class="text-[38px] font-[500]">DeFi 排行榜</p>
        <p class="text-[20px] text-[#929292]">通过全方位多维度的数据，发现并分析多条公链上的 DeFi 项目</p>
        <div class="mt-[72px]">
            <div class="flex gap-[10px]">
                <el-button v-for="item in tableList" :key="item.value" :class="active === item.value ? 'active' : ''"
                    @click="active = item.value">{{ item.name }}</el-button>
            </div>
            <div class="mt-[39px] w-full relative">
                <Echart4Defi />
                <div class="toolbar flex items-center gap-[10px] absolute top-[-10px] right-[30px] z-[100]">
                    <el-select v-model="type" class="type">
                        <el-option value="category" label="按类别"></el-option>
                    </el-select>
                    <el-select v-model="time" class="time">
                        <el-option value="year" label="1Y"></el-option>
                        <el-option value="month" label="1M"></el-option>
                        <el-option value="week" label="1W"></el-option>
                        <el-option value="day" label="1D"></el-option>
                    </el-select>
                </div>
            </div>
        </div>
        <div class="mt-[66px] flex flex-col gap-[36px]">
            <p class="text-[28px] font-[500]">DeFi 榜单</p>
            <div class="defi-table flex items-center gap-[16px]">
                <div class="flex">
                    <el-button type="primary">TVL 排名</el-button>
                    <el-button type="primary">稳定币</el-button>
                </div>
                <div class="mx-[6px] w-[1px] h-full bg-[#F3F3F3]">&nbsp;</div>
                <el-input class="search-box" placeholder="搜索项目">
                    <template #prefix>
                        <div class="h-full flex items-center pl-[7px]">
                            <i class="pi pi-search text-[20px] text-black"></i>
                        </div>
                    </template>
                </el-input>
                <el-select v-model="chainName" class="chain">
                    <template #prefix>
                        <div class="flex h-full items-center gap-[5px] pl-[10px]">
                            <p class="text-[15px] text-[#929292] mt-[3px]">链:</p>
                            <img src="/images/publicchain/xlayer-icon.png" class="w-[20px] h-[20px]" alt="" />
                        </div>
                    </template>
                    <el-option value="all" label="全部"></el-option>
                </el-select>
                <el-select v-model="chainType" class="type">
                    <template #prefix>
                        <div class="flex h-full items-center gap-[5px] pl-[10px]">
                            <p class="text-[15px] text-[#929292] mt-[3px]">类型:</p>
                        </div>
                    </template>
                    <el-option value="all" label="全部"></el-option>
                </el-select>
                <i class="pi pi-refresh cursor-pointer"></i>
            </div>
            <div class="">
                <el-table :data="tableData" style="width: 100%" :default-sort="{ prop: 'tvl', order: 'descending' }">
                    <template #empty>
                        <div class="w-full h-[450px] flex flex-col items-center justify-center">
                            <img src="/images/empty.png" alt="empty" class="w-[100px] h-[100px]">
                            <p class="text-[20px] mt-[23px] text-black">暂无数据</p>
                        </div>
                    </template>
                    <el-table-column prop="project" label="项目" width="280"></el-table-column>
                    <el-table-column prop="type" label="类型" width="160"></el-table-column>
                    <el-table-column prop="chain" label="链" width="200"></el-table-column>
                    <el-table-column prop="tvl" label="TVL" width="200" sortable></el-table-column>
                    <el-table-column prop="uaw" label="UAW (24h)" width="200" sortable></el-table-column>
                    <el-table-column prop="token" label="代币" width="400"></el-table-column>
                    <el-table-column prop="tokenPrice" label="代币价格" width="200" sortable></el-table-column>
                    <el-table-column prop="marketCap" label="市值" width="200" sortable></el-table-column>
                    <el-table-column prop="volume24h" label="交易量(24h)" width="200" sortable></el-table-column>
                </el-table>
                <div v-if="total > 0" class="mt-[17px] flex justify-end">
                    <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange"
                        :current-page="currentPage" :page-size="pageSize" layout="prev, pager, next" :total="total"
                        :pager-count="5">
                    </el-pagination>
                    <div class="select-page">
                        <el-select v-model="pageSize" placeholder="">
                            <template #prefix>
                                <div class="h-full flex items-center text-[18px] pl-[15px] text-black">每页显示:</div>
                            </template>
                            <el-option :value="10" label="10条内容"></el-option>
                            <el-option :value="20" label="20条内容"></el-option>
                            <el-option :value="50" label="50条内容"></el-option>
                            <el-option :value="100" label="100条内容"></el-option>
                        </el-select>
                    </div>
                </div>
            </div>
        </div>
        <p class="mt-[24px] text-[35px] font-[500]">探索更多数据专题页</p>
        <div class="mt-[50px] grid grid-cols-3">
            <div class="flex flex-col justify-between mt-[44px] mt-[44px] mr-[50px] mb-[60px] ml-[45px] gap-[110px]">
                <div>
                    <p class="text-[26px]">热门合约</p>
                    <p class="mt-[30px] text-[18px] text-[#929292]">通过链上合约交互数据，探索不同公链上最热门的合约</p>
                </div>
                <img src="/images/publicchain/fav-doc.png" class="w-[100px] h-[100px]" alt="">
            </div>
            <div class="flex flex-col justify-between mt-[44px] mt-[44px] mr-[50px] mb-[60px] ml-[45px] gap-[110px]">
                <div>
                    <p class="text-[26px]">热度趋势项目</p>
                    <p class="mt-[30px] text-[18px] text-[#929292]">通过链上交互数据及社交媒体数据探索不同公链的热度趋势项目</p>
                </div>
                <img src="/images/publicchain/hot-trend.png" class="w-[100px] h-[100px]" alt="">
            </div>
            <div class="flex flex-col justify-between mt-[44px] mt-[44px] mr-[50px] mb-[60px] ml-[45px] gap-[110px]">
                <div>
                    <p class="text-[26px]">大额转账监控</p>
                    <p class="mt-[30px] text-[18px] text-[#929292]">提供链上实时大额代币转账数据，助您轻松了解市场动向</p>
                </div>
                <img src="/images/publicchain/transfer.png" class="w-[100px] h-[100px]" alt="">
            </div>
        </div>
    </div>
</template>
<script>
import Echart4Defi from "../../../components/echart4Defi.vue";

export default {
    name: "defi",
    components: {
        Echart4Defi
    },
    data() {
        return {
            tableList: [
                {
                    name: "TVL 排名",
                    value: "TVL"
                },
                {
                    name: "稳定币",
                    value: "stablecoin"
                },
                {
                    name: "DEX",
                    value: "DEX"
                },
                {
                    name: "借贷",
                    value: "Lending"
                },
                {
                    name: "其他",
                    value: "Other"
                }
            ],
            active: "TVL",
            type: "category",
            time: "year",
            chainName: "all",
            chainType: "all",
            tableData: [],
            total: 0,
            currentPage: 1,
            pageSize: 10
        }
    },
    methods: {
        handleSizeChange(val) {
            this.pageSize = val;
            this.currentPage = 1;
            this.fetchData();
        },
        handleCurrentChange(val) {
            this.currentPage = val;
            this.fetchData();
        },
    },
    mounted() {
    }
}

</script>
<style scoped>
.defi /deep/ .el-button {
    background-color: #F3F3F3;
    color: #000;
    border: none;
    border-radius: 5px;
    font-size: 18px;
    padding: 6px 12px;
    line-height: 25px;
}

.defi /deep/ .el-button.active {
    background-color: #000;
    color: #fff;
}


.toolbar /deep/ .el-select .el-input input {
    font-size: 16px;
    border-top-left-radius: 10px;
    border-bottom-left-radius: 10px;
    border-color: #F3F3F3;
    padding: 10px;
    height: 45px;
    max-width: 300px;
    width: 100%;
    padding-left: 40px;
}

.toolbar /deep/ .el-select.type .el-input input {
    max-width: 152px;
}

.toolbar /deep/ .el-select.time .el-input input {
    max-width: 100px;
}


.defi-table /deep/ .el-select .el-input input {
    font-size: 16px;
    border-top-left-radius: 10px;
    border-bottom-left-radius: 10px;
    border-color: #F3F3F3;
    padding: 10px;
    height: 45px;
    max-width: 300px;
    width: 100%;
    padding-left: 60px;
    border-radius: 999px;
}

.defi-table /deep/ .el-select.chain .el-input input {
    max-width: 160px;
}

.defi-table /deep/ .el-select.type .el-input input {
    max-width: 150px;
}


.defi-table /deep/ .el-input.search-box {
    max-width: 240px;
}

.defi-table /deep/ .el-input.search-box .el-input__inner {
    border-radius: 999px;
    padding-left: 40px;
    font-size: 15px;
}


.el-table /deep/ .el-table__header-wrapper th .cell {
    display: flex;
    align-items: center;
}

.el-table /deep/ .el-table__header-wrapper th.is-right .cell {
    justify-content: flex-end;
}

.el-table /deep/ .caret-wrapper {
    order: -1;
}

.el-table /deep/ .caret-wrapper .sort-caret.ascending {
    border-bottom-color: black;
}

.el-table /deep/ .caret-wrapper .sort-caret.descending {
    border-top-color: black;
}

.el-table /deep/ .ascending .sort-caret.ascending {
    border-bottom-color: transparent;
}

.el-table /deep/ .ascending .sort-caret.descending {
    border-top-color: #432CCA;
}

.el-table /deep/ .descending .sort-caret.ascending {
    border-bottom-color: transparent;
}

.el-table /deep/ .descending .sort-caret.descending {
    border-top-color: #432CCA;
}
</style>