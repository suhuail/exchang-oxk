<template>
  <div class="w-full flex justify-between items-center">
    <div class="flex flex-col gap-3">
      <p class="text-[30px] font-bold mt-4 uppercase">APi key</p>
      <div class="flex items-center">
        <p class="text-[18px] text-mutedblack">
          {{$t('message.account.api.description')}}
        </p>
        <a class="text-[18px] flex items-center" href="#">
          <span class="underline">{{$t('message.account.api.readGuide')}}</span>
          <i class="pi pi-chevron-right"></i>
        </a>
      </div>
    </div>
    <button class="flex items-center gap-3 rounded-full px-4 py-2 bg-black">
      <i class="pi pi-plus text-white"></i>
      <p class="text-white text-[18px]">{{$t('message.account.api.create')}}</p>
    </button>
  </div>
</template>
<script>
export default {
  name: "HeaderSection",
  data() {
    return {};
  },
  components: {},
};
</script>
