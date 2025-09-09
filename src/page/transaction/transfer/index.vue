<template>
    <div class="w-full p-8">
      <h2 class="text-2xl mb-6">{{$t('message.transaction.transfer.transferFunds')}}</h2>
      <!-- Asset Selector -->
      <div class="mb-4">
          <label for="asset-select" class="block mb-2 text-sm font-medium text-gray-700">{{$t('message.transaction.transfer.asset')}}</label>
          <el-select v-model="asset" class="w-64">
              <el-option label="USDT" value="USDT">
                  <template #default>
                      <img src="@/assets/images/coin/USDT.svg" alt="USDT" class="w-6 h-6 inline-block mr-2" />
                      USDT
                  </template>
              </el-option>
              <!-- Add more assets as needed -->
          </el-select>
      </div>
      <!-- From/To Account Selectors -->
      <div class="flex gap-4 mb-4">
          <div>
              <label for="from-account" class="block mb-2 text-sm font-medium text-gray-700">{{$t('message.transaction.transfer.from')}}</label>
              <el-select v-model="fromAccount" class="w-64" id="from-account">
                  <el-option :label="$t('message.transaction.transfer.fundAccount')" value="fund" />
                  <el-option :label="$t('message.transaction.transfer.tradeAccount')" value="trade" />
              </el-select>
          </div>
          <span class="flex items-center">⇄</span>
          <div>
              <label for="to-account" class="block mb-2 text-sm font-medium text-gray-700">{{$t('message.transaction.transfer.to')}}</label>
              <el-select v-model="toAccount" class="w-64" id="to-account">
                  <el-option :label="$t('message.transaction.transfer.fundAccount')" value="fund" />
                  <el-option :label="$t('message.transaction.transfer.tradeAccount')" value="trade" />
              </el-select>
          </div>
      </div>
      <!-- Amount Input -->
      <div class="mb-4 flex items-center gap-2">
          <el-input v-model="amount" class="w-64" :placeholder="$t('message.transaction.transfer.enterAmount')" />
          <span>USDT</span>
          <el-button @click="setMax">{{$t('message.transaction.transfer.max')}}</el-button>
      </div>
      <div class="mb-4 text-red-500">{{$t('message.transaction.transfer.available')}} {{ availableAmount }} USDT</div>
      <!-- Confirm Button -->
      <el-button type="primary" :disabled="!canSubmit" @click="submit">{{$t('message.transaction.transfer.confirm')}}</el-button>
      <!-- Tabs for Records -->
      <el-tabs v-model="activeTab" class="mt-8">
          <el-tab-pane :label="$t('message.transaction.transfer.usdtTransferRecords')" name="usdt">
          <!-- Table for records -->
              <el-table :data="records" style="width: 100%">
                  <el-table-column prop="coin" :label="$t('message.transaction.coin')" />
                  <el-table-column prop="amount" :label="$t('message.transaction.transfer.amount')" />
                  <el-table-column prop="from" :label="$t('message.transaction.transfer.from')" />
                  <el-table-column prop="to" :label="$t('message.transaction.transfer.to')" />
                  <el-table-column prop="date" :label="$t('message.transaction.date')" />
                  <el-table-column prop="status" :label="$t('message.transaction.transfer.status')" />
              </el-table>
          </el-tab-pane>
          <el-tab-pane :label="$t('message.transaction.transfer.transferRecords')" name="all">
                <template #label>
                    <span>
                    {{$t('message.transaction.transfer.transferRecords')}}
                    <el-tooltip :content="$t('message.transaction.transfer.historyTooltip')" placement="top">
                        <i class="el-icon-info" style="margin-left: 4px; font-size: 16px; color: #bdbdbd;"></i>
                    </el-tooltip>
                    </span>
                </template>
                <el-table :data="records" style="width: 100%">
                    <el-table-column prop="coin" :label="$t('message.transaction.coin')" />
                    <el-table-column prop="amount" :label="$t('message.transaction.transfer.amount')" />
                    <el-table-column prop="from" :label="$t('message.transaction.transfer.from')" />
                    <el-table-column prop="to" :label="$t('message.transaction.transfer.to')" />
                    <el-table-column prop="date" :label="$t('message.transaction.date')" />
                    <el-table-column prop="status" :label="$t('message.transaction.transfer.status')" />
                </el-table>
          </el-tab-pane>
      </el-tabs>
    </div>
  </template>
  
  <script>
  export default {
    name: "TransferFunds",
    data() {
      return {
        asset: "USDT",
        fromAccount: "fund",
        toAccount: "trade",
        amount: "",
        activeTab: "usdt",
        availableAmount: '50',
        records: [
          {
            coin: "USDT",
            amount: "0.50000000",
            from: this.$t('message.transaction.transfer.tradeAccount'),
            to: this.$t('message.transaction.transfer.fundAccount'),
            date: "2025/02/24 23:35:25",
            status: this.$t('message.transaction.transfer.transferSuccess'),
          },
          {
            coin: "BTC",
            amount: "0.00001434",
            from: this.$t('message.transaction.transfer.fundAccount'),
            to: this.$t('message.transaction.transfer.fundAccount'),
            date: "2025/02/24 23:33:34",
            status: this.$t('message.transaction.transfer.transferSuccess'),
          },
        ],
      };
    },
    computed: {
      canSubmit() {
        return this.amount && this.fromAccount !== this.toAccount;
      },
    },
    methods: {
      setMax() {
        this.amount = this.availableAmount; // Replace with actual max logic
      },
      submit() {
        // Implement transfer logic here
      },
    },
  };
  </script>