<template>
  <div class="flex flex-col relative bg-black">
    <div class="w-full absolute top-[0px] bg-[#121212] flex items-center px-[21px] py-[7px]">
      <div class="w-[36px] h-[36px] flex justify-center items-center">
        <div
          class="relative w-[25px] h-[25px] bg-transparent rounded-full border-[1.4px] border-white flex items-center justify-center text-white text-[14px] font-[300]">
          i</div>
      </div>
      <p class="font-[15px] text-white font-[400] flex-1">
        X Layer网络和所有辅助服务由 Metax Technology Comparymited 提供，该公司是一家根据塞舌尔法律注册成立的私营有限公司。在使用我们的服务前，请阅读我们的X Layer风险披露声明。
      </p>
      <div>
        <i class="el-icon-close text-white cursor-pointer"></i>
      </div>
    </div>
    <div class="w-auto mt-[295px] ml-[273px] mr-[350px] flex justify-between gap-[189px] flex-col 2xl:flex-row">
      <div class="flex flex-col gap-[24px]">
        <div class="flex-1">
          <p class="w-[320px] h-[240px] break-words text-white font-[500] text-[80px] line-height-[100%]">点燃创意 引领创新
          </p>
          <p class="w-full subtitle">XLayer
            二层网络基于零知识证明技术构建，它连接了欧易和以太坊社区，让任何人都能参与到真正全球化的链上生态系统中。</p>
        </div>
        <div class="flex gap-[25px] justify-between">
          <el-button type="primary" class="w-full h-[67px]">开始建设</el-button>
          <el-button type="secondary" class="w-full h-[67px]">跨链到 XLayer</el-button>
        </div>
      </div>
      <img src="/images/publicchain/pubchain_grid.png" alt="" class="w-[443px] h-[443px]" />
    </div>
    <div
      class="w-auto mt-[560px] ml-[317px] mr-[350px] flex justify-start items-end gap-[87px] flex-col 2xl:flex-row text-white">
      <img src="/images/dapp.png" class="w-[572px] h-[346px]" />
      <div class="flex flex-col gap-[60px] flex-1">
        <div>
          <p class="title1">加入 XLayer 生态</p>
          <p class="subtitle">在 XLayer 上找到你最喜欢的 DApp，开启你的探索之旅</p>
        </div>
        <el-button type="primary" class="w-full h-[67px]">探索 X Layer 生态</el-button>
      </div>
    </div>
    <div class="w-auto mt-[343px] mx-[275px] text-center">
      <p class="title1">完全面向所有用户和开发者</p>
      <p class="subtitle mt-[2px]">X Layer 使用 OKB 作为原生代币，以便用户能在欧易交易所与XLayer 之间平滑转移资产</p>
      <div class="mt-[92px] w-full grid grid-cols-1 xl:grid-cols-2 gap-[100px]">
        <div v-for="item in list" :key="item.title" class="w-full flex ">
          <img :src="item.icon" alt="" class="w-[120px] h-[120px]" />
          <div class="ml-[45px] flex-1 text-left">
            <p class="font-[500] text-[32px] text-white">{{ item.title }}</p>
            <p class="font-[400] text-[20px] text-[#929292]">{{ item.text }}</p>
          </div>
        </div>
      </div>
    </div>
    <div class="w-auto mt-[422px] mx-[320px] text-center flex flex-col xl:flex-row gap-[20px] xl:gap-[0px]">
      <div class="w-full 2xl:w-[50%] flex items-center">
        <div class="text-left">
          <p class="heading">1%</p>
          <p class="title2 mb-[40px]">以太坊手续费</p>
          <p class="subtitle text-white">以太坊般的编码体验，无感的使用成本。</p>
          <p class="text">*实际手续费可能会随着 ETH 价格、OKB 价格、网络拥堵程度等因素而波动</p>
        </div>
      </div>
      <img class="w-full 2xl:w-[50%]" src="/images/publicchain/pubchain_xlayer_eth.png" alt="" />
    </div>
    <div class="w-auto mt-[350px] mx-[325px] flex flex-col gap-[20px] xl:flex-row xl:gap-[180px]">
      <div class="flex items-center w-[480px]">
        <img src="/images/publicchain/pubchain_ouyi.png" class="w-[480px] h-[481px]" />
      </div>
      <div class="flex-1 flex flex-col gap-[50px]">
        <div>
          <p class="title2">开放生态源自</p>
          <p class="heading my-[35px]">欧易</p>
          <p class="subtitle1">X Layer 旨在建立一个开放的生态系统，并打通欧易产品、用户和资产。 </p>
          <p class="subtitle1 mt-[20px]">使用我们的 Web3 开发工具欧易 OnchainOS，简化开发流程，轻松连接用户。 </p>
        </div>
        <el-button type="primary" class="w-full h-[67px] max-w-[224px]">探索 X Layer 生态</el-button>
      </div>
    </div>
    <div class="w-auto mt-[380px]">
      <p class="title1 text-center">技术路线图</p>
      <div class="mt-[177px] mb-[10px] text-white">
        <el-steps class="ml-[-96px] steps-heading" style="width: calc(100% + 96px)" :align-center="false">
          <el-step v-for="(item, index) in roadmaps" :key="item.name"
            :class="index === roadmaps.length - 1 ? 'invisible' : (index === roadmaps.length - 2 ? 'laststep' : '')">
            <div slot="description" class="w-full">
              <template>
                <p class="text-[28px] text-white mb-[15px]">{{ item.name }}</p>
                <p class="text-[20px] text-[#929292] mb-[20px]">{{ item.date }}</p>
              </template>
            </div>
          </el-step>
        </el-steps>
        <el-steps class="ml-[-96px] steps" style="width: calc(100% + 96px)" :align-center="false">
          <el-step v-for="(item, index) in roadmaps" :key="item.name"
            :class="index === roadmaps.length - 1 ? 'invisible' : (index === roadmaps.length - 2 ? 'laststep' : '')">
            <div slot="description" class="w-full">
              <template>
                <div v-if="index !== roadmaps.length - 1" class="text-[20px] text-[#929292] mt-[45px]">
                  <ul class="list-disc">
                    <li class="mt-[10px]" v-for="(text, i) in item.description" :key="i">{{ text }}</li>
                  </ul>
                </div>
              </template>
            </div>
          </el-step>
        </el-steps>
      </div>
    </div>
    <div class="w-auto mt-[320px] mx-[200px]">
      <p class="title1 text-center">安全赋能</p>
      <div class="mt-[60px] flex gap-[25px]">
        <div
          class="w-[50%] h-[480px] px-[60px] py-[55px] bg-[#121212] rounded-[16px] flex flex-col justify-between">
          <div>
            <p class="title2 text-[34px]">OKB 代币</p>
            <p class="text-[20px] font-[400] text-[#929292]">OKB 是欧易生态系统的平台币和XLayer 的原生代币，可作为交易费支付</p>
          </div>
          <el-button type="primary" class="w-[50%] h-[67px]">获取 OKB</el-button>
        </div>
        <div
          class="w-[50%] h-[480px] px-[60px] py-[55px] bg-[#121212] rounded-[16px] flex flex-col justify-between">
          <div>
            <p class="title2 text-[34px]">链上数据平台</p>
            <p class="subtitle2">提供XLayer 链上数据分析及代码审计服务</p>
          </div>
          <el-button type="primary" class="w-[50%] h-[67px]">查看链上数据</el-button>
        </div>
      </div>
      <div class="mt-[240px]">
        <div class="px-[11px] flex flex-col xl:flex-row gap-[25px]">
          <div class="w-full xl:w-[59%] h-[420px] bg-[#121212] p-[60px] flex flex-col justify-between">
            <div>
              <p class="title2 text-[34px]">成为我们社区的一员</p>
              <p class="subtitle2">加入最活跃的开发者社区，与优秀开发者建立联系</p>
            </div>
            <div class="flex gap-[25px]">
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
          <div class="w-full xl:flex-1 h-[420px] bg-[#121212] p-[60px] flex flex-col justify-between">
            <div>
              <p class="title2 text-[34px]">X Layer 媒体资料</p>
              <p class="subtitle2">获取XLayer 的 logo 及品牌指南</p>
            </div>
            <el-button type="secondary" class="w-[50%] h-[67px]"
              style="background-color: transparent;">下载媒体资料</el-button>
          </div>
        </div>
        <div class="h-[175px] mt-[25px] p-[42.5px] relative">
          <img src="/images/publicchain/pubchain_back.png" class="w-full h-full absolute top-[0px] left-[0px]" />
          <div class="w-full h-full flex items-center justify-between">
            <div>
              <p class="title2 text-[34px]">获得XLayer 最新更新</p>
              <p class="subtitle2">第一时间了解XLayer 最新的更新和发布</p>
            </div>
            <el-button type="secondary" class="w-[167px] h-[69px]"
              style="background-color: transparent;">订阅更新</el-button>
          </div>
        </div>
      </div>
      <div class="mt-[230px] text-center pb-[160px]">
        <p class="title1 text-[56px] mb-[55px]">加入#XLayer，#BUIDL无限可能</p>
        <el-button type="primary" class="w-[300px] h-[69px]">开始建设</el-button>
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
  border: solid 1px #fff;
}

.heading {
  color: #fff;
  font-weight: 500;
  font-size: 140px;
  line-height: 150px;
}

.title1 {
  color: #fff;
  font-weight: 500;
  font-size: 64px;
}

.title2 {
  color: #fff;
  font-weight: 500;
  font-size: 48px;
}

.subtitle {
  font-weight: 400;
  font-size: 24px;
  color: #929292;
}

.subtitle1 {
  font-weight: 400;
  font-size: 22px;
  color: #929292;
}

.subtitle2 {
  font-weight: 400;
  font-size: 20px;
  color: #929292;
}

.text {
  font-weight: 400;
  font-size: 15px;
  color: #929292;
}

.social-button {
  width: 80px;
  height: 80px;
  border-radius: 10px;
  background-color: transparent;
}

.steps /deep/ .laststep .el-step__head .el-step__line {
  visibility: hidden !important;
}

.steps /deep/ .el-step__icon-inner {
  display: none;
}

.steps /deep/ .el-step__icon.is-text {
  width: 15px;
  height: 15px;
}

.steps-heading /deep/ .el-step__head {
  visibility: hidden;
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
  padding-left: 45px;
  padding-right: 45px;
}
</style>
