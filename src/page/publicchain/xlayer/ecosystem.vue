<template>
    <div class="bg-black text-white px-[190px]">
        <div class="py-[115px] text-white flex flex-col xl:flex-row justify-between items-center">
            <div>
                <div class="max-w-[765px]">
                    <p class="text-[80px] font-[500]">X Layer生态</p>
                    <p class="text-[24px] font-[400] mt-[15px]">X Layer 将提供高性能、极致安全、高度可拓展的基础设施，助力开发者 构建各类应用程序、工具和服务</p>
                </div>
                <div class="mt-[50px] flex gap-[20px]">
                    <el-button type="secondary" class="size-medium">了解更多</el-button>
                    <el-button type="primary" class="size-medium">提交项目</el-button>
                </div>
            </div>
            <div class="pt-[50px] xl:pt-[61px] min-w-[565px]">
                <img src="/images/publicchain/xlayer-group.png" alt="" class="w-[565px] h-[295px]" />
            </div>
        </div>
        <div class="mt-[166px]">
            <div class="flex justify-between items-center">
                <p class="text-[64px] font-[500]">探索 X Layer DApp</p>
                <div class="flex h-[60px] gap-[32px] dapp-filter">
                    <div class="flex gap-[11px] p-[4.5px] bg-[#121212] rounded-[5px]">
                        <el-button :class="`switch ${active ? 'active' : ''}`" @click="active = true">主网</el-button>
                        <el-button :class="`switch ${!active ? 'active' : ''}`" @click="active = false">测试网</el-button>
                    </div>
                    <el-input v-model="dappSearch" placeholder="搜索">
                        <template #prefix>
                            <div class="flex items-center h-full ml-[10px]">
                                <i class="pi pi-search text-[20px] text-[#929292]"></i>
                            </div>
                        </template>
                    </el-input>
                </div>
            </div>
            <div class="mt-[19px]">
                <div class="flex flex-wrap gap-[10px]">
                    <el-button v-for="item in categories" :key="item" class="size-small"
                        :type="activeCategory === item ? 'primary' : 'default'" @click="activeCategory = item">{{ item
                        }}</el-button>
                </div>
            </div>
        </div>
        <div class="mt-[60px] grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-[30px] px-[8px]">
            <div v-for="(item, index) in dapps" :key="index"
                class="pt-[42px] pr-[37px] pb-[49px] pl-[35px] border-[1px] border-[#929292] rounded-[10px] flex flex-col justify-between min-h-[477px]">
                <div class="flex flex-col gap-[25px]">
                    <div class="flex justify-between">
                        <img :src="item.logo" class="w-[100px] h-[100px] rounded-[10px]" alt="">
                        <div class="flex flex-wrap justify-end items-cend">
                            <el-button v-for="tag in [...item.tags].reverse()" :key="tag" class="tag">
                                {{ tag }}
                            </el-button>
                        </div>
                    </div>
                    <p class="text-[32px] font-[500] text-white">{{ item.name }}</p>
                    <p class="text-[20px] font-[400] text-[#929292]">{{ item.description }}</p>
                </div>
                <div class="flex gap-[30px]">
                    <a href="">
                        <i class="fa-brands fa-x-twitter text-[30px] text-white"></i>
                    </a>
                    <a href="">
                        <i class="fa-brands fa-github text-[30px] text-white"></i>
                    </a>
                </div>
            </div>
        </div>
        <div v-if="total > 0" class="mt-[62px] flex justify-center dapp-pagination">
            <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange"
                :current-page="currentPage" :page-size="pageSize" layout="prev, pager, next" :total="total"
                :pager-count="5">
            </el-pagination>
        </div>
        <div class="mt-[139px]">
            <p class="font-[500] text-[64px] text-white">加入高速发展中的 X Layer 生态</p>
            <div class="mt-[55px] grid grid-cols-1 xl:grid-cols-2 gap-[20px]">
             <div
                    class="px-[61px] pt-[58px] pb-[68px] min-h-[382px] flex flex-col justify-between border-[1px] border-[#929292] rounded-[10px]">
                    <div>
                        <p class="font-[500] text-[36px] text-white">如果你有令人惊叹的好点子</p>
                        <p class="font-[400] text-[24px] text-[#929292]">在XLayer 上建构无限未来</p>
                    </div>
                    <el-button type="primary" class="size-medium w-[343px]">在XLayer 上建构无限未来</el-button>
                </div>
                <div
                    class="px-[61px] pt-[58px] pb-[68px] min-h-[382px] flex flex-col justify-between border-[1px] border-[#929292] rounded-[10px]">
                    <div>
                        <p class="font-[500] text-[36px] text-white">如果你想让更多人看到你的项目</p>
                        <p class="font-[400] text-[24px] text-[#929292]">申请在XLayer 生态页展示你的项目</p>
                    </div>
                    <el-button type="primary" class="size-medium w-[343px]">提交项目</el-button>
                </div>
               
            </div>
        </div>
        <div class="mt-[151px]">
            <div class="flex flex-col xl:flex-row justify-between items-center max-w-[1212px] mx-auto">
                <img src="/images/publicchain/xlayer-community.png" alt="" class="w-[451px] h-[451px]" />
                <div>
                    <p class="text-[64px] font-[500]">成为我们社区的一员</p>
                    <p class="text-[24px] font-[500] text-[#929292]">加入最活跃的开发者社区，与优秀开发者建立联系</p>
                    <div class="flex gap-[25px] mt-[97px]">
                        <el-button type="secondary" class="social-button">
                            <i class="fa-brands fa-x-twitter text-[30px] text-white"></i>
                        </el-button>
                        <el-button type="secondary" class="social-button">
                            <i class="fa-brands fa-linkedin-in text-[30px] text-white"></i>
                        </el-button>
                        <el-button type="secondary" class="social-button">
                            <i class="fa-brands fa-discord text-[30px] text-white"></i>
                        </el-button>
                        <el-button type="secondary" class="social-button">
                            <i class="fa-brands fa-medium text-[30px] text-white"></i>
                        </el-button>
                        <el-button type="secondary" class="social-button flex justify-center items-center">
                            <div class="w-[36px] h-[35px]">
                                <div class="w-full h-full bg-white rounded-full flex items-center justify-center">
                                    <i class="fa-brands fa-github text-[40px] text-[#121212]"></i>
                                </div>
                            </div>
                        </el-button>
                        <el-button type="secondary" class="social-button">
                            <i class="fa-solid fa-envelope text-[30px] text-white"></i>
                        </el-button>
                    </div>
                </div>
            </div>
        </div>
        <div class="mt-[147px] pb-[100px]">
            <p class="text-[20px] font-[400] text-[#929292]">免责声明</p>
            <p class="text-[20px] font-[400] text-[#929292] mt-[13px]">XLayer 生态系统页面仅供参考，不作任何形式的陈述、保证或保障。点击 <span class="text-white">此处</span>了解更多。</p>
            <p class="text-[15px] font-[400] text-[#929292] mt-[200px] w-full text-center">X Layer 网络服务由 Metax Technology Company Limited 提供</p>
        </div>
    </div>
