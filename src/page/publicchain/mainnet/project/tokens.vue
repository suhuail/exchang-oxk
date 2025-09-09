<template>
    <div class="">
        <div class="projs-table flex items-center gap-[16px]">
            <el-select v-model="chainName" class="chain">
                <template #prefix>
                    <div class="flex h-full items-center gap-[5px] pl-[10px]">
                        <p class="text-[15px] text-[#929292] mt-[3px]">链:</p>
                        <img src="/images/publicchain/xlayer-icon.png" class="w-[20px] h-[20px]" alt="" />
                    </div>
                </template>
                <el-option value="all" label="全部"></el-option>
            </el-select>
            <el-select v-model="tokenName" class="token">
                <template #prefix>
                    <div class="flex h-full items-center gap-[5px] pl-[10px]">
                        <p class="text-[15px] text-[#929292] mt-[3px]">代币:</p>
                        <img src="/images/publicchain/xlayer-icon.png" class="w-[20px] h-[20px]" alt="" />
                    </div>
                </template>
                <el-option value="all" label="全部"></el-option>
            </el-select>
            <el-select v-model="period" class="period">
                <template #prefix>
                    <div class="flex h-full items-center gap-[5px] pl-[10px]">
                        <p class="text-[15px] text-[#929292] mt-[3px]">周期:</p>
                    </div>
                </template>
                <el-option value="24h" label="24H"></el-option>
                <el-option value="7d" label="7D"></el-option>
                <el-option value="30d" label="30D"></el-option>
            </el-select>
            <el-select v-model="kol" class="kol">
                <template #prefix>
                    <div class="flex h-full items-center gap-[5px] pl-[10px]">
                        <p class="text-[15px] text-[#929292] mt-[3px]">提及的 KOL:</p>
                        <img src="/images/publicchain/xlayer-icon.png" class="w-[20px] h-[20px]" alt="" />
                    </div>
                </template>
                <el-option value="all" label="全部"></el-option>
            </el-select>
        </div>
        <div class="mt-[15px]">
            <el-table :data="tableData" style="width: 100%" :default-sort="{ prop: 'tvl', order: 'descending' }">
                <template #empty>
                    <div class="w-full h-[450px] flex flex-col items-center justify-center">
                        <img src="/images/empty.png" alt="empty" class="w-[100px] h-[100px]">
                        <p class="text-[20px] mt-[23px] text-black">暂无数据</p>
                    </div>
                </template>
                <el-table-column prop="token" label="代币" width="220">
                    <template #default="{ row }">
                        <div class="flex items-center gap-[10px]">
                            <div class="w-[50px] h-[46px] relative">
                                <img :src="row.coinImg" alt="" class="absolute top-[0] left-[0] w-[46px] h-[46px]">
                                <img :src="row.chainImg" alt="" class="absolute bottom-[0] right-[0] w-[20px] h-[20px]">
                            </div>
                            <div>
                                <p class="text-[18px]"> {{ row.token }} </p>
                                <p class="text-[18px] text-[#929292]"> {{ row.name }} </p>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="price" label="价格" width="170"></el-table-column>
                <el-table-column prop="change1d" label="1D (%)" width="150" sortable>
                    <template #default="{ row }">
                        <div class="flex items-center gap-[5px]">
                            <i v-if="row.change1d > 0" class="fa fa-caret-up text-[#31BD65]"></i>
                            <i v-if="row.change1d < 0" class="fa fa-caret-down text-[#E65372]"></i>
                            <p v-if="row.change1d > 0" class="text-[18px] text-[#31BD65]"> {{ row.change1d + '%' }} </p>
                            <p v-else-if="row.change1d < 0" class="text-[18px] text-[#E65372]"> {{ Math.abs(row.change1d) +
                                '%' }}
                            </p>
                            <p v-else class="text-[18px]">0%</p>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="change1w" label="1W (%)" width="150" sortable>
                    <template #default="{ row }">
                        <div class="flex items-center gap-[5px]">
                            <i v-if="row.change1w > 0" class="fa fa-caret-up text-[#31BD65]"></i>
                            <i v-if="row.change1w < 0" class="fa fa-caret-down text-[#E65372]"></i>
                            <p v-if="row.change1w > 0" class="text-[18px] text-[#31BD65]"> {{ row.change1w + '%' }} </p>
                            <p v-else-if="row.change1w < 0" class="text-[18px] text-[#E65372]"> {{ Math.abs(row.change1w) +
                                '%' }}
                            </p>
                            <p v-else class="text-[18px]">0%</p>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="change1m" label="1M (%)" width="150" sortable>
                    <template #default="{ row }">
                        <div class="flex items-center gap-[5px]">
                            <i v-if="row.change1m > 0" class="fa fa-caret-up text-[#31BD65]"></i>
                            <i v-if="row.change1m < 0" class="fa fa-caret-down text-[#E65372]"></i>
                            <p v-if="row.change1m > 0" class="text-[18px] text-[#31BD65]"> {{ row.change1m + '%' }} </p>
                            <p v-else-if="row.change1m < 0" class="text-[18px] text-[#E65372]"> {{ Math.abs(row.change1m) +
                                '%' }}
                            </p>
                            <p v-else class="text-[18px]">0%</p>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="kol" label="提及的 KOL" min-width="200" sortable>
                    <template #default="{ row }">
                        <div class="flex gap-[2px]">
                            <div class="flex flex-wrap">
                                <img src="/images/kol-alpha.png" alt="" class="w-[30px] h-[30px] rounded-full">
                                <img v-for="item in Array(3)" :key="item" src="/images/kol-alpha.png" alt=""
                                    class="w-[30px] h-[30px] rounded-full ml-[-3px]">
                            </div>
                            <p class="text-[18px]"> {{ row.kol > 0 ? '+' + row.kol : row.kol }} </p>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="richgrowth" label="富豪地址余额增长数" width="220" sortable></el-table-column>
                <el-table-column prop="holdergrowth" label="持有者增长数" width="170" sortable></el-table-column>
                <el-table-column prop="id" label="">
                    <template #default="{ row }">
                        <el-button type="primary" @click="handleClick(row.id)">交易</el-button>
                    </template>
                </el-table-column>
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
</template>

