<template>
    <div class="w-full px-[135px] py-[100px] bg-black">
        <img src="/images/logo.png" alt="" class="h-[33px]">
        <p class="text-[18px] text-[#929292] mt-[18px] mb-[66px]">©2017 - 2025 OKX.COM</p>
        <el-select v-model="selectedLang" placeholder="Select" :default-first-option="true">
            <el-option v-for="item in langCur" :key="item.value" :label="item.label" :value="item.value" />
            <template #prefix>
                <div class="w-auto h-full flex items-center pl-[15px]">
                    <i class="pi pi-globe text-[20px] text-[#929292]"></i>
                </div>
            </template>
            <template #footer>
                <el-button v-if="!isAdding" text bg size="small" @click="onAddOption">
                    Add an option
                </el-button>
                <template v-else>
                    <el-input v-model="optionName" class="option-input" placeholder="input option name" size="small" />
                    <el-button type="primary" size="small" @click="onConfirm">
                        confirm
                    </el-button>
                    <el-button size="small" @click="clear">cancel</el-button>
                </template>
            </template>
        </el-select>
        <div class="mt-[38px] flex justify-between">
            <div class="flex-1 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
                <div class="flex flex-col gap-[10px]">
                    <p class="text-white text-[28px] mb-[15px]">关于 oKX Web3</p>
                    <p class="subtitle2">关于我们</p>
                    <p class="subtitle2">就业机会</p>
                    <p class="subtitle2">联系我们</p>
                    <p class="subtitle2">服务条款</p>
                </div>
                <div class="flex flex-col gap-[10px]">
                    <p class="text-white text-[28px] mb-[15px]">产品</p>
                    <p class="subtitle2">就业机会</p>
                    <p class="subtitle2">币币兑换</p>
                    <p class="subtitle2">市场</p>
                    <p class="subtitle2">赚币</p>
                    <p class="subtitle2">发现</p>
                    <p class="subtitle2">开发者中心</p>
                </div>
                <div class="flex flex-col gap-[10px]">
                    <p class="text-white text-[28px] mb-[15px]">用户支持</p>
                    <p class="subtitle2">帮助中心</p>
                    <p class="subtitle2">官方验证</p>
                    <p class="subtitle2">公告</p>
                    <p class="subtitle2">加入欧易社群</p>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    name: "MainnetFooter",
    data() {
        return {
            langCur: [
                { label: '简体中文/HKD', lang: 'zh', cur: 'HKD', value: 'zh/HKD' },
                { label: '简体中文/CNY', lang: 'zh', cur: 'CNY', value: 'zh/CNY' },
            ],
            selectedLang: '', // v-model for el-select
        }
    },
    mounted() {
        // Auto-select the first language option on load
        if (this.langCur.length > 0) {
            this.selectedLang = this.langCur[0].value;
        }
    },
}
</script>

<style>
.el-select {
    border-color: #929292;
}

.el-select .el-input {
    border-color: #929292;
}

.el-select .el-input input {
    background-color: transparent;
    border: solid 1px #1e1e1e;
    border-radius: 0px;
    height: 60px;
    width: 222px;
    padding-left: 45px;
    padding-right: 45px;
}

.subtitle2 {
    font-weight: 400;
    font-size: 20px;
    color: #929292;
}
</style>