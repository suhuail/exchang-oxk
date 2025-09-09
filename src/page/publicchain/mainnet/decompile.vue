<template>
    <div class="mt-[47px] mb-[71px]">
        <div class="flex flex-col gap-[11px] my-[17.5px]">
            <p class="text-[25px]">EVM 字节码反编译</p>
            <p class="text-[18px]"> 以太坊虚拟机(EVM) 反编译工具，从字节码中提取信息，以更易读的形式星现。能帮助调试未经验证的智能合约。 </p>
        </div>
        <div class="mt-[17px]">
            <el-form label-position="top" class="decompile flex flex-col gap-[23px]">
                <el-form-item label="合约地址" class="flex-1">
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
                <div class="flex items-center justify-center w-full">
                    <hr class="flex-grow border-t border-dotted border-gray-400" />
                    <span class="mx-4 text-gray-600 text-sm">或</span>
                    <hr class="flex-grow border-t border-dotted border-gray-400" />
                </div>
                <el-form-item label="合约字节码">
                    <el-input type="textarea" :rows="9" placeholder="请输入字节码" v-model="textarea"></el-input>
                </el-form-item>
                <el-form-item class="flex justify-end mt-[-31px]">
                    <el-button type="primary">重置</el-button>
                    <el-button type="primary" disabled>反编译</el-button>
                </el-form-item>
                <el-form-item class="flex mt-[-31px]">
                    <div class="flex items-center gap-[7px]">
                        <span class="text-[18px]">按 MD5 哈希查询</span>
                        <div>
                            <i class="fa fa-caret-up text-black block"></i>
                            <i class="fa fa-caret-down text-black block mt-[-8px]"></i>
                        </div>
                    </div>
                </el-form-item>
            </el-form>
        </div>
    </div>
</template>

<script>
export default {
    name: "decompile",
    data() {
        return {
            network: "xlayer",
            network1: "all",
            matchType: "1",
            textarea: ""
        }
    }
}
</script>
<style scoped>
.decompile /deep/ .el-textarea__inner {
    font-size: 18px;
}

.decompile /deep/ .el-form-item__label {
    font-size: 18px;
}

.decompile /deep/ .el-select .el-input input {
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

.decompile /deep/ .contractNet .el-input input {
    max-width: 130px;
}

.decompile /deep/ .el-input input {
    font-size: 18px;
    border-top-right-radius: 10px;
    border-bottom-right-radius: 10px;
    border-color: #F3F3F3;
    padding: 10px;
    height: 45px;
}

.decompile /deep/ .el-button {
    background-color: #F3F3F3;
    color: #000;
    border: none;
    border-radius: 999px;
    font-size: 18px;
    padding: 13px;
    width: 113px;
}

.decompile /deep/ .el-button.is-disabled {
    background-color: #D9D9D9;
    color: #929292;
}
</style>