<script>
export default {
    name: 'as-tokens',
    data() {
        return {
            chainName: "all",
            chainType: "all",
            type1: "all",
            tokenName: "all",
            period: "24h",
            kol: "all",
            currentPage: 1,
            pageSize: 20,
            total: 40,
        }
    },
    methods: {
        handleSizeChange(val) {
            this.pageSize = val;
        },
        handleCurrentChange(val) {
            this.currentPage = val;
        },
        handleClick(id) {
            console.log(id);
        }
    },
    computed: {
        tableData() {
            return Array.from({ length: 20 }, (_, i) => ({
                id: i + 1,
                coinImg: '/images/coins/usdc.png',
                chainImg: '/images/coins/eth.png',
                token: 'Tether UKD',
                name: 'USDT',
                price: '$0.53',
                change1d: -23.42,
                change1w: -23.42,
                change1m: -5.05,
                kol: +2,
                richgrowth: '$589.36',
                holdergrowth: 15,
            }));
        }
    }
};
</script>

<style scoped>
.projs-table /deep/ .el-select .el-input input {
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

.projs-table /deep/ .el-select.chain .el-input input {
    max-width: 160px;
}

.projs-table /deep/ .el-select.token .el-input input {
    max-width: 160px;
    padding-left: 80px;
}

.projs-table /deep/ .el-select.period .el-input input {
    max-width: 120px;
}

.projs-table /deep/ .el-select.kol .el-input input {
    max-width: 220px;
    padding-left: 130px;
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

.el-table /deep/ .el-button {
    background: black;
    color: white;
    border-radius: 1000px;
    font-size: 15px;
    padding: 5px 25px;
    max-width: 80px;
    max-height: 31px;
    text-align: center;
}
</style>
