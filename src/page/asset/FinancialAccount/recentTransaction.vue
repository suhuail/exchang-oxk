<template>
  <div class="w-full flex flex-col gap-5">
    <div class="w-full flex justify-between items-center">
      <div class="flex gap-2">
        <el-button class="!bg-[#EAECEF] !border-none !text-black">
          {{$t('message.asset.financial.byCoin')}}
        </el-button>
        <el-button class="!bg-white !border-none !text-black">
          {{$t('message.asset.financial.byProduct')}}
        </el-button>
      </div>
      <el-input
        class="!w-fit"
        :placeholder="$t('message.asset.financial.searchCoin')"
        prefix-icon="el-icon-search"
        v-model="input2"
      >
      </el-input>
    </div>
    <div class="w-full flex flex-col gap-6">
      <theader
        class="w-full grid grid-cols-[3fr_2fr_2fr_2fr_2fr] border-y py-2 text-[#929292] font-medium"
      >
        <p>{{$t('message.asset.coin')}}</p>
        <p>{{$t('message.asset.annualRate')}}</p>
        <p>{{$t('message.asset.amount')}}</p>
        <p>{{$t('message.asset.profit')}}</p>
        <p>{{$t('message.asset.status')}}</p>
      </theader>
      <tbody class="w-full flex flex-col gap-8">
        <tr
          class="grid grid-cols-[3fr_2fr_2fr_2fr_2fr] text-[20px] font-medium"
        >
          <td class="flex items-center gap-3">
            <img
              src="~@/assets/images/coin/USDT.svg"
              class="w-7 h-7"
              alt="USDT"
            />
            <p>USDT</p>
          </td>
          <td>10.00%</td>
          <td>0.50158352 USDT</td>
          <td>+0.00158352 USDT</td>
          <td class="text-right pr-4"><i class="el-icon-arrow-up"></i></td>
        </tr>
        <tr
          class="grid grid-cols-[3fr_2fr_2fr_2fr_2fr] text-[20px] font-medium"
        >
          <td class="flex items-center gap-3 pl-9">
            <p>{{$t('message.asset.financial.simpleEarn')}}</p>
            <div class="bg-[#EAECEF] px-1 rounded-sm">{{$t('message.asset.financial.current')}}</div>
          </td>
          <td class="flex items-center gap-3">
            <p>10.00%</p>
            <div class="bg-[#B9F547] px-1 rounded-sm">{{$t('message.asset.financial.platformReward')}}</div>
          </td>
          <td>0.50158352 USDT</td>
          <td>+0.00158352 USDT</td>
          <td class="flex justify-between items-center pr-4">
            <div class="border px-1 rounded-md border-[#31BD65] text-[#31BD65]">
              {{$t('message.asset.financial.earning')}}
            </div>
            <i class="el-icon-arrow-right"></i>
          </td>
        </tr>
      </tbody>
    </div>
  </div>
</template>
<script>
export default {
  name: "RecentTransaction",
  data() {
    return {
      assetCoin: [
        {
          title: this.$t('message.asset.simpleEarnSubscription', { coin: 'USDT' }),
          time: "2025/02/24 23:35:30",
          amount: -0.5,
          coin: "USDT",
        },
        {
          title: this.$t('message.asset.deposit', { coin: 'USDT' }),
          time: "2025/02/24 23:35:31",
          amount: 0.5,
          coin: "USDT",
        },
      ],
    };
  },
};
</script>
