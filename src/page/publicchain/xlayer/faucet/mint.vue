<template>
    <div class="max-w-[1372px] mx-auto">
        <div class="flex justify-between items-center mt-[88px] gap-[47px] flex-col xl:flex-row">
            <div class="flex flex-col flex-1">
                <div class="flex items-center gap-[5px] cursor-pointer" @click="changeMenu('get')">
                    <p class="text-[22px] font-[500]">从 XLayer 获取 OKB</p>
                    <i class="el-icon-arrow-right text-[15px] text-[#000]"></i>
                </div>
                <p class="text-[80px] font-[500]">X Layer</p>
                <p class="text-[80px] font-[500]">Sepolia 水龙头</p>
                <div class="mt-[39px] flex flex-col gap-[27px]">
                    <div class="flex items-center gap-[21px] mint">
                        <el-input placeholder="每次最多可铸造 10 OKB" v-model="mintNum"></el-input>
                        <el-select placeholder="请先选择" v-model="selectedToken">
                            <template #prefix>
                                <div class="h-full flex items-center pl-[15px]">
                                    <img src="/images/publicchain/xlayer-icon.png" alt="" class="w-[30px] h-[30px]">
                                </div>
                            </template>
                            <el-option value="okb" label="OKB"></el-option>
                            <el-option value="eth" label="ETH"></el-option>
                            <el-option value="usdt" label="USDT"></el-option>
                        </el-select>
                    </div>
                    <el-button type="primary">连接钱包</el-button>
                    <div class="flex justify-end items-center gap-[5px] cursor-pointer" @click="changeMenu('get')">
                        <p class="text-[20px] font-[500]">获取 Sepolia ETH </p>
                        <i class="el-icon-arrow-right text-[15px] text-[#000]"></i>
                    </div>
                </div>
            </div>
            <img src="/images/publicchain/xlayer-community-light.png" alt="" class="w-[569px] h-[549px]">
        </div>
        <div class="mt-[73px] max-w-[1000px] ml-0 mr-auto">
            <p class="text-[20px] font-[400]">说明</p>
            <p class="mt-[8px] text-[18px] font-[400] text-[#929292]">你收到的 OKB 和其他代币只能用于在测试网络上进行产品功能测试。请注意，测试网络上的代币没有实际价值、因此无法提取现金, 点击链接了解 <span class="text-[#000]">更多信息</span></p>
        </div>
        <div class="mt-[112px] mb-[26px] w-full text-center">
            <p class="text-[15px] font-[400] text-[#929292]">XLayer 网络服务由 Metax Technology Company Limited 提供</p>
        </div>
    </div>
</template>
<script>
export default {
    name: "faucet-mint",
    props: {
        changeMenu: {
            type: Function,
            required: true
        }
    },
    data() {
        return {
            mintNum: '',
            selectedToken: 'okb'
        }
    }
}
</script>
<style scoped>
.el-button {
    background-color: #000;
    color: #fff;
    border: none;
    font-weight: normal;
    font-size: 20px;
    padding-top: 13px;
    padding-bottom: 13px;
    border-radius: 999px;
    width: 100%;
    height: 70px;
}

.mint /deep/ .el-input input {
    font-size: 18px;
    background-color: #F3F3F3;
    color: black;
    border-radius: 10px;
    height: 60px;
    border: none;
}


.mint /deep/ .el-input input::placeholder {
    color: #929292;
}

.mint /deep/ .el-select .el-input input {
    padding-left: 60px;
    max-width: 240px;
    border: none;
}
</style>