<template>
  <div class="bg-white min-h-screen text-black">
    <!-- Breadcrumbs -->
    <div class="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
      <div class="flex items-center text-sm text-gray-500">
        <span class="hover:text-gray-700 cursor-pointer">
          <router-link to="/helpCenter">
            {{
              $t("message.help.helpCenter.section.breadcrumb.supportCenter")
            }}</router-link
          ></span
        >
        <i class="pi pi-chevron-right mx-2"></i>
        <span class="hover:text-gray-700 cursor-pointer">{{
          $t("message.help.helpCenter.section.breadcrumb.faq")
        }}</span>
        <div class="flex items-center" v-if="currentSectionTitle">
          <i class="pi pi-chevron-right mx-2"></i>
          <span class="text-gray-900 font-semibold">{{
            currentSectionTitle
          }}</span>
        </div>
      </div>
      <!-- Search Bar -->
      <div class="relative max-w-md">
        <i
          class="pi pi-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
        ></i>
        <input
          type="text"
          :placeholder="
            $t('message.help.helpCenter.section.search.placeholder')
          "
          class="w-full pl-10 pr-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-100"
          v-model="searchQuery"
          @input="filterArticles"
        />
      </div>
    </div>
    <div class="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
      <span class="text-5xl font-bold">{{
        $t("message.help.helpCenter.section.breadcrumb.faq")
      }}</span>
    </div>

    <div class="max-w-6xl mx-auto px-6 pb-10">
      <div class="flex flex-col border-t border-gray-200 lg:flex-row gap-8">
        <!-- Left Sidebar -->
        <div class="lg:w-1/4">
          <div class="p-6">
            <nav class="space-y-2">
              <div
                v-for="category in categories"
                :key="category.key"
                class="space-y-1"
              >
                <!-- Parent Category -->
                <div v-if="category.hasChildren" class="space-y-1">
                  <div
                    :class="[
                      'flex items-center justify-between px-4 py-2 rounded-lg transition-colors cursor-pointer',
                      isParentActive(category.key)
                        ? 'text-black font-bold bg-gray-100'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                    ]"
                    @click="toggleParent(category.key)"
                  >
                    <span>{{
                      $t(
                        `message.help.helpCenter.section.categories.${category.key}.title`
                      )
                    }}</span>
                    <i
                      :class="[
                        'pi transition-transform',
                        expandedParents.includes(category.key)
                          ? 'pi-chevron-down'
                          : 'pi-chevron-right',
                      ]"
                    ></i>
                  </div>
                  <!-- Child Categories -->
                  <div
                    v-if="expandedParents.includes(category.key)"
                    class="ml-4 space-y-1"
                  >
                    <a
                      v-for="(childTitle, childKey) in getCategoryChildren(
                        category.key
                      )"
                      :key="childKey"
                      :href="`/help/section/${category.key}/${childKey}`"
                      :class="[
                        'block px-4 py-2 rounded-lg transition-colors text-sm',
                        currentSection === `${category.key}/${childKey}`
                          ? 'text-black font-bold bg-blue-50'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                      ]"
                      @click.prevent="
                        changeSection(`${category.key}/${childKey}`)
                      "
                    >
                      {{ childTitle }}
                    </a>
                  </div>
                </div>
                <!-- Single Category (no children) -->
                <a
                  v-else
                  :href="`/help/section/${category.key}`"
                  :class="[
                    'block px-4 py-2 rounded-lg transition-colors',
                    currentSection === category.key
                      ? 'text-black font-bold bg-blue-50'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                  ]"
                  @click.prevent="changeSection(category.key)"
                >
                  {{
                    $t(
                      `message.help.helpCenter.section.categories.${category.key}`
                    )
                  }}
                </a>
              </div>
            </nav>
          </div>
        </div>
        <!-- Main Content -->
        <div class="lg:w-3/4 border-l border-gray-200">
          <div v-if="filteredArticles.length === 0" class="text-center py-12">
            <p class="text-gray-500">
              {{ $t("message.help.helpCenter.section.noArticles") }}
            </p>
          </div>

          <div v-else>
            <article
              v-for="article in paginatedArticles"
              :key="article.link"
              class="p-6 flex flex-col gap-2"
            >
              <div class="flex items-start">
                <h3 class="text-xl font-semibold text-gray-900 cursor-pointer">
                  <router-link
                    :to="`/helpCenter/${article.link}`"
                    class="hover:underline transition-all duration-300 delay-300"
                  >
                    {{ article.title }}
                  </router-link>
                </h3>
              </div>

              <div class="flex items-center text-sm text-gray-500 gap-4">
                <span v-if="article.postDate">
                  {{ article.postDate.title }}:
                  {{ formatDate(article.postDate.date) }}
                </span>
                <span v-if="article.date">
                  {{ $t("message.help.helpCenter.updatedAt") }}:
                  {{ formatDate(article.date) }}
                </span>
                <div class="flex items-center text-sm text-gray-500">
                  <i class="pi pi-heart mr-1"></i>
                  <span>{{ article.likes }}</span>
                </div>
              </div>
            </article>
          </div>

          <!-- Pagination -->
          <div v-if="totalPages > 1" class="mt-8 flex justify-center">
            <div class="flex items-center space-x-2">
              <button
                @click="currentPage = Math.max(1, currentPage - 1)"
                :disabled="currentPage === 1"
                class="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Previous
              </button>

              <span class="px-3 py-2 text-sm text-gray-600">
                {{ $t("message.help.helpCenter.section.pagination.showing") }}
                {{ startIndex + 1 }}-{{ endIndex }}
                {{ $t("message.help.helpCenter.section.pagination.of") }}
                {{ filteredArticles.length }}
                {{ $t("message.help.helpCenter.section.pagination.articles") }}
              </span>

              <button
                @click="currentPage = Math.min(totalPages, currentPage + 1)"
                :disabled="currentPage === totalPages"
                class="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "HelpSection",
  data() {
    return {
      currentSection: "",
      searchQuery: "",
      currentPage: 1,
      itemsPerPage: 10,
      expandedParents: [],
      categories: [
        { key: "gettingStarted", hasChildren: false },
        { key: "topQuestions", hasChildren: false },
        { key: "pay", hasChildren: true },
        { key: "accountSecurity", hasChildren: true },
        { key: "riskFraud", hasChildren: true },
        { key: "depositWithdrawal", hasChildren: true },
        { key: "buySell", hasChildren: true },
        { key: "trading", hasChildren: true },
        { key: "web3Wallet", hasChildren: true },
        { key: "programsPromotions", hasChildren: true },
        { key: "others", hasChildren: true },
      ],
      allArticles: [],
      filteredArticles: [],
    };
  },
  computed: {
    currentSectionTitle() {
      const [parentKey, childKey] = this.currentSection.split("/");
      const category = this.categories.find((cat) => cat.key === parentKey);

      if (!category) return "";

      if (childKey) {
        // Child category
        return this.$t(
          `message.help.helpCenter.section.categories.${parentKey}.children.${childKey}`
        );
      } else {
        // Parent category or single category
        const categoryData = this.$t(
          `message.help.helpCenter.section.categories.${parentKey}`
        );
        if (typeof categoryData === "string") {
          return categoryData;
        } else if (categoryData && categoryData.title) {
          return categoryData.title;
        }
        return "";
      }
    },
    totalPages() {
      return Math.ceil(this.filteredArticles.length / this.itemsPerPage);
    },
    startIndex() {
      return (this.currentPage - 1) * this.itemsPerPage;
    },
    endIndex() {
      return Math.min(
        this.startIndex + this.itemsPerPage,
        this.filteredArticles.length
      );
    },
    paginatedArticles() {
      return this.filteredArticles.slice(this.startIndex, this.endIndex);
    },
  },
  created() {
    this.currentSection = this.getSectionFromRoute();
    this.loadArticles();
    this.autoExpandParent();
  },
  watch: {
    "$route.path"() {
      this.currentSection = this.getSectionFromRoute();
      this.loadArticles();
      this.autoExpandParent();
    },
  },
  methods: {
    toggleParent(parentKey) {
      const index = this.expandedParents.indexOf(parentKey);
      if (index > -1) {
        this.expandedParents.splice(index, 1);
      } else {
        this.expandedParents.push(parentKey);
      }
    },
    isParentActive(parentKey) {
      return this.currentSection.startsWith(parentKey + "/");
    },
    autoExpandParent() {
      const [parentKey] = this.currentSection.split("/");
      if (parentKey && !this.expandedParents.includes(parentKey)) {
        this.expandedParents.push(parentKey);
      }
    },
    loadArticles() {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];

      const helpCenter =
        messages &&
        messages.message &&
        messages.message.help &&
        messages.message.help.helpCenter
          ? messages.message.help.helpCenter
          : {};

      const help =
        messages && messages.message && messages.message.help
          ? messages.message.help
          : {};

      let articles = [];

      switch (this.currentSection) {
        case "gettingStarted":
          articles = helpCenter.newUserGuides || [];
          break;
        case "topQuestions":
          articles = helpCenter.hotQuestions || [];

          if (!articles || articles.length === 0) {
            const enMessages = this.$i18n.messages.en;
            const enHelpCenter =
              enMessages &&
              enMessages.message &&
              enMessages.message.help &&
              enMessages.message.help.helpCenter;
            if (enHelpCenter && enHelpCenter.hotQuestions) {
              articles = enHelpCenter.hotQuestions;
            }
          }
          break;
        default:
          const [parentKey, childKey] = this.currentSection.split("/");
          if (childKey) {
            articles = this.getArticlesBySubCategory(parentKey, childKey);
          } else {
            articles = this.getArticlesByParentCategory(parentKey);
          }
      }
      if (articles.length === 0) {
        if (process.env.NODE_ENV === "development") {
          articles = [
            {
              title: "Sample Article 1",
              date: "2025-01-01",
              postDate: { title: "Posted", date: "2025-01-01" },
              likes: 100,
              link: "sample-article-1",
              descriptions: "This is a sample article for testing purposes.",
            },
            {
              title: "Sample Article 2",
              date: "2025-01-02",
              postDate: { title: "Posted", date: "2025-01-02" },
              likes: 200,
              link: "sample-article-2",
              descriptions:
                "This is another sample article for testing purposes.",
            },
          ];
        }
      }

      this.allArticles = articles;
      this.filteredArticles = articles;
      this.currentPage = 1;
    },
    getArticlesByParentCategory(parentKey) {
      return [];
    },
    getArticlesBySubCategory(parentKey, childKey) {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];
      const helpCenter =
        messages &&
        messages.message &&
        messages.message.help &&
        messages.message.help.helpCenter
          ? messages.message.help.helpCenter
          : {};

      // Return articles based on the subcategory
      let articles = [];
      switch (childKey) {
        case "payGeneralInfo":
          articles = helpCenter.payGeneralInfo || [];
          break;
        case "individualVerification":
          articles = helpCenter.individualVerification || [];
          break;
        case "accountManagementSecurity":
          articles = helpCenter.accountManagementSecurity || [];
          break;
        case "institutionalOnboarding":
          articles = helpCenter.institutionalOnboarding || [];
          break;
        case "fraudPrevention":
          articles = helpCenter.fraudPrevention || [];
          break;
        case "accountWalletSafeguard":
          articles = helpCenter.accountWalletSafeguard || [];
          break;
        case "cryptoDeposit":
          articles = helpCenter.cryptoDeposit || [];
          break;
        case "cryptoWithdrawal":
          articles = helpCenter.cryptoWithdrawal || [];
          break;
        case "cashDeposit":
          articles = helpCenter.cashDeposit || [];
          break;
        case "debitCreditCards":
          articles = helpCenter.debitCreditCards || [];
          break;
        case "thirdPartyPayment":
          articles = helpCenter.thirdPartyPayment || [];
          break;
        case "spotTrading":
          articles = helpCenter.spotTrading || [];
          break;
        case "tradingGeneralInfo":
          articles = helpCenter.tradingGeneralInfo || [];
          break;
        case "convert":
          articles = helpCenter.convert || [];
          break;
        case "liquidMarketplace":
          articles = helpCenter.liquidMarketplace || [];
          break;
        default:
          return [];
      }

      // If no articles found, try to get from English locale as fallback
      if (!articles || articles.length === 0) {
        const enMessages = this.$i18n.messages.en;
        const enHelpCenter =
          enMessages &&
          enMessages.message &&
          enMessages.message.help &&
          enMessages.message.help.helpCenter;
        if (enHelpCenter && enHelpCenter[childKey]) {
          articles = enHelpCenter[childKey];
        }
      }

      return articles;
    },
    changeSection(section) {
      if (this.currentSection !== section) {
        this.currentSection = section;
        this.$router.push(`/help/section/${section}`).catch((err) => {
          if (err.name !== "NavigationDuplicated") {
            console.error("Navigation error:", err);
          }
        });
      }
    },
    filterArticles() {
      if (!this.searchQuery.trim()) {
        this.filteredArticles = this.allArticles;
      } else {
        const query = this.searchQuery.toLowerCase();
        this.filteredArticles = this.allArticles.filter(
          (article) =>
            article.title.toLowerCase().includes(query) ||
            (article.descriptions &&
              article.descriptions.toLowerCase().includes(query)) ||
            (article.description &&
              article.description.toLowerCase().includes(query))
        );
      }
      this.currentPage = 1;
    },
    formatDate(dateString) {
      if (!dateString) return "";
      const date = new Date(dateString);
      return date.toLocaleDateString();
    },
    getCategoryChildren(parentKey) {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];
      const help =
        messages &&
        messages.message &&
        messages.message.help &&
        messages.message.help.helpCenter
          ? messages.message.help.helpCenter
          : {};

      const categories =
        help.section && help.section.categories ? help.section.categories : {};
      const parentCategory = categories[parentKey];

      if (parentCategory && parentCategory.children) {
        const children = {};
        Object.keys(parentCategory.children).forEach((childKey) => {
          children[childKey] = this.$t(
            `message.help.helpCenter.section.categories.${parentKey}.children.${childKey}`
          );
        });
        return children;
      }
      return {};
    },
    getSectionFromRoute() {
      const path = this.$route.path;
      const parts = path.split("/");
      // The path is like /help/section/parent/child or /help/section/parent
      if (parts.length >= 4) {
        return parts.slice(3).join("/"); // Remove /help/section/ and get the actual section
      }
      return "gettingStarted"; // Default to gettingStarted if no section found
    },
  },
};
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
