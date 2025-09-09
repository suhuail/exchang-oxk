<template>
    <div class="max-w-[1372px] mx-auto">
        <div class="flex justify-between items-center mt-[88px] gap-[47px] flex-col xl:flex-row">
            <div class="flex flex-col flex-1">
                <div class="flex items-center gap-[5px] cursor-pointer" @click="changeMenu('mint')">
                    <p class="text-[22px] font-[500]">在 Sepolia 铸造 OKB</p>
                    <i class="el-icon-arrow-right text-[15px] text-[#000]"></i>
                </div>
                <p class="text-[80px] font-[500]">X Layer</p>
                <p class="text-[80px] font-[500]">测试网水龙头</p>
                <p class="text-[20px] font-[500] text-[#929292]">每个钱包地址每天最多可接收 0.2 0KB。如果你的钱包里已有 OKB，可以尝 </p>
                <p class="text-[20px] font-[500] text-[#929292] flex items-center gap-[5px]">试使用官方跨链桥<span class="text-[#000] cursor-pointer" @click="changeMenu('mint')">跨链到 Sepolia</span><i class="el-icon-arrow-right text-[15px] text-[#000]"></i></p>
                <div class="mt-[53px] get flex flex-col gap-[27px]">
                    <el-input placeholder="输入你的XLayer 钱包地址" v-model="address"></el-input>
                    <el-button type="primary" disabled>获取 0.2 OKB</el-button>
                </div>
            </div>
            <div>
                <div class="px-[31px] w-[564px] py-[27px] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.25)]">
                    <p class="text-[24px] font-[500]">水龙头状态</p>
                    <div class="mt-[25px] h-[1px] bg-[#929292]">&nbsp;</div>
                    <div class="mt-[25px] grid grid-cols-2 gap-x-[75px] gap-y-[25px]">
                        <div v-for="(item, index) in status" :key="index">
                            <div class="flex items-center gap-[11px]">
                                <img :src="item.image" alt="" class="w-[20px] h-[20px]">
                                <p class="text-[20px] font-[500]">{{ item.title }}</p>
                            </div>
                            <p class="mt-[3px] ml-[31px] text-[18px] font-[400]"><span :class="index === 0 ? 'text-[#3382FF]' : ''">{{ item.value }}</span></p>
                        </div>
                    </div>
                </div>
            </div>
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
    name: "faucet-get",
    props: {
        changeMenu: {
            type: Function,
            required: true
        }
    },
    data() {
        return {
            address: '',
            status: [
                {
                    title: '水龙头合约',
                    value: '0x8F4680..dbbeD79',
                    image: '/images/publicchain/document.png'
                },
                {
                    title: '区块高度',
                    value: '23239938',
                    image: '/images/publicchain/chart.png'
                },
                {
                    title: '余额',
                    value: '17.362.908467466765 OKB',
                    image: '/images/publicchain/coins.png'
                },
                {
                    title: '成就',
                    value: '已成功发送 1,053,541 笔',
                    image: '/images/publicchain/calendar.png'
                },
                {
                    title: '排队状态',
                    value: '0 正在等待',
                    image: '/images/publicchain/hourglass.png'
                }
            ]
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

.el-button.is-disabled {
    background-color: #F3F3F3;
    color: #929292;
}

.get /deep/ .el-input input {
    font-size: 18px;
    background-color: #F3F3F3;
    color: black;
    border-radius: 10px;
    height: 60px;
    padding-left: 20px;
    border: none;
}

.get /deep/ .el-input input::placeholder {
    color: #929292;
}

</style>