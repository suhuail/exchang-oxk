<template>
    <div class="mt-[47px] mb-[71px]">

        <div v-if="step === 0" class="step1">
            <div class="flex flex-col gap-[11px]">
                <div class="flex justify-between">
                    <p class="text-[25px]">验证并发布您的智能合约</p>
                    <p class="text-[18px] flex items-center gap-[5px]" @click="step = 1">代理合约验证<i
                            class="pi pi-arrow-right text-[12px]"></i>
                    </p>
                </div>
                <p class="text-[18px]">
                    您可以在此提交您的智能合约源码。我们会将源码进行编译，并将编译后的结果与区块链上存储的代码进行比对，两者一致则通过验证。通过后，我们会将合约源码公布在浏览器中，用户通过浏览源码可以更加了解您的合约，提升合约的透明度。
                </p>
            </div>
            <div class="mt-[23px] p-[10px]">
                <p class="flex items-center gap-[5px] text-[18px]"><i class="fa fa-info-circle text-[14px] "></i>对于
                    Solidity
                    含有引用的复杂合约，我们建议使用 standard JSON input 类型进行验证，或者使用 API 进行验证。</p>
            </div>
            <div class="verification mt-[23px]">
                <el-form label-position="top">
                    <el-form-item label="合约地址">
                        <el-input placeholder="请输入" v-model="contractAddr"></el-input>
                    </el-form-item>
                    <el-form-item label="编译器类型">
                        <el-select placeholder="请选择" v-model="compilerType">
                            <el-option value="Solidity">Solidity</el-option>
                            <el-option value="Vyper">Vyper</el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="编译器版本">
                        <el-select placeholder="请选择" :disabled="compilerType === ''" v-model="compilerVersion">
                            <el-option value="1.01">1.01</el-option>
                            <el-option value="1.23">1.23</el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="() => { contractAddr = ''; compilerType = ''; compilerVersion = '' }">重置表单</el-button>
                        <el-button type="primary" :disabled="contractAddr === '' || compilerType === '' || compilerVersion === ''" @click="step = 1">下一步</el-button>
                    </el-form-item>
                </el-form>
            </div>
        </div>
        <div v-if="step === 1" class="step2">
            <div class="flex flex-col gap-[11px]">
                <p class="text-[25px]">代理合约地址(必填)</p>
                <p class="text-[18px]">
                    该页面的功能是将代理合约与其对应的 ABI 和合约进行关联，使用户能够与之交互并识别与其代理地址相关联的合约。
                </p>
            </div>
            <div class="mt-[23px] p-[10px] bg-[#FFFCF5]">
                <p class="flex gap-[3px] text-[18px]"><i
                        class="fa fas fa-exclamation-circle text-[20px] text-[#FFB905] mt-[5px] "></i>自动化验证功能可关联代理合约与相对应的实现合约。目前仅支持
                    ERC-897 DelegateProxy、ERC-1822 UUPS、ERC-1538 Transparent Contract Standard、ERC-1967 Proxy Storage
                    Slots
                    以及最小代理协议标准。</p>
            </div>
            <div class="verification mt-[23px]">
                <el-form label-position="top" class="">
                    <el-form-item label="代理合约地址(必填) ">
                        <el-input placeholder="请输入" v-model="proxyAddress"></el-input>
                    </el-form-item>
                    <el-form-item label="代理合约地址(必填)">
                        <el-select placeholder="请选择" v-model="proxyAddress"></el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="proxyAddress = ''">重置表单</el-button>
                        <el-button type="primary" :disabled="proxyAddress === ''" @click="step = 0">下一步</el-button>
                    </el-form-item>
                </el-form>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: "verification",
    data() {
        return {
            step: 0,
            compilerType: '',
            compilerVersion: '',
            proxyAddress: '',
            contractAddr: '',
        }
    }
}
</script>
<style scoped>
.verification /deep/ .el-form {
    max-width: 900px;
}

.verification /deep/ .el-form .el-form-item__label {
    font-size: 18px;
}

.verification /deep/ .el-form .el-form-item {
    margin-bottom: 20px;
}

.verification /deep/ .el-form .el-form-item__content {
    margin-left: 0 !important;
}

.verification /deep/ .el-form .el-form-item__content .el-input,
.verification /deep/ .el-form .el-form-item__content .el-select {
    width: 100%;
}

.verification /deep/ .el-form .el-form-item__content .el-button {
    margin-left: 10px;
}

.verification /deep/ .el-form .el-form-item__content .el-input input {
    font-size: 18px;
    border-radius: 10px;
    border-color: #F3F3F3;
    padding: 10px;
    height: 45px;
    width: 100%;
}

.verification /deep/ .el-form .el-form-item__content .el-button {
    background-color: #F3F3F3;
    color: #000;
    border: none;
    border-radius: 999px;
    font-size: 18px;
    padding: 13px;
    width: 162px;
}

.verification /deep/ .el-form .el-form-item__content .el-button.is-disabled {
    color: #929292;
}
</style>
