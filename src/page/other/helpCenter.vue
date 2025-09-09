<template>
  <div class="help-center bg-black min-h-screen w-screen text-white pb-10">
    <!-- OKX风格头部 -->
    <div class="help-hero-section">
      <div class="text-center pt-20 pb-16">
        <!-- 小标题 -->
        <div class="text-gray-400 text-lg mb-6 font-medium">
          {{ $t("message.help.helpCenter.title") }}
        </div>

        <!-- 大标题 -->
        <h1 class="help-hero-title mb-12">
          24 小时客服支持
        </h1>
  


        <!-- OKX风格搜索框 -->
        <div class="help-search-container-okx">
          <div class="help-search-wrapper-okx">
            <i class="help-search-icon-okx el-icon-search"></i>
            <input
              class="help-search-input-okx"
              v-model="search"
              placeholder="请输入问题"
              @keyup.enter="handleSearch"
              @focus="onSearchFocus"
              @blur="onSearchBlur"
            />
            <button
              v-if="search"
              @click="clearSearch"
              class="help-search-clear"
            >
              <i class="el-icon-close"></i>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 自助服务 -->
    <div class="self-service-section">
      <div class="self-service-container">
        <h2 class="text-3xl font-bold mb-8">
          {{ $t("message.help.helpCenter.selfService") }}
        </h2>
        <div class="self-service-grid">
          <div
            v-for="item in selfServices"
            :key="item.title"
            @click="handleSelfServiceClick(item)"
            class="self-service-card"
          >
            <span class="self-service-title">{{ item.title }}</span>
            <div class="self-service-icon">
              <i :class="item.icon"></i>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 热门问题 & 新手必读 -->
    <div class="questions-section">
      <div class="questions-container">
        <div class="questions-grid">
          <!-- 热门问题 -->
          <div class="questions-column">
            <div class="questions-header">
              <h2 class="questions-title">
                {{ $t("message.help.helpCenter.hotQuestion") }}
              </h2>
              <button
                @click="goToTopQuestionsSection"
                class="questions-more-btn"
              >
                查看更多 >
              </button>
            </div>
            <div class="questions-list">
              <div
                v-for="(item, index) in hotQuestions"
                :key="item.title"
                @click="goToHelpHotQuestionsDetail(item)"
                class="question-item"
                :class="{ 'question-item-last': index === hotQuestions.length - 1 }"
              >
                <h3 class="question-title">{{ item.title }}</h3>
                <div class="question-meta">
                  <span>更新于 {{ item.date }}</span>
                  <span class="question-likes">
                    <i class="el-icon-thumb"></i>
                    {{ item.likes }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- 新手必读 -->
          <div class="questions-column">
            <div class="questions-header">
              <h2 class="questions-title">
                {{ $t("message.help.helpCenter.newUserGuide") }}
              </h2>
              <button
                @click="goToGettingStartedSection"
                class="questions-more-btn"
              >
                查看更多 >
              </button>
            </div>
            <div class="questions-list">
              <div
                v-for="(item, index) in newUserGuides"
                :key="item.title"
                @click="goToHelpHotQuestionsDetail(item)"
                class="question-item"
                :class="{ 'question-item-last': index === newUserGuides.length - 1 }"
              >
                <h3 class="question-title">{{ item.title }}</h3>
                <div class="question-meta">
                  <span>更新于 {{ item.date }}</span>
                  <span class="question-likes">
                    <i class="el-icon-thumb"></i>
                    {{ item.likes }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 常见问题 -->
    <div class="faq-section">
      <div class="faq-container">
        <div class="faq-header">
          <h2 class="faq-title">
            {{ $t("message.help.helpCenter.commonQuestions") }}
          </h2>
          <button
            @click="goToHelpSection('faq')"
            class="faq-more-btn"
          >
            查看更多 >
          </button>
        </div>
        <!-- 分类网格布局 -->
        <div class="faq-grid">
          <div
            v-for="group in faqGroups"
            :key="group.title"
            @click="goToHelpSection(group.slug)"
            class="faq-card"
          >
            <div class="faq-card-header">
              <h3 class="faq-card-title">{{ group.title }}</h3>
            </div>
            <div class="faq-card-content">
              <div
                v-for="item in group.items.slice(0, 4)"
                :key="item.itemTitle"
                class="faq-item"
              >
                <span class="faq-item-title">{{ item.itemTitle }}</span>
                <p class="faq-item-desc">{{ item.description || group.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 公告 -->
    <div class="announcement-section">
      <div class="announcement-container">
        <div class="announcement-header">
          <h2 class="announcement-title">
            {{ $t("message.help.helpCenter.announcement") }}
          </h2>
          <button
            @click="goToHelpSection('announcements')"
            class="announcement-more-btn"
          >
            查看更多 >
          </button>
        </div>
        <div class="announcement-grid">
          <div
            v-for="(item, index) in notices"
            :key="index"
            @click="goToAnnouncementDetail(item)"
            class="announcement-card"
          >
            <h3 class="announcement-card-title">
              {{ typeof item === 'string' ? item : item.title }}
            </h3>
          </div>
        </div>
      </div>
    </div>

    <!-- 产品文档 -->
    <div class="docs-section">
      <div class="docs-container">
        <div class="docs-header">
          <h2 class="docs-title">
            {{ $t("message.help.helpCenter.docss") }}
          </h2>
          <button
            @click="goToHelpSection('documentation')"
            class="docs-more-btn"
          >
            查看更多 >
          </button>
        </div>
        <div class="docs-grid">
          <div
            v-for="(item, index) in docs"
            :key="index"
            @click="goToDocDetail(item)"
            class="docs-card"
          >
            <h3 class="docs-card-title">
              {{ typeof item === 'string' ? item : item.title }}
            </h3>
          </div>
        </div>
      </div>
    </div>

    <!-- 还需更多帮助 -->
    <div class="more-help-section">
      <div class="more-help-container">
        <h2 class="more-help-title">
          {{ $t("message.help.helpCenter.moreHelp") }}
        </h2>
        <div class="more-help-grid">
          <div
            v-for="item in moreHelps"
            :key="item.title"
            @click="handleMoreHelpClick(item)"
            class="more-help-card"
          >
            <div class="more-help-card-header">
              <div class="more-help-card-icon">
                <i :class="item.icon"></i>
              </div>
            </div>
            <div class="more-help-card-content">
              <h3 class="more-help-card-title">
                {{ item.title }}
              </h3>
              <p class="more-help-card-description">
                {{ item.desc }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 反馈区域 -->
    <div class="feedback-section">
      <div class="feedback-container">
        <h3 class="feedback-title">
          我们的帮助中心对您有用吗？
        </h3>
        <div class="feedback-buttons">
          <button
            @click="submitFeedback(true)"
            class="feedback-btn feedback-btn-yes"
          >
            是
          </button>
          <button
            @click="submitFeedback(false)"
            class="feedback-btn feedback-btn-no"
          >
            否
          </button>
        </div>
      </div>
    </div>

    <!-- 页脚 -->
    <footer class="help-footer">
      <div class="help-footer-container">
        <!-- 版权信息 -->
        <div class="help-footer-copyright">
          <p>©2017 - 2025 OKX.COM</p>
          <div class="help-footer-locale">
            <i class="el-icon-location"></i>
            简体中文/USD
          </div>
        </div>

        <!-- 链接区域 -->
        <div class="help-footer-links">
          <!-- 关于欧易 -->
          <div class="help-footer-column">
            <h4 class="help-footer-column-title">关于欧易</h4>
            <ul class="help-footer-column-list">
              <li><a href="/about">关于我们</a></li>
              <li><a href="/privacy-candidates">候选人隐私声明</a></li>
              <li><a href="/careers">就业机会</a></li>
              <li><a href="/contact">联系我们</a></li>
              <li><a href="/terms">服务条款</a></li>
              <li><a href="/privacy">隐私政策</a></li>
              <li><a href="/disclaimer">免责声明</a></li>
              <li><a href="/integrity">廉正举报</a></li>
              <li><a href="/law-enforcement">执法请求</a></li>
              <li><a href="/app">欧易 App</a></li>
            </ul>
          </div>

          <!-- 产品 -->
          <div class="help-footer-column">
            <h4 class="help-footer-column-title">产品</h4>
            <ul class="help-footer-column-list">
              <li><a href="/buy-crypto">快捷买币</a></li>
              <li><a href="/c2c">C2C 交易</a></li>
              <li><a href="/convert">闪兑</a></li>
              <li><a href="/trade">交易</a></li>
              <li><a href="/earn">赚币</a></li>
              <li><a href="/strategy">策略交易</a></li>
              <li><a href="/markets">浏览所有数字货币</a></li>
              <li><a href="/academy">新手学院</a></li>
              <li><a href="/tradingview">TradingView</a></li>
              <li><a href="/xbtc">xBTC</a></li>
            </ul>
          </div>

          <!-- 服务 -->
          <div class="help-footer-column">
            <h4 class="help-footer-column-title">服务</h4>
            <ul class="help-footer-column-list">
              <li><a href="/node">节点计划</a></li>
              <li><a href="/api">API</a></li>
              <li><a href="/historical-data">历史行情数据</a></li>
              <li><a href="/fees">CEX 费率标准</a></li>
              <li><a href="/listing">上币申请</a></li>
              <li><a href="/c2c-merchant">C2C 认证商家申请</a></li>
            </ul>
          </div>

          <!-- 用户支持 -->
          <div class="help-footer-column">
            <h4 class="help-footer-column-title">用户支持</h4>
            <ul class="help-footer-column-list">
              <li><a href="/help">帮助中心</a></li>
              <li><a href="/verification">官方渠道验证</a></li>
              <li><a href="/announcements">公告</a></li>
              <li><a href="/community">加入 OKX 社群</a></li>
            </ul>
          </div>

          <!-- 数字货币计算器 -->
          <div class="help-footer-column">
            <h4 class="help-footer-column-title">数字货币计算器</h4>
            <ul class="help-footer-column-list">
              <li><a href="/convert/btc-usd">BTC 兑换 USD</a></li>
              <li><a href="/convert/eth-usd">ETH 兑换 USD</a></li>
              <li><a href="/convert/usdt-usd">USDT 兑换 USD</a></li>
              <li><a href="/convert/sol-usd">SOL 兑换 USD</a></li>
              <li><a href="/convert/xrp-usd">XRP 兑换 USD</a></li>
              <li><a href="/convert/pi-usd">PI 兑换 USD</a></li>
            </ul>
          </div>

          <!-- 交易 -->
          <div class="help-footer-column">
            <h4 class="help-footer-column-title">交易</h4>
            <ul class="help-footer-column-list">
              <li><a href="/trade/btc-usdc">BTC USDC</a></li>
              <li><a href="/trade/eth-usdc">ETH USDC</a></li>
              <li><a href="/trade/btc-usdt">BTC USDT</a></li>
              <li><a href="/trade/eth-usdt">ETH USDT</a></li>
              <li><a href="/trade/pi-usdt">PI USDT</a></li>
              <li><a href="/trade/sol-usdt">SOL USDT</a></li>
              <li><a href="/trade/xrp-usdt">XRP USDT</a></li>
            </ul>
          </div>
        </div>

        <!-- 价格和购买指南 -->
        <div class="help-footer-links">
          <div class="help-footer-column">
            <h4 class="help-footer-column-title">价格</h4>
            <ul class="help-footer-column-list">
              <li><a href="/price/btc">比特币 (BTC) 价格</a></li>
              <li><a href="/price/eth">以太坊 (ETH) 价格</a></li>
              <li><a href="/price/pi">Pi Network 价格</a></li>
              <li><a href="/price/sol">Solana 价格</a></li>
              <li><a href="/price/xrp">XRP 价格</a></li>
              <li><a href="/prediction/btc">比特币价格预测</a></li>
              <li><a href="/prediction/eth">以太坊价格预测</a></li>
              <li><a href="/prediction/xrp">瑞波币价格预测</a></li>
              <li><a href="/prediction/pi">Pi Network 价格预测</a></li>
            </ul>
          </div>

          <div class="help-footer-column">
            <h4 class="help-footer-column-title">如何购买数字货币</h4>
            <ul class="help-footer-column-list">
              <li><a href="/how-to-buy/crypto">如何购买数字货币</a></li>
              <li><a href="/how-to-buy/btc">如何购买比特币</a></li>
              <li><a href="/how-to-buy/eth">如何购买以太坊</a></li>
              <li><a href="/how-to-buy/sol">如何购买 Solana</a></li>
              <li><a href="/how-to-buy/pi">如何购买 Pi Network</a></li>
            </ul>
          </div>

          <!-- 欧易，随时随地交易 -->
          <div class="help-footer-column help-footer-cta">
            <h4 class="help-footer-column-title">欧易，随时随地交易</h4>
            <div class="help-footer-cta-content">
              <button class="help-footer-trade-btn">立即交易</button>
              <div class="help-footer-qr">
                <div class="help-footer-qr-code">
                  <!-- QR码占位符 -->
                  <div class="qr-placeholder"></div>
                </div>
                <p class="help-footer-qr-text">扫码下载欧易 App</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
// 帮助中心页面
export default {
  name: "helpCenter",
  data() {
    return {
      search: "",
    };
  },
  computed: {
    selfServices() {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];
      return messages && messages.message && messages.message.help.helpCenter
        ? messages.message.help.helpCenter.selfServices || []
        : [];
    },
    hotQuestions() {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];
      return messages && messages.message && messages.message.help.helpCenter
        ? messages.message.help.helpCenter.hotQuestions || []
        : [];
    },
    newUserGuides() {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];
      return messages && messages.message && messages.message.help.helpCenter
        ? messages.message.help.helpCenter.newUserGuides || []
        : [];
    },
    faqGroups() {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];
      return messages && messages.message && messages.message.help.helpCenter
        ? messages.message.help.helpCenter.faqGroups || []
        : [];
    },
    notices() {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];
      return messages && messages.message && messages.message.help.helpCenter
        ? messages.message.help.helpCenter.notices || []
        : [];
    },
    docs() {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];
      return messages && messages.message && messages.message.help.helpCenter
        ? messages.message.help.helpCenter.docs || []
        : [];
    },
    moreHelps() {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];
      return messages && messages.message && messages.message.help.helpCenter
        ? messages.message.help.helpCenter.moreHelps || []
        : [];
    },
  },
  methods: {
    handleSearch() {
      if (this.search.trim()) {
        // 实现搜索功能
        console.log('搜索:', this.search);
        // 可以跳转到搜索结果页面
        this.$router.push(`/help/search?q=${encodeURIComponent(this.search)}`);
      }
    },
    clearSearch() {
      this.search = '';
    },
    onSearchFocus() {
      // 搜索框获得焦点时的处理
    },
    onSearchBlur() {
      // 搜索框失去焦点时的处理
    },
    handleSelfServiceClick(item) {
      // 处理自助服务点击
      console.log('自助服务:', item);
      if (item.link) {
        this.$router.push(item.link);
      } else if (item.action) {
        // 执行特定动作
        this[item.action]();
      }
    },
    goToGettingStartedSection() {
      this.$router.push(`/help/section/gettingStarted`);
    },
    goToTopQuestionsSection() {
      this.$router.push(`/help/section/topQuestions`);
    },
    goToHelpHotQuestionsDetail(item) {
      const link = encodeURIComponent(item.link);
      this.$router.push(`/helpCenter/${link}`);
    },
    goToHelpSection(section) {
      // Handle different section types
      switch (section) {
        case "faq":
          this.$router.push(`/help/section/topQuestions`);
          break;
        case "announcements":
          this.$router.push(`/help/section/others/miscellaneous`);
          break;
        case "documentation":
          this.$router.push(
            `/help/section/accountSecurity/individualVerification`
          );
          break;
        default:
          this.$router.push(`/help/section/${section}`);
      }
    },
    goToAnnouncementDetail(item) {
      // 跳转到公告详情
      console.log('公告详情:', item);
      this.$router.push(`/help/announcement/${item.id || 'default'}`);
    },
    goToDocDetail(item) {
      // 跳转到文档详情
      console.log('文档详情:', item);
      this.$router.push(`/help/doc/${item.id || 'default'}`);
    },
    handleMoreHelpClick(item) {
      // 处理更多帮助点击
      console.log('更多帮助:', item);
      if (item.link) {
        if (item.link.startsWith('http')) {
          window.open(item.link, '_blank');
        } else {
          this.$router.push(item.link);
        }
      }
    },
    submitFeedback(isHelpful) {
      // 提交反馈
      console.log('反馈:', isHelpful ? '有帮助' : '没帮助');
      this.$message({
        message: isHelpful ? '感谢您的反馈！' : '我们会继续改进，感谢您的反馈！',
        type: 'success'
      });
    },
  },
};
</script>
<style scoped>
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

