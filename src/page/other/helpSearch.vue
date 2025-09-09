<template>
  <div class="help-search bg-black min-h-screen text-white">
    <!-- 搜索头部 -->
    <div class="w-[90%] max-w-6xl mx-auto pt-16 pb-8">
      <!-- 面包屑导航 -->
      <nav class="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <router-link to="/help" class="hover:text-white transition-colors">
          {{ $t("message.help.helpCenter.title") }}
        </router-link>
        <i class="el-icon-arrow-right"></i>
        <span class="text-white">搜索结果</span>
      </nav>

      <!-- 搜索框 -->
      <div class="help-search-container mb-8">
        <input
          class="help-search-input"
          v-model="searchQuery"
          :placeholder="$t('message.help.helpCenter.searchPlaceholder')"
          @keyup.enter="performSearch"
          @input="onSearchInput"
        />
        <i class="help-search-icon el-icon-search"></i>
        <button 
          v-if="searchQuery" 
          @click="clearSearch"
          class="absolute right-16 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
        >
          <i class="el-icon-close"></i>
        </button>
      </div>

      <!-- 搜索统计 -->
      <div v-if="searchQuery" class="text-gray-400 mb-8">
        找到 <span class="text-white font-medium">{{ filteredResults.length }}</span> 个相关结果
        <span v-if="searchQuery">"<span class="text-[#f7931a]">{{ searchQuery }}</span>"</span>
      </div>
    </div>

    <!-- 搜索结果 -->
    <div class="w-[90%] max-w-6xl mx-auto pb-20">
      <!-- 加载状态 -->
      <div v-if="isSearching" class="flex items-center justify-center py-20">
        <div class="help-loading"></div>
        <span class="ml-3 text-gray-400">搜索中...</span>
      </div>

      <!-- 搜索建议 -->
      <div v-else-if="!searchQuery && searchSuggestions.length > 0" class="mb-12">
        <h3 class="text-xl font-semibold mb-6">热门搜索</h3>
        <div class="flex flex-wrap gap-3">
          <button
            v-for="suggestion in searchSuggestions"
            :key="suggestion"
            @click="searchSuggestion(suggestion)"
            class="px-4 py-2 bg-[#1a1a1a] border border-[#333] rounded-lg hover:border-[#555] hover:bg-[#222] transition-all text-sm"
          >
            {{ suggestion }}
          </button>
        </div>
      </div>

      <!-- 搜索结果列表 -->
      <div v-else-if="filteredResults.length > 0" class="space-y-6">
        <div
          v-for="result in paginatedResults"
          :key="result.id"
          @click="goToResult(result)"
          class="help-card cursor-pointer"
        >
          <div class="flex items-start gap-4">
            <div class="help-card-icon flex-shrink-0">
              <i :class="result.icon || getResultIcon(result.type)"></i>
            </div>
            <div class="flex-1">
              <div class="flex items-center gap-2 mb-2">
                <span class="px-2 py-1 bg-[#333] rounded text-xs text-gray-400">
                  {{ getResultTypeLabel(result.type) }}
                </span>
                <span v-if="result.category" class="text-xs text-gray-500">
                  {{ result.category }}
                </span>
              </div>
              <h3 class="help-card-title mb-2" v-html="highlightSearchTerm(result.title)"></h3>
              <p class="help-card-description mb-3" v-html="highlightSearchTerm(result.description)"></p>
              <div class="flex items-center gap-4 text-sm text-gray-400">
                <span v-if="result.date" class="flex items-center gap-1">
                  <i class="el-icon-time"></i>
                  {{ result.date }}
                </span>
                <span v-if="result.likes" class="flex items-center gap-1">
                  <i class="el-icon-thumb"></i>
                  {{ result.likes }}
                </span>
                <span v-if="result.views" class="flex items-center gap-1">
                  <i class="el-icon-view"></i>
                  {{ result.views }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- 分页 -->
        <div v-if="totalPages > 1" class="flex justify-center mt-12">
          <div class="flex items-center gap-2">
            <button
              @click="currentPage = Math.max(1, currentPage - 1)"
              :disabled="currentPage === 1"
              class="help-btn-secondary px-3 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <i class="el-icon-arrow-left"></i>
            </button>
            <span class="px-4 py-2 text-sm text-gray-400">
              {{ currentPage }} / {{ totalPages }}
            </span>
            <button
              @click="currentPage = Math.min(totalPages, currentPage + 1)"
              :disabled="currentPage === totalPages"
              class="help-btn-secondary px-3 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <i class="el-icon-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- 无搜索结果 -->
      <div v-else-if="searchQuery && !isSearching" class="text-center py-20">
        <div class="w-24 h-24 bg-[#333] rounded-full flex items-center justify-center mx-auto mb-6">
          <i class="el-icon-search text-3xl text-gray-500"></i>
        </div>
        <h3 class="text-xl font-semibold mb-4">未找到相关结果</h3>
        <p class="text-gray-400 mb-8">
          没有找到与 "<span class="text-[#f7931a]">{{ searchQuery }}</span>" 相关的内容
        </p>
        <div class="space-y-4">
          <p class="text-sm text-gray-500">建议您：</p>
          <ul class="text-sm text-gray-400 space-y-2">
            <li>• 检查搜索词的拼写</li>
            <li>• 尝试使用更简单的关键词</li>
            <li>• 使用同义词或相关词汇</li>
          </ul>
        </div>
      </div>

      <!-- 推荐内容 -->
      <div v-if="recommendedContent.length > 0" class="mt-16">
        <h3 class="text-2xl font-bold mb-8">推荐内容</h3>
        <div class="help-grid help-grid-3">
          <div
            v-for="item in recommendedContent"
            :key="item.id"
            @click="goToResult(item)"
            class="help-card cursor-pointer"
          >
            <div class="help-card-icon">
              <i :class="item.icon || 'el-icon-document'"></i>
            </div>
            <h4 class="help-card-title">{{ item.title }}</h4>
            <p class="help-card-description">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "HelpSearch",
  data() {
    return {
      searchQuery: '',
      isSearching: false,
      searchResults: [],
      currentPage: 1,
      pageSize: 10,
      searchSuggestions: [
        '如何充值',
        '提现手续费',
        '身份验证',
        '谷歌验证器',
        '忘记密码',
        'OKX Pay',
        '合约交易',
        'Web3钱包'
      ],
      recommendedContent: []
    };
  },
  computed: {
    filteredResults() {
      if (!this.searchQuery.trim()) return [];
      
      const query = this.searchQuery.toLowerCase();
      return this.searchResults.filter(item => 
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        (item.keywords && item.keywords.some(keyword => 
          keyword.toLowerCase().includes(query)
        ))
      );
    },
    paginatedResults() {
      const start = (this.currentPage - 1) * this.pageSize;
      const end = start + this.pageSize;
      return this.filteredResults.slice(start, end);
    },
    totalPages() {
      return Math.ceil(this.filteredResults.length / this.pageSize);
    }
  },
  created() {
    this.initializeSearchData();
    this.loadRecommendedContent();
    
    // 从URL参数获取搜索词
    const query = this.$route.query.q;
    if (query) {
      this.searchQuery = query;
      this.performSearch();
    }
  },
  methods: {
    initializeSearchData() {
      // 从语言文件中收集所有可搜索的内容
      const helpData = this.$t("message.help.helpCenter");
      this.searchResults = [];

      // 添加热门问题
      if (helpData.hotQuestions) {
        helpData.hotQuestions.forEach(item => {
          this.searchResults.push({
            id: `hot-${item.link}`,
            type: 'article',
            category: '热门问题',
            title: item.title,
            description: item.descriptions || '查看详细解答',
            date: item.date,
            likes: item.likes,
            link: item.link,
            keywords: ['热门', '问题', '帮助']
          });
        });
      }

      // 添加新手必读
      if (helpData.newUserGuides) {
        helpData.newUserGuides.forEach(item => {
          this.searchResults.push({
            id: `guide-${item.link}`,
            type: 'guide',
            category: '新手必读',
            title: item.title,
            description: item.descriptions || '新手入门指南',
            date: item.date,
            likes: item.likes,
            link: item.link,
            keywords: ['新手', '入门', '指南']
          });
        });
      }

      // 添加常见问题分类
      if (helpData.faqGroups) {
        helpData.faqGroups.forEach(group => {
          group.items.forEach(item => {
            this.searchResults.push({
              id: `faq-${group.slug}-${item.itemTitle}`,
              type: 'faq',
              category: group.title,
              title: item.itemTitle,
              description: item.itemDesc,
              keywords: [group.title, '常见问题', 'FAQ']
            });
          });
        });
      }
    },
    loadRecommendedContent() {
      // 加载推荐内容
      const helpData = this.$t("message.help.helpCenter");
      if (helpData.hotQuestions) {
        this.recommendedContent = helpData.hotQuestions.slice(0, 6).map(item => ({
          id: item.link,
          title: item.title,
          description: item.descriptions || '查看详细解答',
          icon: 'el-icon-document',
          link: item.link
        }));
      }
    },
    performSearch() {
      if (!this.searchQuery.trim()) return;
      
      this.isSearching = true;
      this.currentPage = 1;
      
      // 模拟搜索延迟
      setTimeout(() => {
        this.isSearching = false;
        // 更新URL
        this.$router.replace({ 
          path: '/help/search', 
          query: { q: this.searchQuery } 
        });
      }, 300);
    },
    onSearchInput() {
      // 实时搜索建议可以在这里实现
      if (this.searchQuery.trim()) {
        this.performSearch();
      }
    },
    clearSearch() {
      this.searchQuery = '';
      this.currentPage = 1;
      this.$router.replace({ path: '/help/search' });
    },
    searchSuggestion(suggestion) {
      this.searchQuery = suggestion;
      this.performSearch();
    },
    highlightSearchTerm(text) {
      if (!this.searchQuery.trim() || !text) return text;
      
      const regex = new RegExp(`(${this.searchQuery})`, 'gi');
      return text.replace(regex, '<mark class="bg-[#f7931a] text-black px-1 rounded">$1</mark>');
    },
    getResultIcon(type) {
      const icons = {
        article: 'el-icon-document',
        guide: 'el-icon-guide',
        faq: 'el-icon-question',
        announcement: 'el-icon-bell',
        doc: 'el-icon-folder'
      };
      return icons[type] || 'el-icon-document';
    },
    getResultTypeLabel(type) {
      const labels = {
        article: '文章',
        guide: '指南',
        faq: '常见问题',
        announcement: '公告',
        doc: '文档'
      };
      return labels[type] || '内容';
    },
    goToResult(result) {
      if (result.link) {
        this.$router.push(`/helpCenter/${result.link}`);
      } else if (result.type === 'faq') {
        // 跳转到FAQ页面
        this.$router.push('/help/faq');
      }
    }
  }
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

/* 搜索框样式 */
.help-search-input {
  width: 100%;
  height: 56px;
  padding: 0 60px 0 20px;
  background: var(--okx-bg-secondary);
  border: 2px solid var(--okx-border);
  border-radius: 12px;
  color: var(--okx-text-primary);
  font-size: 16px;
  transition: all 0.3s ease;
  outline: none;
}

.help-search-input:focus {
  border-color: var(--okx-primary);
  box-shadow: 0 0 0 3px var(--okx-primary-light);
  background: var(--okx-bg-tertiary);
}

.help-search-input::placeholder {
  color: var(--okx-text-disabled);
}

.help-search-icon {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--okx-text-disabled);
  font-size: 18px;
  pointer-events: none;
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

/* 网格布局 */
.help-grid {
  display: grid;
  gap: 1.5rem;
}

.help-grid-3 { grid-template-columns: repeat(3, 1fr); }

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

/* 搜索容器 */
.help-search-container {
  position: relative;
  max-width: 600px;
  margin: 0 auto;
}

mark {
  background-color: var(--okx-primary);
  color: #000000;
  padding: 2px 4px;
  border-radius: 3px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .help-grid-3 {
    grid-template-columns: 1fr;
  }

  .help-search-input {
    height: 48px;
    font-size: 14px;
    padding: 0 50px 0 16px;
  }

  .help-search-icon {
    right: 16px;
    font-size: 16px;
  }
}
</style>
