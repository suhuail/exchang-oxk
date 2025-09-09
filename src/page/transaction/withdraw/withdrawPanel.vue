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
      <el-step :title="$t('message.transaction.selectRecipient')" placement="top" class="mt-4">
        <div slot="description" class="flex flex-col">
          <template v-if="activeStep > 0">
            <div v-if="selectedCoin && supportNetwork[selectedCoin.symbol]" class="flex flex-col gap-4">
              <!-- Network Card -->
              <div
                v-for="network in supportNetwork[selectedCoin.symbol]"
                :key="network.symbol"
                @click="selectNetwork(network)"
                :class="[
                  'flex items-center gap-3 p-4 rounded-lg border transition cursor-pointer',
                  selectedNetwork && selectedNetwork.symbol === network.symbol
                    ? 'border-black bg-[#F7F7F7]'
                    : 'border-gray-200 bg-white'
                ]"
              >
                <img :src="getImg(network.img)" class="w-8 h-8" />
                <span class="font-medium">{{ network.name }} ({{ network.symbol }})</span>
                <span v-if="selectedNetwork && selectedNetwork.symbol === network.symbol" class="ml-auto text-gray-400">
                  <i class="el-icon-close"></i>
                </span>
              </div>
              <!-- Address Card -->
              <div v-if="selectedNetwork" class="flex flex-col gap-2 mt-4">
                <div>
                  <div class="flex justify-between items-center">
                    <span class="text-gray-500">{{$t('message.transaction.address')}}</span>
                    <div>
                      <a href="javascript:;" class="text-[#222] text-sm" @click="showAddressActions = !showAddressActions">
                        {{$t('message.transaction.manageAddressBook')}}
                      </a>
                      <div v-if="showAddressActions" class="flex gap-2 mt-2">
                        <el-button size="mini" type="primary" @click="openAddAddressDialog">{{$t('message.transaction.dialogTitle')}}</el-button>
                        <el-button size="mini" @click="goToAddressManagement">{{$t('message.transaction.manageAddressBook')}}</el-button>
                      </div>
                    </div>
                  </div>
                  <div class="flex items-center bg-[#F7F7F7] rounded px-3 py-2 mt-1">
                    <span class="flex-1 font-mono text-[15px] truncate">{{ depositAddress }}</span>
                    <el-button
                      size="mini"
                      @click="copyAddress"
                      class="ml-2"
                    >
                      <i class="el-icon-document-copy"></i>
                    </el-button>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </div>
      </el-step>
      <!-- Step 3: 充币详情 (disabled style) -->
      <el-step :title="$t('message.transaction.inputWithdrawAmount')" placement="top" class="mt-4">
        <div slot="description" class="flex flex-col">
          <template v-if="activeStep === 2">
            <!-- Withdraw Amount Input -->
            <div class="mb-4">
              <label class="block mb-2 font-medium">{{$t('message.transaction.inputWithdrawAmount')}}</label>
              <div
                :class="[
                  'flex items-center border rounded-lg px-4 py-3',
                  amountError ? 'border-red-400 bg-red-50' : 'border-[#EAECEF] bg-[#FAFAFA]'
                ]"
              >
                <input
                  v-model="withdrawAmount"
                  type="number"
                  :placeholder="$t('message.transaction.inputWithdrawAmount')"
                  class="flex-1 bg-transparent outline-none text-lg"
                  @input="onAmountInput"
                />
                <span class="mx-2 text-gray-500">{{ selectedCoin ? selectedCoin.symbol : '' }}</span>
                <button
                  class="text-[#222] bg-[#F5F5F5] px-3 py-1 rounded text-sm"
                  @click="setAll"
                  type="button"
                >{{$t('message.transaction.all') || '全部'}}</button>
              </div>
              <div v-if="amountError" class="text-red-500 text-sm mt-1">
                {{$t('message.transaction.insufficientBalance')}}
              </div>
              <div class="flex justify-between text-sm text-gray-500 mt-1">
                <span>
                  {{$t('message.transaction.available')}}: {{ availableAmount }} {{ selectedCoin ? selectedCoin.symbol : '' }}
                </span>
                <span>
                  {{$t('message.transaction.selectedAccount', { count: 1 })}}
                  <i class="el-icon-arrow-down ml-1"></i>
                </span>
              </div>
            </div>
            <hr class="my-4" />
            <!-- Fee and Actual Amount -->
            <div class="flex flex-col gap-2 text-[15px]">
              <div class="flex justify-between">
                <span>{{$t('message.transaction.networkFee')}}</span>
                <span>{{ networkFee }} {{ selectedCoin ? selectedCoin.symbol : '' }}</span>
              </div>
              <div class="flex justify-between">
                <span>{{$t('message.transaction.actualAmount')}}</span>
                <span class="font-bold text-lg">{{ actualAmount }} {{ selectedCoin ? selectedCoin.symbol : '' }}</span>
              </div>
            </div>
            <!-- Next Step Button -->
            <button
              class="w-full mt-6 py-3 rounded-full text-white text-lg"
              :class="canNext ? 'bg-[#222]' : 'bg-[#EAECEF] text-[#999]'"
              :disabled="!canNext"
              @click="nextStep"
            >
              {{$t('message.transaction.nextStep')}}
            </button>
          </template>
        </div>
      </el-step>
    </el-steps>
    <el-dialog
      :visible.sync="showAddAddressDialog"
      width="400px"
      :show-close="true"
      :title="$t('message.transaction.dialogTitle')"
    >
      <div>
        <el-form label-position="top" class="w-full">
          <el-form-item :label="$t('message.transaction.addressType')" class="w-full">
            <el-select :placeholder="$t('message.transaction.normalAddress')" class="w-full">
              <el-option :label="$t('message.transaction.normalAddress')" value="normal"></el-option>
            </el-select>
            <div class="text-xs text-gray-400 mt-1">{{$t('message.transaction.supportSingleCoin')}}</div>
          </el-form-item>
          <el-form-item :label="$t('message.transaction.coin')" class="w-full">
            <el-select :placeholder="$t('message.transaction.selectCoin')" class="w-full"></el-select>
          </el-form-item>
          <el-form-item :label="$t('message.transaction.selectNetwork')" class="w-full">
            <el-select :placeholder="$t('message.transaction.selectNetwork')" class="w-full"></el-select>
          </el-form-item>
          <el-form-item :label="$t('message.transaction.address')" class="w-full">
            <el-input :placeholder="$t('message.transaction.address')" class="w-full"></el-input>
          </el-form-item>
          <el-form-item :label="$t('message.transaction.addressNameOptional')" class="w-full">
            <el-input :placeholder="$t('message.transaction.exampleWallet')" class="w-full"></el-input>
          </el-form-item>
          <el-checkbox>{{$t('message.transaction.verifyAddress30Days')}}</el-checkbox>
          <div class="text-xs text-gray-400 mt-2">
            {{$t('message.transaction.reverifyAfter30Days')}}
          </div>
        </el-form>
        <div class="flex justify-end mt-4">
          <el-button type="primary">{{$t('message.transaction.save')}}</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: "WithdrawPanel",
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
      withdrawAmount: '',
      availableAmount: 0.84365695, // Example, replace with real data
      networkFee: 2,
      showAddressActions: false,
      showAddAddressDialog: false,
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
    amountError() {
      return Number(this.withdrawAmount) > this.availableAmount;
    },
    actualAmount() {
      const amt = Number(this.withdrawAmount) - Number(this.networkFee);
      return amt > 0 ? amt : 0;
    },
    canNext() {
      return (
        this.withdrawAmount &&
        !this.amountError &&
        Number(this.withdrawAmount) > 0
      );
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
    setAll() {
      this.withdrawAmount = this.availableAmount;
    },
    onAmountInput() {
      // Optionally format or validate input
    },
    nextStep() {
      // Handle next step logic
    },
    openAddAddressDialog() {
      this.showAddAddressDialog = true;
      this.showAddressActions = false;
    },
    goToAddressManagement() {
      this.showAddressActions = false;
      this.$router.push('/address-manage');
    },
  },
};
</script>

<style scoped>
.el-form-item,
.el-select,
.el-input {
  width: 100% !important;
}
</style>