/* OKX风格头部区域 */
.help-hero-section {
  background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%);
  position: relative;
  overflow: hidden;
}

.help-hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 50% 50%, rgba(247, 147, 26, 0.05) 0%, transparent 70%);
  pointer-events: none;
}

.help-hero-title {
  font-size: 4rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin: 0;
}

/* OKX风格搜索框 */
.help-search-container-okx {
  max-width: 600px;
  max-height: 77px;
  margin: 0 auto;
  position: relative;
  top: 50px;
  bottom: 50px;
}

.help-search-wrapper-okx {
  position: relative;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 50px;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  overflow: hidden;
}

.help-search-wrapper-okx:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
}

.help-search-wrapper-okx:focus-within {
  background: rgba(255, 255, 255, 0.12);
  border-color: var(--okx-primary);
  box-shadow: 0 0 0 3px rgba(247, 147, 26, 0.1);
}

.help-search-input-okx {
  width: 100%;
  height: 64px;
  padding: 0 60px 0 60px;
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 16px;
  font-weight: 400;
  outline: none;
  transition: all 0.3s ease;
}

.help-search-input-okx::placeholder {
  color: rgba(255, 255, 255, 0.5);
  font-weight: 400;
}

.help-search-icon-okx {
  position: absolute;
  left: 24px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.6);
  font-size: 20px;
  pointer-events: none;
  transition: color 0.3s ease;
}

