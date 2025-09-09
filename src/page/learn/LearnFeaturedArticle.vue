<template>
  <div class="bg-gradient-to-b from-gray-50 to-white min-h-screen text-black">
    <div v-if="loading" class="max-w-6xl mx-auto p-10">
      <div class="flex items-center justify-center">
        <div
          class="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"
        ></div>
      </div>
    </div>
    <div
      v-else-if="featuredArticles"
      class="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12"
    >
      <div class="flex-1 min-w-0">
        <div class="p-10 mt-4 mb-8">
          <h1 class="text-5xl font-semibold my-12">
            {{ featuredArticles.title || "Article Title" }}
          </h1>
          <div
            v-if="featuredArticles.postDate"
            class="flex flex-wrap items-center text-gray-400 text-sm mb-6 gap-4"
          >
            <span class="flex items-center">
              <i class="pi pi-calendar mr-1"></i
              >{{ featuredArticles.postDate.title || "Posted on" }}
              {{ featuredArticles.postDate.date || "N/A" }}
            </span>
            <span class="flex items-center">
              <i class="pi pi-refresh mr-1"></i
              >{{ $t("message.learn.updated") }}
              {{ featuredArticles.date || "N/A" }}
            </span>
            <span class="flex items-center">
              <i class="pi pi-thumbs-up mr-1"></i>
              {{ featuredArticles.followers || 0 }}
            </span>
          </div>
          <div class="prose max-w-none">
            <div class="py-6">
              <p
                v-if="featuredArticles.desc || featuredArticles.description"
                v-html="featuredArticles.desc || featuredArticles.description"
              ></p>
            </div>
            <div v-if="featuredArticles.subTopics">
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
                  {{ topic.title || "Topic Title" }}
                </h2>
                <div v-if="topic.description" class="mb-6">
                  <!-- Handle single description string -->
                  <div
                    v-if="typeof topic.description === 'string'"
                    class="prose max-w-none"
                  >
                    <div v-html="topic.description"></div>
                  </div>

                  <!-- Handle array of description objects -->
                  <div
                    v-else-if="Array.isArray(topic.description)"
                    class="space-y-4"
                  >
                    <div v-for="(desc, didx) in topic.description" :key="didx">
                      <!-- Display items in sequence -->
                      <div v-for="(item, iidx) in desc.items" :key="iidx">
                        <!-- Display text content -->
                        <div
                          v-if="item.type === 'text'"
                          class="prose max-w-none"
                        >
                          <div v-html="item.content"></div>
                        </div>
                        <!-- Display image -->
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
            <div v-if="featuredArticles.disclaimer" class="mt-8">
              <h2 class="font-bold">
                {{ featuredArticles.disclaimer.title || "Disclaimer" }}
              </h2>
              <div class="prose max-w-none">
                <div
                  v-html="
                    featuredArticles.disclaimer.description ||
                    'No disclaimer available'
                  "
                ></div>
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
    <div v-else class="max-w-6xl mx-auto p-10">
      <p>Article not found.</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "LearnFeaturedArticle",
  data() {
    return {
      featuredArticles: null,
      activeTopicIdx: 0,
      loading: true,
    };
  },
  computed: {
    filteredSubTopics() {
      if (
        this.featuredArticles &&
        this.featuredArticles.subTopics &&
        this.featuredArticles.subTopics.length
      ) {
        const withTitle = this.featuredArticles.subTopics.filter((t) => t.title);
        return withTitle.length > 0 ? withTitle : this.featuredArticles.subTopics;
      }
      return [];
    },
    hasSidebarTopics() {
      return (
        this.featuredArticles &&
        this.featuredArticles.subTopics &&
        this.featuredArticles.subTopics.some((t) => t.title)
      );
    },
  },
  created() {
    // Get the link from the route
    const link = this.$route.params.link;
    // Get all hot questions from i18n
    const lang = this.$i18n.locale;
    const messages = this.$i18n.messages[lang];
    const learn = messages && messages.message && messages.message.learn ? messages.message.learn : {};
    const featured = learn.featured || [];
    const trendyNews = learn.trendyNews || [];
    const products = learn.products || [];
    const trading = learn.trading || [];

    this.featuredArticles =
      featured.find((q) => q.link === link) ||
      trendyNews.find((q) => q.link === link) ||
      products.find((q) => q.link === link) ||
      trading.find((q) => q.link === link);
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
html {
  scroll-behavior: smooth;
}

/* Style for list items */
.prose ul {
  list-style-type: disc;
  margin-left: 1.5rem;
  padding: 0;
}

.prose li {
  margin: 0.5rem 0;
}

.prose ul ul {
  list-style-type: circle;
}

.prose ul ul ul {
  list-style-type: square;
}

.prose h4 {
  font-size: 1.5em;
}

.sidebar-topic {
  position: relative;
  padding-left: 12px;
  transition: color 0.2s;
}

.sidebar-topic.active {
  font-weight: bold;
  color: #000 !important;
}
.sidebar-topic.active::before {
  content: "";
  position: absolute;
  left: -12px;
  top: 0;
  width: 3px;
  height: 100%;
  background: #000;
  border-radius: 2px;
}
.sidebar-scroll::-webkit-scrollbar {
  width: 8px;
  background: #222;
}
.sidebar-scroll::-webkit-scrollbar-thumb {
  background: #000;
  border-radius: 4px;
}
.sidebar-scroll::-webkit-scrollbar-thumb:hover {
  background: #000;
}
</style>
