<template>
    <div class="mt-[47px] mb-[71px]">
        <div class="flex flex-col gap-[11px] my-[17.5px]">
            <p class="text-[25px]">相似合约搜索</p>
            <p class="text-[18px]"> 查找具有相似源代码的合约 </p>
        </div>
        <div class="mt-[66px]">
            <div>
                <el-form label-position="top" class="contract-search flex flex-col gap-[30px]">
                    <div class="flex gap-[30px]">
                        <el-form-item label="合约地址 1" class="flex-1">
                            <div class="flex">
                                <el-select v-model="network" class="contractNet">
                                    <template #prefix>
                                        <div class="h-full flex items-center">
                                            <img src="/images/publicchain/xlayer-medium.png" alt="" class="w-[20px] h-[20px]">
                                        </div>
                                    </template>
                                    <el-option value="xlayer" label="xlayer"></el-option>
                                    <el-option value="etherscan" label="etherscan"></el-option>
                                </el-select>
                                <el-input class="flex-1" placeholder="请输入合约地址"></el-input>
                            </div>
                        </el-form-item>
                        <el-form-item label="匹配方式" class="w-[25%]">
                            <el-select v-model="matchType" disabled>
                                <el-option value="1" label="相同字节码"></el-option>
                                <el-option value="2" label="相似字节码"></el-option>
                            </el-select>
                        </el-form-item>
                        <el-form-item label="合约地址 1" class="w-[25%]">
                            <el-select v-model="network1">
                                <template #prefix>
                                    <div class="h-full flex items-center">
                                        <img src="/images/publicchain/xlayer-medium.png" alt="" class="w-[20px] h-[20px]">
                                        
                                    </div>
                                </template>
                                <el-option value="all" label="全部"></el-option>
                                <el-option value="xlayer" label="xlayer"></el-option>
                                <el-option value="etherscan" label="etherscan"></el-option>
                            </el-select>
                        </el-form-item>
                    </div>
                    <div class="flex">
                        <el-button type="primary" disabled>搜索</el-button>
                        <el-button type="primary">重置</el-button>
                    </div>
                </el-form>
            </div>
            <div class="flex flex-col gap-[12px] items-center pt-[130px]">
                <img src="/images/empty.png" alt="">
                <p>请输入X Layer 链的合约地址</p>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: "contractsearch",
    data() {
        return {
            network: "xlayer",
            network1: "all",
            matchType: "1",
        }
    }
}
</script>
<style scoped>
.contract-search /deep/ .el-form-item__label {
    font-size: 18px;
}

.contract-search /deep/ .el-select .el-input input {
    font-size: 18px;
    border-top-left-radius: 10px;
    border-bottom-left-radius: 10px;
    border-color: #F3F3F3;
    padding: 10px;
    height: 45px;
    max-width: 300px;
    width: 100%;
    padding-left: 40px;
}

.contract-search /deep/ .contractNet .el-input input {
    max-width: 130px;
}

.contract-search /deep/ .el-input input {
    font-size: 18px;
    border-top-right-radius: 10px;
    border-bottom-right-radius: 10px;
    border-color: #F3F3F3;
    padding: 10px;
    height: 45px;
}

.contract-search /deep/ .el-button {
    background-color: #F3F3F3;
    color: #000;
    border: none;
    border-radius: 999px;
    font-size: 18px;
    padding: 13px;
    width: 113px;
}

.contract-search /deep/ .el-button.is-disabled {
    background-color: #D9D9D9;
    color: #929292;
}
</style>