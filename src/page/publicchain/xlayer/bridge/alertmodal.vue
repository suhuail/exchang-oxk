<template>
    <el-dialog :visible.sync="visible" width="30%" :before-close="handleClose">
        <template #title>
            <p class="text-[20px] font-[500]">风险提示</p>
        </template>
        <div class="mx-[10px]">
            <p class="text-[18px] font-[400] text-black">
                你将跳转至一个第三方平台
                (下称“第三方平台”)。当你使用该第三方平台或在平台上进行投资时，你同意对第三方平台的任何使用都将受到第三方平台条款的约束，并且你向第三方平台提供的任何信息都将受到第三方平台条款的约束，这些约束包括但不限于：用户协议、保密、数据隐私和安全相关的条款。请注意，除非另有明确书面声明，否则
                X Layer 及其关联方 (以下简称“X Layer”) 与第三方平台的所有者或运营商无任何关联。你理解并同意，X Layer
                对你因使用第三方平台而直接或间接造成的任何损失、损害或其他后果不承担责任。此外，X Layer
                不认可或审批第三方平台的内容、商品和服务，对此也不做出任何保证、陈述或承诺。
            </p>
            <p class="text-[18px] font-[400] text-black mt-[20px]">
                在连接至第三方平台前，请务必进行充分的尽职调查，包括获取专业建议。第三方平台具有一定的风险，这些风险可能导致你的资产价值损失或资产遗失。这些风险包括但不限于：智能合约风险、预言机风险、市场风险和监管风险。你还认可，通过连接至第三方平台，你的所有资产都可能暴露在以下主体的恶意或欺诈行为带来的风险中：a)
                第三方平台本身；b) 对第三方平台进行干扰的犯罪分子或第三方，其行为包括但不限于市场操纵、预留开发人员后门、拒绝服务攻击、欺骗、分布式拒绝服务攻击、恶意软件攻击、基于共识的攻击和网络钓鱼。</p>
        </div>
        <div class="flex justify-end gap-[10px] p-[15px]">
            <el-button type="default" @click="handleClose">取消</el-button>
            <el-button type="primary" @click="handleAgree">我同意</el-button>
        </div>
    </el-dialog>
</template>
<script>
export default {
    name: "alertmodal",
    props: {
        visible: {
            type: Boolean,
            default: false
        },
        onOK: {
            type: Function,
            default: () => {}
        }
    },
    methods: {
        handleClose() {
            this.$emit('update:visible', false);
        },
        handleAgree() {
            this.$emit('update:visible', false);
            this.onOK();
        }
    }
}
</script>
<style scoped>
/deep/ .el-button {
    width: 110px;
    height: 50px;
    font-size: 18px;
    font-weight: 400;
    border-radius: 999px;
}

/deep/ .el-button.el-button--default {
    background-color: #F3F3F3;
    color: #000;
    border: solid 1px #929292;
    font-size: 18px;
    font-weight: 400;
}

/deep/ .el-button.el-button--primary {
    background-color: black;
    color: #fff;
    border: none;
    font-size: 18px;
    font-weight: 400;
}

/deep/ .el-dialog {
    border-radius: 10px;
}
</style>
