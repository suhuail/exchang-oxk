<template>
  <div>
    <div clas="flex item-center text-[15px] mt-[20px]">
      <span class="text-[#929292]"
        >{{ $t("message.discover.updateTime") }} 2025/03/14 23:59</span
      >
      <i class="el-icon-question text-[#929292]"></i>
    </div>
    <div class="mt-[20px]"></div>
    <el-table :data="tableData" style="width: 100%">
      <el-table-column
        prop="ranking"
        :label="$t('message.discover.ranking')"
        width="600"
      >
        <template #default="scope">
          <div class="flex items-center gap-[10px]">
            <img
              v-if="scope.row.ranking === '1'"
              src="/images/icons/gold.svg"
              alt=""
              class="w-[34px] h-[34px]"
            />
            <img
              v-else-if="scope.row.ranking === '2'"
              src="/images/icons/silver.svg"
              alt=""
              class="w-[34px] h-[34px]"
            />
            <img
              v-else-if="scope.row.ranking === '3'"
              src="/images/icons/bronze.svg"
              alt=""
              class="w-[34px] h-[34px]"
            />
            <span v-else class="text-[22px] w-[34px] text-center">{{
              scope.row.ranking
            }}</span>
            <img src="/images/sample.png" alt="" class="w-[60px] h-[60px]" />
            <span class="text-[22px]">{{ scope.row.username }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column
        prop="followDuration"
        :label="$t('message.discover.followDuration')"
        width="180"
      >
        <template #default="scope">
          <div class="flex items-center text-[24px]">
            <i class="el-icon-time text-[#929292]"></i>
            <span>{{ scope.row.followDuration }}</span>
            <span>{{ $t("message.discover.day") }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column
        prop="followTotalAmount"
        :label="$t('message.discover.followTotalAmount')"
      >
        <template #default="scope">
          <span class="text-[24px]">{{ scope.row.followTotalAmount }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="followTotalYield"
        :label="$t('message.discover.followTotalYield')"
      >
        <template #default="scope">
          <span
            class="text-[24px]"
            :class="{
              'text-[#31BD65]': scope.row.followTotalYield > 0,
              'text-[#FF5555]': scope.row.followTotalYield < 0,
            }"
            >{{ scope.row.followTotalYield > 0 ? "+" : ""
            }}{{ scope.row.followTotalYield }}</span
          >
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
export default {
  data() {
    return {
      tableData: [
        {
          ranking: "1",
          username: "150****",
          followDuration: "12",
          followTotalAmount: 3323,
          followTotalYield: 1362,
        },
        {
          ranking: "2",
          username: "150****",
          followDuration: "12",
          followTotalAmount: 3323,
          followTotalYield: 1362,
        },
        {
          ranking: "3",
          username: "150****",
          followDuration: "12",
          followTotalAmount: 3323,
          followTotalYield: 1362,
        },
        {
          ranking: "4",
          username: "150****",
          followDuration: "12",
          followTotalAmount: 3323,
          followTotalYield: 1362,
        },
        {
          ranking: "5",
          username: "150****",
          followDuration: "12",
          followTotalAmount: 3323,
          followTotalYield: 1362,
        },
      ],
    };
  },
  name: "followUser",
};
</script>
