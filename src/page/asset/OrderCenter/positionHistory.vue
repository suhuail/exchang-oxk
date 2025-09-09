<template>
  <div class="w-full flex flex-col gap-8">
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
            :prefix-icon="CalendarIcon"
          >
          </el-date-picker>
        </div>
        <div>
          <div class="font-bold mb-2">{{ $t('message.asset.order.sortMethod') }}</div>
          <select
            class="w-[200px] bg-[#f5f5f5] rounded px-4 py-2 border-none focus:outline-none"
            style="box-shadow: none;"
          >
            <option>{{ $t('message.asset.order.sortByOrderTime') }}</option>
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
      <div class="flex items-center justify-end mb-4">
        <button class="flex items-center gap-2 px-4 py-2 rounded bg-white border border-gray-300 hover:shadow transition">
          <i class="pi pi-download"></i>
          {{ $t('message.asset.download') }}
        </button>
      </div>
      <table class="min-w-full text-center">
        <thead class="border-b">
          <tr class="text-gray-500 text-sm">
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.openTime') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.businessLine') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.tradingCurrency') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.positionType') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.openAvgPrice') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.closeAvgPrice') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.realizedProfit') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.closeProfit') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.fee') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.maxPosition') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.closedPosition') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.closeTime') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.status') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.action') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="14" class="py-12">
              <div class="flex flex-col items-center justify-center">
                <!-- Placeholder for icon -->
                <img src="@/assets/images/asset/nodata.svg" alt="No transaction" class="w-24 h-24" />
                <div class="text-lg font-semibold text-gray-700 mb-1">{{ $t('message.asset.order.noData') }}</div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script>
export default {
  name: "PositionHistory",
  data() {
    return {};
  },
};
</script>