.help-search-wrapper-okx:focus-within .help-search-icon-okx {
  color: var(--okx-primary);
}

.help-search-clear {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.5);
  font-size: 16px;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.help-search-clear:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
}

/* 卡片样式 */
.help-card {
  background: var(--okx-bg-secondary);
  border: 1px solid var(--okx-border);
  border-radius: 12px;
  padding: 1.5rem;
  transition: all 0.3s ease;
  cursor: pointer;
}

.help-card:hover {
  background: var(--okx-bg-tertiary);
  border-color: var(--okx-border-hover);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.help-card-icon {
  width: 48px;
  height: 48px;
  background: var(--okx-primary-light);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.help-card-icon i {
  color: var(--okx-primary);
  font-size: 20px;
}

.help-card-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--okx-text-primary);
  margin-bottom: 0.5rem;
  transition: color 0.3s ease;
}

.help-card:hover .help-card-title {
  color: var(--okx-primary);
}

.help-card-description {
  font-size: 0.875rem;
  color: var(--okx-text-muted);
  line-height: 1.5;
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
}

.help-btn-primary:hover {
  background: var(--okx-primary-hover);
  transform: translateY(-1px);
}

.help-btn-secondary {
  background: transparent;
  color: var(--okx-text-primary);
  border: 1px solid var(--okx-border);
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.help-btn-secondary:hover {
  border-color: var(--okx-border-hover);
  background: var(--okx-bg-tertiary);
}

.help-btn-link {
  background: none;
  border: none;
  color: var(--okx-primary);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.help-btn-link:hover {
  color: var(--okx-primary-hover);
}

/* 自助服务区域 - OKX风格 */
.self-service-section {
  width: 100%;
  padding: 0 2rem;
  margin-bottom: 5rem;
  top: 50px;
}

.self-service-container {
  max-width: 1200px;
  margin: 0 auto;
}

.self-service-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  width: 100%;
}

.self-service-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 1.25rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: all 0.3s ease;
  height: 64px;
  width: 100%;
}

