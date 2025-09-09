<template>
  <div class="help-center">
    <!-- 顶部标题 -->
    <div class="help-center-header">
      <h2>{{ $t("message.user.bangzhuzhongxin") }}</h2>
      <h1>24小时客服支持</h1>
      <div class="help-center-search">
        <el-input
          v-model="search"
          :placeholder="$t('message.help.searchPlaceholder')"
          prefix-icon="el-icon-search"
        />
      </div>
    </div>

    <!-- 自助服务 -->
    <div class="help-center-section">
      <h3>自助服务</h3>
      <div class="help-center-cards">
        <div v-for="item in selfServices" :key="item.title" class="help-card" @click="handleServiceClick(item)">
          <i :class="item.icon"></i>
          <span>{{ item.title }}</span>
        </div>
      </div>
    </div>

    <!-- 热门问题 & 新手必读 -->
    <div class="help-center-section help-center-hot-new">
      <div class="help-center-col">
        <h3>热门问题</h3>
        <ul>
          <li v-for="item in hotQuestions" :key="item.title">
            <span>{{ item.title }}</span>
            <div class="help-meta">
              <span>更新于{{ item.date }}</span>
              <span>👍 {{ item.likes }}</span>
            </div>
          </li>
        </ul>
      </div>
      <div class="help-center-col">
        <h3>新手必读</h3>
        <ul>
          <li v-for="item in newUserGuides" :key="item.title">
            <span>{{ item.title }}</span>
            <div class="help-meta">
              <span>更新于{{ item.date }}</span>
              <span>👍 {{ item.likes }}</span>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- 常见问题 -->
    <div class="help-center-section">
      <h3>常见问题</h3>
      <div class="help-center-faqs">
        <div v-for="group in faqGroups" :key="group.title" class="faq-group">
          <h4>{{ group.title }}</h4>
          <ul>
            <li v-for="item in group.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- 公告 -->
    <div class="help-center-section">
      <h3>公告</h3>
      <div class="help-center-cards">
        <div v-for="item in notices" :key="item" class="help-card">{{ item }}</div>
      </div>
    </div>

    <!-- 产品文档 -->
    <div class="help-center-section">
      <h3>产品文档</h3>
      <div class="help-center-cards">
        <div v-for="item in docs" :key="item" class="help-card">{{ item }}</div>
      </div>
    </div>

    <!-- 还需更多帮助 -->
    <div class="help-center-section">
      <h3>还需更多帮助？</h3>
      <div class="help-center-cards">
        <div v-for="item in moreHelps" :key="item.title" class="help-card">
          <i :class="item.icon"></i>
          <span>{{ item.title }}</span>
          <div>{{ item.desc }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "helpCenter",
  data() {
    return {
      search: "",
      selfServices: [
        { title: "充币未到账", icon: "el-icon-download" },
        { title: "提币未到账", icon: "el-icon-upload" },
        { title: "修改身份验证应用", icon: "el-icon-user" },
        { title: "官方渠道验证", icon: "el-icon-link" },
        { title: "营运状况", icon: "el-icon-message" },
        { title: "修改手机号", icon: "el-icon-mobile-phone" },
        { title: "修改邮箱地址", icon: "el-icon-message" },
        { title: "修改登录密码", icon: "el-icon-lock" },
        { title: "冻结账号", icon: "el-icon-user-solid" },
        { title: "关闭账号", icon: "el-icon-user" },
        { title: "加入已预约的视频通话", icon: "el-icon-date" },
        { title: "我的客服工单", icon: "el-icon-tickets", link: "/my/workOrder" },
      ],
      hotQuestions: [
        { title: "苹果手机下载App？", date: "2023年6月4日", likes: 1982 },
        { title: "为什么无法参加活动？", date: "2023年6月18日", likes: 3691 },
        // ...更多
      ],
      newUserGuides: [
        { title: "身份认证新手指南", date: "2023年7月9日", likes: 6050 },
        { title: "新手交易攻略（App端）", date: "2023年7月11日", likes: 1461 },
        // ...更多
      ],
      faqGroups: [
        {
          title: "Pay",
          items: ["Pay常见问题", "Pay功能", "使用教程"],
        },
        {
          title: "充/提币",
          items: ["充币", "提币", "储备金证明"],
        },
        // ...更多分组
      ],
      notices: ["新币种上线", "币对下线", "交易规则更新", "充值暂停/恢复公告", "Web3", "赚币"],
      docs: ["基础交易规则介绍", "风控规则", "盘前交易", "跟单交易", "流动性市场", "经纪商"],
      moreHelps: [
        { title: "在线沟通", icon: "el-icon-chat-dot-round", desc: "全天候帮助与支持" },
        { title: "安全漏洞反馈", icon: "el-icon-warning", desc: "发现安全问题请反馈" },
        { title: "协议条款", icon: "el-icon-document", desc: "平台协议与规则" },
      ],
    };
  },
  methods: {
    handleServiceClick(item) {
      if (item.link) {
        this.$router.push(item.link);
      } else {
        // 处理其他类型的服务点击
        console.log('点击服务:', item.title);
      }
    }
  }
};
</script>

<style scoped>
.help-center {
  color: #fff;
  background: #000;
  min-height: 100vh;
  width: 100vw;
  margin: 0;
  padding: 0 0 40px 0;
  box-sizing: border-box;
}
.help-center-header {
  text-align: center;
  margin-top: 40px;
}
.help-center-header h1 {
  font-size: 48px;
  font-weight: bold;
  margin: 20px 0 10px 0;
}
.help-center-header h2 {
  font-size: 20px;
  font-weight: 400;
  margin-bottom: 10px;
}
.help-center-search {
  margin: 0 auto 40px auto;
  max-width: 400px;
}
.help-center-section {
  margin: 40px 0 0 0;
  width: 90%;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}
.help-center-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
.help-card {
  background: #181818;
  border-radius: 10px;
  padding: 24px 32px;
  min-width: 200px;
  min-height: 80px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  font-size: 18px;
  margin-bottom: 20px;
}
.help-center-hot-new {
  display: flex;
  gap: 40px;
}
.help-center-col {
  flex: 1;
}
.help-center-col ul {
  list-style: none;
  padding: 0;
}
.help-center-col li {
  background: none;
  margin-bottom: 16px;
  font-size: 16px;
  border-bottom: 1px solid #222;
  padding-bottom: 8px;
}
.help-meta {
  font-size: 12px;
  color: #888;
  margin-top: 4px;
}
.help-center-faqs {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
.faq-group {
  background: #181818;
  border-radius: 10px;
  padding: 20px;
  min-width: 220px;
  flex: 1;
}
.faq-group h4 {
  font-size: 18px;
  margin-bottom: 10px;
}
.faq-group ul {
  list-style: none;
  padding: 0;
}
.faq-group li {
  font-size: 15px;
  margin-bottom: 8px;
}
</style>