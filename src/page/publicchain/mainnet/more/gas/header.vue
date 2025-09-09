<template>
    <div class="mx-[-190px] pt-[40px] pb-[30px] bg-black gas-header">
        <div class="relative w-full flex flex-col items-center justify-center">
            <div class="absolute top-[0] left-[0] w-full px-[190px] flex justify-between">
                <p class="text-[#929292] text-[20px] user-select-none">OKB 价格:
                    <span class="text-[#fff]">$50.36</span>
                    l基础费:
                    <span class="text-[#fff]">0wei</span>
                </p>
                <div>
                    <el-select v-model="cname" class="chain">
                        <template #prefix>
                            <div class="h-full flex items-center ml-[10px]">
                                <img src="/images/publicchain/xlayer-medium.png" class="w-[30px] h-[30px]" alt="" />
                            </div>
                        </template>
                        <el-option value="xlayer" label="X Layer"></el-option>
                    </el-select>
                </div>
            </div>
            <div class="relative w-[890px] h-[300px]">
                <img src="/images/publicchain/gastracker_back.png" alt="" class="w-full h-full">
                <div class="absolute top-[0] left-[0] w-full h-full flex items-center justify-center flex-col">
                    <p class="text-[45px] font-[500] text-[#fff] user-select-none">X Layer Gas tracker⛽️</p>
                    <div class="flex justify-between gap-[17px]">
                        <el-button type="primary">
                            <div class="flex items-center gap-[10px]">
                                <span class="bg-[#31BD65] w-[10px] h-[10px] rounded-full">&nbsp;</span>
                                <p class="text-[18px]">实时刷新</p>
                            </div>
                        </el-button>
                        <el-button type="primary">
                            <div class="flex items-center gap-[10px]">
                                <i class="pi pi-clock text-[18px]"></i>
                                <p class="text-[18px]">交易分布</p>
                            </div>
                        </el-button>
                    </div>
                </div>
            </div>
            <div class="w-full px-[190px] grid grid-cols-2 lg:grid-cols-4 gap-[31px]">
                <div v-for="(item, idx) in gasList" :key="idx.toString()"
                    class="flex items-center gap-[15px] border-[1px] border-[#1E1E1E] rounded-full p-[15px] pl-[20px]">
                    <div class="w-[70px] h-[70px] rounded-full flex justify-center items-center"
                        :style="{ backgroundColor: gasListBgColors[idx] }">
                        <img :src="item.img" alt="">
                    </div>
                    <div class="flex flex-col gap-[2px]">
                        <p class="text-white text-[16px]">{{ item.name }}</p>
                        <p class="text-[20px] font-[500] text-white">{{ item.value }}</p>
                        <p class="text-[#929292] text-[16px]">{{ item.time }}</p>
                    </div>
                </div>
            </div>

        </div>
    </div>
</template>
<script>
export default {
    name: 'gas-header',
    data() {
        return {
            cname: 'xlayer',
            gasListBgColors: ['#B9F547', '#8A91FF', '#FFB117', '#FC46AB', '#FF17B1'],
            gasList: [
                {
                    img: '/images/publicchain/speed-rocket.png',
                    name: '极速',
                    value: '6 Gwei',
                    time: '< S0.01 | 约3~6秒'
                },
                {
                    img: '/images/publicchain/speed-plane.png',
                    name: '极速',
                    value: '6 Gwei',
                    time: '< S0.01 | 约3~6秒'
                },
                {
                    img: '/images/publicchain/speed-car.png',
                    name: '极速',
                    value: '6 Gwei',
                    time: '< S0.01 | 约3~6秒'
                },
                {
                    img: '/images/publicchain/speed-bike.png',
                    name: '极速',
                    value: '6 Gwei',
                    time: '< S0.01 | 约3~6秒'
                }
            ],
        }
    },
}
</script>

<style scoped>
.gas-header /deep/ .el-button.el-button--primary {
    background-color: #000;
    color: #fff;
    border: none;
    border-radius: 5px;
    font-weight: normal;
    font-size: 18px;
    padding-top: 13px;
    padding-bottom: 13px;
}

.gas-header /deep/ .el-button.el-button--default {
    background-color: #F3F3F3;
    color: #000;
    border: none;
    border-radius: 5px;
    font-size: 18px;
    padding: 13px;
}

.gas-header /deep/ .el-select input {
    font-size: 16px;
    border-radius: 10px;
    width: 148px;
    padding: 10px 0px 10px 54px;
    border-color: #929292;
    color: white;
    height: 45px;
}
</style>