.self-service-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-1px);
}

.self-service-title {
  font-size: 0.9rem;
  font-weight: 400;
  color: var(--okx-text-primary);
  line-height: 1.3;
  text-align: left;
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.self-service-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-left: 1rem;
}

.self-service-icon i {
  color: rgba(255, 255, 255, 0.6);
  font-size: 20px;
  transition: color 0.3s ease;
}

.self-service-card:hover .self-service-icon i {
  color: rgba(255, 255, 255, 0.8);
}

/* 热门问题和新手必读区域 - OKX风格 */
.questions-section {
  width: 100%;
  padding: 0 2rem;
  margin-bottom: 5rem;
}

.questions-container {
  max-width: 1200px;
  margin: 0 auto;
}

.questions-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
}

.questions-column {
  width: 100%;
}

.questions-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.questions-title {
  font-size: 1.875rem;
  font-weight: 700;
  color: var(--okx-text-primary);
  margin: 0;
}

.questions-more-btn {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.875rem;
  font-weight: 400;
  cursor: pointer;
  transition: color 0.3s ease;
  padding: 0;
}

.questions-more-btn:hover {
  color: rgba(255, 255, 255, 0.8);
}

.questions-list {
  width: 100%;
}

.question-item {
  padding: 1.5rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
}

.question-item:hover {
  background: rgba(255, 255, 255, 0.02);
  margin: 0 -1rem;
  padding: 1.5rem 1rem;
  border-radius: 8px;
}

