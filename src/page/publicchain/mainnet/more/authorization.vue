<template>
    <div>
        <div class="mt-[30px] toolbar text-right">
            <el-button type="primary">
                <i class="pi pi-wallet"></i>
                连接钱包
            </el-button>
        </div>
        <div class="mt-[47px] flex flex-col justify-center gap-[104px] mb-[119px]">
            <div class="flex flex-col items-center gap-[17px]">
                <p class="text-[72px] font-[500]">代币授权查询</p>
                <p class="text-[26px]">轻松管理您的代币授权，合约风险尽在掌控之中</p>
            </div>
            <div class="flex flex-col items-center gap-[17px] search w-full ">
                <el-input v-model="search" placeholder="输入地址查询授权">
                    <template #prefix>
                        <div class="h-full flex items-center pl-[12px]">
                            <i class="pi pi-search text-[20px] text-black"></i>
                        </div>
                    </template>
                </el-input>
                <p class="text-[16px] text-[#929292] font-[500]">目前支持 ETH、TRON、BNB Chain、Polygon 等 17 条链，其他链敬请期待</p>
            </div>
            <div class="flex justify-center">
                <div class="w-full max-w-[999px] flex flex-col items-start">
                    <p class="text-[30px] font-[500]">🔥 热门观察地址</p>
                    <div class="mt-[40px] flex flex-col gap-[36px] w-full">
                        <div v-for="(item, idx) in Math.floor(items.length / 2)" :key="idx" class="flex justify-between items-center">
                            <div class="flex gap-[9px]">
                                <img :src="items[idx * 2].img" alt="" class="w-[47px] h-[47px] rounded-[10px]">
                                <div>
                                    <p class="text-[18px]">{{ items[idx * 2].name }}</p>
                                    <p class="text-[18px] text-[#929292]">{{ items[idx * 2].address.slice(0, 6) +
                                        '...' +
                                        items[idx * 2].address.slice(-28) }}
                                    </p>
                                </div>
                            </div>
                            <div class="flex gap-[9px]">
                                <img :src="items[idx * 2 + 1].img" alt="" class="w-[47px] h-[47px] rounded-[10px]">
                                <div>
                                    <p class="text-[18px]">{{ items[idx * 2 + 1].name }}</p>
                                    <p class="text-[18px] text-[#929292]">{{ items[idx * 2 + 1].address.slice(0, 6) +
                                        '...' +
                                        items[idx * 2 + 1].address.slice(-28) }}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    name: "authorization",
    data() {
        return {
            search: '',
            items: [
                { img: "/images/publicchain/chain/1.png", name: "vitalik.eth", address: "0xd8da5e80b0ffb2cc5a163fc7e965a1ced3e4af9d7eed9e03e53415d37aa96045" },
                { img: "/images/publicchain/chain/2.png", name: "vitalik.eth", address: "0xd8da5e80b0ffb2cc5a163fc7e965a1ced3e4af9d7eed9e03e53415d37aa96045" },
                { img: "/images/publicchain/chain/3.png", name: "vitalik.eth", address: "0xd8da5e80b0ffb2cc5a163fc7e965a1ced3e4af9d7eed9e03e53415d37aa96045" },
                { img: "/images/publicchain/chain/4.png", name: "vitalik.eth", address: "0xd8da5e80b0ffb2cc5a163fc7e965a1ced3e4af9d7eed9e03e53415d37aa96045" },
                { img: "/images/publicchain/chain/5.png", name: "vitalik.eth", address: "0xd8da5e80b0ffb2cc5a163fc7e965a1ced3e4af9d7eed9e03e53415d37aa96045" },
                { img: "/images/publicchain/chain/6.png", name: "vitalik.eth", address: "0xd8da5e80b0ffb2cc5a163fc7e965a1ced3e4af9d7eed9e03e53415d37aa96045" },
            ]
        }
    }
}

</script>
<style scoped>
.toolbar /deep/ .el-button {
    background-color: #000000;
    border-radius: 9999px;
    font-size: 18px;
    font-weight: 500;
    color: #fff;
    padding: 12px 21px;
}

.search /deep/ .el-input input {
    border: solid 1px #F3F3F3;
    border-radius: 9999px;
    padding-left: 55px !important;
    font-size: 20px;
    color: black;
    padding-left: 40px;
    height: 70px;
}

.search /deep/ .el-input {
    max-width: 999px;
}
</style>
