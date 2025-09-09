<template>
    <div class="asset-box">
        <div class="assets-title flex-row-center">
            <p> {{ $t('message.user.zongzicanguzhi') }}</p>
            <div  class="margin-left10 mouse-cursor"  @click.stop="smallEyes">
                <img src="../../../assets/newImages/icon-image/wallet-overview/eyeClose.png" width="28px" height="28px"  v-show="eyetel"/>
                <img src="../../../assets/newImages/icon-image/wallet-overview/eyeOpen.png"  width="28px" height="28px" v-show="!eyetel"/>
            </div>
        </div>
        <div class="assets-size" v-if="!eyetel">
            <span class="assets-black">{{ total }}</span>
            <span class="assets-grey">≈ {{ exchangerateValue.currency_symbol }} {{ (total * exchangerateValue.rate).toFixed(2) }}</span>
        </div>
        <div class="assets-size" v-else>
            <span class="assets-black">********</span>
            <span class="assets-grey">≈ {{ exchangerateValue.currency_symbol }} ********</span>
        </div>
    </div>
</template>

<script>
export default {
    data () {
        return {
            total:0,
            eyetel:false
        }
    },
    mounted() {
        this.getAssetsAll();
    },
    computed: {
        exchangerateValue() {
            return this.$store.state.exchangerateValue
        }
    },

    methods:{
        getAssetsAll() {
            this.$fetch("api/assets!getAll.action")
                .then((res) => {
                if (res.code == 0) {
                   this.total = res.data.total;
                }
            });
        },
        smallEyes() {
            this.eyetel = !this.eyetel;
        }

    }
}
</script>
