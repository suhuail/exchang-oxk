<template>
  <div class="w-full flex flex-col gap-8">
    <div class="w-full flex justify-between items-center">
      <div class="flex gap-2">
        <el-button
          class="!bg-[#EAECEF] !border-none !text-black"
          :class="{ '!bg-[#EAECEF]': activeTab === 'monthly', '!bg-white': activeTab !== 'monthly' }"
          @click="activeTab = 'monthly'"
        >{{ $t('message.asset.statement.monthly') }}</el-button>
        <el-button
          class="!border-none !text-black"
          :class="{ '!bg-[#EAECEF]': activeTab === 'custom', '!bg-white': activeTab !== 'custom' }"
          @click="activeTab = 'custom'"
        >{{ $t('message.asset.statement.custom') }}</el-button>
      </div>
    </div>

    <!-- 月结单内容 -->
    <div v-if="activeTab === 'monthly'" class="w-full flex flex-col gap-6">
      <theader
        class="w-full grid grid-cols-3 border-b py-2 text-[#929292] text-[15px] font-medium"
      >
        <p>{{ $t('message.asset.statement.generatedDate') }}</p>
        <p>{{ $t('message.asset.statement.fileName') }}</p>
        <p class="text-right">{{ $t('message.asset.action') }}</p>
      </theader>
      <tbody class="w-full flex flex-col gap-8">
        <tr
          v-for="(item, index) in 5"
          :key="index"
          class="grid grid-cols-3 text-[15px] pb-4 border-b"
        >
          <td class="flex items-center gap-3">2025/02/28</td>
          <td>{{ $t('message.asset.statement.februaryStatement') }}</td>
          <td class="text-right">
            <el-button
              class="!rounded-full !px-4 !py-1 text-[18px] text-black font-medium"
              >{{ $t('message.asset.download') }}</el-button
            >
          </td>
        </tr>
      </tbody>
    </div>

    <!-- 自定义结单内容 -->
    <div v-if="activeTab === 'custom'" class="w-full flex flex-col gap-6">
      <div class="flex gap-4 items-end">
        <div>
          <div>{{ $t('message.asset.date') }}</div>
          <el-date-picker v-model="customDate" type="date" :placeholder="$t('message.asset.selectDate')" />
        </div>
        <div>
          <div>{{ $t('message.asset.account') }}</div>
          <el-select v-model="customAccount" :placeholder="$t('message.asset.selectAccount')" style="width: 220px">
            <el-option
              v-for="item in accountOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
        <el-button class="!bg-black !text-white !rounded-full">{{ $t('message.asset.generate') }}</el-button>
      </div>
      <theader
        class="w-full grid grid-cols-4 border-b py-2 text-[#929292] text-[15px] font-medium"
      >
        <p>{{ $t('message.asset.generatedDate') }}</p>
        <p>{{ $t('message.asset.statement.fileName') }}</p>
        <p>{{ $t('message.asset.status') }}</p>
        <p class="text-right">{{ $t('message.asset.action') }}</p>
      </theader>
      <div class="flex flex-col items-center justify-center py-16">
        <img src="@/assets/images/asset/notransaction.svg" alt="empty" class="w-16 h-16 mb-2" />
        <div class="text-[#929292] text-[15px]">{{ $t('message.asset.noRecords') }}</div>
      </div>
      <div class="text-[#929292] text-xs mt-4">
        {{ $t('message.asset.statement.notice') }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "MainStatement",
  data() {
    return {
      activeTab: "monthly", // 'monthly' or 'custom'
      customDate: "",
      customAccount: "",
      accountOptions: [
        { label: "1888888789@qq.com", value: "1888888789@qq.com" },
        { label: "test@example.com", value: "test@example.com" },
      ],
      assetCoin: [
        {
          title: this.$t('message.asset.simpleEarnSubscription') + " USDT",
          time: "2025/02/24 23:35:30",
          amount: -0.5,
          coin: "USDT",
        },
        {
          title: this.$t('message.asset.deposit') + " USDT",
          time: "2025/02/24 23:35:31",
          amount: 0.5,
          coin: "USDT",
        },
      ],
    };
  },
};
</script>