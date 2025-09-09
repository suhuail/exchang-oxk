<template>
  <div class="w-[40%] p-8 select-none">
    <el-steps class="mt-4 steps" direction="vertical" :active="activeStep">
      <!-- Step 1: 选择币种 -->
      <el-step :title="$t('message.transaction.selectCoin')" placement="top">
        <div slot="description" class="flex flex-col">
          <template v-if="activeStep >= 0">
            <div class="flex flex-col">
              <div class="relative w-full mt-4">
                <button
                  @click="open = !open"
                  class="w-full p-4 rounded-[10px] bg-[#EAECEF] flex justify-between items-center"
                >
                <span class="text-[14px]">{{ selectedCoin ? selectedCoin.symbol : $t('message.transaction.searchCoin') }}</span>
                  <i
                    :class="[
                      'pi pi-chevron-down transition duration-300',
                      open && 'rotate-180',
                    ]"
                  ></i>
                </button>
                <div
                  v-if="open"
                  class="absolute z-10 w-full mt-1 bg-white border rounded shadow"
                >
                  <div class="w-full p-5">
                    <el-input clearable v-model="searchKey" :placeholder="$t('message.transaction.searchCoin')">
                      <i slot="prefix" class="el-input__icon el-icon-search"></i>
                    </el-input>
                  </div>
                  <ul class="h-48 overflow-y-auto">
                    <li
                      v-for="coin in filteredCoins"
                      :key="coin.symbol"
                      @click="selectCoin(coin)"
                      class="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
                    >
                      <img :src="getImg(coin.img)" alt="coin" class="w-6 h-6" />
                      <div class="flex flex-col gap-1">
                        <p class="font-medium">{{ coin.symbol }}</p>
                        <p class="text-[12px]">{{ coin.name }}</p>
                      </div>
                    </li>
                    <li
                      v-if="filteredCoins.length === 0"
                      class="px-4 py-2 text-gray-500"
                    >
                      {{$t('message.transaction.noResult')}}
                    </li>
                  </ul>
                </div>
              </div>
              <div class="mt-5 flex items-center gap-2 mb-4">
                <button
                  v-for="coin in supportCoin"
                  :key="coin.symbol"
                  :class="[
                    'rounded-full px-4 py-2 border flex items-center gap-1',
                    selectedCoin && selectedCoin.symbol === coin.symbol
                      ? 'border-black bg-[#EAECEF]'
                      : 'border-gray-300 bg-white'
                  ]"
                  @click="selectCoin(coin)"
                >
                  <span
                    :style="{ background: coin.color }"
                    class="w-4 h-4 rounded-full flex items-center justify-center"
                  >
                    <img :src="getImg(coin.img)" class="w-3 h-3" />
                  </span>
                  <p class="font-medium uppercase">{{ coin.symbol }}</p>
                </button>
              </div>
            </div>
          </template>
        </div>
      </el-step>
      <!-- Step 2: 选择网络 (disabled style) -->
      <el-step :title="$t('message.transaction.selectNetwork')" placement="top" class="mt-4">
        <div slot="description" class="flex flex-col">
          <template v-if="activeStep > 0">
            <div v-if="selectedCoin" class="flex flex-col gap-4">
              <div class="flex flex-col gap-2">
                <button
                  v-for="network in supportNetwork[selectedCoin.symbol]"
                  :key="network.symbol"
                  @click="selectNetwork(network)"
                  :class="[
                    'flex items-center gap-3 p-4 rounded-lg border transition',
                    selectedNetwork && selectedNetwork.symbol === network.symbol
                      ? 'border-black bg-[#F7F7F7]'
                      : 'border-gray-200 bg-white'
                  ]"
                >
                  <span
                    :style="{ background: network.color }"
                    class="w-8 h-8 rounded-full flex items-center justify-center"
                  >
                    <img :src="getImg(network.img)" class="w-6 h-6" />
                  </span>
                  <span class="font-medium">{{ network.name }} ({{ network.symbol }})</span>
                </button>
              </div>
            </div>
          </template>
        </div>
      </el-step>
      <!-- Step 3: 充币详情 (disabled style) -->
      <el-step :title="$t('message.transaction.depositDetails')" placement="top" class="mt-4">
        <div slot="description" class="flex flex-col">
          <template v-if="activeStep === 2">
            <div class="rounded-xl p-6 flex items-center gap-6 mb-6">
              <!-- QR Code -->
              <img
                :src="qrCodeUrl"
                alt="qrcode"
                class="w-28 h-28 bg-black rounded"
              />
              <!-- Address and copy -->
              <div class="flex-1 flex flex-col gap-2">
                <div class="flex items-center gap-2">
                  <span class="text-gray-300 text-lg">{{$t('message.transaction.depositAddress')}}</span>
                  <i class="el-icon-info text-gray-400"></i>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-lg font-mono">{{ depositAddress }}</span>
                  <el-button
                    size="mini"
                    @click="copyAddress"
                    class="ml-2"
                  >{{$t('message.transaction.copy')}}</el-button>
                </div>
              </div>
            </div>
            <!-- Deposit details -->
            <div class="grid grid-cols-2 gap-y-3 gap-x-8 text-lg">
              <div>
                <span>{{$t('message.transaction.minDeposit')}}</span>
                <i class="el-icon-info text-gray-400 ml-1"></i>
              </div>
              <div>10 {{ selectedCoin.symbol }}</div>
              <div>{{$t('message.transaction.depositAccount')}}</div>
              <div>{{$t('message.transaction.mainAccount')}}</div>
              <div>{{$t('message.transaction.depositTime')}}</div>
              <div>{{$t('message.transaction.depositTimeValue')}}</div>
              <div>{{$t('message.transaction.withdrawalTime')}}</div>
              <div>{{$t('message.transaction.withdrawalTimeValue')}}</div>
              <div>{{$t('message.transaction.contractInfo')}}</div>
              <div>--</div>
            </div>
          </template>
        </div>
      </el-step>
    </el-steps>
  </div>
