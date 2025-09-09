<template>
  <div class="help-article-detail bg-black min-h-screen text-white">
    <!-- 面包屑导航 -->
    <div class="w-[90%] max-w-4xl mx-auto pt-8 pb-4">
      <nav class="flex items-center gap-2 text-sm text-gray-400">
        <router-link to="/help" class="hover:text-white transition-colors">
          {{ $t("message.help.helpCenter.title") }}
        </router-link>
        <i class="el-icon-arrow-right"></i>
        <span class="text-white">{{ hotQuestion ? hotQuestion.title : '加载中...' }}</span>
      </nav>
    </div>

    <div v-if="loading" class="w-[90%] max-w-4xl mx-auto p-10">
      <div class="flex items-center justify-center">
        <div class="help-loading"></div>
        <span class="ml-3 text-gray-400">加载中...</span>
      </div>
    </div>

    <div v-else-if="hotQuestion" class="w-[90%] max-w-4xl mx-auto pb-20">
      <div class="help-card">
        <!-- 文章头部 -->
        <div class="p-8 border-b border-[#333]">
          <h1 class="text-3xl font-bold mb-6">{{ hotQuestion.title }}</h1>
          <div class="flex flex-wrap items-center gap-6 text-sm text-gray-400">
            <span class="flex items-center gap-2">
              <i class="el-icon-time"></i>
              {{
                hotQuestion.postDate && hotQuestion.postDate.title
                  ? hotQuestion.postDate.title
                  : "发表于"
              }}
              {{
                hotQuestion.postDate && hotQuestion.postDate.date
                  ? hotQuestion.postDate.date
                  : ""
              }}
            </span>
            <span class="flex items-center gap-2">
              <i class="el-icon-refresh"></i>
              更新于 {{ hotQuestion.date }}
            </span>
            <span class="flex items-center gap-2">
              <i class="el-icon-thumb"></i>
              {{ hotQuestion.likes }} 个赞
            </span>
            <span class="flex items-center gap-2">
              <i class="el-icon-view"></i>
              {{ hotQuestion.views || Math.floor(Math.random() * 1000) + 100 }} 次浏览
            </span>
          </div>
        </div>

        <!-- 文章正文 -->
        <div class="p-8">
          <div class="prose max-w-none">
            <div class="pt-4">
              <p
                v-if="hotQuestion.descriptions || hotQuestion.description"
                v-html="hotQuestion.descriptions || hotQuestion.description"
              ></p>
            </div>
            <div v-if="hotQuestion.subTopics">
              <div
                v-for="(topic, idx) in filteredSubTopics"
                :key="idx"
                class="mb-6"
                :id="'topic-' + idx"
              >
                <h2
                  v-if="topic.title"
                  class="text-3xl font-semibold mt-10 mb-6"
                >
                  {{ topic.title }}
                </h2>
                <div v-if="topic.description" class="mb-6">
                  <!-- Handle single description string -->
                  <div
                    v-if="typeof topic.description === 'string'"
                    class="prose max-w-none"
                  >
                    <div v-html="topic.description"></div>
                  </div>
                  <!-- Handle array of description objects with items -->
                  <div
                    v-else-if="Array.isArray(topic.description)"
                    class="space-y-4"
                  >
                    <div v-for="(desc, didx) in topic.description" :key="didx">
                      <div v-for="(item, iidx) in desc.items" :key="iidx">
                        <div
                          v-if="item.type === 'text'"
                          class="prose max-w-none"
                        >
                          <div v-html="item.content"></div>
                        </div>
                        <div
                          v-if="item.type === 'image'"
                          class="flex justify-center w-full"
                        >
                          <img :src="item.content" class="my-2" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <!-- Handle object with multiple text fields -->
                  <div v-else-if="typeof topic.description === 'object'">
                    <div v-for="(text, key) in topic.description" :key="key">
                      <div v-if="text" class="prose max-w-none mb-4">
                        <div v-html="text"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div v-if="topic.tips">
                  <div v-for="(tip, tidx) in topic.tips" :key="tidx">
                    <div class="py-6" v-if="tip.title" v-html="tip.title"></div>
                    <ul
                      v-if="tip.description && tip.description.length"
                      class="list-disc pl-6"
                    >
                      <li
                        v-for="(tipDesc, tipDescIdx) in tip.description"
                        :key="tipDescIdx"
                        v-html="tipDesc.text"
                      ></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div v-if="hotQuestion.disclaimer" class="mt-8">
              <h2 class="font-bold">
                {{ hotQuestion.disclaimer.title || "Disclaimer" }}
              </h2>
              <div class="prose max-w-none">
                <div v-html="hotQuestion.disclaimer.description"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="w-full lg:w-80 flex-shrink-0" style="max-width: 320px">
        <div
          class="hidden lg:block"
          v-if="hasSidebarTopics"
          style="
            width: 320px;
            position: fixed;
            top: 200px;
            right: calc(50vw - 640px);
            z-index: 999;
          "
        >
          <div
            class="p-6 sidebar-scroll relative"
            style="max-height: 70vh; overflow-y: auto"
          >
            <div class="sidebar-indicator"></div>
            <ol class="pl-5 space-y-3">
              <li
                v-for="(topic, idx) in filteredSubTopics"
                :key="idx"
                :class="[
                  'sidebar-topic',
                  {
                    active: activeTopicIdx === idx,
                    'text-gray-400': !topic.title,
                  },
                ]"
              >
                <a
                  href="javascript:void(0);"
                  class="hover:underline cursor-pointer"
                  @click="scrollToTopic(idx)"
                  v-html="topic.title || 'Topic Title'"
                ></a>
              </li>
            </ol>
          </div>
        </div>
        </div>
      </div>
    </div>

    <div v-else class="w-[90%] max-w-4xl mx-auto p-10">
      <div class="text-center">
        <div class="w-24 h-24 bg-[#333] rounded-full flex items-center justify-center mx-auto mb-6">
          <i class="el-icon-document text-3xl text-gray-500"></i>
        </div>
        <h3 class="text-xl font-semibold mb-4">文章未找到</h3>
        <p class="text-gray-400 mb-8">抱歉，您访问的帮助文章不存在或已被删除。</p>
        <router-link to="/help" class="help-btn-primary">
          返回帮助中心
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "HelpArticleDetail",
  data() {
    return {
      hotQuestion: null,
      activeTopicIdx: 0,
      loading: true,
    };
  },
  computed: {
    filteredSubTopics() {
      if (
        this.hotQuestion &&
        this.hotQuestion.subTopics &&
        this.hotQuestion.subTopics.length
      ) {
        const withTitle = this.hotQuestion.subTopics.filter((t) => t.title);
        return withTitle.length > 0 ? withTitle : this.hotQuestion.subTopics;
      }
      return [];
    },
    hasSidebarTopics() {
      return (
        this.hotQuestion &&
        this.hotQuestion.subTopics &&
        this.hotQuestion.subTopics.some((t) => t.title)
      );
    },
  },
  created() {
    // Get the link from the route
    const link = this.$route.params.link;
    // Get all help articles from i18n
    const lang = this.$i18n.locale;
    const messages = this.$i18n.messages[lang];
    const help =
      messages &&
      messages.message &&
      messages.message.help &&
      messages.message.help.helpCenter
        ? messages.message.help.helpCenter
        : {};
    const hotQuestions = help.hotQuestions || [];
    const newUserGuides = help.newUserGuides || [];
    const payGeneralInfo = help.payGeneralInfo || [];
    const individualVerification = help.individualVerification || [];
    const accountManagementSecurity = help.accountManagementSecurity || [];
    const institutionalOnboarding = help.institutionalOnboarding || [];
    const fraudPrevention = help.fraudPrevention || [];
    const accountWalletSafeguard = help.accountWalletSafeguard || [];
    const cryptoDeposit = help.cryptoDeposit || [];
    const cryptoWithdrawal = help.cryptoWithdrawal || [];
    const cashDeposit = help.cashDeposit || [];
    const debitCreditCards = help.debitCreditCards || [];
    const thirdPartyPayment = help.thirdPartyPayment || [];
    const spotTrading = help.spotTrading || [];
    const tradingGeneralInfo = help.tradingGeneralInfo || [];
    const convert = help.convert || [];
    const liquidMarketplace = help.liquidMarketplace || [];

    // Find the article by link across all categories
    this.hotQuestion =
      hotQuestions.find((q) => q.link === link) ||
      newUserGuides.find((q) => q.link === link) ||
      payGeneralInfo.find((q) => q.link === link) ||
      individualVerification.find((q) => q.link === link) ||
      accountManagementSecurity.find((q) => q.link === link) ||
      institutionalOnboarding.find((q) => q.link === link) ||
      fraudPrevention.find((q) => q.link === link) ||
      accountWalletSafeguard.find((q) => q.link === link) ||
      cryptoDeposit.find((q) => q.link === link) ||
      cryptoWithdrawal.find((q) => q.link === link) ||
      cashDeposit.find((q) => q.link === link) ||
      debitCreditCards.find((q) => q.link === link) ||
      thirdPartyPayment.find((q) => q.link === link) ||
      tradingGeneralInfo.find((q) => q.link === link) ||
      convert.find((q) => q.link === link) ||
      liquidMarketplace.find((q) => q.link === link) ||
      spotTrading.find((q) => q.link === link);
    this.loading = false;
  },
  mounted() {
    window.addEventListener("scroll", this.updateActiveTopic);
  },
  beforeDestroy() {
    window.removeEventListener("scroll", this.updateActiveTopic);
  },
  methods: {
    scrollToTopic(idx) {
      const el = document.getElementById("topic-" + idx);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      this.activeTopicIdx = idx;
    },
    updateActiveTopic() {
      if (!this.filteredSubTopics.length) return;
      let lastIdx = 0;
      this.filteredSubTopics.forEach((topic, idx) => {
        const el = document.getElementById("topic-" + idx);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight / 2) {
            lastIdx = idx;
          }
        }
      });
      this.activeTopicIdx = lastIdx;
    },
  },
};
</script>

