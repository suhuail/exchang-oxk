<template>
  <div class="w-full flex flex-col gap-4">
    <div class="flex flex-row items-center justify-between mb-2 md:mb-4 border-b">
        <div class="flex gap-4 mb-6">
        <div>
          <div class="font-bold mb-2">{{ $t('message.asset.date') }}</div>
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            range-separator="→"
            :start-placeholder="$t('message.asset.startDate')"
            :end-placeholder="$t('message.asset.endDate')"
            format="yyyy/MM/dd"
            value-format="yyyy/MM/dd"
            class="w-[320px] bg-[#f5f5f5] rounded-2xl px-4 py-2 border-none"
            style="box-shadow: none; height: 44px;"
            popper-class="custom-date-picker"
            :suffix-icon="CalendarIcon"
          >
          </el-date-picker>
        </div>
        <div>
          <div class="font-bold mb-2">{{ $t('message.asset.coin') }}</div>
          <select
            class="w-[200px] bg-[#f5f5f5] rounded px-4 py-2 border-none focus:outline-none"
            style="box-shadow: none;"
          >
            <option>{{ $t('message.asset.all') }}</option>
          </select>
        </div>
        <div>
          <div class="font-bold mb-2">{{ $t('message.asset.order.mainType') }}</div>
          <select
            class="w-[200px] bg-[#f5f5f5] rounded px-4 py-2 border-none focus:outline-none"
            style="box-shadow: none;"
          >
            <option>{{ $t('message.asset.all') }}</option>
          </select>
        </div>
      </div>
      <button
        class="flex items-center px-6 py-2 border border-gray-300 rounded-full bg-white hover:shadow transition"
        style="height: 48px;"
      >
        <!-- Filter Icon (SVG) -->
        <span class="text-black text-lg font-medium">
          <i class="pi pi-filter"></i>
          {{ $t('message.asset.filter') }}
        </span>
      </button>
    </div>
    
    <div class="w-full bg-white overflow-x-auto">
      <div class="flex items-center justify-end">
        <button class="flex items-center gap-2 px-4 py-2 rounded bg-white border border-gray-300 hover:shadow transition">
          <i class="pi pi-download"></i>
          {{ $t('message.asset.download') }}
        </button>
      </div>
      <table class="min-w-full text-left">
        <thead class="border-b">
          <tr class="text-gray-500 text-sm">
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.openTime') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.coin') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.mainType') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.amount') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.accountBalance') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.remark') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-b" v-for="(row, idx) in tableData" :key="idx">
            <td class="py-2 px-2">{{ row.time }}</td>
            <td class="py-2 px-2">{{ row.currency }}</td>
            <td class="py-2 px-2">{{ row.type }}</td>
            <td
              class="py-2 px-2"
              :class="row.amount < 0 ? 'text-red-400' : 'text-green-400'"
            >
              {{ row.amount }}
            </td>
            <td class="py-2 px-2">{{ row.balance }}</td>
            <td class="py-2 px-2">{{ row.remark }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script>
export default {
  name: "FundStatement",
  data() {
    return {
      tableData: [
        {
          time: "2025/02/25 07:39:04",
          currency: "USDT",
          type: this.$t('message.asset.order.giftCoin'),
          amount: -0.5,
          balance: "<0.00000001",
          remark: this.$t('message.asset.order.simpleModeMarketPurchase')
        },
        {
          time: "2025/02/25 07:39:04",
          currency: "USDT",
          type: this.$t('message.asset.order.recharge'),
          amount: 0.5,
          balance: "0.50000000",
          remark: this.$t('message.asset.order.recharge')
        }
      ]
    };
  },
};
</script>
