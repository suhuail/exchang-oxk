<template>
  <div class="w-full flex flex-col gap-8">
    <p class="text-[30px] font-medium uppercase">储备金证明报告</p>
    <div class="w-full flex flex-col gap-6">
      <theader
        class="w-full grid grid-cols-[1fr_1.5fr_3fr_1fr] border-b py-2 text-[#929292] text-[15px] font-medium"
      >
        <p>报告编号</p>
        <p>日期 (UTC+8)</p>
        <p>类型</p>
        <p class="text-right">操作</p>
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
              >详情</el-button
            >
          </td>
        </tr>
      </tbody>
    </div>
    <p class="text-[18px]">
      我们定期进行储备金证明审核，以证明欧易持有充足的储备金。点击“详情”即可查看最新审计数据,
    </p>
    <a href="#" class="text-[18px]">
      <span>了解储备金证明详情</span>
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
