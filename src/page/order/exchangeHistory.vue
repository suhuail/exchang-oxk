
<template>
      <div class="right-padding">
        <div class="right-title">{{ $t('message.user.duihuanlishi') }}</div>
        <!-- 列表内容 -->
        <div class="margin-top-bottom20">
            <el-table :data="tableData" class="width100" :header-cell-style="getRowClass" :row-style="rowStyles">
              <el-table-column prop="create_time" :label="$t('message.user.shijian')"></el-table-column>
              <el-table-column prop="symbol" :label="$t('message.user.maichu')">
                  <template slot-scope="scope">
                      <div>
                          {{ scope.row.amount }} {{ scope.row.symbol.toUpperCase()}}
                      </div>
                  </template>
              </el-table-column>
              <el-table-column prop="symbol_to" :label="$t('message.user.mairu')">
                  <template slot-scope="scope">
                      <div>
                          {{ scope.row.amount_to }} {{ scope.row.symbol_to.toUpperCase()}}
                      </div>
                  </template>
              </el-table-column>
              <el-table-column prop="state" :label="$t('message.user.zhuangtai')">
                <template slot-scope="scope">
                    <div style="color:green;" v-if="scope.row.state=='created'">{{ $t('message.user.yiwancheng') }}</div>
                </template>
              </el-table-column>
            </el-table>
          <!-- 分页 -->
          <div class="page-box">
            <i class="el-icon-arrow-left arrow-left-icon mouse-cursor" @click="lastBtn" v-if="pageNum>1"></i>
            <i class="el-icon-arrow-left arrow-left-icon"  v-if="pageNum==1"></i>
            <span class="page-num">{{ pageNum }}</span>
            <i class="el-icon-arrow-right arrow-right-icon mouse-cursor" @click="nextBtn" v-if="tableLength>0"></i>
            <i class="el-icon-arrow-right arrow-right-icon"  v-if="tableLength==0"></i>
          </div>
        </div>
    </div>
</template>
<script>
export default {
  name:"exchangeHistory",
  data() {
    return {
      tableData:[],//列表数组
      total:0,
      pageNum:1,
      tableLength:0,
    };
  },
  mounted() {
    this.getList();
  },
  methods: {
    //获取列表数据
    getList() {
      this.$fetch("api/exchangeapplyorder!list.action",{
        page_no:this.pageNum
      }).then((res)=>{
        this.tableData = res.data;
        this.tableLength = res.data.length;
      });
    },
    lastBtn() {
      this.pageNum--;
      this.getList();
    },
    nextBtn() {
      this.pageNum++;
      this.getList();
    },
    //给表头设置边框线
    getRowClass({ rowIndex,columnIndex}){
      if(rowIndex == 0){
        return "border-top:1px solid #EBEEF5"
      }
    },
    //行高修改，需以对象形式返回
    rowStyles({ row,rowIndex}){
      let styleJson = {
        "height":"50px"
      }
      return styleJson;
    },
    OnClickPre() {
      this.$router.go(-1);
    },
  },
};
</script>

