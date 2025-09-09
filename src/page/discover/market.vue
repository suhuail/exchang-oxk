<template>
  <div>
    <template>
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane
          v-for="item in marketList"
          :key="item.id"
          :label="item.name"
          :name="item.id"
        >
          <component :is="item.component"></component>
        </el-tab-pane>
      </el-tabs>
    </template>
  </div>
</template>
<script>
export default {
  name: "market",
  data() {
    return {
      activeName: "first",
      marketList: [
        {
          name: this.$t("message.discover.selfSelected"),
          id: "first",
          component: () => import("./optional"),
        },
        {
          name: this.$t("message.discover.coin"),
          id: "second",
          component: () => import("./coin"),
        },
        {
          name: this.$t("message.discover.spotTrading"),
          id: "third",
          component: () => import("./spottrading"),
        },

        {
          name: this.$t("message.discover.contractTrading"),
          id: "fourth",
          component: () => import("./contractTrading"),
        },
        {
          name: this.$t("message.discover.option"),
          id: "fifth",
          component: () => import("./option"),
        },
        {
          name: this.$t("message.discover.premarketTrading"),
          id: "sixth",
          component: () => import("./premarketTrading"),
        },
        {
          name: this.$t("message.discover.OKXindex"),
          id: "seventh",
          component: () => import("./OKXindex"),
        },
        {
          name: this.$t("message.discover.tradingData"),
          id: "eighth",
          component: () => import("./tradingdata"),
        },
        {
          name: this.$t("message.discover.arbitrageData"),
          id: "ninth",
          component: () => import("./arbitrageData"),
        },
      ],
    };
  },
  methods: {
    handleClick(tab, event) {
      console.log(tab, event);
    },
  },
};
</script>
