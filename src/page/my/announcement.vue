<template>
  <div class="right-padding">
    <div class="right-title">{{ $t("message.user.gonggaozhongxin") }}</div>
    <div class="margin-top-bottom20">
      <el-collapse v-for="item in newsData" :key="item.id">
        <el-collapse-item :title="item.title" :name="item.id">
          <div v-html="item.content"></div>
        </el-collapse-item>
      </el-collapse>
    </div>
  </div>
</template>

<script>
export default {
  name: "Announcement",
  data() {
    return {
      newsData: [],
      language: "en",
    };
  },
  mounted() {
    this.getData();
  },
  methods: {
    getData() {
      if (localStorage.getItem("localLan") == "en") {
        this.language = "en";
      }
      if (localStorage.getItem("localLan") == "cht") {
        this.language = "CN";
      }
      if (localStorage.getItem("localLan") == "zh-CN") {
        this.language = "zh-CN";
      }
      this.$fetch("api/news!list.action", {
        language: this.language,
      }).then((res) => {
        this.newsData = res.data;
      });
    },
  },
};
</script>

<style scoped></style>
