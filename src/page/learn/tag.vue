<template>
  <div class="bg-[#121212] text-white min-h-screen font-sans">
    <section class="max-w-6xl mx-auto py-12">
      <!-- Tag bar -->
      <div class="flex flex-wrap gap-3 mb-8 overflow-x-auto pb-2">
        <div
          v-for="(tag, i) in allTags"
          :key="i"
          class="border border-[#919191] hover:bg-white hover:text-black font-semibold px-4 py-2 rounded-full text-sm cursor-pointer transition-all duration-200"
          :class="{ 'bg-white text-black': tag === tagname }"
          @click="goToTagPage(tag)"
        >
          {{ tag }}
        </div>
      </div>
      <h2 class="text-4xl font-bold mb-10 mt-20">{{ tagname }} ({{ filteredArticles.length }})</h2>
      <p v-if="filteredArticles.length === 0" class="text-lg text-gray-400">No articles found for this tag.</p>
      <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="(item, i) in filteredArticles"
          :key="i"
          class="text-white hover:border-[#00ff99] transition-all duration-200 cursor-pointer"
          @click="goToLearnArticlePage(item)"
        >
          <div class="flex flex-col h-full">
            <div>
              <img
                :src="getArticleImage(item, i)"
                alt="article_image"
                class="rounded-lg w-full h-50 object-cover bg-[#222]"
              />
            </div>
            <div class="flex flex-col p-6 gap-2">
              <h3 class="text-sm text-[#909090]">
                {{ item.header }}
              </h3>
              <h3 class="font-semibold text-lg line-clamp-2">
                {{ item.title }}
              </h3>
              <p class="text-md text-[#909090] line-clamp-3">{{ item.desc || item.description }}</p>
              <span class="text-sm text-[#909090] mt-auto"
                >{{ item.date }} | &nbsp;<i class="pi pi-thumbs-up"></i>
                {{ item.followers || 0 }}</span
              >
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
<script>
export default {
  name: "LearnTagPage",
  computed: {
    tagname() {
      return decodeURIComponent(this.$route.params.tagname);
    },
    allArticles() {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];
      const learn = (messages && messages.message && messages.message.learn) ? messages.message.learn : {};
      return [
        ...(learn.featured || []),
        ...(learn.trendyNews || []),
        ...(learn.products || []),
        ...(learn.trading || []),
      ];
    },
    filteredArticles() {
      return this.allArticles.filter(article =>
        (article.tags || []).includes(this.tagname)
      );
    },
    allTags() {
      // Collect all unique tags from all articles
      const tagSet = new Set();
      this.allArticles.forEach(article => {
        (article.tags || []).forEach(tag => tagSet.add(tag));
      });
      return Array.from(tagSet).sort();
    },
  },
  methods: {
    goToLearnArticlePage(item) {
      const link = encodeURIComponent(item.link);
      this.$router.push(`/learn/${link}`);
    },
    goToTagPage(tag) {
      const tagname = encodeURIComponent(tag);
      this.$router.push(`/learn/tag/${tagname}`);
    },
    getArticleImage(item, i) {
      // Try to use a relevant image if available, fallback to a default
      if (item.image) return item.image;
      // Fallbacks for known sections
      if ((item.tags || []).includes('DeFi')) return '/images/learn/learn_featured_1.webp';
      if ((item.tags || []).includes('Trading')) return '/images/learn/learn_trading1.webp';
      if ((item.tags || []).includes('Product')) return '/images/learn/learn_product1.webp';
      if ((item.tags || []).includes('Trendy news')) return '/images/learn/learn_trendy1.webp';
      // Otherwise fallback to a generic image
      return '/images/learn/learn_featured_1.webp';
    },
  },
};
</script>
<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style> 