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
                    <el-button type="secondary" class="menu-select" @click="menuSelect('erc20')">ERC20</el-button>
                    <el-button type="primary" class="menu-select" @click="menuSelect('nft')">NFT</el-button>
                </div>
                <div class="flex items-center gap-[18px]">
                    <div class="select-sort-type">
                        <el-select v-model="tokenType" placeholder="请选择">
                            <template #prefix>
                                <div class="h-full flex items-center text-[18px] pl-[15px] pt-[5px]">协议类型:</div>
                            </template>
                            <el-option :value="'all'" label="全部"></el-option>
                            <el-option :value="'ERC20'" label="ERC20"></el-option>
                            <el-option :value="'ERC721'" label="ERC721"></el-option>
                            <el-option :value="'ERC1155'" label="ERC1155"></el-option>
                        </el-select>
                    </div>
                    <div class="select-sort-time">
                        <el-select v-model="timeRange" placeholder="请选择">
                            <template #prefix>
                                <div class="h-full flex items-center text-[18px] pl-[15px] pt-[5px]">时间范围:</div>
                            </template>
                            <el-option :value="'24h'" label="24 小时"></el-option>
                            <el-option :value="'7d'" label="7 天"></el-option>
                            <el-option :value="'30d'" label="30 天"></el-option>
                            <el-option :value="'90d'" label="90 天"></el-option>
                        </el-select>
                    </div>
                    <div class="flex items-center gap-[8px] text-[18px] ml-[18px]">
                        <i class="pi pi-folder-open text-[17px]"></i>
                        <p>代币收录</p>
                    </div>
                </div>
            </div>
        </div>
        <div class="mt-[24px] mb-[80px]">
            <p>共计 576 个代币 <i class="pi pi-info-circle text-[#929292] text-[15px]"></i></p>
            <el-table :data="tableData" style="width: 100%"
                :default-sort="{ prop: 'numberOfTransfers', order: 'descending' }">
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
                <el-table-column prop="protocolType" label="协议类型" width="160" align="right">
                    <template #default="{ row }">
                        <div class="w-full flex justify-end">
                            <p class="w-auto bg-[#F3F3F3] text-[18px] p-[5px]">{{ row.protocolType }}</p>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="transactionAmount" label="交易额" width="200" align="right" sortable>
                    <template #default="{ row }">
                        <p class="w-full text-[18px] text-right">{{ row.transactionAmount }}</p>
                    </template>
                </el-table-column>
                <el-table-column prop="numberOfTransactions" label="成交数" align="right" sortable>
                    <template #default="{ row }">
                        <p class="w-full text-[18px] text-right">{{ row.numberOfTransactions }}</p>
                    </template>
                </el-table-column>
                <el-table-column prop="numberOfTransfers" label="转账数" align="right" sortable>
                    <template #default="{ row }">
                        <p class="w-full text-[18px] text-right">{{ row.numberOfTransfers }}</p>
                    </template>
                </el-table-column>
                <el-table-column prop="numberOfNFTs" label="NFT 数量" width="160" align="right" sortable>
                    <template #default="{ row }">
                        <p class="w-full text-[18px] text-right">{{ row.numberOfNFTs }}</p>
                    </template>
                </el-table-column>
                <el-table-column prop="numberOfHoldingAddresses" label="持仓地址数" width="160" align="right">
                    <template #default="{ row }">
                        <p class="w-full text-[18px] text-right">{{ row.numberOfHoldingAddresses }}</p>
                    </template>
                </el-table-column>
                <el-table-column prop="firstLaunchTime" label="首次上线时间" width="210" align="right" sortable>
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
            total: 10000,
            tokenType: 'all',
            timeRange: '24h'
        }
    },
    computed: {
        tableData() {
            return Array.from({ length: 20 }, (_, i) => ({
                no: i + 1,
                desc: 'hMERK',
                name: 'Merkly Hyperlane ...',
                protocolType: 'ERC721',
                transactionAmount: '-',
                numberOfTransactions: '0',
                numberOfTransfers: '3',
                numberOfNFTs: '1,255',
                numberOfHoldingAddresses: '670',
                firstLaunchTime: '2024/08/17',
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

.select-sort-type /deep/ .el-select input {
    font-size: 18px;
    padding-left: 100px;
    border-radius: 9999px;
    border-color: #F3F3F3;
    height: 45px;
    width: 200px;
}
.select-sort-time /deep/ .el-select input {
    font-size: 18px;
    padding-left: 100px;
    border-radius: 9999px;
    border-color: #F3F3F3;
    height: 45px;
}
</style>
