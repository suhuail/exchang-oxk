<template>
    <el-dialog :visible.sync="visible" width="30%" :before-close="handleClose">
        <template #title>
            <p class="text-[40px] font-[500] px-[20px] pt-[10px]">获取 OKB</p>
        </template>
        <div class="mx-[10px] flex flex-col gap-[25px]">
            <div class="rounded-[20px] bg-[#F3F3F3] py-[25px] px-[23px] pr-[32px] flex items-center gap-[20px] justify-between">
                <div class="flex gap-[22px] items-center">
                    <img src="/images/publicchain/withdraw-exchange.png" alt="" class="w-[34px] h-[34px]">
                    <div>
                        <p class="text-[22px] font-[500]">交易所提币</p>
                        <p class="text-[15px] font-[400] text-[#929292] mt-[3px]">从欧易交易所提取 OKB 至XLayer</p>
                    </div>
                </div>
                <el-button type="primary">提币</el-button>
            </div>
            <div class="rounded-[20px] bg-[#F3F3F3] py-[25px] px-[23px] pr-[32px] flex items-center gap-[20px] justify-between">
                <div class="flex gap-[22px] items-center">
                    <img src="/images/publicchain/exchange-eth.png" alt="" class="w-[34px] h-[34px]">
                    <div>
                        <p class="text-[22px] font-[500]">在以太坊上兑换 OKB</p>
                        <p class="text-[15px] font-[400] text-[#929292] mt-[3px]">兑换完成后，使用官方跨链桥将 OKB 跨链至 XLayer</p>
                    </div>
                </div>
                <el-button type="primary">兑换</el-button>
            </div>
            <div class="rounded-[20px] bg-[#F3F3F3] py-[25px] px-[23px] pr-[32px] flex items-center gap-[20px] justify-between">
                <div class="flex gap-[22px] items-center">
                    <img src="/images/publicchain/withdraw-exchange.png" alt="" class="w-[34px] h-[34px]">
                    <div>
                        <p class="text-[22px] font-[500]">跨链兑换 OKB</p>
                        <p class="text-[15px] font-[400] text-[#929292] mt-[3px]">使用第三方跨链桥直接获取XLayer 上的 OKB</p>
                    </div>
                </div>
                <el-button type="primary">跨链</el-button>
            </div>
        </div>
    </el-dialog>
</template>
<script>
export default {
    name: "getokbmodal",
    props: {
        visible: {
            type: Boolean,
            default: false
        },
    },
    methods: {
        handleClose() {
            this.$emit('update:visible', false);
        }
    }
}
</script>
<style scoped>
/deep/ .el-button {
    width: 110px;
    height: 50px;
    font-size: 18px;
    font-weight: 400;
    border-radius: 999px;
}

/deep/ .el-button.el-button--default {
    background-color: #F3F3F3;
    color: #000;
    border: solid 1px #929292;
    font-size: 18px;
    font-weight: 400;
}

/deep/ .el-button.el-button--primary {
    background-color: black;
    color: #fff;
    border: none;
    font-size: 18px;
    font-weight: 400;
}

/deep/ .el-dialog {
    border-radius: 10px;
}
</style>