</template>
<script>
export default {
    name: "ecosystem",
    data() {
        return {
            active: true,
            dappSearch: '',
            categories: ['基础设施 & 工具', 'NFT', '游戏', 'DAPP', '预言机','所有 DAPP', '赚币', '钱包',  '跨链桥', 'ID'],
            activeCategory: '所有 DAPP',
            currentPage: 1,
            pageSize: 12,
            total: 160,
            dapps: [
                
                {
                    name: 'Particle Network',
                    description: '以意图为中心的模块化 Web3 服务:由Particle Network 的模块化智能钱包即服务 (WaaS)、隐私 zkStack、全链账户抽象和意图融合协议构建。',
                    logo: '/images/dapps/particle-network-w3.png',
                    twitter: 'https://twitter.com/ParticleNetwork',
                    github: 'https://github.com/particle-network',
                    tags: ['钱包']
                },
                {
                    name: 'Orbiter Finance',
                    description: '基于 ZK 技术的以太坊加速引擎，旨在提高二层网络的性能并减少 Gas 消耗。',
                    logo: '/images/dapps/orbiter-finance.png',
                    twitter: 'https://twitter.com/OrbiterFinance',
                    github: 'https://github.com/orbiter-finance',
                    tags: ['跨链桥']
                },
                {
                    name: 'Particle Network',
                    description: '一款通用 Cross-rollup 跨链桥产品，具有多项优势，其中最显著的优势是无需铸造中间资产。',
                    logo: '/images/dapps/particle-network.png',
                    twitter: 'https://twitter.com/ParticleNetwork',
                    github: 'https://github.com/particle-network',
                    tags: ['跨链桥']
                },
                {
                    name: 'Quickswap',
                    description: '在 Polygon 所有链上领先的 DEX和 AMM，完 全去中心化且由社区驱动，正在构建一个名为 DragonFi 生态系统的全面 DeFi 产品套件。',
                    logo: '/images/dapps/quickswap.png',
                    twitter: 'https://twitter.com/QuickSwap',
                    github: 'https://github.com/quickswap',
                    tags: ['赚币']
                },
                {
                    name: 'Guild.xyz',
                    description: '社群聚合平台，提供检索功能，用户可以在平台上方便地浏览和加入感兴趣的社区。',
                    logo: '/images/dapps/guild.xyz.png',
                    twitter: 'https://twitter.com/Guildxyz',
                    github: 'https://github.com/guildxyz',
                    tags: ['赚币', '基础设施 & 工具']
                },
                {
                    name: 'Galxe',
                    description: '构建 Web3 社区的领先平台，拥有超过 1,400万独立用户，通过基于奖励的忠诚度计划推动了optimism、Polygon、Arbitrum 以及 4,000多个合作伙伴的发展。',
                    logo: '/images/dapps/galxe.png',
                    twitter: 'https://twitter.com/Galxe',
                    github: 'https://github.com/galxe',
                    tags: ['DApp']
                },
                {
                    name: 'Port3',
                    description: '创建、使用和发展你的 Web3 身份的一站式平台。',
                    logo: '/images/dapps/port3.png',
                    twitter: 'https://twitter.com/Port3',
                    github: 'https://github.com/port-3',
                    tags: ['基础设施 & 工具']
                },
                {
                    name: 'Jokerace.xyz',
                    description: '一个允许社区制定、执行和奖励决策的平台。',
                    logo: '/images/dapps/jokerace.xyz.png',
                    twitter: 'https://twitter.com/jokerace_xyz',
                    github: 'https://github.com/jokerace_xyz',
                    tags: ['DApp']
                },
                {
                    name: 'izumi Finance',
                    description: '重新定义流动性:提供一站式流动性服务(LaaS) 的多链 DeFi 协议。',
                    logo: '/images/dapps/izumi-finance.png',
                    twitter: 'https://twitter.com/izumi-finance',
                    github: 'https://github.com/izumi_finance',
                    tags: ['赚币']
                },
                {
                    name: 'MathWallet',
                    description: '一款强大的通用加密钱包，支持 App 端、浏览器插件、Web 和硬件钱包上的多链代币和 DApp。',
                    logo: '/images/dapps/mathwallet.png',
                    twitter: 'https://twitter.com/mathwallet',
                    github: 'https://github.com/mathwallet',
                    tags: ['钱包']
                },
                {
                    name: 'Meson',
                    description: '在所有主流区块链和二层网络上，执行低成本、零滑点的跨链兑换，速度更快、更安全。',
                    logo: '/images/dapps/meson.png',
                    twitter: 'https://twitter.com/meson',
                    github: 'https://github.com/meson',
                    tags: ['跨链桥']
                },
                {
                    name: 'Brand Protocol',
                    description: '一个跨链数据预言机平台，将智能合约与外部数据和 API 连接起来。',
                    logo: '/images/dapps/brand-protocol.png',
                    twitter: 'https://twitter.com/brandprotocol',
                    github: 'https://github.com/brandprotocol',
                    tags: ['预言机']
                }
            ],
        }
    },
    methods: {
        handleCurrentChange() {

        },
        handleSizeChange() {

        }
    }

}
</script>
<style scoped>
.el-button {
    border-color: white;
    border-radius: 999px;
}

