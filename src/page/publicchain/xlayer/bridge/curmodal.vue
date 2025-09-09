<template>
    <el-dialog :visible.sync="visible" width="30%" :before-close="handleClose">
        <template #title>
            <p class="text-[20px] font-[500]">选择币种</p>
        </template>
        <div class="relative dialog">
            <div class="absolute top-[-30px] w-full h-[1px] bg-[#F3F3F3F3]">&nbsp;
            </div>
            <div class="mx-[10px]">
                <el-input v-model="search" placeholder="搜索币种名称、合约地址">
                    <template #prefix>
                        <div class="flex h-full items-center ml-[15px]">
                            <i class="pi pi-search text-[18px] text-[#929292]"></i>
                        </div>
                    </template>
                </el-input>
            </div>
            <div class="mt-[20px] mb-[120px]">
                <div class="flex flex-col">
                    <div v-for="(item, index) in filteredCurrencyList" :key="index"
                        class="h-[75px] flex items-center gap-[15px] p-[15px] cursor-pointer hover:bg-[#F3F3F3]">
                        <img :src="item.icon" :alt="item.name" class="w-[40px] h-[40px]">
                        <div>
                            <p class="text-[18px] font-[400] text-black h-[25px]">{{ item.symbol }}</p>
                            <p class="text-[14px] font-[400] h-[20px] text-[#929292]">{{ item.name }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </el-dialog>
</template>
<script>
export default {
    name: "curmodal",
    props: {
        visible: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            search: '',
            currencyList: [
                {
                    name: 'Ether',
                    symbol: 'ETH',
                    icon: '/images/coins/tether.png'
                },
                {
                    name: 'Dai',
                    symbol: 'DAI',
                    icon: '/images/coins/tether.png'
                },
                {
                    name: 'OKB',
                    symbol: 'OKB',
                    icon: '/images/coins/tether.png'
                },
                {
                    name: 'USDC',
                    symbol: 'USDC',
                    icon: '/images/coins/tether.png'
                },
                {
                    name: 'Tether USD',
                    symbol: 'USDC',
                    icon: '/images/coins/tether.png'
                },
                {
                    name: 'Wrapped Bitcoin',
                    symbol: 'WBTC',
                    icon: '/images/coins/tether.png'
                }
            ]
        }
    },
    computed: {
        filteredCurrencyList() {
            return this.currencyList.filter(item => item.name.toLowerCase().includes(this.search.toLowerCase()) || item.symbol.toLowerCase().includes(this.search.toLowerCase()));
        }
    },
    methods: {
        handleClose() {
            this.$emit('update:visible', false);
        }
    }
}
</script>
<style scoped>
.dialog /deep/ .el-input__inner {
    border: none;
    font-size: 18px;
    font-weight: 400;
    background-color: #F3F3F3;
    color: black;
    height: 63px;
    border-radius: 10px;
    padding-left: 55px;
}

.dialog /deep/ .el-input__inner::placeholder {
    color: #929292;
}

/deep/ .el-dialog {
    border-radius: 10px;
}
</style>