.question-item-last {
  border-bottom: none;
}

.question-title {
  font-size: 1rem;
  font-weight: 400;
  color: var(--okx-text-primary);
  line-height: 1.5;
  margin: 0 0 0.75rem 0;
  transition: color 0.3s ease;
}

.question-item:hover .question-title {
  color: var(--okx-text-primary);
}

.question-meta {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.5);
}

.question-likes {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.question-likes i {
  font-size: 0.75rem;
}

/* 常见问题区域 - OKX风格 */
.faq-section {
  width: 100%;
  padding: 0 2rem;
  margin-bottom: 5rem;
}

.faq-container {
  max-width: 1200px;
  margin: 0 auto;
}

.faq-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.faq-title {
  font-size: 1.875rem;
  font-weight: 700;
  color: var(--okx-text-primary);
  margin: 0;
}

.faq-more-btn {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.875rem;
  font-weight: 400;
  cursor: pointer;
  transition: color 0.3s ease;
  padding: 0;
}

.faq-more-btn:hover {
  color: rgba(255, 255, 255, 0.8);
}

.faq-grid {
  column-count: 3;
  column-gap: 1rem;
  column-fill: balance;
}

.faq-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  height: fit-content;
  break-inside: avoid;
  page-break-inside: avoid;
  margin-bottom: 1rem;
  display: inline-block;
  width: 100%;
  box-sizing: border-box;
}

