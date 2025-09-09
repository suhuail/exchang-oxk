<template>
  <div class="w-full mt-12 px-32 py-16">
    <p class="text-[36px] font-bold">{{ $t('message.asset.fees.title') }}</p>
    <div class="flex justify-between items-center mt-6">
      <el-tabs v-model="activeTab" class="mb-6 border-none">
        <el-tab-pane :label="$t('message.asset.order.currentOrder')" name="currentOrder"></el-tab-pane>
        <el-tab-pane :label="$t('message.asset.order.historyOrder')" name="historyOrder"></el-tab-pane>
        <el-tab-pane :label="$t('message.asset.order.positionHistory')" name="positionHistory"></el-tab-pane>
        <el-tab-pane :label="$t('message.asset.order.tradingStatement')" name="tradingStatement"></el-tab-pane>
        <el-tab-pane :label="$t('message.asset.order.strategy')" name="strategy"></el-tab-pane>
        <el-tab-pane :label="$t('message.asset.order.loanData')" name="loanData"></el-tab-pane>
        <el-tab-pane :label="$t('message.asset.order.fundStatement')" name="fundStatement"></el-tab-pane>
      </el-tabs>
      <a class="flex items-center">
        <span>{{ $t('message.asset.fees.viewFeeRules') }}</span>
        <i :size="26" class="el-icon-arrow-right"></i>
      </a>
    </div>
    <div class="mt-8 flex justify-between">
      <div class="flex gap-3">
        <el-button class="!border-none !bg-[#EAECEF]">{{ $t('message.asset.fees.usdtTradingPair') }}</el-button>
        <el-button class="!border-none !bg-white !text-[#929292]">
          {{ $t('message.asset.fees.stableCryptoFiatTradingPair') }}
        </el-button>
      </div>
      <button class="!rounded-full !bg-[#EAECEF] !flex !flex-row !items-center px-4">
        <img src="~@/assets/images/account/readme.svg" class="w-4 h-4" alt="log" />
        <span class="text-[15px] ml-2">{{ $t('message.asset.fees.faq') }}</span>
      </button>
    </div>
    <table class="w-full mt-8 border">
      <tr class="border">
        <td colSpan="6" class="text-center py-3">{{ $t('message.asset.fees.regularUser') }}</td>
      </tr>
      <tr class="border text-center">
        <td class="text-[#929292] py-3 text-center border" :key="index" v-for="(item, index) in [
            $t('message.asset.fees.userLevel'),
            $t('message.asset.fees.okbHolding'),
            $t('message.asset.fees.assetOrTradingVolume'),
            $t('message.asset.fees.makerFee'),
            $t('message.asset.fees.takerFee'),
            $t('message.asset.fees.dailyWithdrawalLimit'),
          ]">
          {{ item }}
        </td>
      </tr>
      <tr v-for="(item, index) in 5" :key="index" class="border text-center hover:bg-gray-100">
        <td class="py-3 text-center font-medium border" :key="index" v-for="(item, index) in [
            'LVI1',
            '<100',
            '<100,000  /  <5,000,000',
            '0.080%',
            '0.100%',
            '10,000,000',
          ]">
          {{ item }}
        </td>
      </tr>
    </table>
    <table class="w-full mt-8 border">
      <tr class="border">
        <td colSpan="5" class="text-center py-3">{{ $t('message.asset.fees.professionalUser') }}</td>
      </tr>
      <tr class="border text-center">
        <td class="text-[#929292] py-3 text-center border" :key="index" v-for="(item, index) in [
            $t('message.asset.fees.userLevel'),
            $t('message.asset.fees.assetOrTradingVolume'),
            $t('message.asset.fees.makerFee'),
            $t('message.asset.fees.takerFee'),
            $t('message.asset.fees.dailyWithdrawalLimit'),
          ]">
          {{ item }}
        </td>
      </tr>
      <tr v-for="(item, index) in 5" :key="index" class="border text-center hover:bg-gray-100">
        <td class="py-3 text-center font-medium border" :key="index" v-for="(item, index) in [
            'LVI1',
            '<100,000  /  <5,000,000',
            '0.080%',
            '0.100%',
            '10,000,000',
          ]">
          {{ item }}
        </td>
      </tr>
    </table>
    <div class="flex flex-col gap-2 mt-5">
      <p class="text-[15px] text-[#929292]">
        {{ $t('message.asset.fees.last30DaysVolume') }}
      </p>
      <p class="text-[15px] text-[#929292]">{{ $t('message.asset.fees.last30DaysVolumeUntilYesterday') }}</p>
    </div>
    <div class="flex flex-col mt-12 gap-2">
      <p class="text-[20px] font-medium">{{ $t('message.asset.fees.aboutFeeLevels') }}</p>
      <span class="text-[18px] text-[#929292]">
        {{ $t('message.asset.fees.feeLevelDescription') }}
      </span>
    </div>
  </div>
</template>
<script setup>
// No need for export default in <script setup>
</script>
