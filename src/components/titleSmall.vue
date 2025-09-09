<template>
  <div class="header-back bg-black py-13 px-33">
    <div class="left-part">
      <img src="/images/logo.png" alt="" class="h-33" />
      <div class="menu">
        <el-menu
          :default-active="activeMenu"
          mode="horizontal"
          background-color="#000000"
          text-color="#bfcbd9"
          active-text-color="#409EFF"
        >
          <!-- Loop through menu items -->
          <template v-for="(item, index) in list">
            <!-- If item has subItems, render as el-submenu -->
            <el-submenu
              v-if="item.subItems"
              :key="index"
              :index="index.toString()"
            >
              <template #title>
                <span>{{ item.title }}</span>
              </template>

              <!-- Loop through subItems -->
              <template v-for="(subItem, subIndex) in item.subItems">
                <!-- If subItem has nested subItems, render another el-submenu -->
                <el-submenu
                  v-if="subItem.subItems"
                  :key="`${index}-${subIndex}`"
                  :index="`${index}-${subIndex}`"
                >
                  <template #title>
                    <span>{{ subItem.subTitle }}</span>
                  </template>

                  <!-- Nested submenu items -->
                  <el-menu-item
                    v-for="(nestedItem, nestedIndex) in subItem.subItems"
                    :key="`${index}-${subIndex}-${nestedIndex}`"
                    :index="nestedItem.path"
                    :data-icon="nestedItem.icon"
                    @click="goRouter(nestedItem.path)"
                  >
                    {{ nestedItem.subTitle }}
                  </el-menu-item>
                </el-submenu>

                <!-- If no nested subItems, render as el-menu-item -->
                <el-menu-item
                  v-else
                  :key="`${index}-${subIndex}-no-nested`"
                  :index="subItem.path"
                  :data-icon="subItem.icon"
                  @click="goRouter(subItem.path)"
                >
                  <div v-if="subItem.description" class="menu-item-content">
                    <div class="menu-item-title">{{ subItem.subTitle }}</div>
                    <div class="menu-item-description">{{ subItem.description }}</div>
                  </div>
                  <span v-else>{{ subItem.subTitle }}</span>
                </el-menu-item>
              </template>
            </el-submenu>

            <!-- If no subItems, render as el-menu-item -->
            <el-menu-item
              v-else
              :key="`no-subItems-${index}`"
              :index="item.path || index.toString()"
              @click="goRouter(item.path)"
            >
              <span>{{ item.title }}</span>
            </el-menu-item>
          </template>
        </el-menu>
      </div>
    </div>
    <div class="right-part">
      <!-- 搜索框容器 -->
      <div class="search-container" @click="toggleSearchDropdown">
        <div class="search-input-wrapper">
          <i class="el-icon-search search-icon"></i>
          <input
            type="text"
            class="search-input"
            placeholder="搜索币对"
            v-model="searchQuery"
            @input="handleSearchInput"
            @focus="showSearchDropdown = true"
          />
        </div>

        <!-- 搜索下拉菜单 -->
        <div v-show="showSearchDropdown" class="search-dropdown">
          <div class="search-dropdown-header">
            <h4 class="hot-search-title">热门搜索</h4>
          </div>
          <div class="search-dropdown-content">
            <div
              v-for="(item, index) in filteredHotSearches"
              :key="index"
              class="search-item"
              @click="selectSearchItem(item)"
            >
              <div class="search-item-left">
                <span class="search-rank">{{ index + 1 }}</span>
                <div class="coin-icon">
                  <img :src="item.icon" :alt="item.symbol" />
                </div>
                <div class="coin-info">
                  <span class="coin-symbol">{{ item.symbol }}</span>
                  <span class="trend-icon" :class="item.trend">{{ item.trendIcon }}</span>
                </div>
              </div>
              <div class="search-item-right">
                <div class="price">{{ item.price }}</div>
                <div class="change" :class="item.changeClass">{{ item.change }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="asset-menu-wrapper"
        @mouseenter="showAssetMenu"
        @mouseleave="hideAssetMenu"
        style="position: relative; display: inline-block"
      >
        <div class="menu-item text-white asset-menu-trigger">
          <span>{{ $t("message.menu.assetManagement") }}</span>
          <i class="el-icon-arrow-down"></i>
        </div>
        <div
          v-if="assetMenuVisible"
          class="asset-submenu"
          style="position: absolute; left: 0; top: 100%"
          @mouseenter="showAssetMenu"
          @mouseleave="hideAssetMenu"
        >
          <div
            v-for="(item, idx) in assetMenu"
            :key="idx"
            class="asset-submenu-item"
            @click="goRouter(item.path)"
          >
            <span>{{ item.label }}</span>
          </div>
        </div>
      </div>
      <div
        class="user-menu-wrapper"
        @mouseenter="showUserMenu"
        @mouseleave="hideUserMenu"
        style="position: relative; display: inline-block"
      >
        <div class="user-icon">
          <img src="/images/icons/user.svg" width="24px" height="24px" />
        </div>
        <div
          v-if="userMenuVisible"
          class="user-popup-menu"
          style="position: absolute; left: 0; top: 100%"
          @mouseenter="showUserMenu"
          @mouseleave="hideUserMenu"
        >
          <div
            v-for="(item, idx) in userMenu"
            :key="idx"
            class="user-popup-menu-item"
            @click="goRouter(item.path)"
          >
            <span>{{ item.label }}</span>
          </div>
        </div>
      </div>
      <div class="right-menu-icon download-container" @mouseenter="showDownloadMenuHandler" @mouseleave="hideDownloadMenu">
        <img src="/images/icons/download.svg" width="24px" height="24px" />

        <!-- 下载弹出面板 -->
        <div v-show="showDownloadMenu" class="download-menu-panel" @mouseenter="showDownloadMenuHandler" @mouseleave="hideDownloadMenu">
          <div class="download-content">
            <h3 class="download-title">扫码下载 App</h3>

            <!-- 二维码区域 -->
            <div class="qr-code-container">
              <div class="qr-code-placeholder">
                <!-- 这里可以放置真实的二维码图片 -->
                <div class="qr-pattern"></div>
              </div>
            </div>

            <!-- 更多客户端按钮 -->
            <button class="more-clients-btn" @click="goMoreClients">
              更多客户端
            </button>

            <!-- 邮箱下载提示 -->
            <div class="email-download-tip">
              <p class="tip-text">或发送下载链接至</p>
              <p class="email-link">download@okx.com</p>
              <p class="tip-subtext">自动获取下载链接</p>
            </div>
          </div>
        </div>
      </div>
      <div class="right-menu-icon notification-container" @mouseenter="showNotificationsHandler" @mouseleave="hideNotifications">
        <img src="/images/icons/alarm.svg" width="24px" height="24px" />

        <!-- 通知弹出面板 -->
        <div v-show="showNotifications" class="notification-panel" @mouseenter="showNotificationsHandler" @mouseleave="hideNotifications">
          <div class="notification-list">
            <div
              v-for="(notification, index) in notifications"
              :key="index"
              class="notification-item"
              @click="handleNotificationClick(notification)"
            >
              <div class="notification-title">{{ notification.title }}</div>
              <div class="notification-time">{{ notification.time }}</div>
            </div>
          </div>
          <div class="notification-footer">
            <a href="/announcements" class="view-more-link">查看更多</a>
          </div>
        </div>
      </div>
      <div class="right-menu-icon help-container" @mouseenter="showHelpMenuHandler" @mouseleave="hideHelpMenu">
        <img src="/images/icons/help.svg" width="24px" height="24px" />

        <!-- 帮助弹出菜单 -->
        <div v-show="showHelpMenu" class="help-menu-panel" @mouseenter="showHelpMenuHandler" @mouseleave="hideHelpMenu">
          <div class="help-menu-list">
            <div
              class="help-menu-item"
              @click="goHelpCenter"
            >
              帮助中心
            </div>
            <div
              class="help-menu-item"
              @click="goWorkOrder"
            >
              我的客服工单
            </div>
            <div
              class="help-menu-item"
              @click="joinCommunity"
            >
              加入欧易社群
            </div>
          </div>
        </div>
      </div>
      <div class="right-menu-icon" @click="showLangPup">
        <img src="/images/icons/language.svg" width="24px" height="24px" />
      </div>
    </div>
  </div>
</template>
<script>
import { mapState, mapGetters } from "vuex";
import Axios from "@/api/login/login";
export default {
  data() {
    return {
      host_url: "", //域名,
      isShow: false,
      isshowList: false,
      changeRouteTitleColor: false,
      activeMenu: "1",
      sptoken: "",
      username: "",
      activeIndex: "1",
      activeIndex2: "1",
      assetMenuVisible: false,
      userMenuVisible: false,
      showNotifications: false,
      showHelpMenu: false,
      showDownloadMenu: false,
      showSearchDropdown: false,
      searchQuery: "",
      // 添加延迟隐藏的定时器
      assetMenuTimer: null,
      userMenuTimer: null,
      notificationsTimer: null,
      helpMenuTimer: null,
      downloadMenuTimer: null,
      notifications: [
        {
          title: "欧易关于 OKB 永续合约正式上线的公告",
          time: "2025/09/03 18:00:00",
          id: "okb-perpetual-announcement"
        },
        {
          title: "欧易关于上线 USD$ 交易币对的公告",
          time: "2025/09/03 16:00:00",
          id: "usd-trading-pairs-announcement"
        },
        {
          title: "欧易关于上线 USD1 (World Liberty Financial USD) 现货交易的公告",
          time: "2025/09/02 16:00:00",
          id: "usd1-spot-trading-announcement"
        },
        {
          title: "欧易关于 LINEA (Linea) 盒币永续合约正式上线的公告",
          time: "2025/09/01 20:15:00",
          id: "linea-perpetual-announcement"
        },
        {
          title: "欧易关于 WBTC、JST、BTT、ERN、GLMR、MOVR 现货下线的公告",
          time: "2025/09/01 16:00:00",
          id: "spot-delisting-announcement"
        }
      ],
      hotSearches: [
        {
          symbol: "DORA/USDT",
          icon: "/images/coins/dora.png",
          price: "0.02058",
          change: "+0.64%",
          changeClass: "positive",
          trend: "up",
          trendIcon: "🔥"
        },
        {
          symbol: "MENGO/USDT",
          icon: "/images/coins/mengo.png",
          price: "0.13099",
          change: "+0.29%",
          changeClass: "positive",
          trend: "up",
          trendIcon: "🔥"
        },
        {
          symbol: "NMR/USDT",
          icon: "/images/coins/nmr.png",
          price: "17.108",
          change: "+33.24%",
          changeClass: "positive",
          trend: "up",
          trendIcon: "🔥"
        },
        {
          symbol: "BADGER/USDT",
          icon: "/images/coins/badger.png",
          price: "0.9115",
          change: "-0.35%",
          changeClass: "negative",
          trend: "down",
          trendIcon: "🔥"
        },
        {
          symbol: "DAO/USDT",
          icon: "/images/coins/dao.png",
          price: "0.1153",
          change: "-0.43%",
          changeClass: "negative",
          trend: "down",
          trendIcon: "💧"
        },
        {
          symbol: "GODS/USDT",
          icon: "/images/coins/gods.png",
          price: "0.11471",
          change: "-0.66%",
          changeClass: "negative",
          trend: "down",
          trendIcon: "⚡"
        },
        {
          symbol: "JST/USDT",
          icon: "/images/coins/jst.png",
          price: "0.03425",
          change: "+0.53%",
          changeClass: "positive",
          trend: "up",
          trendIcon: "🔥"
        },
        {
          symbol: "ELF/USDT",
          icon: "/images/coins/elf.png",
          price: "0.1897",
          change: "-0.11%",
          changeClass: "negative",
          trend: "down",
          trendIcon: "❄️"
        }
      ]
    };
  },
  computed: {
    ...mapState({
      token: (state) => state.token,
      exchangeRateData: (state) => state.exchangeRateData,
    }),
    exitsToken() {
      return this.$store.getters.existToken;
    },
    langs() {
      return this.$store.state.lang;
    },
    rate() {
      return this.$store.state.rate;
    },
    filteredHotSearches() {
      if (!this.searchQuery) {
        return this.hotSearches;
      }
      return this.hotSearches.filter(item =>
        item.symbol.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    },
    list() {
      return [
        {
          title: this.$t("message.menu.buyCoins"),
          isSubshow: false,
        },
        {
          title: this.$t("message.menu.discover"),
          isSubshow: false,
          subItems: [
            {
              path: "/discover/market",
              subTitle: this.$t("message.menu.market"),
              imgUrl: require("../assets/newImages/icon-image/order-menu/contract-history.png"),
            },
            {
              path: "/discover/opportunity",
              subTitle: this.$t("message.menu.opportunity"),
              imgUrl: require("../assets/newImages/icon-image/order-menu/financial-history.png"),
              subItems: [
                {
                  path: "/discover/opportunity",
                  subTitle: this.$t("message.menu.overview"),
                },
                {
                  path: "/discover/marketAnomaly",
                  subTitle: this.$t("message.menu.marketAnomaly"),
                },
              ],
            },
            {
              path: "/discover/tradingSquare",
              subTitle: this.$t("message.menu.tradingSquare"),
              imgUrl: require("../assets/newImages/icon-image/order-menu/account-change.png"),
            },
          ],
        },
        {
          title: this.$t("message.menu.trade"),
          isSubshow: false,
        },
        {
          title: this.$t("message.menu.financial"),
          isSubshow: false,
        },
        {
          title: this.$t("message.menu.publicChain"),
          isSubshow: false,
          subItems: [
            {
              path: "/publicchain/mainnet/home",
              subTitle: this.$t("message.menu.mainnet"),
              subItems: [
                {
                  path: "/publicchain/mainnet/blockchain/tran",
                  subTitle: this.$t("message.menu.blockchain"),
                },
                {
                  path: "/publicchain/mainnet/token/erc20",
                  subTitle: this.$t("message.menu.token"),
                },
                {
                  path: "/publicchain/mainnet/developer/verification",
                  subTitle: this.$t("message.menu.developer"),
                },
                {
                  path: "/publicchain/mainnet/eco/defi",
                  subTitle: this.$t("message.menu.eco"),
                },
                {
                  path: "/publicchain/mainnet/more/authorization",
                  subTitle: this.$t("message.menu.more"),
                },
              ],
            },
            {
              path: "/publicchain/xlayer/home",
              subTitle: this.$t("message.menu.xlayer"),
              subItems: [
                {
                  path: "/publicchain/xlayer/home",
                  subTitle: this.$t("message.menu.xlayer"),
                },
                {
                  path: "/publicchain/xlayer/ecosystem",
                  subTitle: this.$t("message.menu.ecosystem"),
                },
                {
                  path: "/publicchain/xlayer/faucet",
                  subTitle: this.$t("message.menu.faucet"),
                },
                {
                  path: "/publicchain/xlayer/oracle",
                  subTitle: this.$t("message.menu.oracle"),
                },
                {
                  path: "/publicchain/xlayer/bridge",
                  subTitle: this.$t("message.menu.bridge"),
                },
                {
                  path: "/publicchain/xlayer/oktc",
                  subTitle: this.$t("message.menu.oktc"),
                }
              ],
            }
          ],
        },
        {
          title: this.$t("message.menu.institutionalClient"),
          isSubshow: false,
          subItems: [
            {
              path: "/institutional/homepage",
              subTitle: "机构首页",
              description: "为机构客户提供强劲、最完整的数字货币交易解决方案",
              icon: "institutional-home",
            },
            {
              path: "/institutional/liquidity",
              subTitle: "流动性市场",
              description: "支持场外交易，为专业交易员和机构用户提供流动性",
              icon: "liquidity",
            },
            {
              path: "/institutional/api",
              subTitle: "API",
              description: "超低延迟的 API 无缝连接您的数据和操作",
              icon: "api",
            },
            {
              path: "/institutional/brokerage",
              subTitle: "经纪商项目",
              description: "享受世界一流的市场深度，获得高额的佣金回赠",
              icon: "brokerage",
            },
            {
              path: "/institutional/custody",
              subTitle: "资管子账户",
              description: "统一管理子账户，让交易变得更轻松、更安全、更实惠",
              icon: "custody",
            },
            {
              path: "/institutional/data",
              subTitle: "历史行情数据",
              description: "K线图、交易汇总、订单簿数据等信息尽在掌握",
              icon: "data",
            },
            {
              path: "/institutional/research",
              subTitle: "机构交易资讯",
              description: "洞察最前沿的机构交易研究、新闻及更多",
              icon: "research",
            },
          ],
        },
        {
          title: this.$t("message.menu.newbieAcademy"),
          path: "/learn",
          isSubshow: false,
        },
        {
          title: this.$t("message.menu.more"),
          isSubshow: false,
          subItems: [
            {
              subTitle: "产品",
              subItems: [
                {
                  path: "/xbtc",
                  subTitle: "xBTC",
                },
                {
                  path: "/security",
                  subTitle: "资金安全",
                },
                {
                  path: "/status",
                  subTitle: "Status",
                },
                {
                  path: "/proof-of-reserves",
                  subTitle: "储备金证明",
                },
                {
                  path: "/okx-protect",
                  subTitle: "欧易 Protect",
                },
                {
                  path: "/web3",
                  subTitle: "Web3",
                },
              ],
            },
            {
              subTitle: "其他",
              subItems: [
                {
                  path: "/activity-center",
                  subTitle: "活动中心",
                },
                {
                  path: "/rewards",
                  subTitle: "我的奖励",
                },
                {
                  path: "/invite-friends",
                  subTitle: "邀请好友",
                },
                {
                  path: "/vip",
                  subTitle: "VIP 用户",
                },
                {
                  path: "/affiliate",
                  subTitle: "节点计划",
                },
                {
                  path: "/okx-ventures",
                  subTitle: "OKX Ventures",
                },
                {
                  path: "/tradingview",
                  subTitle: "使用 TradingView 交易",
                },
                {
                  path: "/listing",
                  subTitle: "上币申请",
                },
              ],
            },
          ],
        },
      ];
    },
    assetMenu() {
      return [
        { label: this.$t("message.menu.myAssets"), path: "/asset" },
        { label: this.$t("message.menu.deposit"), path: "/recharge" },
        { label: this.$t("message.menu.withdraw"), path: "/withdraw" },
        { label: this.$t("message.menu.transfer"), path: "/transfer" },
        {
          label: this.$t("message.menu.analysis"),
          path: "/asset?tab=analysis",
        },
        {
          label: this.$t("message.menu.orderCenter"),
          path: "/asset?tab=order",
        },
        {
          label: this.$t("message.menu.myTradingFees"),
          path: "/asset?tab=fees",
        },
        {
          label: this.$t("message.menu.porReports"),
          path: "/asset?tab=report",
        },
      ];
    },
    userMenu() {
      return [
        { label: this.$t("message.menu.overview"), path: "/account/overview" },
        { label: this.$t("message.menu.profile"), path: "/account/profile" },
        {
          label: this.$t("message.menu.security"),
          path: "/account/securityCenter",
        },
        { label: this.$t("message.menu.verification"), path: "/account/kyc" },
        // { label: this.$t('message.menu.countryRegion'), path: '/user/country' },
        {
          label: this.$t("message.menu.preferences"),
          path: "/account/preference",
        },
        {
          label: this.$t("message.menu.subAccounts"),
          path: "/account/subaccount",
        },
        { label: this.$t("message.menu.api"), path: "/account/api" },
        {
          label: this.$t("message.menu.thirdPartyAuth"),
          path: "/account/thirdparty",
        },
      ];
    },
  },
  created() {
    this.host_url = window.location.hostname;
    this.sptoken = localStorage.getItem("spToken");
    this.username = localStorage.getItem("username");
  },
  mounted() {
    // 添加点击外部关闭搜索下拉菜单的事件监听
    document.addEventListener('click', this.handleClickOutside);
  },
  beforeDestroy() {
    // 移除事件监听
    document.removeEventListener('click', this.handleClickOutside);
    // 清理所有定时器
    if (this.assetMenuTimer) {
      clearTimeout(this.assetMenuTimer);
    }
    if (this.userMenuTimer) {
      clearTimeout(this.userMenuTimer);
    }
    if (this.notificationsTimer) {
      clearTimeout(this.notificationsTimer);
    }
    if (this.helpMenuTimer) {
      clearTimeout(this.helpMenuTimer);
    }
    if (this.downloadMenuTimer) {
      clearTimeout(this.downloadMenuTimer);
    }
  },
  methods: {
    handleSelect(key, keyPath) {
      console.log(key, keyPath);
    },
    goRouter(parmas) {
      if (parmas != "/loginOut") {
        this.$router.push(parmas);
      } else {
        Axios.loginOut().then((res) => {
          if (res.code == "0") {
            localStorage.removeItem("spToken");
            localStorage.removeItem("vuex");
            localStorage.removeItem("username");
            this.$router.push("/login");
            window.location.reload();
          }
        });
      }
    },
    changeLangMoney(type) {
      this.$refs.lang_money_pup.isShowClick(type);
    },
    mouseOver(item) {
      item.isSubshow = true;
    },
    mouseLeave(item) {
      item.isSubshow = false;
    },
    goApp() {
      if (localStorage.getItem("localLan") == "en") {
        window.location.href = "https://" + this.host_url + "/app.html";
      } else if (localStorage.getItem("localLan") == "cht") {
        window.location.href = "https://" + this.host_url + "/app-ft.html";
      } else if (localStorage.getItem("localLan") == "zh-CN") {
        window.location.href = "https://" + this.host_url + "/app-cn.html";
      }
    },
    showLangPup() {
      if (window.showLangPup) window.showLangPup();
    },
    goHelpCenter() {
      this.$router.push("/helpCenter");
      this.showHelpMenu = false;
    },
    handleNotificationClick(notification) {
      // 处理通知点击事件
      console.log('点击通知:', notification);
      // 可以跳转到具体的公告页面
      this.$router.push(`/announcement/${notification.id}`);
      this.showNotifications = false;
    },
    goWorkOrder() {
      // 跳转到客服工单页面
      this.$router.push("/my/workOrder");
      this.showHelpMenu = false;
    },
    joinCommunity() {
      // 跳转到社群页面或打开外部链接
      window.open("https://t.me/OKXOfficial_English", "_blank");
      this.showHelpMenu = false;
    },
    goMoreClients() {
      // 跳转到更多客户端页面
      this.$router.push("/download");
      this.showDownloadMenu = false;
    },
    toggleSearchDropdown() {
      this.showSearchDropdown = !this.showSearchDropdown;
    },
    handleSearchInput() {
      // 输入时自动显示下拉菜单
      this.showSearchDropdown = true;
    },
    selectSearchItem(item) {
      // 选择搜索项
      this.searchQuery = item.symbol;
      this.showSearchDropdown = false;
      // 跳转到交易页面
      this.$router.push(`/trade/${item.symbol.toLowerCase().replace('/', '-')}`);
    },
    handleClickOutside(event) {
      // 检查点击是否在搜索容器外部
      const searchContainer = this.$el.querySelector('.search-container');
      if (searchContainer && !searchContainer.contains(event.target)) {
        this.showSearchDropdown = false;
      }
    },
    // 资产菜单显示/隐藏方法
    showAssetMenu() {
      if (this.assetMenuTimer) {
        clearTimeout(this.assetMenuTimer);
        this.assetMenuTimer = null;
      }
      this.assetMenuVisible = true;
    },
    hideAssetMenu() {
      this.assetMenuTimer = setTimeout(() => {
        this.assetMenuVisible = false;
      }, 300); // 延迟300ms隐藏
    },
    // 用户菜单显示/隐藏方法
    showUserMenu() {
      if (this.userMenuTimer) {
        clearTimeout(this.userMenuTimer);
        this.userMenuTimer = null;
      }
      this.userMenuVisible = true;
    },
    hideUserMenu() {
      this.userMenuTimer = setTimeout(() => {
        this.userMenuVisible = false;
      }, 300); // 延迟300ms隐藏
    },
    // 通知菜单显示/隐藏方法
    showNotificationsHandler() {
      if (this.notificationsTimer) {
        clearTimeout(this.notificationsTimer);
        this.notificationsTimer = null;
      }
      this.showNotifications = true;
    },
    hideNotifications() {
      this.notificationsTimer = setTimeout(() => {
        this.showNotifications = false;
      }, 300); // 延迟300ms隐藏
    },
    // 帮助菜单显示/隐藏方法
    showHelpMenuHandler() {
      if (this.helpMenuTimer) {
        clearTimeout(this.helpMenuTimer);
        this.helpMenuTimer = null;
      }
      this.showHelpMenu = true;
    },
    hideHelpMenu() {
      this.helpMenuTimer = setTimeout(() => {
        this.showHelpMenu = false;
      }, 300); // 延迟300ms隐藏
    },
    // 下载菜单显示/隐藏方法
    showDownloadMenuHandler() {
      if (this.downloadMenuTimer) {
        clearTimeout(this.downloadMenuTimer);
        this.downloadMenuTimer = null;
      }
      this.showDownloadMenu = true;
    },
    hideDownloadMenu() {
      this.downloadMenuTimer = setTimeout(() => {
        this.showDownloadMenu = false;
      }, 300); // 延迟300ms隐藏
    },
  },
};
</script>
<style scoped>
/* 局部样式 */
.header-back {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 100vw;
  overflow: visible;
  box-sizing: border-box;
}
.left-part {
  display: flex;
  align-items: center;
  gap: 24px;
  flex: 1;
  min-width: 0;
}

.text-white {
  color: white;
}
.menu {
  display: flex;
  align-items: center;
  gap: 20px;
}
.bg-black {
  background-color: #000;
}
.px-33 {
  padding-left: 16px;
  padding-right: 48px;
}

.gap-3 {
  display: flex;
  gap: 3px;
  align-items: center;
}

.right-part {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  padding-right: 32px;
  margin-right: 16px;
}

.text-30 {
  font-size: 30px;
}
.user-icon {
  padding: 0 4px;
  display: flex;
  align-items: center;
  cursor: pointer;
}

.menu-item {
  font-size: 13px;
  white-space: nowrap;
  padding: 0 8px;
}

.right-menu-icon {
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 2px;
}

/* 通知容器 */
.notification-container {
  position: relative;
  cursor: pointer;
}

/* 通知面板 */
.notification-panel {
  position: absolute;
  top: 100%;
  right: 0;
  width: 400px;
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 9999;
  margin-top: 8px;
  overflow: hidden;
}

.notification-panel::before {
  content: '';
  position: absolute;
  top: -8px;
  right: 15px;
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-bottom: 8px solid #ffffff;
}

/* 通知列表 */
.notification-list {
  max-height: 400px;
  overflow-y: auto;
}

/* 通知项 */
.notification-item {
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.notification-item:hover {
  background-color: #f8f9fa;
}

.notification-item:last-child {
  border-bottom: none;
}

/* 通知标题 */
.notification-title {
  font-size: 14px;
  font-weight: 400;
  color: #333333;
  line-height: 1.4;
  margin-bottom: 8px;
}

/* 通知时间 */
.notification-time {
  font-size: 12px;
  color: #999999;
  line-height: 1.2;
}

/* 通知底部 */
.notification-footer {
  padding: 12px 20px;
  background-color: #f8f9fa;
  border-top: 1px solid #f0f0f0;
  text-align: center;
}

.view-more-link {
  font-size: 14px;
  color: #1890ff;
  text-decoration: none;
  font-weight: 400;
}

.view-more-link:hover {
  color: #40a9ff;
  text-decoration: underline;
}

/* 滚动条样式 */
.notification-list::-webkit-scrollbar {
  width: 4px;
}

.notification-list::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 2px;
}

.notification-list::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 2px;
}

.notification-list::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

/* 帮助菜单容器 */
.help-container {
  position: relative;
  cursor: pointer;
}

/* 帮助菜单面板 */
.help-menu-panel {
  position: absolute;
  top: 100%;
  right: 0;
  width: 180px;
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 9999;
  margin-top: 8px;
  overflow: hidden;
}

.help-menu-panel::before {
  content: '';
  position: absolute;
  top: -8px;
  right: 15px;
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-bottom: 8px solid #ffffff;
}

/* 帮助菜单列表 */
.help-menu-list {
  padding: 8px 0;
}

/* 帮助菜单项 */
.help-menu-item {
  padding: 12px 20px;
  font-size: 14px;
  color: #333333;
  cursor: pointer;
  transition: background-color 0.2s ease;
  border-bottom: none;
}

.help-menu-item:hover {
  background-color: #f8f9fa;
}

.help-menu-item:last-child {
  border-bottom: none;
}

/* 下载菜单容器 */
.download-container {
  position: relative;
  cursor: pointer;
}

/* 下载菜单面板 */
.download-menu-panel {
  position: absolute;
  top: 100%;
  right: 0;
  width: 280px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 9999;
  margin-top: 8px;
  overflow: hidden;
}

.download-menu-panel::before {
  content: '';
  position: absolute;
  top: -8px;
  right: 15px;
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-bottom: 8px solid #ffffff;
}

/* 下载内容 */
.download-content {
  padding: 24px 20px;
  text-align: center;
}

/* 下载标题 */
.download-title {
  font-size: 16px;
  font-weight: 500;
  color: #333333;
  margin: 0 0 20px 0;
}

/* 二维码容器 */
.qr-code-container {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.qr-code-placeholder {
  width: 120px;
  height: 120px;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

/* 二维码图案 */
.qr-pattern {
  width: 100px;
  height: 100px;
  background-image:
    linear-gradient(90deg, #333 50%, transparent 50%),
    linear-gradient(#333 50%, transparent 50%);
  background-size: 10px 10px;
  opacity: 0.3;
}

/* 更多客户端按钮 */
.more-clients-btn {
  width: 100%;
  padding: 12px 0;
  background: transparent;
  border: 1px solid #d9d9d9;
  border-radius: 24px;
  font-size: 14px;
  color: #333333;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 20px;
}

.more-clients-btn:hover {
  border-color: #1890ff;
  color: #1890ff;
}

/* 邮箱下载提示 */
.email-download-tip {
  text-align: center;
}

.tip-text {
  font-size: 12px;
  color: #666666;
  margin: 0 0 4px 0;
}

.email-link {
  font-size: 12px;
  color: #1890ff;
  margin: 0 0 4px 0;
  font-weight: 500;
}

.tip-subtext {
  font-size: 12px;
  color: #999999;
  margin: 0;
}

/* 搜索容器 */
.search-container {
  position: relative;
  display: inline-block;
}

/* 搜索输入框包装器 */
.search-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 16px;
  padding: 0 10px;
  width: 120px;
  height: 30px;
  transition: all 0.3s ease;
}

.search-input-wrapper:hover,
.search-input-wrapper:focus-within {
  border-color: rgba(255, 255, 255, 0.6);
}

/* 搜索图标 */
.search-icon {
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  margin-right: 6px;
}

/* 搜索输入框 */
.search-input {
  background: transparent;
  border: none;
  outline: none;
  color: white;
  font-size: 12px;
  width: 100%;
  height: 100%;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

/* 搜索下拉菜单 */
.search-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  width: 320px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 9999;
  margin-top: 8px;
  overflow: hidden;
  max-height: 400px;
}

/* 搜索下拉菜单头部 */
.search-dropdown-header {
  padding: 16px 20px 12px;
  border-bottom: 1px solid #f0f0f0;
}

.hot-search-title {
  font-size: 16px;
  font-weight: 500;
  color: #333333;
  margin: 0;
}

/* 搜索下拉菜单内容 */
.search-dropdown-content {
  max-height: 320px;
  overflow-y: auto;
}

/* 搜索项 */
.search-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  border-bottom: 1px solid #f8f9fa;
}

.search-item:hover {
  background-color: #f8f9fa;
}

.search-item:last-child {
  border-bottom: none;
}

/* 搜索项左侧 */
.search-item-left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 0;
}

/* 搜索排名 */
.search-rank {
  font-size: 14px;
  font-weight: 500;
  color: #666666;
  min-width: 20px;
}

/* 币种图标 */
.coin-icon {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  overflow: hidden;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.coin-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 币种信息 */
.coin-info {
  display: flex;
  align-items: center;
  gap: 6px;
}

.coin-symbol {
  font-size: 14px;
  font-weight: 500;
  color: #333333;
  white-space: nowrap;
}

.trend-icon {
  font-size: 12px;
}

/* 搜索项右侧 */
.search-item-right {
  text-align: right;
  flex-shrink: 0;
  min-width: 80px;
}

.price {
  font-size: 14px;
  font-weight: 500;
  color: #333333;
  margin-bottom: 2px;
}

.change {
  font-size: 12px;
  font-weight: 400;
}

.change.positive {
  color: #00d4aa;
}

.change.negative {
  color: #ff6b6b;
}

/* 搜索下拉菜单滚动条 */
.search-dropdown-content::-webkit-scrollbar {
  width: 4px;
}

.search-dropdown-content::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 2px;
}

.search-dropdown-content::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 2px;
}

.search-dropdown-content::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

.menu-dropdown {
  cursor: pointer;
  color: white;
  font-size: 14px;
}

.header-back .h-33 {
  height: 33px;
}
.py-13 {
  padding-top: 8px;
  padding-bottom: 8px;
}
.page-header-background {
  background-color: #131313;
  padding: 0 20px;
}
.page-header-content {
  display: flex;
  justify-content: space-between;
  height: 64px;
  line-height: 64px;
  color: white;
}

.left-page-header > div:nth-child(1) > img {
  display: inline-block;
}

.left-page-header,
.right-page-header {
  display: flex;
}

.left-page-header > div,
.right-page-header > div {
  padding: 0 17px;
  cursor: pointer;
  color: #fff;
}

.left-page-header > div:hover,
.right-page-header > div:hover {
  color: #00d6ca;
}

/* 子菜单 */
.child-menu-box {
  position: absolute;
  background-color: #040320;
  top: 64px;
  width: 250px;
  color: white;
  border-bottom-left-radius: 6px;
  border-bottom-right-radius: 6px;
  z-index: 666;
}

.child-menu-box > div {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  padding-left: 20px;
}

.child-menu-box > div > img {
  display: inline-block;
  width: 40px;
  height: 40px;
}

.child-menu-box > div:hover {
  background-color: rgb(32, 32, 40);
}

.child-menu-title {
  position: relative;
}
.logo {
  display: flex;
  align-items: center;
}
.logoName {
  margin-left: 14px;
  display: flex;
  align-items: center;
  font-weight: 600;
  font-size: 28px;
  color: #00d6ca;
}
.el-menu.el-menu--horizontal {
  border-bottom: none;
}
.el-menu--horizontal * {
  font-size: 13px;
  color: white;
}

/* Element UI 下拉菜单 z-index 修复 */
.el-menu--horizontal .el-submenu .el-submenu__title {
  position: relative;
}

.el-menu--horizontal .el-submenu .el-menu {
  z-index: 9999 !important;
}

.el-popper {
  z-index: 9999 !important;
}

/* 确保 Element UI 下拉菜单不被遮挡 */
.el-menu--horizontal .el-submenu__title {
  position: relative;
}

.el-menu--horizontal .el-submenu .el-menu--popup {
  z-index: 9999 !important;
  position: absolute !important;
}

.el-menu--popup {
  z-index: 9999 !important;
}
.asset-menu-trigger {
  position: relative;
  cursor: pointer;
}

.asset-submenu {
  position: absolute;
  top: 40px;
  left: 0;
  background: #fff;
  color: #000;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  min-width: 180px;
  z-index: 9999;
  padding: 10px 0;
}

.asset-submenu-item {
  display: flex;
  align-items: center;
  padding: 8px 20px;
  cursor: pointer;
  transition: background 0.2s;
}

.asset-submenu-item:hover {
  background: #f5f5f5;
}

.asset-icon {
  width: 20px;
  height: 20px;
  margin-right: 12px;
}

.user-popup-menu {
  position: absolute;
  top: 40px;
  right: 0;
  background: #fff;
  color: #000;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  min-width: 220px;
  z-index: 9999;
  padding: 10px 0;
}

.user-popup-menu-item {
  display: flex;
  align-items: center;
  padding: 10px 24px;
  cursor: pointer;
  transition: background 0.2s;
}

.user-popup-menu-item:hover {
  background: #f5f5f5;
}
.user-icon {
  position: relative; /* Needed for absolute popup positioning */
}

/* 响应式样式 */
@media (min-width: 1600px) {
  .search-input-wrapper {
    width: 140px;
  }

  .search-dropdown {
    width: 360px;
  }

  .right-part {
    gap: 12px;
    padding-right: 24px;
  }

  .left-part {
    gap: 32px;
  }

  .menu {
    gap: 24px;
  }
}

@media (max-width: 1400px) {
  .search-input-wrapper {
    width: 100px;
  }

  .right-part {
    gap: 6px;
  }

  .menu-item {
    font-size: 12px;
  }

  .left-part {
    gap: 20px;
  }

  .menu {
    gap: 16px;
  }
}

@media (max-width: 1200px) {
  .left-part {
    gap: 16px;
  }

  .search-input-wrapper {
    width: 80px;
  }

  .search-dropdown {
    width: 280px;
  }

  .right-part {
    gap: 4px;
  }

  .right-menu-icon img {
    width: 20px !important;
    height: 20px !important;
  }

  .menu {
    gap: 12px;
  }

  .el-menu--horizontal * {
    font-size: 12px !important;
  }
}

@media (max-width: 1024px) {
  .px-33 {
    padding-left: 15px;
    padding-right: 20px;
  }

  .right-part {
    padding-right: 24px;
    margin-right: 12px;
  }

  .search-container {
    display: none; /* 在小屏幕上隐藏搜索框 */
  }
}
</style>

<style>
/* 全局样式 - 修复 Element UI 下拉菜单 z-index 问题 */
.el-menu--horizontal .el-submenu .el-menu--popup,
.el-menu--popup,
.el-popper[x-placement^="bottom"] {
  z-index: 9999 !important;
}

.el-menu--horizontal .el-submenu:hover .el-menu--popup {
  display: block !important;
  z-index: 9999 !important;
}

/* 确保下拉菜单容器不被裁剪 */
.el-menu--horizontal {
  overflow: visible !important;
}

.el-menu--horizontal .el-submenu {
  overflow: visible !important;
}

/* 机构客户菜单特殊样式 */
.el-menu--horizontal .el-submenu:nth-last-child(3) .el-menu--popup {
  width: 400px !important;
  padding: 16px !important;
  background: #ffffff !important;
  border-radius: 12px !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15) !important;
}

