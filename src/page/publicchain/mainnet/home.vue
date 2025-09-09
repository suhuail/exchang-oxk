<template>
    <div>
        <div class="mt-[52px] flex text-[20px] font-[400]">
            <p class="flex-1 truncate">X Layer是一个基于零知识技术的Layer2
                网络，连接了欧易和以太坊社区，完全兼容以太坊虚拟机(EVM)，为开发者打造了一个开放、包容的生态系统，也允许任何1111111</p>
            <a href="">展开全部</a>
        </div>
        <div class="mt-[20px] flex justify-between">
            <div class="flex gap-[10px]">
                <a v-for="item in socialList" :key="item.name" :href="item.link" class="social-button">
                    <i :class="`${item.icon} text-[#141313]`"></i>
                </a>
                <a href="" class="social-button"><img src="/images/publicchain/coingecko.png" alt="" class="w-[18px] h-[18px]"></a>
                <a href=""
                    class="border border-[1px] rounded-full flex items-center w-auto h-[35px] px-[15px] border-[#929292] gap-[7px]">
                    欧易钱包
                    <i class="pi pi-external-link"></i>
                </a>
            </div>
            <div class="flex items-center gap-[10px]">
                <p class="text-[18px] font-[400]">全部数据</p>
                <el-switch v-model="socialListAlldata" disabled>
                </el-switch>
            </div>
        </div>
        <div class="mt-[30px] px-[32px] py-[29px]">
            <div class="flex gap-[20px]">
                <div v-for="(item, index) in statistics" :key="item.title" class="flex-1 flex flex-col gap-[9px]">
                    <p class="text-[18px] font-[400]">{{ item.title }}</p>
                    <p :class="index === 0 ? 'text-[26px] font-[600] text-[#432CCA]' : 'text-[26px] font-[600]'">{{
                        item.value }} <span class="text-[20px] font-[400] text-black">{{ item.unit }}</span></p>
                </div>
            </div>
        </div>
        <div class="mt-[49px]">
            <p class="text-[28px] font-[500]">生态</p>
            <div class="mt-[27px] grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-[26px]">
                <div class="border border-[1px] border-[#F3F3F3] rounded-[8px] p-[28px] flex flex-col gap-[18px]"
                    style="background: linear-gradient(180deg, #FEF3ED 0%, #FFFFFF 30%);">
                    <div class="flex justify-between items-center">
                        <div class="flex items-center gap-[6px]">
                            <p class="text-[20px]">🏆</p>
                            <p class="text-[18px]">热度趋势项目</p>
                        </div>
                        <i class="pi pi-arrow-right"></i>
                    </div>
                    <div class="flex justify-between text-[#929292]">
                        <p class="text-[16px]">项目</p>
                        <p class="text-[15px] underline decoration-dotted">UAW (30D)</p>
                    </div>
                    <div class="flex flex-col gap-[25px]">
                        <div v-for="item in hotTrendsItems" :key="item.name" class="flex justify-between items-center">
                            <div class="flex gap-[12px] items-center">
                                <img src="/images/coins/tether.png" alt="" class="w-[30px] h-[30px]">
                                <p class="text-[16px]">{{ item.name }}</p>
                            </div>
                            <p class="text-[18px]">{{ item.value.toLocaleString() }}</p>
                        </div>
                    </div>
                </div>
                <div class="border border-[1px] border-[#F3F3F3] rounded-[8px] p-[28px] flex flex-col gap-[18px]"
                    style="background: linear-gradient(180deg, #F7F0FF 0%, #FFFFFF 30%);">
                    <div class="flex justify-between items-center">
                        <div class="flex items-center gap-[6px]">
                            <p class="text-[20px]">🔥</p>
                            <p class="text-[18px]">热门合约</p>
                        </div>
                        <i class="pi pi-arrow-right"></i>
                    </div>
                    <div class="flex justify-between text-[#929292]">
                        <p class="text-[16px]">项目/代币/NFT</p>
                        <p class="text-[15px]">合约地址</p>
                    </div>
                    <div class="flex flex-col gap-[25px]">
                        <div v-for="(item, index) in popularContracts" :key="index" class="grid grid-cols-2">
                            <div class="flex gap-[12px] items-center">
                                <img src="/images/coins/tether.png" alt="" class="w-[30px] h-[30px]">
                                <p class="text-[16px]">{{ item.name }}</p>
                            </div>
                            <p class="text-[18px]">{{ item.value }}</p>
                        </div>
                    </div>
                </div>
                <div class="border border-[1px] border-[#F3F3F3] rounded-[8px] p-[28px] flex flex-col gap-[18px]"
                    style="background: linear-gradient(180deg, #F2FFF5 0%, #FFFFFF 30%);">
                    <div class="flex justify-between items-center">
                        <div class="flex items-center gap-[6px]">
                            <p class="text-[20px]">🔔</p>
                            <p class="text-[18px]">代币大额转账</p>
                        </div>
                        <i class="pi pi-arrow-right"></i>
                    </div>
                    <div class="grid grid-cols-3 text-[#929292]">
                        <p class="text-[16px]">币种</p>
                        <p class="text-[15px] text-right">价值</p>
                        <p class="text-[15px] text-right">时间</p>
                    </div>
                    <div class="flex flex-col gap-[25px]">
                        <div v-for="item in largeTokenTransfersItems" :key="item.name" class="grid grid-cols-3">
                            <div class="flex gap-[12px] items-center">
                                <img src="/images/coins/tether.png" alt="" class="w-[30px] h-[30px]">
                                <p class="text-[16px]">{{ item.name }}</p>
                            </div>
                            <p class="text-[18px] text-right">${{ item.value.toLocaleString() }}</p>
                            <p class="text-[18px] text-right">{{ item.time }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="mt-[53px] grid grid-cols-1 xl:grid-cols-2 gap-[25px]">
            <div class="p-[20px] border border-[1px] border-[#F3F3F3] rounded-[8px]">
                <div class="flex justify-between items-center">
                    <p class="text-[28px] font-[500]">区块</p>
                    <i class="pi pi-arrow-right"></i>
                </div>
                <div class="mt-[20px]">
                    <ul>
                        <li v-for="(block, index) in blocks" :key="index"
                            class="py-[21px] flex justify-between items-center">
                            <div class="flex items-center">
                                <div
                                    class="w-[60px] h-[60px] rounded-full flex items-center justify-center bg-[#F3F3F3] text-[23px]">
                                    Bk</div>
                                <div class="ml-[7px] flex flex-col gap-[10px]">
                                    <p class="text-[18px] text-[#432CCA]">{{ block.number }}</p>
                                    <p class="text-[18px] text-black">{{ block.time }}</p>
                                </div>
                                <div class="ml-[80px] flex flex-col gap-[10px]">
                                    <p class="text-[18px]">出块者<span class="ml-[3px] text-[#432CCA]">{{ block.producer
                                            }}</span></p>
                                    <p class="text-[18px]">手续费<span class="ml-[3px] ">{{ block.fee }} OKB</span></p>
                                </div>
                            </div>
                            <div class="text-[15px] bg-[#F3F3F3] rounded-[2px] p-[8px]"> 0 笔交易 </div>
                        </li>
                    </ul>
                    <div class="mt-[20px]">
                        <el-button type="primary" class="w-full">查看全部区块</el-button>
                    </div>
                </div>
            </div>
            <div class="p-[20px] border border-[1px] border-[#F3F3F3] rounded-[8px]">
                <div class="flex justify-between items-center">
                    <p class="text-[28px] font-[500]">最新 L1-L2 交易</p>
                    <i class="pi pi-arrow-right"></i>
                </div>
                <div class="mt-[20px]">
                    <ul>
                        <li v-for="(transaction, index) in transactions" :key="index"
                            class="py-[21px] flex justify-between items-center">
                            <div class="flex gap-[7px]">
                                <div
                                    class="w-[60px] h-[60px] rounded-full flex items-center justify-center bg-[#F3F3F3] text-[23px]">
                                    Tx</div>
                                <div class="flex flex-col gap-[10px]">
                                    <div class="flex gap-[10px] items-center">
                                        <p class="text-[18px]">L1 区块 <span class="text-[#432CCA]">{{
                                            transaction.blockNumber }}</span></p>
                                        <a href=""><i class="pi pi-external-link text-[#929292] text-[12.5px]"></i></a>
                                    </div>
                                    <p class="text-[18px] text-black">{{ transaction.time }}</p>
                                </div>
                            </div>
                            <div class="flex flex-col gap-[10px]">
                                <p class="text-[18px]">出块者 <span class="ml-[3px] text-[#432CCA]">{{
                                    transaction.producer }} </span><a href=""><i
                                            class="pi pi-external-link text-[#929292] text-[12.5px]"></i></a></p>
                                <p class="text-[18px]">手续费 <span class="ml-[3px] text-[#432CCA]">{{ transaction.fee
                                        }}</span></p>
                            </div>
                        </li>
                    </ul>
                    <div class="mt-[20px]">
                        <el-button type="primary" class="w-full">查看全部交易</el-button>
                    </div>
                </div>
            </div>
        </div>
        <div class="mt-[118px]">
        </div>
    </div>
</template>
<script>
export default {
    name: "home",

    data() {
        return {
            socialList: [
                { icon: "pi pi-globe", name: "network", link: "" },
                { icon: "fa-brands fa-x-twitter", name: "Twitter", link: "" },
                { icon: "fa-brands fa-discord", name: "Discord", link: "" },
                { icon: "fa-brands fa-github", name: "Github", link: "" },
            ],
            socialListAlldata: false,
            statistics: [
                { value: "Total number of transactions", title: "总交易数", value: "7.72M", unit: "txns" },
                { value: "Total transaction volume", title: "总交易量", value: "1.38K", unit: "txns" },
                { value: "TVB", title: "TVB", value: "377.43K", unit: "OKB" },
                { value: "24h transaction volume", title: "24h 交易量", value: "1.41K", unit: "OKB" },
                { value: "Gas average price", title: "Gas 均价", value: "5.5335", unit: "Gwei" },
                { value: "TPS", title: "TPS", value: "0.04", unit: "笔/秒" },
            ],
            hotTrendsItems: [
                { name: "Kelp DAO", value: 29552 },
                { name: "Dolomite", value: 1969 },
                { name: "DackieSwap", value: 35562 },
            ],
            popularContractsItems: [
                { name: "ZeroLend", value: "0x0f9b023556d2256b5e12d532c8936e" },
                { name: "ZeroLend", value: "0x0f9b023556d2256b5e12d532c8936e" },
                { name: "ZeroLend", value: "0x0f9b023556d2256b5e12d532c8936e" },
            ],
            largeTokenTransfersItems: [
                { name: "Tether USD", value: 1314648, time: "8 天前" },
                { name: "ZeroLend", value: 3747740, time: "25 天前" },
            ],
            blocks: [
                { number: 10351356, time: "8 秒前", producer: "0x610de9141a..c102", fee: 0 },
                { number: 10351356, time: "8 秒前", producer: "0x610de9141a..c102", fee: 0 },
                { number: 10351356, time: "8 秒前", producer: "0x610de9141a..c102", fee: 0 },
                { number: 10351356, time: "8 秒前", producer: "0x610de9141a..c102", fee: 0 },
                { number: 10351356, time: "8 秒前", producer: "0x610de9141a..c102", fee: 0 },
                { number: 10351356, time: "8 秒前", producer: "0x610de9141a..c102", fee: 0 },
                { number: 10351356, time: "8 秒前", producer: "0x610de9141a..c102", fee: 0 },
            ],
            transactions: [
                { blockNumber: 22151966, time: "8 秒前", producer: "0xed049b364288c6da80ce6e10...", fee: "0x7047507f0edb9f66728b0357922.." },
                { blockNumber: 22151966, time: "8 秒前", producer: "0xed049b364288c6da80ce6e10...", fee: "0x7047507f0edb9f66728b0357922.." },
                { blockNumber: 22151966, time: "8 秒前", producer: "0xed049b364288c6da80ce6e10...", fee: "0x7047507f0edb9f66728b0357922.." },
                { blockNumber: 22151966, time: "8 秒前", producer: "0xed049b364288c6da80ce6e10...", fee: "0x7047507f0edb9f66728b0357922.." },
                { blockNumber: 22151966, time: "8 秒前", producer: "0xed049b364288c6da80ce6e10...", fee: "0x7047507f0edb9f66728b0357922.." },
                { blockNumber: 22151966, time: "8 秒前", producer: "0xed049b364288c6da80ce6e10...", fee: "0x7047507f0edb9f66728b0357922.." },
                { blockNumber: 22151966, time: "8 秒前", producer: "0xed049b364288c6da80ce6e10...", fee: "0x7047507f0edb9f66728b0357922.." },
            ]
        }
    },
    computed: {
        popularContracts() {
            return this.popularContractsItems.map(item => {
                return {
                    name: item.name,
                    value: item.value.slice(0, 6) + "..." + item.value.slice(-8)
                }
            })
        }
    }
}
</script>
<style scoped>
.social-button {
    width: 56px;
    height: 35px;
    border: 1px solid #929292;
    border-radius: 9999px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.el-button {
    font-weight: normal;
    font-size: 18px;
    border-radius: 9999px;
    padding-top: 13px;
    padding-bottom: 13px;
}
</style>