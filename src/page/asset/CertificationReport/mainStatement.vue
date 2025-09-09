<template>
  <div class="w-full flex flex-col gap-8">
    <p class="text-[30px] font-medium uppercase">{{$t("message.asset.report.title")}}</p>
    <div class="w-full flex flex-col gap-6">
      <theader
        class="w-full grid grid-cols-[1fr_1.5fr_3fr_1fr] border-b py-2 text-[#929292] text-[15px] font-medium"
      >
        <p>{{$t("message.asset.report.reportDate")}}</p>
        <p>{{$t("message.asset.date")}} (UTC+8)</p>
        <p>{{$t("message.asset.type")}}</p>
        <p class="text-right">{{$t("message.asset.action")}}</p>
      </theader>
      <tbody class="w-full flex flex-col gap-8">
        <tr
          v-for="(item, index) in 6"
          :key="index"
          class="grid grid-cols-[1fr_1.5fr_3fr_1fr] text-[15px] pb-4 border-b"
        >
          <td>508388685</td>
          <td>2025/02/05 21:00:00</td>
          <td>zk-STARK V2</td>
          <td class="text-right">
            <el-button
              class="!rounded-full !px-4 !py-1 text-[18px] text-black font-medium"
              >{{$t("message.asset.details")}}</el-button
            >
          </td>
        </tr>
      </tbody>
    </div>
    <p class="text-[18px]">
      {{$t("message.asset.report.auditDescription")}}
    </p>
    <a href="#" class="text-[18px]">
      <span>{{$t("message.asset.report.learnMore")}}</span>
      <i class="el-icon-arrow-right"></i>
    </a>
  </div>
</template>
<script>
export default {
  name: "MainStatement",
  data() {
    return {};
  },
};
</script>
