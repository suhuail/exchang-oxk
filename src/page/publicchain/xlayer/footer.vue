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
                    <p class="text-[20px] font-[400] text-[#929292]">关于我们</p>
                    <p class="text-[20px] font-[400] text-[#929292]">就业机会</p>
                    <p class="text-[20px] font-[400] text-[#929292]">联系我们</p>
                    <p class="text-[20px] font-[400] text-[#929292]">服务条款</p>
                </div>
                <div class="flex flex-col gap-[10px]">
                    <p class="text-white text-[28px] mb-[15px]">产品</p>
                    <p class="text-[20px] font-[400] text-[#929292]">就业机会</p>
                    <p class="text-[20px] font-[400] text-[#929292]">币币兑换</p>
                    <p class="text-[20px] font-[400] text-[#929292]">市场</p>
                    <p class="text-[20px] font-[400] text-[#929292]">赚币</p>
                    <p class="text-[20px] font-[400] text-[#929292]">发现</p>
                    <p class="text-[20px] font-[400] text-[#929292]">开发者中心</p>
                </div>
                <div class="flex flex-col gap-[10px]">
                    <p class="text-white text-[28px] mb-[15px]">用户支持</p>
                    <p class="text-[20px] font-[400] text-[#929292]">帮助中心</p>
                    <p class="text-[20px] font-[400] text-[#929292]">官方验证</p>
                    <p class="text-[20px] font-[400] text-[#929292]">公告</p>
                    <p class="text-[20px] font-[400] text-[#929292]">加入欧易社群</p>
                </div>
            </div>
            <div class="w-[250px] flex flex-col items-center">
                <p class="text-white text-[25px] mb-[53px]">欧易，随时随地交易</p>
                <el-button type="primary" class="w-[224px] h-[67px]">立即交易</el-button>
                <img src="/images/publicchain/ouyi_app_barcode.png" alt="" class="mt-[53px] w-[155px] h-[155px]" />
                <p class="text-white text-[18px] mt-[10px]">扫码下载欧易 App</p>
            </div>
        </div>
        <div class="mt-[78px] flex">
            <p class="text-white text-[28px]">欧易社区</p>
            <div class="pl-[40px] text-[#929292] flex items-center gap-[32px]">
                <a v-for="soc in ouyisocial" :key="soc.name" :href="soc.link">
                    <i :class="soc.icon"></i>
                </a>
                <i class="pi pi-ellipsis-h text-[16px]"></i>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    name: "xlayer",
    data() {
        return {
            list: [
                { icon: "/images/publicchain/pubchain_evm.png", title: "EVM 完全兼容", text: "基于先进的零知识证明技术和开发工具集，EVM 合约开发者无需担心任何链上兼容性问题" },
                { icon: "/images/publicchain/pubchain_polygon.png", title: "Polygon 赋能", text: "基于 Polygon CDK 建立的 zkEVM 二层网络，可确保链上数据的即时最终性、统一流动性和独立的数据可用性 合约开发者无需担心任何链上兼容性问题" },
                { icon: "/images/publicchain/pubchain_security.png", title: "安全至上", text: "在专业的链上安全团队保驾护航下，用户可以放心在XLayer 上部署 EVM 智能合约，并经由其他渠道向 X Layer 转入资产" },
                { icon: "/images/publicchain/pubchain_web3.png", title: "Web3 入口", text: "通过欧易 Web3 钱包进入 Web3 世界，使用完整的基础架构模块构建创新的 DApp" },
            ],
            roadmaps: [
                { name: "测试网优化", date: "2023 | Q4", description: ["成立去中心化数据可用性委员会(DAC)", "基于 EIP-4844 扩展性能", "提高证明生成速度 迭代测试和优化"] },
                { name: "XLayer 主网上线", date: "2024 | Q1", description: ["由测试网过渡至XLayer 主网", "zkBridge、zkOracle及zkDEX上线", "合作项目方部署 DApp 至XLayer 主网"] },
                { name: "底层设施升级", date: "2024 | Q2", description: ["定序器升级为 Erigon", "大幅优化定序器与 zkProver 的性能", "支持所有 EVM 操作码和预编译合约"] },
                { name: "扩展性改进", date: "2024 | Q4", description: ["主网 Sequencer 架构升级至 Erigon，提升 X Layer 的TPS", "EVM 兼容 EIP-7212，支持合约内 Passkey 验证"] },
                { name: "", date: "", description: [""] }
            ],
            langCur: [
                { label: '简体中文/HKD', lang: 'zh', cur: 'HKD', value: 'zh/HKD' },
                { label: '简体中文/CNY', lang: 'zh', cur: 'CNY', value: 'zh/CNY' },
            ],
            ouyisocial: [
                { name: 'Twitter', icon: 'fa-brands fa-x-twitter', link: 'https://twitter.com/ouyi' },
                { name: 'Telegram', icon: 'fa-brands fa-telegram', link: 'https://t.me/ouyi' },
                { name: 'Discord', icon: 'fa-brands fa-discord', link: 'https://discord.com/invite/ouyi' },
                { name: 'Line', icon: 'fa-brands fa-line', link: 'https://line.me/R/ti/p/@ouyi' },
                { name: 'TikTok', icon: 'fa-brands fa-tiktok', link: 'https://www.tiktok.com/@ouyi' },
                { name: 'YouTube', icon: 'fa-brands fa-youtube', link: 'https://www.youtube.com/@ouyi' },
                { name: 'Facebook', icon: 'fa-brands fa-facebook', link: 'https://www.facebook.com/ouyi' },
                { name: 'Instagram', icon: 'fa-brands fa-instagram', link: 'https://www.instagram.com/ouyi' },
                { name: 'Vimeo', icon: 'fa-brands fa-vimeo', link: 'https://vimeo.com/ouyi' },
            ],
            selectedLang: '', // v-model for el-select
        };
    },
    mounted() {
        // Auto-select the first language option on load
        if (this.langCur.length > 0) {
            this.selectedLang = this.langCur[0].value;
        }
    },
    methods: {
        handleClick(tab, event) {
            console.log(tab, event);
        },
        onAddOption() {
            this.isAdding = true;
        },
        onConfirm() {
            this.isAdding = false;
        },
        clear() {
            this.isAdding = false;
            this.optionName = '';
        },
    },
};
</script>
<style scoped>
.el-button--primary {
    border-radius: 1000px;
    background-color: #fff;
    padding: 11px 15px;
    color: #000;
    font-weight: 400;
    font-size: 20px;
    line-height: 100%;
}

.el-button--secondary {
    border-radius: 1000px;
    background-color: #000;
    padding: 11px 15px;
    color: #fff;
    font-weight: 400;
    font-size: 20px;
    line-height: 100%;
}

.social-button {
    width: 80px;
    height: 80px;
    border-radius: 10px;
    background-color: transparent;
}

.el-select {
    border-color: #929292;
}

.el-select /deep/ .el-input {
    border-color: #929292;
}

.el-select /deep/ .el-input input {
    background-color: transparent;
    border: solid 1px #1e1e1e;
    border-radius: 0px;
    height: 60px;
    width: 222px;
    padding-left: 50px;
    padding-right: 45px;
}
</style>
