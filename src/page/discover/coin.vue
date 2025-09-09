<template>
  <div class="mt-10">
    <div class="flex gap-10">
      <div
        v-for="(item, index) in coinList"
        :key="item.name"
        class="square"
        :class="{ active: activeIndex === index ? 'active' : '' }"
        @click="handleClick(index)"
      >
        <p>{{ item.name }}</p>
      </div>
    </div>
    <div class="mt-20">
      <p class="title">{{ coinList[activeIndex].title }}</p>
      <p class="content">{{ coinList[activeIndex].content }}</p>
    </div>
    <el-table :data="tableData" class="mt-[20px]">
      <el-table-column
        v-for="column in columns"
        :key="column.prop"
        :prop="column.prop"
        :label="column.label"
      >
        <template v-slot="scope" v-if="column.prop === 'name'">
          <div class="flex items-center gap-[5px]">
            <i class="el-icon-star-on text-[20px] text-[#D9D9D9]"> </i>
            <img src="/images/icons/btc.svg" alt="" class="w-[30px] h-[30px]" />
            <div class="ml-[8px]">
              <p class="text-[16px]/[22px] text-black">
                {{ scope.row["name"] }}
              </p>
              <p class="text-[16px]/[22px] text-[#929292]">
                {{ scope.row["description"] }}
              </p>
            </div>
          </div>
        </template>
        <template v-else-if="column.prop === 'latestPrice'" v-slot="scope">
          <span class="text-[16px]/[22px] text-black"
            >${{ scope.row[column.prop] }}</span
          >
        </template>
        <template v-else-if="column.prop === 'change'" v-slot="scope">
          <span
            class="text-[16px]/[22px] text-[#31BD65]"
            :class="{ 'text-[#FF5555]': scope.row[column.prop] < 0 }"
            >{{ scope.row[column.prop] > 0 ? "+" : "-"
            }}{{ scope.row[column.prop] }}%</span
          >
        </template>
        <template v-else-if="column.prop === 'operation'">
          <span class="text-[16px]/[22px] text-black">
            {{ $t("message.discover.trading") }}
          </span>
          <span
            class="text-[16px]/[22px] text-black border-l-[1px] border-[#D9D9D9] ml-[8px] pl-[12px]"
          >
            {{ $t("message.discover.flashSwap") }}
          </span>
        </template>
        <template v-else v-slot="scope">
          <span class="text-[16px]/[22px] text-black">
            {{ scope.row[column.prop] }}
          </span>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
<script>
export default {
  data() {
    return {
      activeIndex: 0,
      columns: [
        {
          prop: "name",
          label: this.$t("message.discover.name"),
        },
        {
          prop: "latestPrice",
          label: this.$t("message.discover.latestPrice"),
        },
        {
          prop: "change",
          label: this.$t("message.discover.change"),
        },
        {
          prop: "marketValue",
          label: this.$t("message.discover.marketValue"),
        },
        {
          prop: "operation",
          label: this.$t("message.discover.operation"),
        },
      ],

      tableData: [
        {
          name: this.$t("message.discover.all"),
          latestPrice: "10000",
          change: 10,
          marketValue: "10000",
          description: "比特币",
        },
      ],

      coinList: [
        {
          name: this.$t("message.discover.all"),
          title: "欧易今日行情",
          content:
            "查看欧易支持的数百种数字货币的最新价格、每日涨跌幅、市值等实时数据。",
          price: "10000",
          change: "10%",
        },
        {
          name: this.$t("message.discover.mainstreamCoin"),
          title: "欧易主流币种",
          content:
            "主流币板块是当前欧易支持交易的最热门、交易量最大的币种集合，包括时下最受投资者欢迎、流动性强、社群活跃和最具有代表性的币种。",
          price: "2000",
          change: "20%",
        },
        {
          name: this.$t("message.discover.newCoin"),
          title: "欧易新上线币种",
          content:
            "新上线币种提供全新的交易机会，这些币种通常代表新兴项目，拥有不断壮大的社区、创新的应用场景，并随着市场关注度的提高，具有潜在的高流动性。",
          price: "3000",
          change: "30%",
        },
        {
          name: this.$t("message.discover.artificialIntelligence"),
          title: "人工智能",
          content:
            "人工智能代币是融合人工智能和海量数据分析的项目背后的驱动力、突破技术界限、创建更智能、数据驱动的区块链生态系统,",
          price: "3000",
          change: "30%",
        },
        {
          name: "Solana",
          title: "Solana",
          content:
            "Solana 生态的代币依托其高扩展性网络，可以支持快速、低成本的区块链项目，包括去中心化应用、Meme 币和 DeFi。",
          price: "3000",
          change: "30%",
        },
        {
          name: "RWA",
          title: "RWA",
          content:
            "RWA(现实世界资产)通过资产代币化，将现实资产引入区块链，实现碎片化持有。借助 DeFi 提高流动性，并利用智能合约优化交易和操作流程。",
          price: "3000",
          change: "30%",
        },
        {
          name: "Meme",
          title: "Meme 币",
          content:
            "Meme 币是数字货币有趣的一面，诞生于互联网文化和社区精神。这些代币捕捉了其模因对应物的乐趣和病毒性质。",
          price: "3000",
          change: "30%",
        },
        {
          name: "DeFi",
          title: "DeFi",
          content:
            "DeFi代币是金融革命者，打破了传统壁垒，为世界各地的每个人打开了一个去中心化金融服务的世界。",
          price: "3000",
          change: "30%",
        },
        {
          name: "Layer 1",
          title: "Layer 1",
          content:
            "Layer1 代币是区块链的基石，为构成加密世界基础的核心网络提供动力，对于整个系统的功能和安全性至关重要。",
          price: "3000",
          change: "30%",
        },
        {
          name: this.$t("message.discover.gameCoin"),
          title: "游戏代币",
          content:
            "游戏代币解锁了基于区块链的游戏的数字游乐场，玩家可以在其中赚取奖励、收集虚拟物品并体验身临其境的互动游戏世界的快感,",
          price: "3000",
          change: "30%",
        },
        {
          name: "DePIN",
          title: "DePIN",
          content:
            "DePIN 代币处于去中心化基础设施的先锋地位，奖励参与共享经济，通过区块链技术的力量增强现实世界的服务。",
          price: "3000",
          change: "30%",
        },
      ],
    };
  },
  name: "coin",
  methods: {
    handleClick(index) {
      this.activeIndex = index;
    },
  },
};
</script>

<style scoped>
.mt-10 {
  margin-top: 10px;
}

.mt-20 {
  margin-top: 20px;
}

.gap-10 {
  gap: 10px;
}

.square {
  padding: 8px;
  background-color: #f3f3f3;
  border-radius: 4px;
  color: #929292;
  cursor: pointer;
}

.active {
  background-color: #000;
  color: #fff;
}

.title {
  font-size: 32px;
  font-weight: 400;
  color: #000;
}

.content {
  font-size: 18px;
  font-weight: 400;
  color: #929292;
}
</style>
