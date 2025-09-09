<template>
    <div>
        <FaucetHome v-if="activeMenu === 'home'" :changeMenu="changeMenu" />
        <FaucetMint v-if="activeMenu === 'mint'" :changeMenu="changeMenu" />
        <FaucetGet v-if="activeMenu === 'get'" :changeMenu="changeMenu" />
    </div>
</template>
<script>
import FaucetHome from "./home.vue";
import FaucetMint from "./mint.vue";
import FaucetGet from "./get.vue";
export default {
    name: "faucet",
    components: {
        FaucetHome,
        FaucetMint,
        FaucetGet
    },
    data() {
        return {
            activeMenu: 'home'
        }
    },
    methods: {
        changeMenu(menu) { this.activeMenu = menu }
    }
}
</script>