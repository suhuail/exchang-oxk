<template>
    <div>
        <div class="flex flex-col gap-[38px] mt-[58px]">
            <p class="text-[26px] font-[500]">待确认交易</p>
            <div class="flex gap-[12px] items-center">
                <div class="select-sort-1">
                    <el-select v-model="value" placeholder="请选择">
                        <template #prefix>
                            <div class="h-full flex items-center text-[18px] pl-[15px]">排序:</div>
                        </template>
                        <el-option :value="'最新交易动态'">最新交易</el-option>
                        <el-option :value="'交易金额'">交易金额</el-option>
                    </el-select>
                </div>
                <div class="search">
                    <el-input v-model="method" placeholder="方法">
                        <template #prefix>
                            <div class="h-full flex items-center text-[18px] pl-[20px]">
                                <i class="pi pi-search text-black"></i>
                            </div>
                        </template>
                    </el-input>
                </div>
            </div>
            <div class="flex justify-between">
                <p class="text-[18px]">共计 7,739,301 条交易记录(仅展示近 1 万条数据)</p>
                <div class="flex gap-[39px] items-center">
                    <i class="pi pi-angle-left"></i>
                    <p class="text-[18px]">1/500</p>
                    <i class="pi pi-angle-right"></i>
                </div>
            </div>
        </div>
        <div class="mt-[24px] mb-[80px]">
            <el-table :data="tableData" style="width: 100%">
                <template #empty>
                    <div class="w-full h-[450px] flex flex-col items-center justify-center">
                        <img src="/images/empty.png" alt="empty" class="w-[100px] h-[100px]">
                        <p class="text-[20px] mt-[23px] text-black">暂无数据</p>
                    </div>
                </template>
                <el-table-column prop="transactionHash" label="交易哈希" width="180">
                    <template #default="{ row }">
                        <p class="w-full truncate h-[25px] text-[#432CCA]">{{ row.transactionHash }}</p>
                    </template>
                </el-table-column>
                <el-table-column prop="method" label="方法" width="130">
                    <template #default="{ row }">
                        <p
                            class="w-[70%] truncate h-[25px] text-[18px] bg-[#F3F3F3] rounded-[4px] text-center text-black">
                            {{ row.method }}</p>
                    </template>
                </el-table-column>
                <el-table-column prop="block" label="时间" width="170">
                    <template #default="{ row }">
                        <p class="text-[18px] text-[#432CCA]">{{ row.block }}</p>
                    </template>
                </el-table-column>
                <el-table-column prop="time" label="发送方" width="220">
                </el-table-column>
                <el-table-column prop="sender" label="接收方" width="240">
                    <template #default="{ row }">
                        <div class="w-full flex justify-between items-center pr-[15px]">
                            <div class="flex items-center gap-[5px]">
                                <p class="text-[#432CCA]">{{ row.sender.slice(0, 6) + '...' + row.sender.slice(-6) }}
                                </p>
                                <i class="pi pi-clone text-[15px] text-[#929292]"></i>
                            </div>
                            <a href=""><i class="pi pi-arrow-right text-[18px] text-[#2EBD85]"></i></a>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="receiver" label="Gas 限额" width="230">
                    <template #default="{ row }">
                        <div class="flex items-center gap-[10px]">
                            <i class="pi pi-file text-[15px]"></i>
                            <p class="text-[#432CCA]">{{ row.receiver }}</p>
                            <i class="pi pi-clone text-[15px] text-[#929292]"></i>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="quantity" label="Gas 价格" align="right">
                    <template #default="{ row }">
                        <p class="w-full text-right">{{ row.quantity }} <span class="text-[#929292]">OKB</span></p>
                    </template>
                </el-table-column>
                <el-table-column prop="fee" label="数量" align="right">
                    <template #default="{ row }">
                        <p class="w-full text-right">{{ row.fee }} <span class="text-[#929292]">OKB</span></p>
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
    name: "confirmedtran",
    data() {
        return {
            value: '最新交易动态',
            value1: '数量',
            currentPage: 1,
            pageSize: 20,
            tableData: [],
            total: 0,
            method: '',
        }
    },
    methods: {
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
.select-sort-1 /deep/ .el-select input {
    font-size: 18px;
    padding-left: 70px;
    border-radius: 9999px;
    border-color: #F3F3F3;
    height: 45px;
}

.select-sort-2 /deep/ .el-select input {
    font-size: 18px;
    border-radius: 9999px;
    width: 100px;
    padding: 10px 42px 10px 20px;
    border-color: #F3F3F3;
    height: 45px;
}

.search /deep/ .el-input input {
    border: solid 1px #F3F3F3;
    border-radius: 9999px;
    padding-left: 55px !important;
    font-size: 18px;
    color: black;
    height: 45px;
    width: 250px;
}
</style>