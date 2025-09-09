<template>
    <div class="mt-[47px] mb-[71px]">
        <div class="flex flex-col gap-[11px]">
            <p class="text-[25px]">合约比对</p>
            <p class="text-[18px]"> 识别合约源代码之间的差异 </p>
        </div>
        <div class="mt-[66px] grid grid-cols-2">
            <div class="flex flex-col gap-[9px] p-[7px] comparison">
                <p class="text-[18px]">合约地址 1</p>
                <div class="flex">
                    <el-select v-model="network">
                        <template #prefix>
                            <div class="h-full flex items-center">
                                <img src="/images/publicchain/xlayer-medium.png" alt="" class="w-[20px] h-[20px]">
                            </div>
                        </template>
                        <el-option value="xlayer">xlayer</el-option>
                        <el-option value="etherscan">etherscan</el-option>
                    </el-select>
                    <el-input class="flex-1" placeholder="请输入合约地址"></el-input>
                    <div class="pl-[10px]">
                        <el-button>搜索</el-button>
                    </div>
                </div>
                <div class="flex flex-col gap-[12px] items-center pt-[130px]">
                    <img src="/images/empty.png" alt="">
                    <p>请在上方输入合约地址，以加载合约详情和源代码</p>
                </div>
            </div>
            <div class="flex flex-col gap-[9px] p-[7px] comparison">
                <p class="text-[18px]">合约地址 2</p>
                <div class="flex">
                    <el-select v-model="network1">
                        <template #prefix>
                            <div class="h-full flex items-center">
                                <img src="/images/publicchain/xlayer-medium.png" alt="" class="w-[20px] h-[20px]">
                            </div>
                        </template>
                        <el-option value="xlayer">xlayer</el-option>
                        <el-option value="etherscan">etherscan</el-option>
                    </el-select>
                    <el-input class="flex-1" placeholder="请输入合约地址"></el-input>
                    <div class="pl-[10px]">
                        <el-button>搜索</el-button>
                    </div>
                </div>
                <div class="flex flex-col gap-[12px] items-center pt-[130px]">
                    <img src="/images/empty.png" alt="">
                    <p>请在上方输入合约地址，以加载合约详情和源代码</p>
                </div>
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
            network1: "xlayer",
        }
    }
}
</script>
<style scoped>
.comparison /deep/ .el-select .el-input input {
    font-size: 18px;
    border-top-left-radius: 10px;
    border-bottom-left-radius: 10px;
    border-color: #F3F3F3;
    padding: 10px;
    height: 45px;
    max-width: 130px;
    padding-left: 40px;
}

.comparison /deep/ .el-input input {
    font-size: 18px;
    border-top-right-radius: 10px;
    border-bottom-right-radius: 10px;
    border-color: #F3F3F3;
    padding: 10px;
    height: 45px;
}

.comparison /deep/ .el-button {
    background-color: #F3F3F3;
    color: #000;
    border: none;
    border-radius: 5px ;
    font-size: 18px;
    padding: 13px;
    width: 113px;
}

.comparison /deep/ .el-button.is-disabled {
    color: #929292;
}
</style>
