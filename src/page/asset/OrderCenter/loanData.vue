<template>
  <div class="w-full flex flex-col gap-8">
    <div class="flex flex-row items-center justify-between mb-2 md:mb-4">
        <div class="flex gap-4 mb-6">
        <div>
          <div class="font-bold mb-2">{{ $t('message.asset.order.loanType') }}</div>
          <select
            class="w-[200px] bg-[#f5f5f5] rounded px-4 py-2 border-none focus:outline-none"
            style="box-shadow: none;"
          >
            <option>{{ $t('message.asset.order.marketLoan') }}</option>
          </select>
        </div>
        <div>
          <div class="font-bold mb-2">{{ $t('message.asset.order.infoType') }}</div>
          <select
            class="w-[200px] bg-[#f5f5f5] rounded px-4 py-2 border-none focus:outline-none"
            style="box-shadow: none;"
          >
            <option>{{ $t('message.asset.order.currentLoan') }}</option>
          </select>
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
      <div class="flex items-center bg-[#f5f5f5] rounded-lg p-4 mb-4 w-full">
        <img src="@/assets/images/asset/level.svg" alt="Level Icon" class="size-16 rounded-full mr-4" />
        <div class="flex flex-row items-center gap-8">
          <span class="text-[#3B82F6] text-2xl font-medium mr-1 cursor-pointer hover:underline">Lvl 1<i class="pi pi-angle-right text-gray-400"></i></span>
          <div class="flex flex-col items-start text-md text-gray-400 mt-1">
            <span class="mr-2 text-left">{{ $t('message.asset.order.currentLevel') }}</span>
            <span class="text-black font-semibold text-left">$0.00</span>
          </div>
        </div>
      </div>
      <div class="flex items-center justify-end mb-4">
        <el-checkbox v-model="downloadChecked" class="flex items-center gap-2 px-4 py-2 rounded hover:shadow transition">
          {{ $t('message.asset.order.showAllLoanableCurrencies') }}
        </el-checkbox>
      </div>
      <table class="min-w-full text-center">
        <thead class="border-b">
          <tr class="text-gray-500 text-sm">
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.coin') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.annualInterestRate') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.loanLimit') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.borrowedAmount') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.order.availableLoan') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="5" class="py-12">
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
  name: "LoanData",
  data() {
    return {};
  },
};
</script>
