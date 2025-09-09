<template>
    <div>
        <div class="text-black text-[18px] flex items-center pt-[17px] pb-[30px] gap-[3px]">
            <p>🔔 广告:</p>
            <img src="/images/publicchain/xlayer-small.png" alt="x layer logo" class="w-[20px] h-[20px]" />
            <p>进入 Onchain Portal，发现热门加密话题、趋势代币和优质 DApp 推荐。</p>
            <a href="" class="decoration-solid underline">立即体验</a>
        </div>
        <div class="flex flex-col gap-[38px]">
            <p class="text-[26px] font-[500]">L1-L2 交易列表</p>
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
                <el-table-column prop="l2hash" label="L2 交易哈希" width="350">
                    <template #default="{ row }">
                        <div class="w-full pr-[15px] flex justify-between items-center">
                            <div style="width: calc(100% - 25px);">
                                <p class="w-full truncate text-[#432CCA]">{{ row.l2hash }}</p>
                            </div>
                            <i class="w-[20px] pi pi-external-link text-[15px] text-[#929292]"></i>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="block" label="L2 区块">
                    <template #default="{ row }">
                        <p class="text-[#432CCA]">{{ row.block }}</p>
                        <i class="pi pi-external-link text-[15px] text-[#929292] ml-[8px]"></i>
                    </template>
                </el-table-column>
                <el-table-column prop="time" label="L2 时间" width="260">
                    <template #default="{ row }">
                        <p class="text-[18px]">{{ row.time }}</p>
                    </template>
                </el-table-column>
                <el-table-column prop="sender" label="L2 发送方" width="300">
                    <template #default="{ row }">
                        <p class="text-[#432CCA]">{{ row.sender.slice(0, 6) + '...' + row.sender.slice(-20) }}</p>
                        <i class="pi pi-external-link text-[15px] text-[#929292] ml-[8px]"></i>
                    </template>
                </el-table-column>
                <el-table-column prop="l1hash" label="L1 交易哈希" width="300">
                    <template #default="{ row }">
                        <p class="w-full truncate text-[#432CCA]">{{ row.l1hash }}</p>
                    </template>
                </el-table-column>
            </el-table>
            <div  v-if="total > 0"  class="mt-[17px] flex justify-end">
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
    name: "l2tran",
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
                l2hash: '0xd6574d5b4d1d2fd6f2bea17156b8c5ced3e15d271c8e866da7c89e86ee629cfb',
                block: '22197690',
                time: '2025/04/05 03:36:35',
                sender: '0xe84041Ea1F5bE98ED7B9af55a025765070c791f5',
                l1hash: '0x5041702c60619f643ada79cb0cb8c5ced3e15d271c8e866da7c89e86ee629cfb',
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
