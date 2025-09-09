<template>
  <div class="w-full flex-col border-b items-center border-black/5 pt-4 px-32">
    <div class="flex items-center text-[22px] font-bold gap-10">
      <p
        v-for="tab in tabs"
        :key="tab.name"
        @click="selectTab(tab.name)"
        :class="[
          'pb-6 cursor-pointer',
          activeTab === tab.name
            ? 'border-b-[3px] border-black text-black'
            : 'text-gray-500',
        ]"
      >
        {{ tab.label }}
        <span
          v-if="tab.badge"
          class="ml-2 rounded-[5px] bg-[#B9F547] px-[5px] py-[3px] text-sm"
        >
          {{ tab.badge }}
        </span>
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: "AssetsTab",
  props: {
    tabs: Array,
    value: String,
  },
  emits: ["update:value"],
  computed: {
    activeTab() {
      return this.value;
    },
  },
  methods: {
    selectTab(tabName) {
      this.$emit('input', tabName);this.$emit('update:value', tabName);
      this.$router.push({ name: tabName });
    },
  },
};
</script>

