<template>
    <div class="max-w-[1372px] mx-auto">
        <div class="flex justify-between items-center mt-[88px] gap-[47px] flex-col xl:flex-row">
            <div class="flex flex-col flex-1">
                <p class="text-[80px] font-[500]">X Layer</p>
                <p class="text-[80px] font-[500]">测试网水龙头</p>
                <p class="text-[20px] font-[500] text-[#929292] mt-[39px]">我们提供两种在X Layer 测试网获取 OKB 的方式:</p>
                <div class="mt-[21px] flex flex-col gap-[21px]">
                    <div class="flex justify-between p-[30px] border-[1px] border-black rounded-[10px] w-full">
                        <div>
                            <p class="text-[22px] font-[500] text-black">在 Sepolia 铸造 OKB <span
                                    class="text-[14px] font-[400] text-white bg-black rounded-[5px] gap-[10px] px-[10px] py-[5px]">推荐</span>
                            </p>
                            <p class="text-[14px] font-[500] text-[#929292] mt-[3px]">在 Sepolia 上铸造任意数量的 OKB，并跨链至 XLayer
                                测试网使用</p>
                        </div>
                        <el-button type="primary" @click="changeMenu('mint')">铸造</el-button>
                    </div>
                    <div class="flex justify-between p-[30px] border-[1px] border-black rounded-[10px] w-full">
                        <div>
                            <p class="text-[22px] font-[500] text-black">从XLayer 测试网获取 OKB</p>
                            <p class="text-[14px] font-[500] text-[#929292] mt-[3px]">直接在XLayer 测试网上获取有限数量的 OKB (每天最多 0.2 个 OKB)。</p>
                        </div>
                        <el-button type="primary" @click="changeMenu('get')">铸造</el-button>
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
    name: "faucet-home",
    props: {
        changeMenu: {
            type: Function,
            required: true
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
    font-size: 18px;
    padding-top: 13px;
    padding-bottom: 13px;
    border-radius: 999px;
    width: 114px;
}
</style>