<template>
    <div class="max-w-[1540px] mx-auto">
        <div class="grid grid-cols-2 mt-[93px]">
            <div class="flex items-center">
                <div class="flex flex-col gap-[67px]">
                    <div>
                        <p class="text-[78px] font-[500]">X Layer 预言机</p>
                        <p class="text-[24px] mt-[18px]">依托可靠的开源预言机网络，助力 Web3 的未来</p>
                    </div>
                    <el-button type="primary" class="w-[224px] h-[67px]">立即体验</el-button>
                </div>
            </div>
            <img src="/images/publicchain/oracle.png" alt="" />
        </div>
        <div class="mt-[160px]">
            <p class="text-[60px] font-[500]">币种报价</p>
            <p class="text-[22px] text-[#929292] mt-[12px]">安全可靠的现实世界指数价格数据</p>
        </div>
        <div class="mt-[60px]">
            <el-table :data="tableData" style="width: 100%">
                <template #empty>
                    <div class="w-full h-[450px]">
                        &nbsp;
                    </div>
                </template>
                <el-table-column prop="coin" label="币种"/>
                <el-table-column prop="price" label="最新报价" align="center"/>
                <el-table-column prop="address" label="合约地址" align="center" />
                <el-table-column prop="updateTime" label="更新时间" align="right"/>
            </el-table>
        </div>
        <div class="mt-[25px] text-center mb-[29px]">
            <p class="text-[15px] font-[400] text-[#929292]">XLayer 网络服务由 Metax Technology Company Limited 提供</p>
        </div>
    </div>
</template>
<script>
export default {
    name: "oracle",
    data() {
        return {
            tableData: [],
        };
    },
}
</script>
<style scoped>
.el-table /deep/ th.el-table__cell>.cell{
    font-size: 18px;
    color: #929292;
    font-weight: 400;
}
</style>