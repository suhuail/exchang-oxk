<template>
    <div
        class="w-full px-[30px] pt-[33px] pb-[40px] flex flex-col gap-[24px] border-[1px] border-[#F3F3F3] rounded-[10px]">
        <p class="text-[20px] font-[500] text-black">概览</p>
        <div class="w-full grid grid-cols-2 gap-[12px]">
            <div class="px-[20px] py-[16px] bg-[#F3F3F3] rounded-[6px]">
                <p class="text-[18px] text-[#929292]">最新区块</p>
                <p class="text-[18px] text-black">10550105</p>
            </div>
            <div class="px-[20px] py-[16px] bg-[#F3F3F3] rounded-[6px]">
                <p class="text-[18px] text-[#929292]">待确认交易数</p>
                <p class="text-[18px] text-black">0</p>
            </div>
        </div>
        <div class="flex flex-col gap-[30px] text-[18px]">
            <div class="flex justify-between">
                <p class="text-[#929292] border-b-[1px] border-[#929292] border-dotted">平均区块交易数</p>
                <p>&lt; 1 Txns</p>
            </div>
            <div class="flex justify-between">
                <p class="text-[#929292] border-b-[1px] border-[#929292] border-dotted">平均 Gas 费</p>
                <p>&lt; 0.01 OKB</p>
            </div>
            <div class="flex justify-between">
                <p class="text-[#929292] border-b-[1px] border-[#929292] border-dotted">总 Gas 费 (7 天)</p>
                <p>8.44 0KB</p>
            </div>
            <div class="flex justify-between">
                <p class="text-[#929292] border-b-[1px] border-[#929292] border-dotted">总 Gas 费(1 天)</p>
                <p>1.09 OKB</p>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    name: 'gas-overview',
}
</script>