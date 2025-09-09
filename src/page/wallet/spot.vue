<!-- 现货账户 -->
<template>
  <div class="right-view">
      <div class="right-header">
          <div class="right-header-box">
              <div>{{ $t('message.user.xianhuozhanghu') }}</div>
              <div>
                <el-button type="primary" style="width:100px;margin-right:10px;" @click="goRecharge">{{ $t('message.user.chongzhi') }}</el-button>    
                <button class="light-grey-button"  @click="goWithdraw">{{ $t('message.user.tixian') }}</button>
                <button class="light-grey-button"  @click="goExchange">{{ $t('message.user.duihuan') }}</button>
              </div>
          </div>
      </div>
      <div class="padding-left-right20">
          <total-assets></total-assets>
      </div>
      <div class="padding-left-right20 margin-top20">
        <div class="margin-bottom20">
            <el-input style="width:200px;margin-right:10px;"
              :placeholder="$t('message.user.sousuobizhong')"
              v-model="searchValue"
              @keyup.enter.native="searchBtn"
              >
            </el-input>
            <el-button type="primary"  @click="searchBtn">{{ $t('message.user.chaxun') }}</el-button>
            <el-checkbox v-model="checked"  @change="changeCheckbox" class="check-view">{{ $t('message.user.yincangzichan') }}</el-checkbox>
        </div>
        <el-table
            stripe
            :data="walletList"
            style="width: 100%;"
            class="table_all"
          >
            <el-table-column prop="symbol" :label="$t('message.user.bizhong')" sortable>
              <template slot-scope="scope">
                <div class="flex-row-center">
                  <el-image
                    :src="
                      require('../../../public/symbol/' +
                        scope.row.symbol.toLowerCase() +
                        '.png')
                    "
                    class="img-style"
                  ></el-image>
                  <span
                    class="itemContentCenter"
                    style="margin-left: 5px;"
                    >{{ scope.row.symbol.toUpperCase() }}</span
                  >
                </div>
              </template>
            </el-table-column>
            <el-table-column :label="$t('message.user.keyong')" prop="usable" sortable>
            </el-table-column>
            <el-table-column :label="$t('message.home.suocang')" prop="lock_amount"> </el-table-column>
            <el-table-column :label="$t('message.user.dongjie')" >
              <template slot-scope="scope">
                <div>{{ scope.row.freeze_amount + scope.row.frozenAmount }}</div>
              </template>
            </el-table-column>           
        </el-table>
      </div>
  </div>
</template>
<script>
import totalAssets from './components/totalAssets.vue';
export default {
components: { totalAssets },
name:"spot",
data() {
  return {
    MenuChooseIndex: 0,
    total: 0,
    walletList: [],
    searchValue:"",
    checked:false
  };
},
mounted() {
  this.getAssetsAll();
  this.getWalletList();
},
methods: {
  goRecharge() {
    this.$router.push({
      path:"/recharge"
    });
  },
  goWithdraw() {
    this.$router.push({
      path:"/withdraw"
    });
  },
  goExchange() {
    this.$router.push({
      path:"/exchange"
    });
  },
  //总账户资产
  getAssetsAll() {
    this.$fetch("api/assets!getAll.action")
      .then((res) => {
        if (res.code == 0) {
          this.total = res.data.total;
        }
      });
  },
  //获取钱包币种列表
  getWalletList() {
    this.$fetch("api/wallet!getAll.action")
      .then((res) => {        
        this.walletList = res.data.extends;
      });
  },
  //搜索币种
  searchBtn() {
    if(this.searchValue!=""){
        let searchArr = [];
        let j = 0;
        for(let i in this.walletList){
          if(this.walletList[i].symbol == this.searchValue || this.walletList[i].symbol.toLowerCase() == this.searchValue.toLowerCase()){
            searchArr[j++] = this.walletList[i]
          }
        }
        this.walletList = searchArr;
    }else{
      this.getWalletList();
    }
  },
  //隐藏0资产
  changeCheckbox() {
    if(this.checked){
        let searchArr = [];
        let j = 0;
        for(let i in this.walletList){
          if(this.walletList[i].value != 0){
            searchArr[j++] = this.walletList[i]
          }
        }
        this.walletList = searchArr;
    }else{
      this.getWalletList();
    }
  }
},
};
</script>
<style scoped lang="css">
.img-style {
width: 30px;
height: auto;
}
.table_all >>> th.el-table__cell {
background-color: #fafafa;
}
.check-view{
margin-left:50px;
}
</style>
