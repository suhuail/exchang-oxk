<template>
    <div>
        <el-table :data="tableData" style="width: 100%" :default-sort="{ prop: 'gasConsumption', order: 'ascending' }">
            <template #empty>
                <div class="w-full h-[450px] flex flex-col items-center justify-center">
                    <img src="/images/empty.png" alt="empty" class="w-[100px] h-[100px]">
                    <p class="text-[20px] mt-[23px] text-black">暂无数据</p>
                </div>
            </template>
            <el-table-column prop="id" label="#" width="80">
                <template #default="{ row }">
                    <span v-if="Number(row.id) <= 3" class="text-[18px] text-[#F16522]"> {{ row.id }} </span>
                    <span v-else class="text-[18px]"> {{ row.id }} </span>
                </template>
            </el-table-column>
            <el-table-column prop="address" label="地址">
                <template #default="{ row }">
                    <div class="flex items-center gap-[10px]">
                        <i class="pi pi-file text-[#929292] cursor-pointer" />
                        <p class="text-[18px] text-[#432CCA]"> {{ row.address }} </p>
                        <i class="pi pi-clone text-[#929292] cursor-pointer" />
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="gasFee" label="Gas 费" align="right" sortable>
                <template #default="{ row }">
                    <p class="text-[18px] w-full text-right"> {{ row.gasFee + " OKB" }} <span class="text-[#929292]">(${{ row.gasFeeCost }})</span> </p>
                </template>
            </el-table-column>
            <el-table-column prop="gasConsumption" label="Gas 消耗" align="right" sortable>
                <template #default="{ row }">
                    <p class="text-[18px] w-full text-right"> {{ row.gasConsumption.toLocaleString() }} </p>
                </template>
            </el-table-column>
            <el-table-column prop="gasConsumptionPercentage" label="% 消耗占比" align="right">
                <template #default="{ row }">
                    <p class="text-[18px] w-full text-right"> {{ row.gasConsumptionPercentage.toFixed(2) + "%" }} </p>
                </template>
            </el-table-column>
            <el-table-column prop="transNum" label="交易数量" sortable align="right" width="140">
                <template #default="{ row }">
                    <div class="w-full flex items-center justify-end gap-[7px]">
                        <div>
                            <i class="fa fa-caret-up text-black text-xs block"></i>
                            <i class="fa fa-caret-down text-black text-xs block mt-[-11px]"></i>
                        </div>
                        <span class="text-[18px]"> {{ row.transNum }} </span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="tranAddrsNum" label="交易地址数" sortable align="right" width="140">
                <template #default="{ row }">
                    <p class="text-[18px] w-full text-right"> {{ row.tranAddrsNum }} </p>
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
</template>
<script>
export default {
    name: 'consumer',
    data() {
        return {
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
    },
    computed: {
        tableData() {
            return Array.from({ length: 20 }, (_, i) => ({
                id: i + 1,
                address: "0xb59e...079447bf",
                gasFee: 0.01094241,
                gasFeeCost: 0.55,
                gasConsumption: 1823736,
                gasConsumptionPercentage: 21.34,
                transNum: 48,
                tranAddrsNum: 1,
            }));
        }
    }
}
</script>
<style scoped>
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