<style>
/* OKX主题色彩变量 */
:root {
  --okx-primary: #f7931a;
  --okx-primary-hover: #ffa726;
  --okx-primary-light: rgba(247, 147, 26, 0.1);
  --okx-bg-primary: #000000;
  --okx-bg-secondary: #1a1a1a;
  --okx-bg-tertiary: #222222;
  --okx-border: #333333;
  --okx-border-hover: #555555;
  --okx-text-primary: #ffffff;
  --okx-text-secondary: #cccccc;
  --okx-text-muted: #999999;
  --okx-text-disabled: #666666;
}

/* 卡片样式 */
.help-card {
  background: var(--okx-bg-secondary);
  border: 1px solid var(--okx-border);
  border-radius: 12px;
  transition: all 0.3s ease;
}

/* 按钮样式 */
.help-btn-primary {
  background: var(--okx-primary);
  color: #000000;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}

.help-btn-primary:hover {
  background: var(--okx-primary-hover);
  transform: translateY(-1px);
  text-decoration: none;
  color: #000000;
}

/* 加载状态 */
.help-loading {
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 2px solid var(--okx-border);
  border-radius: 50%;
  border-top-color: var(--okx-primary);
  animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

html {
  scroll-behavior: smooth;
}

/* HTML content styling */
.prose {
  line-height: 1.6;
  color: #cccccc;
}

.prose h1,
.prose h2,
.prose h3,
.prose h4 {
  color: #ffffff;
  font-weight: 600;
}

.prose h2 {
  border-left: 4px solid var(--okx-primary);
  padding-left: 1rem;
  margin-top: 2rem;
}

.prose ul {
  list-style-type: disc;
  margin-left: 1.5rem;
  margin-bottom: 1rem;
  padding: 0;
}

.prose li {
  margin: 0.5rem 0;
  color: #cccccc;
}

.prose ul ul {
  list-style-type: circle;
}

.prose ul ul ul {
  list-style-type: square;
}

.prose br {
  display: block;
  content: "";
  margin-top: 0.5rem;
}

.prose p {
  margin-bottom: 1rem;
  color: #cccccc;
}

.prose strong,
.prose b {
  font-weight: 600;
  color: #ffffff;
}

.prose em,
.prose i {
  font-style: italic;
}

.prose h4 {
  font-size: 1.5em;
  color: #ffffff;
}

.prose img {
  border-radius: 8px;
  border: 1px solid var(--okx-border);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

/* Sidebar styles */
.sidebar-scroll {
  max-height: 70vh;
  overflow-y: auto;
  position: relative;
  background: transparent;
}

.sidebar-indicator {
  position: absolute;
  left: 0;
  top: 0;
  width: 2px;
  height: 100%;
  background: #222;
  opacity: 0.1;
}

.sidebar-topic {
  position: relative;
  padding-left: 12px;
  transition: color 0.2s;
}

.sidebar-topic.active {
  font-weight: bold;
  color: var(--okx-primary) !important;
}
.sidebar-topic.active::before {
  content: "";
  position: absolute;
  left: -12px;
  top: 0;
  width: 3px;
  height: 100%;
  background: var(--okx-primary);
  border-radius: 2px;
}
.sidebar-scroll::-webkit-scrollbar {
  width: 6px;
}
.sidebar-scroll::-webkit-scrollbar-track {
  background: var(--okx-bg-secondary);
}
.sidebar-scroll::-webkit-scrollbar-thumb {
  background: var(--okx-border);
  border-radius: 3px;
}
.sidebar-scroll::-webkit-scrollbar-thumb:hover {
  background: var(--okx-border-hover);
}
</style>