.el-menu--horizontal .el-submenu:nth-last-child(3) .el-menu--popup .el-menu-item {
  display: flex !important;
  align-items: flex-start !important;
  padding: 16px !important;
  margin: 0 0 8px 0 !important;
  border-radius: 8px !important;
  transition: background-color 0.2s ease !important;
  height: auto !important;
  line-height: 1.4 !important;
  background: transparent !important;
  color: #333333 !important;
  font-size: 14px !important;
  position: relative !important;
  min-height: 60px !important;
}

.el-menu--horizontal .el-submenu:nth-last-child(3) .el-menu--popup .el-menu-item:hover {
  background-color: #f8f9fa !important;
  color: #333333 !important;
}

.el-menu--horizontal .el-submenu:nth-last-child(3) .el-menu--popup .el-menu-item::before {
  content: '';
  width: 24px;
  height: 24px;
  margin-right: 16px;
  background-size: 24px 24px;
  background-repeat: no-repeat;
  background-position: center;
  flex-shrink: 0;
  margin-top: 2px;
}

.el-menu--horizontal .el-submenu:nth-last-child(3) .el-menu--popup .el-menu-item .menu-item-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.el-menu--horizontal .el-submenu:nth-last-child(3) .el-menu--popup .el-menu-item .menu-item-title {
  font-size: 16px;
  font-weight: 500;
  color: #333333;
  line-height: 1.2;
}

