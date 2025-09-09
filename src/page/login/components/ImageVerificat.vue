<!-- 图片验证组件 -->
<template>
  <el-dialog
    :title="$t('message.home.tupianyanzheng')"
    :visible.sync="isShow"
    width="380px"
    :close-on-click-modal="false"
    center
  >
    <div>
      <slide-verify
        ref="slideblock"
        @again="onAgain"
        @fulfilled="onFulfilled"
        @success="onSuccess"
        @fail="onFail"
        @refresh="onRefresh"
        :slider-text="text"
        :accuracy="accuracy"
      ></slide-verify>
    </div>
  </el-dialog>
</template>

<script>
import Axios from "@/api/login/login";
export default {
  name: "ImageVerificat",
  data() {
    return {
      isShow:false,
      registObj:{},
      centerDialogVisible: true,
      msg: "",
      text: this.$t('message.home.xiangyouhuadong'),
      // 精确度小，可允许的误差范围小；为1时，则表示滑块要与凹槽完全重叠，才能验证成功。默认值为5
      accuracy: 5,
    };
  },
  methods: {
    isShowFunc(data,params){
      if(Object.keys(params).length>0){
         this.registObj=params
      }
      this.isShow=!this.isShow;
      this.$refs.slideblock.reset();
    },
    onSuccess() {
      this.$message.success(this.$t('message.home.tupianyanzhengtongguo'))
      if(Object.keys(this.registObj).length>0){
           Axios.accountRegister({...this.registObj}).then(res=>{
             if(res.code=='0'){
               this.$message.success(this.$t('message.home.zhucechenggong'));
               this.$router.push("/login");
             }else{
              //  this.$message.error(res.msg)
               this.isShow=!this.isShow
             }
      })
      }


    },
    onFail() {
      this.$message.error(this.$t('message.home.yanzhengbutonguo'))
      this.msg = this.$t('message.home.yanzhengbutonguo');
    },
    onRefresh() {
      this.msg = "";
    },
    onFulfilled() {
      
    },
    onAgain() {
      this.$message.error(this.$t('message.home.yanzhengbutonguo'))
      this.msg = "try again";
      // 刷新
      this.$refs.slideblock.reset();
    },
    handleClick() {
      this.$refs.slideblock.reset();
    },
  },
};
</script>
<style lang="css" scoped>
.css-vp41bv {
  /* box-sizing: border-box;
  margin: 0px;
  min-width: 0px;
  display: flex;
  position: fixed;
  align-items: center;
  justify-content: center;
  z-index: 1200;
  inset: 0px;
  background-color: rgba(0, 0, 0, 0.5); */
}
</style>
