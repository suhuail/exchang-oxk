<template>
    <div>
        <router-view></router-view>
        <Footer />
    </div>
</template>

<script>
import Footer from './footer.vue';
export default {
    name: "xlayer",
    components: {
        Footer
    },
}
</script>