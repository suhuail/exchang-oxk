<template>
  <div class="bg-[#121212] text-white min-h-screen font-sans">
    <!-- Hero Section with neon effect and illustration -->
    <section
      class="relative flex flex-col items-center h-screen justify-center bg-[#181a20] overflow-hidden mb-20"
    >
      <div class="absolute inset-0 flex items-center justify-center z-0">
        <img
          src="/images/learn/learn_home.webp"
          alt="crypto neon background"
          class="object-cover"
        />
      </div>
      <div
        class="relative z-20 flex flex-col items-center justify-center h-full"
      >
        <h1 class="text-5xl md:text-6xl font-bold mb-8">
          {{ $t("message.learn.title") }}
        </h1>
        <p class="text-xl font-semibold">
          {{ $t("message.learn.description") }}
        </p>
      </div>
    </section>

    <!-- Featured Section -->
    <section class="max-w-6xl mx-auto py-12">
      <h2 class="text-2xl md:text-3xl font-bold mb-10">
        {{ $t("message.learn.featuredSection.sectionTitle") }}
      </h2>
      <div class="flex items-center w-full gap-10 mb-10">
        <div class="w-1/2">
          <img
            src="/images/learn/learn_featured.webp"
            alt="Singapore"
            class="h-[316px] object-cover"
          />
        </div>
        <div class="w-1/2 text-[#909090] flex flex-col gap-2">
          <h6>{{ $t("message.learn.featuredSection.header") }}</h6>
          <h4 class="text-white text-xl font-bold">
            {{ $t("message.learn.featuredSection.title") }}
          </h4>
          <h6>
            {{ $t("message.learn.featuredSection.description") }}
          </h6>
          <span
            >{{ $t("message.learn.featuredSection.postDate") }} | &nbsp;<i
              class="pi pi-thumbs-up"
            />
            {{ $t("message.learn.featuredSection.followers") }}</span
          >
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="(item, i) in featuredPost"
          :key="i"
          class="text-white hover:border-[#00ff99] transition-all duration-200 cursor-pointer"
          @click="goToLearnArticlePage(item)"
        >
          <div class="flex flex-col h-full">
            <div>
              <img
                :src="`/images/learn/learn_featured_${i + 1}.webp`"
                alt="features_post"
                class="rounded-lg w-full h-50 object-cover"
              />
            </div>
            <div class="flex flex-col p-6 gap-2">
              <h3 class="text-sm text-[#909090]">
                {{ item.header }}
              </h3>
              <h3 class="font-semibold text-lg line-clamp-2">
                {{ item.title }}
              </h3>
              <p class="text-md text-[#909090] line-clamp-3">{{ item.desc }}</p>
              <span class="text-sm text-[#909090] mt-auto"
                >{{ item.date }} | &nbsp;<i class="pi pi-thumbs-up"></i>
                {{ item.followers }}</span
              >
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trendy News Section -->
    <section class="max-w-6xl mx-auto py-12">
      <div class="flex items-center justify-between">
        <h2 class="text-2xl md:text-3xl font-bold mb-8">
          {{ $t("message.learn.trendySection.sectionTitle") }}
        </h2>
        <button class="text-lg font-semibold">
          {{ $t("message.learn.viewMore") }}<i class="pi pi-angle-right"></i>
        </button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="(item, i) in trendyNewsPost"
          :key="i"
          class="text-white hover:border-[#00ff99] transition-all duration-200 cursor-pointer"
          @click="goToLearnArticlePage(item)"
        >
          <div class="flex flex-col h-full">
            <div>
              <img
                :src="`/images/learn/learn_trendy${i + 1}.webp`"
                alt="trendy_post"
                class="rounded-lg w-full h-50 object-cover"
              />
            </div>
            <div class="flex flex-col p-6 gap-2">
              <h3 class="text-sm text-[#909090]">
                {{ item.header }}
              </h3>
              <h3 class="font-semibold text-lg line-clamp-2">
                {{ item.title }}
              </h3>
              <p class="text-md text-[#909090] line-clamp-3">{{ item.desc }}</p>
              <span class="text-sm text-[#909090] mt-auto"
                >{{ item.date }} | &nbsp;<i class="pi pi-thumbs-up"></i>
                {{ item.followers }}</span
              >
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Product Section -->
    <section class="max-w-6xl mx-auto py-12">
      <div class="flex items-center justify-between">
        <h2 class="text-2xl md:text-3xl font-bold mb-8">
          {{ $t("message.learn.productSection.sectionTitle") }}
        </h2>
        <button class="text-lg font-semibold">
          {{ $t("message.learn.viewMore") }}<i class="pi pi-angle-right"></i>
        </button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="(item, i) in productsPost"
          :key="i"
          class="text-white hover:border-[#00ff99] transition-all duration-200 cursor-pointer"
          @click="goToLearnArticlePage(item)"
        >
          <div class="flex flex-col h-full">
            <div>
              <img
                :src="`/images/learn/learn_product${i + 1}.webp`"
                alt="product_post"
                class="rounded-lg w-full h-50 object-cover"
              />
            </div>
            <div class="flex flex-col p-6 gap-2">
              <h3 class="text-sm text-[#909090]">
                {{ item.header }}
              </h3>
              <h3 class="font-semibold text-lg line-clamp-2">
                {{ item.title }}
              </h3>
              <p class="text-md text-[#909090] line-clamp-3">{{ item.desc }}</p>
              <span class="text-sm text-[#909090] mt-auto"
                >{{ item.date }} | &nbsp;<i class="pi pi-thumbs-up"></i>
                {{ item.followers }}</span
              >
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trading Section -->
    <section class="max-w-6xl mx-auto py-12">
      <div class="flex items-center justify-between">
        <h2 class="text-2xl md:text-3xl font-bold mb-8">
          {{ $t("message.learn.tradingSection.sectionTitle") }}
        </h2>
        <button class="text-lg font-semibold">
          {{ $t("message.learn.viewMore") }}<i class="pi pi-angle-right"></i>
        </button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="(item, i) in tradingPost"
          :key="i"
          class="text-white hover:border-[#00ff99] transition-all duration-200 cursor-pointer"
          @click="goToLearnArticlePage(item)"
        >
          <div class="flex flex-col h-full">
            <div>
              <img
                :src="`/images/learn/learn_trading${i + 1}.webp`"
                alt="product_post"
                class="rounded-lg w-full h-50 object-cover"
              />
            </div>
            <div class="flex flex-col p-6 gap-2">
              <h3 class="text-sm text-[#909090]">
                {{ item.header }}
              </h3>
              <h3 class="font-semibold text-lg line-clamp-2">
                {{ item.title }}
              </h3>
              <p class="text-md text-[#909090] line-clamp-3">{{ item.desc }}</p>
              <span class="text-sm text-[#909090] mt-auto"
                >{{ item.date }} | &nbsp;<i class="pi pi-thumbs-up"></i>
                {{ item.followers }}</span
              >
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- All Topics Section -->
    <section class="max-w-6xl mx-auto py-12">
      <h2 class="text-2xl md:text-3xl font-bold mb-8">
        {{ $t("message.learn.allTopicsSection.sectionTitle") }}
      </h2>
      <div class="flex flex-wrap gap-3">
        <div
          v-for="(topic, i) in allTopicsPost"
          :key="i"
          type="info"
          class="border border-[#919191] hover:bg-white hover:text-black font-semibold px-4 py-2 rounded-full text-sm cursor-pointer transition-all duration-200"
          @click="goToTagPage(topic)"
        >
          {{ topic }}
        </div>
      </div>
    </section>
  </div>
</template>
<script>
export default {
  name: "LearnPage",
  computed: {
    featuredPost() {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];
      return messages && messages.message && messages.message.learn
        ? messages.message.learn.featured || []
        : [];
    },
    trendyNewsPost() {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];
      return messages && messages.message && messages.message.learn
        ? messages.message.learn.trendyNews || []
        : [];
    },
    productsPost() {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];
      return messages && messages.message && messages.message.learn
        ? messages.message.learn.products || []
        : [];
    },
    tradingPost() {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];
      return messages && messages.message && messages.message.learn
        ? messages.message.learn.trading || []
        : [];
    },
    allTopicsPost() {
      const lang = this.$i18n.locale;
      const messages = this.$i18n.messages[lang];
      return messages && messages.message && messages.message.learn
        ? messages.message.learn.topics || []
        : [];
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
  },
};
</script>
<style scoped>
.neon-shadow {
  box-shadow: 0 0 40px 10px #00ff99, 0 0 80px 20px #00ff99;
  background: rgba(24, 26, 32, 0.95);
}
</style>
