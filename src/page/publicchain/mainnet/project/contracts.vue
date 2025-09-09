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
            <el-select v-model="chainType" class="type">
                <template #prefix>
                    <div class="flex h-full items-center gap-[5px] pl-[10px]">
                        <p class="text-[15px] text-[#929292] mt-[3px]">类型:</p>
                    </div>
                </template>
                <el-option value="all" label="全部"></el-option>
            </el-select>
            <el-select v-model="type1" class="type">
                <template #prefix>
                    <div class="flex h-full items-center gap-[5px] pl-[10px]">
                        <p class="text-[15px] text-[#929292] mt-[3px]">H:</p>
                    </div>
                </template>
                <el-option value="all" label="睢图"></el-option>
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
                <el-table-column prop="ranking" label="排名" width="120" sortable></el-table-column>
                <el-table-column prop="contract" label="合约地址" width="260">
                    <template #default="{ row }">
                        <div class="flex items-center gap-[10px]">
                            <i class="pi pi-file text-[#929292] cursor-pointer" />
                            <p class="text-[18px] text-[#432CCA]"> {{ row.contract }} </p>
                            <i class="pi pi-clone text-[#929292] cursor-pointer" />
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="project" label="项目/代币/NFT" width="260">
                    <template #default="{ row }">
                        <div class="flex items-center gap-[10px]">
                            <img :src="row.icon" class="w-[46px] h-[46px]" alt="">
                            <div class="flex flex-col">
                                <p class="text-[18px]"> {{ row.project }} </p>
                                <p class="text-[18px] text-[#929292]"> {{ row.coin }} </p>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="chain" label="链" width="180">
                    <template #default="{ row }">
                        <div class="flex items-center">
                            <img v-for="item in row.chain" :key="item" :src="`/images/coins/${item}.png`"
                            
                                class="w-[30px] h-[30px]">
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="uaw" label="UAW (4h)" width="180" sortable>
                    <template #default="{ row }">
                        <p class="text-[18px]"> {{ Number(row.uaw).toLocaleString() }} </p>
                    </template>
                </el-table-column>
                <el-table-column prop="gasFee" label="Gas 费 (4h)" sortable>
                    <template #default="{ row }">
                        <p class="text-[18px]"> {{ '$' + row.gasFee.toString() }} </p>
                    </template>
                </el-table-column>
                <el-table-column prop="transaction" label="交易数(4h)" sortable>
                    <template #default="{ row }">
                        <p class="text-[18px]"> {{ row.transaction.toLocaleString() }} </p>
                    </template>
                </el-table-column>
                <el-table-column prop="deployTime" label="部署时间" sortable>
                    <template #default="{ row }">
                        <p class="text-[18px]"> {{ row.deployTime.toString() }} </p>
                    </template>
                </el-table-column>
                <el-table-column prop="rankingChng" label="排名变化" sortable align="right">
                    <template #default="{ row }">
                        <div class="w-full flex justify-end items-center gap-[5px]">
                            <i v-if="row.rankingChng > 0" class="fa fa-caret-up text-[#31BD65]"></i>
                            <i v-if="row.rankingChng < 0" class="fa fa-caret-down text-[#E65372]"></i>
                            <p v-if="row.rankingChng > 0" class="text-[18px] text-[#31BD65]"> {{ row.rankingChng }} </p>
                            <p v-else-if="row.rankingChng < 0" class="text-[18px] text-[#E65372]"> {{ Math.abs(row.rankingChng) }} </p>
                            <p v-else class="text-[18px]">0</p>
                        </div>
                    </template>
                </el-table-column>
            </el-table>
        </div>
    </div>
</template>

<script>
export default {
    name: 'as-contracts',
    data() {
        return {
            chainName: "all",
            chainType: "all",
            type1: "all",
            currentPage: 1,
            pageSize: 20,
            total: 10000,
        }
    },
    methods: {
        handleSizeChange(val) {
            this.pageSize = val;
        },
        handleCurrentChange(val) {
            this.currentPage = val;
        }
    },
    computed: {
        tableData() {
            return Array.from({ length: 100 }, (_, i) => ({
                ranking: i + 1,
                contract: 'Token: Tether USD',
                icon: '/images/coins/tether.png',
                project: "Tether UKD",
                coin: 'USDT',
                type: ["DeFi", "Derivatives", "+2"],
                chain: ["dodge"],
                uaw: 119990,
                gasFee: 8938.44,
                transaction: 450927,
                deployTime: "4年6个月前",
                rankingChng: 0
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

.projs-table /deep/ .el-select.type .el-input input {
    max-width: 150px;
}


.projs-table /deep/ .el-input.search-box {
    max-width: 240px;
}

.projs-table /deep/ .el-input.search-box .el-input__inner {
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