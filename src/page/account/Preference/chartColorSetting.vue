<template>
  <div class="w-full px-7 py-5 border">
    <p class="text-[24px] font-bold">{{$t('message.account.preference.chartColor')}}</p>
    <el-radio-group v-model="radio" class="w-full flex flex-col mt-16 gap-5">
      <div class="w-full flex items-center">
        <el-radio label="1" class="flex flex-row text-black">
          <div class="flex items-center gap-1">
            <div class="w-8 h-4 bg-[#19CC5B]"></div>
            <img
              :src="require('@/assets/images/account/greenarrow.svg')"
              alt="edit"
              class="w-4 h-4"
            />
            <p class="text-[18px] text-black">{{$t('message.account.preference.greenUp')}}</p>
          </div>
        </el-radio>
      </div>
      <hr />
      <div class="w-full flex items-center">
        <el-radio label="1" class="flex flex-row text-black">
          <div class="flex items-center gap-1">
            <div class="w-8 h-4 bg-[#E65372]"></div>
            <img
              :src="require('@/assets/images/account/redarrow.svg')"
              alt="edit"
              class="w-4 h-4"
            />
            <p class="text-[18px] text-black">{{$t('message.account.preference.redUp')}}</p>
          </div>
        </el-radio>
      </div>
    </el-radio-group>
  </div>
</template>
<script>
export default {
  name: "ChartColorSetting",
  data() {
    return {
      radio: "1",
    };
  },
  components: {},
};
</script>
