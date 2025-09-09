<template>
      <div class="right-padding">
        <div class="right-title">{{ $t('message.user.licailishi') }}</div>
        <el-tabs v-model="activeName" style="margin-top:15px;">
            <el-tab-pane :label="$t('message.user.jijinlicai')" name="financial">
             <el-table :data="tableData" class="width100"  :row-style="rowStyles">
                    <el-table-column prop="close_timeStr" :label="$t('message.user.shuhuishijian')"></el-table-column>
                    <el-table-column prop="order_no" :label="$t('message.user.dingdanhao')"></el-table-column>
                    <el-table-column prop="amount" :label="$t('message.user.tuoguanshijian')+'/' +$t('message.user.tuoguanjine')">
                        <template slot-scope="scope">
                        <div>
                            <span class="green">{{ scope.row.amount }} (USDT)</span>
                            <span> {{ scope.row.cycle}} {{ $t('message.user.tian') }}</span>
                        </div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="daily_rate" :label="$t('message.user.dangrishouyi')">
                        <template slot-scope="scope">
                        <div>
                            {{ scope.row.daily_rate }} %
                        </div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="symbol_to" :label="$t('message.user.yihuoli')">
                        <template slot-scope="scope">
                        <div>
                            {{ scope.row.profit }}（USDT）
                        </div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="symbol_to" :label="$t('message.user.shengyutianshu')">
                        <template slot-scope="scope">
                        <div>
                            {{ scope.row.days }} {{ $t('message.user.tian') }}
                        </div>
                        </template>
                    </el-table-column>
                    <!-- <el-table-column prop="state" label="操作">
                        <template slot-scope="scope">
                            <el-button @click="goDetail(scope.row.order_no)">详情</el-button>
                        </template>
                    </el-table-column>           -->
                </el-table>
            </el-tab-pane>
            <el-tab-pane :label="$t('message.user.kuangchisuocang')" name="miner">
                <el-table :data="mineData" class="width100" :header-cell-style="getRowClass" :row-style="rowStyles" >
                    <el-table-column prop="order_no" :label="$t('message.user.dingdanhao')"></el-table-column>
                    <el-table-column prop="create_time" :label="$t('message.user.tuoguanshijian')"></el-table-column>
                    <!-- 简体中文：miner_name，繁体：miner_name_cn 英文：miner_name_cn -->
                    <el-table-column prop="miner_name" :label="$t('message.user.kuangjimingcheng')"></el-table-column>
                    <el-table-column prop="amount" :label="$t('message.user.suocangjine')">
                        <template slot-scope="scope">
                        <div>
                            <span>{{ scope.row.amount }} ({{scope.row.buyCurrency.toUpperCase()}})</span>
                        </div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="cycle" :label="$t('message.user.zhouqi')">
                        <template slot-scope="scope">
                        <div>
                            {{ scope.row.cycle==0 ?$t('message.user.wuqixian'):scope.row.cycle }} %
                        </div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="daily_rate" :label="$t('message.user.dangrishouyi')">
                        <template slot-scope="scope">
                        <div>
                            {{ scope.row.daily_rate }} %
                        </div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="symbol_to" :label="$t('message.user.yihuoli')">
                        <template slot-scope="scope">
                        <div>
                            {{ scope.row.profit }} （{{scope.row.outputCurrency.toUpperCase()}}）
                        </div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="symbol_to" :label="$t('message.user.shengyutianshu')">
                        <template slot-scope="scope">
                        <div>
                            {{ scope.row.days }} {{ $t('message.user.tian') }}
                        </div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="state" :label="$t('message.user.jiesuo')">
                        <template slot-scope="scope">
                        <div>
                            {{ scope.row.state=='1'?$t('message.user.shoudongjiesuo'):$t('message.user.yijiesuo') }}
                        </div>
                        </template>
                    </el-table-column>
                </el-table>
            </el-tab-pane>
        </el-tabs>
     </div>
</template>

<script>
    export default{
        name:"financialHistory",
        data() {
            return {
                activeName:'financial',
                tableData:[],
                mineData:[],
            }
        },
        mounted() {
            if(this.$route.query.type){
                this.activeName = this.$route.query.type;
            }
            this.getList();
            this.getMineList();
        },
        methods:{
            //基金理财列表，state=2为已赎回的
            getList() {
                this.$fetch("api/financeOrder!list.action",{
                    state:2,
                    page_no:1
                }).then((res)=>{
                    this.tableData = res.data;
                });
            },
            //矿池锁仓列表,state=2为已解锁的
            getMineList() {
                this.$fetch("api/minerOrder!list.action",{
                    state:2,
                    page_no:1
                }).then((res)=>{
                    this.mineData = res.data;
                });
            },
            //理财详情
            goDetail() {

            },
            //矿池详情
            goMineDetail() {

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
        }
    }
</script>


