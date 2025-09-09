<template>
  <div class="w-full flex flex-col">
    <div class="w-full flex flex-col select-none">
      <div class="relative w-[400px]">
        <button
          @click="open = !open"
          class="w-full py-2 px-3 rounded-[10px] bg-[#EAECEF] flex justify-between items-center"
        >
          <span class="text-[20px]">{{ selected || $t("message.account.thirdparty.mainAccount") }}</span>
          <i
            :class="[
              'pi pi-chevron-down transition duration-300',
              open && 'rotate-180',
            ]"
          ></i>
        </button>
        <div
          v-if="open"
          class="absolute z-10 w-full mt-1 bg-white border rounded shadow"
        >
          <div class="w-full p-5">
            <el-input clearable v-model="searchKey">
              <i slot="prefix" class="el-input__icon el-icon-search"></i>
            </el-input>
          </div>
          <ul class="h-48 overflow-y-auto">
            <li
              v-for="account in filtered"
              :key="account"
              @click="select(account)"
              class="px-4 py-2 hover:bg-gray-100 cursor-pointer flex justify-between items-center"
            >
              <span>{{ account }}</span>
              <i class="pi pi-check"></i>
            </li>
            <li v-if="filtered.length === 0" class="px-4 py-2 text-gray-500">
              No result found
            </li>
          </ul>
        </div>
      </div>
      <div
        class="w-full mt-8 grid grid-cols-[1fr_1fr_1fr_2fr] border-b pb-4 text-mutedblack"
      >
        <p>{{$t("message.account.thirdparty.appName")}}</p>
        <p>{{$t("message.account.thirdparty.permission")}}</p>
        <p>{{$t("message.account.thirdparty.autherizationDate")}}</p>
        <p class="text-right">{{$t("message.account.action")}}</p>
      </div>
      <el-empty
        :image="require('@/assets/images/account/nodata.svg')"
        :image-size="60"
        :description="$t('message.account.thirdparty.noDataDescription')"
      ></el-empty>
    </div>
  </div>
</template>
<script>
export default {
  name: "MainSection",
  data() {
    return {
      searchKey: "",
      open: false,
      search: "",
      selected: "",
      accounts: ["主账号"],
    };
  },
  computed: {
    filtered() {
      return this.accounts.filter((account) =>
        account.toLowerCase().includes(this.search.toLowerCase())
      );
    },
  },
  methods: {
    select(account) {
      this.selected = account;
      this.open = false;
      this.search = "";
    },
  },
};
</script>
