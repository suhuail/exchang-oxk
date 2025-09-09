<template>
    <div class="max-w-[1275px] mx-auto">
        <div class="mt-[120px] grid grid-cols-2 gap-[40px]">
            <div class="okbget flex flex-col justify-center items-start gap-[63px]">
                <p class="text-[68px] font-[500] mt-[74px]">X Layer 跨链桥</p>
                <div class="flex flex-col items-start gap-[40px]">
                    <p class="text-[20px text-[#929292] font-[400]">X Layer 使用 OKB 作为原生代币和网络费用。我们为你提供了多种快
                        捷方式来获取 OKB。</p>
                    <el-button type="primary" @click="getokbVisible = true">获取 OKB</el-button>
                </div>
                <div class="flex flex-col items-start gap-[18px]">
                    <p class="text-[20px] font-[400] text-[#929292]">使用第三方跨链桥</p>
                    <div class="w-full flex flex-wrap gap-[16px] justify-start">
                        <div v-for="(item, index) in 7" :key="index" class="flex flex-col items-center">
                            <img :src="`/images/bridges/${index + 1}.png`" :alt="index + 1"
                                class="w-[50px] h-[50px] rounded-[5px] cursor-pointer" @click="handleClick(index)">
                        </div>
                    </div>
                </div>
            </div>
            <div class="swap">
                <div class="px-[35px] pt-[30px] pb-[50px] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.25)] rounded-[10px]">
                    <p class="text-[30px] font-[500]">跨链桥</p>
                    <div class="mt-[40px] flex gap-[11px] items-center">
                        <el-button @click="visible = true">
                            <span class="flex items-center gap-[10px]">
                                <img :src="currency1.icon" :alt="currency1.name" class="w-[25px] h-[25px]">
                                <p class="text-[20px] font-[500] text-black">{{ currency1.name }}</p>
                            </span>
                        </el-button>
                        <div
                            class="w-[38px] h-[38px] border-[#D9D9D9] border-[1px] flex items-center justify-center rounded-full">
                            <i class="fa-solid fa-arrow-right-arrow-left text-[15px] text-black"></i>
                        </div>
                        <el-button @click="visible = true">
                            <span class="flex items-center gap-[10px]">
                                <img :src="currency2.icon" :alt="currency2.name" class="w-[25px] h-[25px]">
                                <p class="text-[20px] font-[500] text-black">{{ currency2.name }}</p>
                            </span>
                        </el-button>
                    </div>
                    <div class="mt-[25px] bg-[#F3F3F3] rounded-[5px] h-[100px] flex items-center px-[17px]">
                        <el-input class="swap-amount" v-model="amount" placeholder="0.00"></el-input>
                        <el-select class="swap-select" v-model="chain" placeholder="选择链">
                            <template #prefix>
                                <div class="flex h-full items-center ml-[5px]">
                                    <img :src="currency2.icon" :alt="currency2.name" class="w-[25px] h-[25px]">
                                </div>
                            </template>
                        </el-select>
                    </div>
                    <div class="mt-[25px] w-full">
                        <el-button type="primary">连接钱包</el-button>
                    </div>
                </div>
                <div class="mt-[21px] flex items-center gap-[10px] px-[6px] py-[10px] bg-[#F3F3F3] rounded-[10px]">
                    <i class="pi pi-info-circle text-[18px] text-[#929292]"></i>
                    <p class="flex-1 text-[15px] text-black font-[400]">X Layer(Layer 2)使用OKB作为网络费用。</p>
                    <i class="pi pi-times text-[18px] text-[#929292]"></i>
                </div>
            </div>
        </div>
        <div class="mt-[190px] mb-[33px] text-center">
            <p class="text-[15px] font-[400] text-[#929292]">XLayer 网络服务由 Metax Technology Company Limited 提供</p>
        </div>
        <curmodal :visible="visible" @update:visible="visible = $event"></curmodal>
        <alertmodal :visible="alertVisible" @update:visible="alertVisible = $event"></alertmodal>
        <getokbmodal :visible="getokbVisible" @update:visible="getokbVisible = $event"></getokbmodal>
    </div>
</template>

<script>
import curmodal from './bridge/curmodal.vue';
import alertmodal from './bridge/alertmodal.vue';
import getokbmodal from './bridge/getokbmodal.vue';
export default {
    name: "bridge",
    components: {
        curmodal,
        alertmodal,
        getokbmodal
    },
    data() {
        return {
            amount: '',
            chain: 'OKB',
            visible: false,
            alertVisible: false,
            getokbVisible: false,
            currency1: {
                name: 'Ethereum',
                symbol: 'ETH',
                icon: '/images/coins/eth.png'
            },
            currency2: {
                name: 'Ethereum',
                symbol: 'xlayer',
                icon: '/images/publicchain/xlayer-icon.png'
            }
        }
    },
    methods: {
        handleClick(index) {
            this.visible = false;
            this.alertVisible = true;
        }
    }
}
</script>
<style scoped>
.okbget /deep/ .el-button {
    background-color: black;
    color: #fff;
    border: none;
    font-size: 18px;
    font-weight: 400px;
    width: 120px;
    height: 50px;
    border-radius: 999px;
    max-width: none;
}

.swap /deep/ .el-button {
    border: none;
    background-color: #F3F3F3;
    border-radius: 5px;
    max-width: 245px;
    flex: 1;
}

.swap /deep/ .el-button.el-button--primary {
    background-color: black;
    color: #fff;
    border: none;
    font-size: 24px;
    font-weight: 400px;
    width: 100%;
    height: 70px;
    border-radius: 999px;
    max-width: none;
}

.swap /deep/ .el-input.swap-amount input {
    background-color: transparent;
    font-size: 48px;
    font-weight: 600;
    height: 100px;
    border: none;
    color: black;
}

.swap /deep/ .el-input.swap-amount input::placeholder {
    color: #929292;
}

.swap /deep/ .el-select.swap-select {
    border: none;
}

.swap /deep/ .el-select.swap-select .el-input input {
    border: none;
    font-weight: 500;
    font-size: 20px;
    padding-left: 45px;
    width: 120px;
}
</style>