.faq-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.faq-card-header {
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.faq-card-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--okx-text-primary);
  margin: 0;
  line-height: 1.4;
}

.faq-card-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.faq-item {
  display: block;
  transition: all 0.3s ease;
}

.faq-item:hover {
  background: rgba(255, 255, 255, 0.05);
  margin: 0 -0.5rem;
  padding: 0.5rem;
  border-radius: 6px;
}

.faq-item-title {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--okx-text-primary);
  line-height: 1.4;
  margin-bottom: 0.25rem;
}

.faq-item-desc {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.4;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 公告区域 - OKX风格 */
.announcement-section {
  width: 100%;
  padding: 0 2rem;
  margin-bottom: 5rem;
}

.announcement-container {
  max-width: 1200px;
  margin: 0 auto;
}

.announcement-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.announcement-title {
  font-size: 1.875rem;
  font-weight: 700;
  color: var(--okx-text-primary);
  margin: 0;
}

.announcement-more-btn {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.875rem;
  font-weight: 400;
  cursor: pointer;
  transition: color 0.3s ease;
  padding: 0;
}

.announcement-more-btn:hover {
  color: rgba(255, 255, 255, 0.8);
}

.announcement-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.announcement-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.announcement-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.announcement-card-title {
  font-size: 0.875rem;
  font-weight: 400;
  color: var(--okx-text-primary);
  line-height: 1.4;
  margin: 0;
  text-align: left;
}

/* 产品文档区域 - OKX风格 */
.docs-section {
  width: 100%;
  padding: 0 2rem;
  margin-bottom: 5rem;
}

.docs-container {
  max-width: 1200px;
  margin: 0 auto;
}

.docs-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.docs-title {
  font-size: 1.875rem;
  font-weight: 700;
  color: var(--okx-text-primary);
  margin: 0;
}

.docs-more-btn {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.875rem;
  font-weight: 400;
  cursor: pointer;
  transition: color 0.3s ease;
  padding: 0;
}

.docs-more-btn:hover {
  color: rgba(255, 255, 255, 0.8);
}

.docs-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.docs-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.docs-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.docs-card-title {
  font-size: 0.875rem;
  font-weight: 400;
  color: var(--okx-text-primary);
  line-height: 1.4;
  margin: 0;
  text-align: left;
}

/* 还需更多帮助区域 - OKX风格 */
.more-help-section {
  width: 100%;
  padding: 0 2rem;
  margin-bottom: 5rem;
}

.more-help-container {
  max-width: 1200px;
  margin: 0 auto;
}

.more-help-title {
  font-size: 1.875rem;
  font-weight: 700;
  color: var(--okx-text-primary);
  margin: 0 0 2rem 0;
}

.more-help-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.more-help-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.more-help-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.more-help-card-header {
  margin-bottom: 1rem;
}

.more-help-card-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.6);
}

.more-help-card-icon i {
  font-size: 16px;
}

.more-help-card-content {
  text-align: left;
}

.more-help-card-title {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--okx-text-primary);
  line-height: 1.4;
  margin: 0 0 0.75rem 0;
}

