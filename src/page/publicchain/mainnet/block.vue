<template>
    <div>
        <div class="text-black text-[18px] flex items-center pt-[17px] pb-[30px] gap-[3px]">
            <p>🔔 广告:</p>
            <img src="/images/publicchain/xlayer-small.png" alt="x layer logo" class="w-[20px] h-[20px]" />
            <p>进入 Onchain Portal，发现热门加密话题、趋势代币和优质 DApp 推荐。</p>
            <a href="" class="decoration-solid underline">立即体验</a>
        </div>
        <div class="flex flex-col gap-[38px] mt-[58px]">
            <p class="text-[26px] font-[500]">区块列表</p>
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
                <el-table-column prop="block" label="区块" width="200">
                    <template #default="{ row }">
                        <p class="text-[#432CCA]"> {{ row.block }} </p>
                    </template>
                </el-table-column>
                <el-table-column prop="time" label="时间" width="350">
                </el-table-column>
                <el-table-column prop="sequencer" label="定序器">
                    <template #default="{ row }">
                        <p class="max-w-[300px] truncate text-[18px] text-[#432CCA]">{{ row.sequencer }}</p>
                        <i class="pi pi-clone text-[#929292] ml-[10px]"></i>
                    </template>
                </el-table-column>
                <el-table-column prop="amount" label="交易数量" width="200" align="right">
                    <template #default="{ row }">
                        <p class="w-full text-right"> {{ row.amount }} </p>
                    </template>
                </el-table-column>
                <el-table-column prop="fee" label="手续费" width="200" align="right">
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
    name: "block",
    data() {
        return {
            value: '最新交易动态',
            value1: '数量',
            currentPage: 1,
            pageSize: 20,
            total: 10000,
        }
    },
    computed: {
        tableData() {
            return Array.from({ length: 20 }, (_, i) => ({
                block: "10548980",
                time: "2025/04/05 21:32:29",
                sequencer: "0x610d.9624278aa97fbe54b27c102",
                amount: 0,
                fee: 0
            }));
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