<template>
  <div class="w-full flex flex-col">
    <div class="flex text-[15px] gap-1">
      <p>{{$t('message.account.subaccount.createdAccount')}}</p>
      <p class="underline">{{$t('message.account.subaccount.limit')}}</p>
    </div>
    <div class="max-w-[600px]">
      <div class="flex items-center gap-2 mt-7">
        <el-select v-model="accountType" :placeholder="$t('message.account.subaccount.allAccountTypes')">
          <el-option
            v-for="item in accountOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          >
          </el-option>
        </el-select>
        <el-select v-model="statusType" :placeholder="$t('message.account.subaccount.allStatusTypes')">
          <el-option
            v-for="item in statusOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          >
          </el-option>
        </el-select>
        <el-input :placeholder="$t('message.account.subaccount.searchAccounts')" v-model="searchKey">
          <i slot="prefix" class="el-input__icon el-icon-search"></i>
        </el-input>
      </div>
    </div>
    <div class="w-full mt-8 flex flex-col select-none">
      <div
        class="w-full grid grid-cols-[1fr_1fr_1fr_1fr_2fr] border-b pb-4 text-mutedblack"
      >
        <p>{{$t('message.account.subaccount.accountName')}}</p>
        <div class="flex items-center">
          <p>{{$t('message.account.subaccount.accountType')}}</p>
          <i class="el-icon-warning-outline"></i>
        </div>
        <p>{{$t('message.account.subaccount.accountMode')}}</p>
        <p>{{$t('message.account.subaccount.remark')}}</p>
        <p class="text-right">{{$t('message.account.action')}}</p>
      </div>
      <el-empty
        :image="require('@/assets/images/account/nodata.png')"
        :description="$t('message.account.subaccount.noDataDescription')"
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
