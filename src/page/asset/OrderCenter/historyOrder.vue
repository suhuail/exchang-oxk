<template>
  <div class="w-full flex flex-col gap-8">
    <div class="flex flex-row items-center justify-between">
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
          <div class="flex flex-row justify-between mb-2">
            <div class="font-bold">{{ $t('message.asset.order.orderType') }}</div>
            <span class="text-blue-700">{{ $t('message.asset.reset') }}</span>
          </div>
          <select
            class="w-[200px] bg-[#f5f5f5] rounded px-4 py-2 border-none focus:outline-none"
            style="box-shadow: none;"
          >
            <option>{{ $t('message.asset.order.limitOrder') }}</option>
            <option>{{ $t('message.asset.order.advancedLimitOrder') }}</option>
            <option>{{ $t('message.asset.order.TPNSL') }}</option>
            <option>{{ $t('message.asset.order.trailingTPNSL') }}</option>
            <option>{{ $t('message.asset.order.triggerOrder') }}</option>
          </select>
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
    
    <div class="flex flex-col items-center justify-center border-t p-4 md:p-8">
      <!-- Placeholder for icon -->
      <img src="@/assets/images/asset/nodata.svg" alt="No transaction" class="w-24 h-24" />
      <div class="text-lg font-semibold text-gray-700 mb-1">{{ $t('message.asset.order.noData') }}</div>
    </div>
  </div>
</template>
<script>
export default {
  name: "HistoryOrder",
  data() {
    return {};
  },
};
</script>