</template>

<script>
export default {
  name: "DepositPanel",
  data() {
    return {
      activeStep: 0,
      searchKey: "",
      open: false,
      selectedCoin: null,
      selectedNetwork: null,
      supportCoin: [
        {
          img: "USDT.svg",
          symbol: "USDT",
          name: "Tether",
          color: "#26A17B",
        },
        {
          img: "BTC.png",
          symbol: "BTC",
          name: "Bitcoin",
          color: "#F7931A",
        },
        {
          img: "ETH.png",
          symbol: "ETH",
          name: "Ethereum",
          color: "#627EEA",
        },
        {
          img: "SOL.png",
          symbol: "SOL",
          name: "Solana",
          color: "#282C34",
        },
      ],
      supportNetwork: {
        USDT: [
          { name: "Tron", symbol: "TRC20", img: "USDT.svg", color: "#FF001A" },
          { name: "Ethereum", symbol: "ERC20", img: "USDT.svg", color: "#627EEA" },
        ],
        BTC: [
          { name: "Bitcoin", symbol: "BTC", img: "BTC.png", color: "#F7931A" },
        ],
        ETH: [
          { name: "Ethereum", symbol: "ERC20", img: "ETH.png", color: "#627EEA" },
        ],
        SOL: [
          { name: "Solana", symbol: "SOL", img: "SOL.png", color: "#282C34" },
        ],
      },
      depositAddress: "T9zP14ryhxc4b4v1m5K9j6FQwReWQ2r2z7", 
    };
  },
  computed: {
    filteredCoins() {
      if (!this.searchKey) return this.supportCoin;
      return this.supportCoin.filter((coin) =>
        coin.symbol.toLowerCase().includes(this.searchKey.toLowerCase()) ||
        coin.name.toLowerCase().includes(this.searchKey.toLowerCase())
      );
    },
    qrCodeUrl() {
      // You can use a QR code API or a local generator
      // Example using Google Chart API:
      return `https://chart.googleapis.com/chart?cht=qr&chs=200x200&chl=${this.depositAddress}`;
    },
  },
  methods: {
    selectCoin(coin) {
      this.selectedCoin = coin;
      this.open = false;
      this.searchKey = "";
      this.activeStep = 1;
    },
    selectNetwork(network) {
      this.selectedNetwork = network;
      this.activeStep = 2;
    },
    getImg(filename) {
      return require(`@/assets/images/coin/${filename}`);
    },
    copyAddress() {
      navigator.clipboard.writeText(this.depositAddress);
      this.$message.success(this.$t('message.transaction.addressCopied'));
    },
  },
};
</script>