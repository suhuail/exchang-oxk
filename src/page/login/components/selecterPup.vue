<!-- 选择区号组件 -->
<template>
  <div v-if="show">
    <div class="css-vp41bv">
      <div class="css-snh7a0">
        <div class="css-4pkril">
          <div class="css-1dcbbbv">
            <div class="modaltitle css-4cffwv">
              <div data-bn-type="text" class="css-e6jk6i"> {{$t('message.user.xuanzequhao')}}</div>
            </div>
            <svg
              @click="isClose"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              class="css-10uq0b5"
            >
              <path
                d="M6.697 4.575L4.575 6.697 9.88 12l-5.304 5.303 2.122 2.122L12 14.12l5.303 5.304 2.122-2.122L14.12 12l5.304-5.303-2.122-2.122L12 9.88 6.697 4.575z"
                fill="currentColor"
              ></path>
            </svg>
          </div>
          <div class="css-1ro0y7z">
            <VueCountryIntl v-model="cuntryCodes"/>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
  import { mapState } from 'vuex';
export default {
  name: "selector",
  data() {
    return {
      show: false,
      countryNum:'86'
    };
  },
  computed:{
      ...mapState({
          cuntryCode:state=>state.cuntryCode
      }),
     cuntryCodes:{
          get(){
             return this.cuntryCode
           },
           set(val){
             return   this.$store.commit('SETCUNTRYCODE',val)
           }
     }
  },
  watch:{
      cuntryCodes(val){
          if(val){
              this.show=false
          }
      }
  },
  methods: {
    isShow() {
      this.show = true;
    },
    isClose() {
      this.show = false;
    },
  },
};
</script>
<style scoped>
@import url("../../../assets/login/selector.css");
</style>
