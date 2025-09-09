<template>
    <div class="">
        <div class="projs-table flex items-center gap-[16px]">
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
                <el-table-column prop="project" label="项目" width="260">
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
                <el-table-column prop="type" label="类型" width="210">
                    <template #default="{ row }">
                        <div class="flex flex-wrap gap-[5px]">
                            <p v-for="item in row.type" :key="item"
                                class="bg-[#F3F3F3] text-[16px] rounded-full px-[5px] py-[2px]"> {{ item }} </p>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="chain" label="链" width="180">
                    <template #default="{ row }">
                        <div class="flex items-center">
                            <img v-if="row.chain.length > 0" :src="`/images/coins/${row.chain[0]}.png`"
                                class="w-[30px] h-[30px]">
                            <img v-for="item in row.chain.slice(1, row.chain.length)" :key="item"
                                :src="`/images/coins/${item}.png`" class="w-[30px] h-[30px] ml-[-6px]">
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="followers" label="X 粉丝数" width="220" sortable>
                    <template #default="{ row }">
                        <p class="text-[18px]"> {{ (row.followers / 1000).toFixed(1).toString() + 'K' }} </p>
                    </template>
                </el-table-column>
                <el-table-column prop="uaw" label="UAW (30D)" width="180" sortable>
                    <template #default="{ row }">
                        <p class="text-[18px]"> {{ Number(row.uaw).toLocaleString() }} </p>
                    </template>
                </el-table-column>
                <el-table-column prop="gasFee" label="Gas 费(30D)" sortable>
                    <template #default="{ row }">
                        <p class="text-[18px]"> {{ '$' + row.gasFee.toString() }} </p>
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
            <!-- <div v-if="total > 0" class="mt-[17px] flex justify-end">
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
            </div> -->
        </div>
    </div>
</template>

<script>
export default {
    name: 'as-projects',
    data() {
        return {
            chainName: "all",
            chainType: "all",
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
            return Array.from({ length: 9 }, (_, i) => ({
                ranking: i + 1,
                icon: '/images/coins/tether.png',
                project: "Tether UKD",
                coin: 'USDT',
                type: ["DeFi", "Derivatives", "+2"],
                chain: ["tether", "quick", "dodge"],
                followers: 196525,
                uaw: 273146,
                gasFee: 589.36,
                rankingChng: 1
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