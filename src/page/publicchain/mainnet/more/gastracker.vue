<template>
    <div>
        <Header></Header>
        <div class="mt-[45px] w-full gap-[26px] grid grid-cols-1 lg:grid-cols-2">
            <overview></overview>
            <stats></stats>
        </div>
        <div class="mt-[50px] w-full">
            <div class="py-[17.5px] gas-tool flex gap-[9px]">
                <el-button :class="activeComp === 'BigEater' ? 'selected' : ''" @click="changeComp('BigEater')">Gas
                    大胃王</el-button>
                <el-button :class="activeComp === 'Consumer' ? 'selected' : ''" @click="changeComp('Consumer')">Gas
                    消费者</el-button>
            </div>
            <div class="mt-[29px]">
                <div class="flex justify-between">
                    <div>
                        <p v-if="activeComp === 'BigEater'" class="text-[22px] font-[500]">Top 50 Gas 大胃王</p>
                        <p v-if="activeComp === 'Consumer'" class="text-[22px] font-[500]">Top 50 Gas 消费者</p>
                        <p v-if="activeComp === 'BigEater'" class="text-[18px] font-[500] text-[#929292] mt-[3px]">统计时间内花费最多 Gas 的地址，数据每 10 分钟更新一次</p>
                        <p v-if="activeComp === 'Consumer'" class="text-[18px] font-[500] text-[#929292] mt-[3px]">统计时间内消耗最多 Gas 的合约和地址，数据每 10 分钟更新一次</p>
                    </div>
                    <div class="flex gap-[16px]">
                        <div class="timeRange-select">
                            <el-select class="" v-model="time">
                                <template #prefix>
                                    <div class="h-full flex items-center ml-[20px]">
                                        <p class="text-[15px] text-[#929292]">时间范围:</p>
                                    </div>
                                </template>
                                <el-option value="hour" label="每小时"></el-option>
                                <el-option value="day" label="每24小时"></el-option>
                                <el-option value="week" label="每周"></el-option>
                                <el-option value="month" label="每月"></el-option>
                            </el-select>
                        </div>
                        <div class="search">
                            <el-input placeholder="按地址搜索">
                                <template #prefix>
                                    <div class="h-full flex items-center ml-[12px]">
                                        <i class="pi pi-search text-black w-[20px] h-[20px] mt-[3px]"></i>
                                    </div>
                                </template>
                            </el-input>
                        </div>
                        <div class="w-[1.4px] h-[43px] bg-[#F3F3F3]">&nbsp;</div>
                        <div class="upload-button">
                            <el-button>
                                分享
                                <i class="pi pi-upload ml-[10px]"></i>
                            </el-button>
                        </div>
                    </div>
                </div>
                <div class="mt-[38px] mb-[49px]">
                    <component :is="activeComp"></component>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import Overview from './gas/overview.vue'
import Stats from './gas/stats.vue'
import BigEater from './gas/bigeater.vue'
import Consumer from './gas/consumer.vue'
import Header from './gas/header.vue'
export default {
    name: 'gas-tracker',
    components: {
        Overview,
        Stats,
        BigEater,
        Consumer,
        Header
    },
    data() {
        return { activeComp: 'BigEater', time: 'hour' }
    },
    methods: {
        changeComp(name) {
            this.activeComp = name
        }
    }
}
</script>

<style scoped>
.gas-tool /deep/ .el-button.selected {
    background-color: #000;
    color: #fff;
    border: none;
    border-radius: 5px;
    font-weight: normal;
    font-size: 18px;
    padding-top: 13px;
    padding-bottom: 13px;
}

.gas-tool /deep/ .el-button {
    background-color: #F3F3F3;
    color: #000;
    border: none;
    border-radius: 5px;
    font-size: 18px;
    padding: 13px;
}

.timeRange-select /deep/ .el-select input {
    font-size: 15px;
    padding-left: 90px;
    border-radius: 9999px;
    border-color: #F3F3F3;
    height: 42px;
    max-width: 200px;
}

.search /deep/ .el-input input {
    border: solid 1px #F3F3F3;
    border-radius: 9999px;
    padding-left: 45px !important;
    font-size: 15px;
    color: black;
    height: 42px;
    width: 240px;
}

.upload-button /deep/ .el-button {
    background-color: transparent;
    border-radius: 9999px;
    color: #000;
    border: solid 1px #F3F3F3;
    font-size: 15px;
    padding: 8.5px 20px;
    height: 43px;
}
</style>