.more-help-card-description {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.5;
  margin: 0;
}

/* 反馈区域 - OKX风格 */
.feedback-section {
  width: 100%;
  padding: 4rem 2rem;
  text-align: center;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin-top: 2rem;
}

.feedback-container {
  max-width: 1200px;
  margin: 0 auto;
}

.feedback-title {
  font-size: 1.125rem;
  font-weight: 400;
  color: var(--okx-text-primary);
  margin: 0 0 2rem 0;
}

.feedback-buttons {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.feedback-btn {
  padding: 0.75rem 2rem;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: transparent;
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 80px;
}

.feedback-btn:hover {
  border-color: rgba(255, 255, 255, 0.4);
  color: var(--okx-text-primary);
}

.feedback-btn-yes:hover {
  background: rgba(34, 197, 94, 0.1);
  border-color: rgba(34, 197, 94, 0.3);
}

.feedback-btn-no:hover {
  background: rgba(239, 68, 68, 0.1);
  border-color: rgba(239, 68, 68, 0.3);
}

/* 页脚 - OKX风格 */
.help-footer {
  background: #0a0a0a;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 3rem 0 2rem;
  margin-top: 2rem;
}

.help-footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.help-footer-copyright {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.help-footer-copyright p {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

.help-footer-locale {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
}

.help-footer-locale:hover {
  color: rgba(255, 255, 255, 0.8);
}

.help-footer-links {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 2rem;
  margin-bottom: 2rem;
}

.help-footer-column {
  display: flex;
  flex-direction: column;
}

.help-footer-column-title {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--okx-text-primary);
  margin: 0 0 1rem 0;
}

.help-footer-column-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.help-footer-column-list li {
  margin-bottom: 0.75rem;
}

.help-footer-column-list a {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  transition: color 0.3s ease;
  line-height: 1.4;
}

.help-footer-column-list a:hover {
  color: rgba(255, 255, 255, 0.8);
}

.help-footer-cta {
  grid-column: span 2;
}

.help-footer-cta-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.help-footer-trade-btn {
  background: var(--okx-primary);
  color: #000;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  align-self: flex-start;
}

.help-footer-trade-btn:hover {
  background: #e6891a;
}

.help-footer-qr {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
}

.help-footer-qr-code {
  width: 80px;
  height: 80px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qr-placeholder {
  width: 60px;
  height: 60px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}

.help-footer-qr-text {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

/* 网格布局 */
.help-grid {
  display: grid;
  gap: 1.5rem;
}

.help-grid-1 { grid-template-columns: 1fr; }
.help-grid-2 { grid-template-columns: repeat(2, 1fr); }
.help-grid-3 { grid-template-columns: repeat(3, 1fr); }
.help-grid-4 { grid-template-columns: repeat(4, 1fr); }

/* 状态指示器 */
.help-status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 8px;
}

.help-status-dot.active {
  background: #00d4aa;
}

/* 文本截断 */
.help-text-truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.help-text-truncate-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 动画效果 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.help-fade-in {
  animation: fadeInUp 0.6s ease-out;
}

.help-fade-in-delay-1 { animation-delay: 0.1s; }
.help-fade-in-delay-2 { animation-delay: 0.2s; }
.help-fade-in-delay-3 { animation-delay: 0.3s; }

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

/* 响应式设计 */
@media (max-width: 1200px) {
  .help-grid-4 { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 1200px) {
  .self-service-section {
    padding: 0 1.5rem;
  }

  .questions-section {
    padding: 0 1.5rem;
  }

  .questions-grid {
    gap: 3rem;
  }

  .faq-section {
    padding: 0 1.5rem;
  }

  .faq-grid {
    column-gap: 1rem;
  }

  .announcement-section {
    padding: 0 1.5rem;
  }

  .announcement-grid {
    gap: 1rem;
  }

  .docs-section {
    padding: 0 1.5rem;
  }

  .docs-grid {
    gap: 1rem;
  }

  .more-help-section {
    padding: 0 1.5rem;
  }

  .more-help-grid {
    gap: 1rem;
  }

  .feedback-section {
    padding: 3rem 1.5rem;
  }

  .help-footer-container {
    padding: 0 1.5rem;
  }

  .help-footer-links {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
  }

  .help-footer-cta {
    grid-column: span 1;
  }
}

@media (max-width: 1024px) {
  .self-service-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .self-service-section {
    padding: 0 1rem;
  }

  .questions-section {
    padding: 0 1rem;
  }

  .questions-grid {
    gap: 2rem;
  }

  .faq-section {
    padding: 0 1rem;
  }

  .faq-grid {
    column-count: 2;
    column-gap: 1rem;
  }

  .announcement-section {
    padding: 0 1rem;
  }

  .announcement-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  .docs-section {
    padding: 0 1rem;
  }

  .docs-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  .more-help-section {
    padding: 0 1rem;
  }

  .more-help-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  .feedback-section {
    padding: 2.5rem 1rem;
  }

  .help-footer-container {
    padding: 0 1rem;
  }

  .help-footer-links {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }

  .help-footer-cta {
    grid-column: span 2;
  }
}

@media (max-width: 768px) {
  .help-center {
    padding: 0 1rem;
  }

  .help-hero-title {
    font-size: 2.5rem;
  }

  .help-center h2 {
    font-size: 1.5rem;
  }

  .help-grid-2,
  .help-grid-3,
  .help-grid-4 {
    grid-template-columns: 1fr;
  }

  .self-service-section {
    padding: 0 1rem;
    margin-bottom: 3rem;
  }

  .questions-section {
    padding: 0 1rem;
    margin-bottom: 3rem;
  }

  .questions-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .questions-title {
    font-size: 1.5rem;
  }

  .question-item {
    padding: 1.25rem 0;
  }

  .question-item:hover {
    margin: 0 -0.75rem;
    padding: 1.25rem 0.75rem;
  }

  .faq-section {
    padding: 0 1rem;
    margin-bottom: 3rem;
  }

  .faq-grid {
    column-count: 1;
    column-gap: 1rem;
  }

  .faq-title {
    font-size: 1.5rem;
  }

  .faq-card {
    padding: 1.25rem;
  }

  .faq-card-title {
    font-size: 1rem;
  }

  .faq-item-title {
    font-size: 0.8rem;
  }

  .faq-item-desc {
    font-size: 0.7rem;
  }

  .announcement-section {
    padding: 0 1rem;
    margin-bottom: 3rem;
  }

  .announcement-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .announcement-title {
    font-size: 1.5rem;
  }

  .docs-section {
    padding: 0 1rem;
    margin-bottom: 3rem;
  }

  .docs-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .docs-title {
    font-size: 1.5rem;
  }

  .more-help-section {
    padding: 0 1rem;
    margin-bottom: 3rem;
  }

  .more-help-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .more-help-title {
    font-size: 1.5rem;
  }

  .more-help-card-content {
    text-align: left;
  }

  .feedback-section {
    padding: 2rem 1rem;
  }

  .feedback-buttons {
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
  }

  .feedback-btn {
    width: 100%;
    max-width: 200px;
  }

  .help-footer {
    padding: 2rem 0 1.5rem;
  }

  .help-footer-container {
    padding: 0 1rem;
  }

  .help-footer-copyright {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 2rem;
  }

  .help-footer-links {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .help-footer-cta {
    grid-column: span 1;
  }

  .help-footer-cta-content {
    align-items: center;
    text-align: center;
  }

  .help-footer-trade-btn {
    align-self: center;
  }

  .help-footer-qr {
    align-items: center;
  }

  .self-service-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }

  .self-service-card {
    padding: 1rem 1.25rem;
    height: 56px;
  }

  .self-service-title {
    font-size: 0.8rem;
  }

  .self-service-icon {
    width: 20px;
    height: 20px;
    margin-left: 0.75rem;
  }

  .self-service-icon i {
    font-size: 18px;
  }

  .help-search-container-okx {
    max-width: 90%;
    margin: 0 auto;
  }

  .help-search-input-okx {
    height: 56px;
    font-size: 14px;
    padding: 0 50px 0 50px;
  }

  .help-search-icon-okx {
    left: 20px;
    font-size: 18px;
  }

  .help-search-clear {
    right: 16px;
    font-size: 14px;
  }
}

@media (max-width: 480px) {
  .help-hero-title {
    font-size: 2rem;
    line-height: 1.2;
  }

  .help-search-input-okx {
    height: 52px;
    padding: 0 45px 0 45px;
  }

  .help-search-icon-okx {
    left: 16px;
    font-size: 16px;
  }
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: var(--okx-bg-secondary);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb {
  background: var(--okx-border);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--okx-border-hover);
}
</style>
