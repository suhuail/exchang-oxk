<template>
    <div class="pb-[43px]">
        <div class="mt-[46px] flex justify-between">
            <div class="flex flex-col gap-[11px]">
                <p class="text-[30px]">大额转账监控</p>
                <p class="text-[18px] text-[#929292]">提供链上实时的大额代币转账数据，助您轻松把握市场动向、发掘超额收益机会。该列表支持展示转账金额大于 $100,000
                    的代币转账，目前支持以太坊、Base 和
                    TRON 链的主流代币、BTC 及其他公链的主链币和稳定币，更多币种将陆续支持，敬请期待。</p>
            </div>
            <div class="toolbar">
                <el-button type="primary">
                    <i class="pi pi-plus"></i>
                    创建代币预警
                </el-button>
            </div>
        </div>
        <div class="mt-[81px] flex justify-between">
            <div class="large-transfer-tool flex items-center gap-[16px]">
                <el-select v-model="chainName" class="chain">
                    <template #prefix>
                        <div class="flex h-full items-center gap-[5px] pl-[10px]">
                            <p class="text-[15px] text-[#929292] mt-[3px]">链:</p>
                            <img src="/images/publicchain/xlayer-icon.png" class="w-[20px] h-[20px]" alt="" />
                        </div>
                    </template>
                    <el-option value="all" label="全部"></el-option>
                </el-select>
                <el-select v-model="currencyName" class="currency">
                    <template #prefix>
                        <div class="flex h-full items-center gap-[5px] pl-[10px]">
                            <p class="text-[15px] text-[#929292] mt-[3px]">币种:</p>
                            <img src="/images/publicchain/xlayer-icon.png" class="w-[20px] h-[20px]" alt="" />
                        </div>
                    </template>
                    <el-option value="all" label="全部"></el-option>
                </el-select>
                <el-select v-model="price" class="price">
                    <template #prefix>
                        <div class="flex h-full items-center gap-[5px] pl-[10px]">
                            <p class="text-[15px] text-[#929292] mt-[3px]">价值:</p>
                        </div>
                    </template>
                    <el-option value="100000" label="≥100000"></el-option>
                    <el-option value="500000" label="≥500000"></el-option>
                    <el-option value="1000000" label="≥1000000"></el-option>
                </el-select>
                <el-select v-model="type" class="type">
                    <template #prefix>
                        <div class="flex h-full items-center gap-[5px] pl-[10px]">
                            <p class="text-[15px] text-[#929292] mt-[3px]">交易类型:</p>
                        </div>
                    </template>
                    <el-option value="all" label="全部"></el-option>
                </el-select>
                <i class="pi pi-refresh cursor-pointer"></i>
            </div>
            <div class="flex items-center gap-[8px]">
                <div class="w-[10px] h-[10px] bg-[#46BE7A] rounded-full">&nbsp;</div>
                <p class="text-[18px]">实时刷新</p>
            </div>
        </div>
        <el-table :data="tableData" style="width: 100%" :default-sort="{ prop: 'tvl', order: 'descending' }">
            <template #empty>
                <div class="w-full h-[450px] flex flex-col items-center justify-center">
                    <img src="/images/empty.png" alt="empty" class="w-[100px] h-[100px]">
                    <p class="text-[20px] mt-[23px] text-black">暂无数据</p>
                </div>
            </template>
            <el-table-column prop="currency" label="币种" width="220">
                <template #default="{ row }">
                    <div class="flex items-center gap-[10px]">
                        <div class="w-[50px] h-[46px] relative">
                            <img :src="row.coinImg" alt="" class="absolute top-[0] left-[0] w-[46px] h-[46px]">
                            <img :src="row.chainImg" alt="" class="absolute bottom-[0] right-[0] w-[20px] h-[20px]">
                        </div>
                        <div>
                            <p class="text-[18px]"> {{ row.currency }} </p>
                            <p class="text-[18px] text-[#929292]"> {{ row.name }} </p>
                        </div>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="amount" label="数量" width="140">
                <template #default="{ row }">
                    <p class="text-[18px]"> {{ Number(row.amount).toLocaleString() }} </p>
                </template>
            </el-table-column>
            <el-table-column prop="value" label="价值" width="200">
                <template #default="{ row }">
                    <p class="text-[18px]"> {{ "$" + Number(row.value).toLocaleString() }} </p>
                </template>
            </el-table-column>
            <el-table-column prop="sender" label="发送方" width="230">
                <template #default="{ row }">
                    <div class="w-full flex items-center gap-[5px]">
                        <i class="pi pi-file"></i>
                        <p class="text-[18px] text-[#432CCA]"> {{ row.sender.slice(0, 6) + '...' + row.sender.slice(-8) }} </p>
                        <i class="pi pi-clone"></i>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="receiver" label="接收方" width="230">
                <template #default="{ row }">
                    <div class="w-full flex items-center gap-[5px]">
                        <i class="pi pi-file"></i>
                        <p class="text-[18px] text-[#432CCA]"> {{ row.receiver }} </p>
                        <i class="pi pi-clone"></i>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="time" label="距今时间" width="200"></el-table-column>
            <el-table-column prop="hash" label="交易哈希">
                <template #default="{ row }">
                    <p class="w-full max-w-[180px] truncate">
                        <a class="text-[#432CCA]" href="">{{ row.hash }}</a>
                    </p>
                </template>
            </el-table-column>
            <el-table-column prop="id" label="" width="130">
                <template #default="{ row }">
                    <div class="w-full flex items-center justify-end gap-[15px]">
                        <a class="w-[25px] h-[25px] rounded-[3px] bg-[#F3F3F3] flex items-center justify-center cursor-pointer" @click="handleClick(row.id)"><i class="pi pi-bell text-[15px]"></i></a>
                        <a class="w-[25px] h-[25px] rounded-[3px] bg-[#F3F3F3] flex items-center justify-center cursor-pointer" @click="handleClick(row.id)"><i class="pi pi-upload text-[15px]"></i></a>
                    </div>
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
    name: 'large-transfer',
    data() {
        return {
            chainName: "all",
            currencyName: "all",
            price: "1000000",
            type: "all",
            currentPage: 1,
            pageSize: 20,
            total: 10000,
        }
    },
    methods: {
        handleClick(id) {
            console.log(id)
        },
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
                coinImg: '/images/coins/usdc.png',
                chainImg: '/images/coins/eth.png',
                currency: 'USDC',
                name: 'USD Coin',
                amount: 1216226,
                value: 1216104,
                sender: '0xb59e1234567890123456789012345678901234567890079447bf',
                receiver: 'FalconX',
                time: '35 秒前',
                hash: '0x5d0d1fa066e1b20a567890123456789012345678901234567890',
            }));
        }
    }
}
</script>
<style scoped>
.toolbar /deep/ .el-button {
    background-color: #000000;
    border-radius: 9999px;
    font-size: 18px;
    font-weight: 500;
    color: #fff;
    padding: 12px 21px;
}

.large-transfer-tool /deep/ .el-select .el-input input {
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

.large-transfer-tool /deep/ .el-select.chain .el-input input {
    max-width: 160px;
}

.large-transfer-tool /deep/ .el-select.currency .el-input input {
    max-width: 160px;
    padding-left: 80px;
}

.large-transfer-tool /deep/ .el-select.price .el-input input {
    max-width: 170px;
}

.large-transfer-tool /deep/ .el-select.type .el-input input {
    max-width: 160px;
    padding-left: 85px;
}
</style>
