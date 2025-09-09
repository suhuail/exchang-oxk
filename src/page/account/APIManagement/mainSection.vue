<template>
  <div class="w-full flex flex-col">
    <div class="w-full mt-8 flex flex-col select-none">
      <div
        class="w-full grid grid-cols-[1fr_1fr_1fr_1fr_1fr_2fr] border-b pb-4 text-mutedblack"
      >
        <p>{{$t('message.account.api.remarkName')}}</p>
        <p>{{$t('message.account.api.usage')}}</p>
        <p>APl key</p>
        <p>{{$t('message.account.api.permission')}}</p>
        <p>{{$t('message.account.api.createDate')}}</p>
        <p class="text-right">{{$t('message.account.action')}}</p>
      </div>
      <el-empty
        :image="require('@/assets/images/account/nodata.svg')"
        :image-size="60"
        :description="$t('message.account.api.noDataDescription')"
      ></el-empty>
    </div>
  </div>
</template>
<script>
export default {
  name: "MainSection",
  data() {
    return {
      accountOptions: [
        {
          value: "ALL",
          label: "All account types",
        },
        {
          value: "SUB",
          label: "Standard sub-account",
        },
      ],
      statusOptions: [
        {
          value: "ALL",
          label: "All status types",
        },
        {
          value: "Active",
          label: "Active",
        },
        {
          value: "Deactivated",
          label: "Deactivated",
        },
      ],
      accountType: "",
      statusType: "",
      searchKey: "",
    };
  },
  components: {},
};
</script>