.el-button--primary {
    background-color: white;
    color: black;
}

.el-button--secondary {
    background-color: transparent;
    color: white;
}

.el-button.size-medium {
    height: 70px;
    min-width: 315px;
    font-size: 24px;
    font-weight: 400;
}

.el-button.size-small {
    font-size: 18px;
    font-weight: 400;
    height: 51px;
}

.el-button.tag {
    font-size: 18px;
    font-weight: 400;
    height: 38px;
    border-radius: 999px;
    background-color: transparent;
    color: white;
    border: solid 1px #929292;
}

.el-button.size-small.el-button--primary {
    background-color: white;
    color: black;
}

.el-button.size-small.el-button--default {
    background-color: #1A1A1A;
    color: #929292;
    border: none;
}

.el-button.switch {
    padding: 10px 15px;
    background-color: #121212 !important;
    color: white !important;
    height: 51px;
    border-radius: 5px;
    border: none !important;
    font-size: 22px;
}

.el-button.switch.active {
    background-color: #1A1A1A !important;
    color: white !important;
}

.dapp-filter /deep/ .el-input input {
    height: 100%;
    background-color: #1a1a1a;
    border: none;
    border-radius: 6px;
    padding-left: 50px;
}

.dapp-pagination /deep/ .el-pagination {
    display: flex;
    align-items: center;
}

.dapp-pagination /deep/ .el-pagination .el-pager {
    display: flex;
    align-items: center;
    gap: 39px;
}

.dapp-pagination /deep/ .el-pagination .el-pager li {
    font-size: 20px;
    color: white !important;
    background-color: transparent;
    font-weight: 400;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.dapp-pagination /deep/ .el-pagination .el-pager li.active {
    font-size: 20px;
    color: black !important;
    font-weight: 400;
    background-color: white;
    border-radius: 50%;
}

.dapp-pagination /deep/ .el-pagination .btn-prev,
.dapp-pagination /deep/ .el-pagination .btn-next {
    color: white;
    font-weight: 400;
    margin-left: 27px;
    margin-right: 27px;
}

.dapp-pagination /deep/ .el-pagination .btn-prev i,
.dapp-pagination /deep/ .el-pagination .btn-next i {
    font-size: 16px;
}

.social-button {
    width: 80px;
    height: 80px;
    border-radius: 10px;
    border-color: #929292;
    background-color: transparent;
}
</style>
