<template>
    <div>
        <div class="text-black text-[18px] flex items-center pt-[17px] pb-[30px] gap-[3px]">
            <p>🔔 广告:</p>
            <img src="/images/publicchain/xlayer-small.png" alt="x layer logo" class="w-[20px] h-[20px]" />
            <p>进入 Onchain Portal，发现热门加密话题、趋势代币和优质 DApp 推荐。</p>
            <a href="" class="decoration-solid underline">立即体验</a>
        </div>
        <div class="flex flex-col gap-[38px]">
            <p class="text-[26px] font-[500]">代币列表</p>
            <div class="w-full flex justify-between items-center">
                <div>
                    <el-button type="primary" class="menu-select" @click="menuSelect('erc20')">ERC20</el-button>
                    <el-button type="secondary" class="menu-select" @click="menuSelect('nft')">NFT</el-button>
                </div>
                <div class="flex items-center gap-[8px] text-[18px]">
                    <i class="pi pi-folder-open text-[17px]"></i>
                    <p>代币收录</p>
                </div>
            </div>
        </div>
        <div class="mt-[24px] mb-[80px]">
            <el-table :data="tableData" style="width: 100%" :default-sort="{ prop: 'transactionAmount', order: 'descending' }">
                <template #empty>
                    <div class="w-full h-[450px] flex flex-col items-center justify-center">
                        <img src="/images/empty.png" alt="empty" class="w-[100px] h-[100px]">
                        <p class="text-[20px] mt-[23px] text-black">暂无数据</p>
                    </div>
                </template>
                <el-table-column prop="no" label="#" width="75"> </el-table-column>
                <el-table-column prop="name" label="名称" width="280">
                    <template #default="{ row }">
                        <div class="w-full flex items-center gap-[8px] my-[20px]">
                            <img src="/images/coins/tether.png" alt="" class="w-[46px] h-[46px]">
                            
                            <div class="flex-1 flex flex-col text-[18px]">
                                <p>{{ row.name }}</p>
                                <p class="text-[#929292]">{{ row.desc }}</p>
                            </div>
                            <p class="text-[#31BD65] text-[18px] bg-[#F2FFF7] p-[10px]">买入</p>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="price" label="价格(涨跌幅)" width="160" align="right" sortable>
                    <template #default="{ row }">
                        <div class="w-full flex flex-col items-end justify-center gap-[8px]">
                            <p class="text-[18px]">{{ row.price }}</p>
                            <div class="flex items-center gap-[10px]">
                                <i v-if="Number(row.rate) > 0" class="pi pi-angle-up text-[15px] text-[#929292]"></i>
                                <i v-if="Number(row.rate) < 0" class="pi pi-angle-down text-[15px] text-[#EB4747]"></i>
                                <p :class="Number(row.rate) < 0 ? 'text-[#EB4747]' : 'text-[#929292]'">{{ row.rate }}%</p>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="transactionAmount" label="交易金额 (24h)" width="200" align="right" sortable>
                    <template #default="{ row }">
                        <p class="w-full text-[18px] text-right">{{ row.transactionAmount }}</p>
                    </template>
                </el-table-column>
                <el-table-column prop="marketValue" label="市值" align="right" sortable>
                    <template #default="{ row }">
                        <p class="w-full text-[18px] text-right">{{ row.marketValue }}</p>
                    </template>
                </el-table-column>
                <el-table-column prop="lockedMarketValue" label="锁仓市值" align="right" sortable>
                    <template #default="{ row }">
                        <p class="w-full text-[18px] text-right">{{ row.lockedMarketValue }}</p>
                    </template>
                </el-table-column>
                <el-table-column prop="numberOfHoldingAddresses" label="持仓地址数" width="136" align="right">
                    <template #default="{ row }">
                        <p class="w-full text-[18px] text-right">{{ row.numberOfHoldingAddresses }}</p>
                    </template>
                </el-table-column>
                <el-table-column prop="firstLaunchTime" label="首次上线时间" width="136" align="right" sortable>
                    <template #default="{ row }">
                        <p class="w-full text-[18px] text-right">{{ row.firstLaunchTime }}</p>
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
    name: "l1tran",
    data() {
        return {
            currentPage: 1,
            pageSize: 20,
            total: 10000
        }
    },
    computed: {
        tableData() {
            return Array.from({ length: 20 }, (_, i) => ({
                no: i + 1,
                desc: 'Tether UKD',
                name: 'USDT',
                price: '$0.9997',
                rate: '-0.03',
                transactionAmount: '$157.578',
                marketValue: '$144,004,033,764',
                lockedMarketValue: '$102,642',
                numberOfHoldingAddresses: '165,549',
                firstLaunchTime: '2024/03/31',
            }));
        }
    },
    methods: {
        menuSelect(type) {
            this.$router.push(`/publicchain/mainnet/token/${type}`);
        },
        handleSizeChange(val) {
            console.log(val);
        },
        handleCurrentChange(val) {
            console.log(val);
        }
    }
}
</script>
<style scoped>
.menu-select.el-button {
    border-radius: 1000px;
}

.el-button.menu-select.el-button--secondary {
    background: #F3F3F3;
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
