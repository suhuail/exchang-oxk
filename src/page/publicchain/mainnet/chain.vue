<template>
    <div>
        <div class="text-black text-[18px] flex items-center pt-[17px] pb-[30px] gap-[3px]">
            <p>🔔 广告:</p>
            <img src="/images/publicchain/xlayer-small.png" alt="x layer logo" class="w-[20px] h-[20px]" />
            <p>进入 Onchain Portal，发现热门加密话题、趋势代币和优质 DApp 推荐。</p>
            <a href="" class="decoration-solid underline">立即体验</a>
        </div>
        <div class="flex flex-col gap-[38px] mt-[58px]">
            <p class="text-[26px] font-[500]">批次列表</p>
            <div class="flex justify-between">
                <p class="text-[18px]">共计 204,250 个批次(仅展示近 1万条数据)</p>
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
                <el-table-column prop="contractAddr" label="合约地址/名称" width="310">
                    <template #default="{ row }">
                        <div class="w-full">
                            <div class="w-full flex items-center gap-[10px]">
                                <i class="pi pi-file text-[15px] text-[#929292]"></i>
                                <p class="text-[18px] text-[#432CCA]">{{ row.contractAddr.slice(0, 6) + '...' + row.contractAddr.slice(-13) }}</p>
                                <i class="pi pi-external-link text-[15px] text-[#929292]"></i>
                            </div>
                            <div class="text-[#929292] text-[18px]">{{ row.contractName }}</div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="compilerType" label="编译器类型" width="250">
                </el-table-column>
                <el-table-column prop="compilerVersion" label="编译器版本" width="170">
                </el-table-column>
                <el-table-column prop="numberOfContractCalls" label="合约调用数">
                </el-table-column>
                <el-table-column prop="openSourceCertificateType" label="开源证书类型" width="270">
                </el-table-column>
                <el-table-column prop="optimizationStatus" label="优化情况" width="200">
                </el-table-column>
                <el-table-column prop="verificationDate" label="验证日期" width="150">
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
    name: "chain",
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
                contractAddr: '0x5d015e80b0ffb2cc5a163fc7e965a1ced3e15d271c8e866da768ddofc247bf89',
                contractName: 'CallProxy',
                compilerType: 'Solidity(SingleFile)',
                compilerVersion: '0.8.19',
                numberOfContractCalls: '0',
                openSourceCertificateType: 'No License (None)',
                optimizationStatus: '未优化',
                verificationDate: '2025/04/05',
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