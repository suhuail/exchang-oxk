<template>
  <div class="w-full flex justify-between items-center">
    <div class="flex flex-col gap-3 mt-4">
      <p class="text-[30px] font-bold uppercase">{{$t('message.account.thirdparty.title')}}</p>
      <p class="text-[18px] text-mutedblack">
        {{$t('message.account.thirdparty.description')}}
      </p>
    </div>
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