.el-menu--horizontal .el-submenu:nth-last-child(3) .el-menu--popup .el-menu-item .menu-item-description {
  font-size: 12px;
  color: #666666;
  line-height: 1.4;
  margin-top: 4px;
}

/* 机构客户菜单图标 */
.el-menu--horizontal .el-submenu:nth-last-child(3) .el-menu--popup .el-menu-item[data-icon="institutional-home"]::before {
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>');
}

.el-menu--horizontal .el-submenu:nth-last-child(3) .el-menu--popup .el-menu-item[data-icon="liquidity"]::before {
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>');
}

.el-menu--horizontal .el-submenu:nth-last-child(3) .el-menu--popup .el-menu-item[data-icon="api"]::before {
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16,18 22,12 16,6"/><polyline points="8,6 2,12 8,18"/></svg>');
}

.el-menu--horizontal .el-submenu:nth-last-child(3) .el-menu--popup .el-menu-item[data-icon="brokerage"]::before {
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>');
}

.el-menu--horizontal .el-submenu:nth-last-child(3) .el-menu--popup .el-menu-item[data-icon="custody"]::before {
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>');
}

.el-menu--horizontal .el-submenu:nth-last-child(3) .el-menu--popup .el-menu-item[data-icon="data"]::before {
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"/></svg>');
}

.el-menu--horizontal .el-submenu:nth-last-child(3) .el-menu--popup .el-menu-item[data-icon="research"]::before {
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10,9 9,9 8,9"/></svg>');
}


</style>
