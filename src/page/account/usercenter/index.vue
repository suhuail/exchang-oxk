<template>
  <main class="usercenter-page">
    <div class="header">
      <div class="left">
        <div class="avatar">7</div>
        <div class="info">
          <span class="name">779***@qq.com</span>
          <div class="safa">
            <span><i class="el-icon-check"></i> 2024/09/29完成身份认证 </span>
            <span><i class="el-icon-check"></i> 手机 </span>
            <span><i class="el-icon-check"></i> 电子邮件 </span>
          </div>
          <div class="register-info">
            <img
              style="width: 22px;height: 15.71px;"
              src="~@/assets/images/account/china.png"
            />
            <span>
              中国
              <el-divider direction="vertical" class="divider1"></el-divider>
              注册日期:2024/09/27
            </span>
          </div>
        </div>
      </div>
      <el-popover placement="bottom-end" width="362" trigger="click">
        <el-button slot="reference" class="share-btn">
          <div style="display: flex;align-items: center;gap: 5px;">
            <img
              style="width: 18px;height: 18px;"
              src="~@/assets/images/account/分享.png"
            />
            分享
          </div>
        </el-button>
        <div class="share">
          <span>分享到</span>
          <div
            class="flex gap-28"
            style="margin-top: 33px;font-family: Inter;font-weight: 400;font-size: 16px;line-height: 100%;letter-spacing: 0%;text-align: center;"
          >
            <div class="flex flex-col gap-8 items-center">
              <img
                style="width: 50px;height: 50px;"
                src="~@/assets/images/account/qq.png"
              />
              <span>QQ</span>
            </div>
            <div class="flex flex-col gap-8 items-center">
              <img
                style="width: 50px;height: 50px;"
                src="~@/assets/images/account/weibo.png"
              />
              <span>微博</span>
            </div>
          </div>
          <el-input
            style="margin-top: 44px;"
            value="https://www.chouyi.social/p2p/a..."
            readonly
            prefix-icon="el-icon-copy-documen"
          >
          </el-input>
        </div>
      </el-popover>
    </div>
    <div class="content">
      <div class="card">
        <div class="panel">
          <span class="title">近 30天</span>
          <div>
            <span>
              成交单数 (近 30 天)
              <el-tooltip
                class="item"
                effect="dark"
                content="近30天内完成的订单数量（包括购买和出售）"
                placement="bottom"
              >
                <i class="el-icon-warning-outline"> </i>
              </el-tooltip>
            </span>
            <span>0</span>
          </div>
          <div>
            <span class="buy-tag"> 购买 </span>
            <span>0</span>
          </div>
          <div>
            <span class="sell-tag"> 出售 </span>
            <span>0</span>
          </div>
          <div>
            <span>
              成交率 (近 30 天)
              <el-tooltip
                class="item"
                effect="dark"
                content="近30天内完成的订单占所有订单的百分比"
                placement="bottom"
              >
                <i class="el-icon-warning-outline"> </i>
              </el-tooltip>
            </span>
            <span>0.00% <i class="el-icon-arrow-right"></i></span>
          </div>

          <div>
            <span class="buy-tag"> 购买 </span>
            <span>0</span>
          </div>
          <div>
            <span class="sell-tag"> 出售 </span>
            <span>0</span>
          </div>
          <div>
            <span>
              交易对手数 (近 30 天)
              <el-tooltip
                class="item"
                effect="dark"
                content="近 30 天内与之交易过的用户数量"
                placement="bottom"
              >
                <i class="el-icon-warning-outline"> </i>
              </el-tooltip>
            </span>
            <span>0</span>
          </div>
        </div>
        <div class="panel">
          <span class="title">总计</span>
          <div>
            <span>
              总成交单数
              <el-tooltip
                class="item"
                effect="dark"
                content="自加入欧易以来已完成的购买及出售订单总数"
                placement="bottom"
              >
                <i class="el-icon-warning-outline"> </i>
              </el-tooltip>
            </span>
            <span>1</span>
          </div>
          <div>
            <span>
              交易总额 （USD）
              <el-tooltip
                class="item"
                effect="dark"
                content="过去 6个月内已完成的购买及出售订单总金额 (以美元计）"
                placement="bottom"
              >
                <i class="el-icon-warning-outline"> </i>
              </el-tooltip>
            </span>
            <span>1.38</span>
          </div>
          <div>
            <span>
              总成交率

              <el-tooltip
                class="item"
                effect="dark"
                content="已完成订单占全部订单的百分比"
                placement="bottom"
              >
                <i class="el-icon-warning-outline"> </i>
              </el-tooltip>
            </span>
            <span>16.66% <i class="el-icon-arrow-right"></i></span>
          </div>
          <div>
            <span> 平均付款时间 <i class="el-icon-warning-outline"> </i> </span>
            <span>2m23s</span>
          </div>
          <div>
            <span> 平均放币时间 <i class="el-icon-warning-outline"> </i> </span>
            <span>0s</span>
          </div>
        </div>
        <div class="panel">
          <span class="title">总计</span>

          <div>
            <span> 粉丝 </span>
            <span>1</span>
          </div>
          <div>
            <span> 被拉黒次数 </span>
            <span>1</span>
          </div>
        </div>
      </div>
      <span class="personal-settings">个人设置</span>
      <div class="card card-col">
        <span class="title1">安全设置</span>
        <div class="cell">
          <div class="title-box">
            <span class="title">C2C 交易时效验证</span>
            <span class="sub-title"
              >设置交易验证频率。验证码将通过邮件、短信或身份验证 App
              发送。</span
            >
          </div>
          <div class="ext">
            始终需要验证
            <i class="el-icon-arrow-right"></i>
          </div>
        </div>
      </div>

      <div class="card card-col" style="margin-top: 23px;">
        <span class="title1">C2C 视频认证</span>
        <div class="cell">
          <div class="title-box">
            <span class="title"
              >完成视频认证，请下载欧易 APP，前往“C2℃ 交易 > 我的 >
              视频认证”。</span
            >
          </div>
          <div
            class="ext"
            style="color: #4285F4;"
            @click="videoAuthenticationDialog.visible = true"
          >
            了解更多
          </div>
        </div>
      </div>
      <div class="card card-col" style="margin-top: 23px;">
        <div
          class="title1"
          style="border-width: 0;margin-bottom:0 ;padding-bottom: 26px;"
        >
          <span>收款账户管理</span>
          <el-button class="button" round> + 添加收款账户 </el-button>
        </div>
        <div class="flex gap-20 items-center">
          <el-select :value="'item.value'" placeholder="请选择">
            <el-option label="全部" value="item.value"> </el-option>
          </el-select>
          <el-input
            style="width: 355px;"
            prefix-icon="el-icon-search"
            placeholder="姓名/账号"
          ></el-input>
        </div>
        <el-alert class="alert mt-20" :closable="false">
          <i class="el-icon-warning" style=""></i>
          请确保您设置的账户为本人实名账户，非本人实名账户收款会导致订单失败且账号被冻结
        </el-alert>

        <el-table class="w-full mt-20 table" :data="[1]">
          <el-table-column label="收款方式">
            <template #default="{}">
              <div class="flex flex-col gap-10">
                <div>
                  <el-tag class="text-black" type="info" size="small"
                    >CNY</el-tag
                  >
                </div>
                <div class="flex items-center gap-8 payment-method">
                  支付宝
                  <el-tag class="text-black" type="info" size="mini"
                    >即时付款</el-tag
                  >
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="账户名称">
            <template #default="{}"> 李薇恩 </template>
          </el-table-column>
          <el-table-column label="账户详情">
            <template #default="{}"> 18539258588 </template>
          </el-table-column>
          <el-table-column label="关联委托单数">
            <template #default="{}"> 0 </template>
          </el-table-column>
          <el-table-column label="最近7天卖单成交宰">
            <template #default="{}"> -- </template>
          </el-table-column>
          <el-table-column label="收款金额(24小时)">
            <template #default="{}"> 0 cny </template>
          </el-table-column>
          <el-table-column label="操作" align="right">
            <template #default="{}">
              <div class="flex gap-20 items-center">
                <img class="btn" src="~@/assets/images/account/上.png" />
                <img
                  @click="onEditReceivingAccount"
                  class="btn"
                  src="~@/assets/images/account/编辑.png"
                />
                <img class="btn" src="~@/assets/images/account/删除.png" />
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="card card-col" style="margin-top: 23px;">
        <span
          class="title1"
          style="margin: 0;padding-bottom: 0px;border-width: 0;margin-bottom: 46px;"
        >
          <div style="display: flex;flex-direction: column;gap: 23px;">
            <span class="flex flex-col">
              管理快捷回复
              <span class="sub-title">
                您可以创建、编辑或删除您的快捷回复消息，并随时在聊天功能中使用它们。您最多可以创建
                15 条快捷回复。
              </span>
            </span>
          </div>
          <el-button class="button" round> + 创建快捷回复 </el-button>
        </span>
        <span class="title1" style="">
          <div style="display: flex;flex-direction: column;gap: 23px;">
            <span style="font-size: 18px;font-weight: 400;">
              您的收款账号异常，不能正常给您转账，请提供新的收款账号。
            </span>
          </div>
          <div class="flex gap-20 items-center">
            <img class="btn size-22" src="~@/assets/images/account/编辑.png" />
            <img class="btn size-22" src="~@/assets/images/account/删除.png" />
          </div>
        </span>

        <span
          class="title1"
          style="border-width: 0;margin-bottom: 0px;padding-bottom: 0px;"
        >
          <div style="display: flex;flex-direction: column;gap: 23px;">
            <span style="font-size: 18px;font-weight: 400;">
              我已经完成付款，请尽快确认收款。
            </span>
          </div>
          <div class="flex gap-20 items-center">
            <img
              @click="wuickReplyDialog.visible=true"
              class="btn size-22"
              src="~@/assets/images/account/上.png"
            />
            <img
              @click="wuickReplyDialog.visible=true"
              class="btn size-22"
              src="~@/assets/images/account/编辑.png"
            />
            <img @click="onConfirmDeleteQuickReply" class="btn size-22" src="~@/assets/images/account/删除.png" />
          </div>
        </span>
      </div>
      <div class="card card-col" style="margin-top: 23px;">
        <div class="flex items-center">
          <el-tabs class="tabs flex-1" v-model="tabValue">
            <el-tab-pane b-pane label="关注" name="1"> </el-tab-pane>
            <el-tab-pane label="拉黑名单" name="2"> </el-tab-pane>
            <el-tab-pane label="一举报用户" name="3"> </el-tab-pane>
          </el-tabs>
          <el-input
            v-if="tabValue==='2'"
            class="!w-[355px]"
            placeholder="请输入想要拉黑的用户id"
            prefix-icon="el-icon-search"
          >
          </el-input>

          <el-button v-else-if="tabValue==='3'" class="button" round>
            + 举报用户
          </el-button>
        </div>
        <el-table v-show="tabValue==='1'" class="w-full table" :data="[1]">
          <el-table-column label="关注用户">
            <template #default="{}">
              <div class="flex items-center gap-10">
                <span class="link">金地资本</span>
                <img
                  style="width: 18px;height: 18px;"
                  src="~@/assets/images/account/icon1.png"
                  class="btn"
                />
              </div>
            </template>
          </el-table-column>
          <el-table-column label="身份等级">
            <template #default="{}"> 级别3 </template>
          </el-table-column>
          <el-table-column label="注册时间">
            <template #default="{}"> 2022/10/17 </template>
          </el-table-column>

          <el-table-column label="操作" align="right">
            <template #default="{}">
              <a href="#" class="link" @click="onCancelFollow">取消关注</a>
            </template>
          </el-table-column>
        </el-table>
        <el-table v-show="tabValue==='2'" class="w-full table" :data="[]">
          <div slot="empty" class="flex flex-col items-center py-[32px]">
            <img
              class=" w-[200px] h-[200px]"
              src="~@/assets/images/empty.png"
            />
            <div class=" font-bold text-[24px] text-black">暂无记录</div>
            <div class=" text-[#929292] text-[24px]">
              拉黑商家，您将不再看到对方的委托单。
            </div>
          </div>
          <el-table-column label="法币用戶 id"> </el-table-column>
          <el-table-column label="拉黑对象(完成单数/完成率)"> </el-table-column>
          <el-table-column label="平均付款时间"> </el-table-column>
          <el-table-column label="平均放币时间"> </el-table-column>
          <el-table-column label="操作" align="right"> </el-table-column>
        </el-table>
        <el-table v-show="tabValue==='3'" class="w-full table" :data="[]">
          <div slot="empty" class="flex flex-col items-center py-[32px]">
            <img
              class=" w-[200px] h-[200px]"
              src="~@/assets/images/empty.png"
            />
            <div class=" font-bold text-[24px] text-black">暂无记录</div>
          </div>
          <el-table-column label="关注用户"> </el-table-column>
          <el-table-column label="举报时间"> </el-table-column>
          <el-table-column label="举报状态"> </el-table-column>
        </el-table>
      </div>
    </div>

    <!-- 收款账户 -->
    <el-dialog
      :title="receivingAccountDialog.type === 'add' ? '添加收款账户' : '编辑收款账户'"
      :visible="receivingAccountDialog.visible"
      custom-class=" !rounded-[10px] "
      width="562px"
      @close="receivingAccountDialog.visible = false"
    >
      <el-form label-position="top">
        <el-form-item label="姓名" required>
          <el-input></el-input>
        </el-form-item>
        <el-form-item label="支付宝账号" required>
          <el-input></el-input>
        </el-form-item>
        <el-form-item label="二维码">
          <el-upload
            class="w-full"
            action="#"
            accept="image/*"
            :show-file-list="false"
          >
            <div
              class="w-[219px] h-[152px] border-dashed border-[#929292] border-[1px] flex flex-col items-center justify-center"
            >
              <img v-if="imageUrl" :src="imageUrl" class="avatar" />
              <template v-else>
                <span class="link">上传文件</span>
                <span class="text-[18px] ">可直接进行拖拽</span>
              </template>
            </div>
          </el-upload>
        </el-form-item>
      </el-form>

      <span slot="footer" class="dialog-footer">
        <el-button round @click="receivingAccountDialog.visible = false"
          >取消</el-button
        >
        <el-button
          class="bg-black text-white"
          type="primary"
          round
          @click="receivingAccountDialog.visible = false"
        >
          确认修改
        </el-button>
      </span>
    </el-dialog>

    <!-- 视频认证 -->
    <el-dialog
      title=""
      :visible.sync="videoAuthenticationDialog.visible"
      custom-class="!rounded-[10px]"
      width="562px"
    >
      <div class="flex flex-col items-center px-[32px]">
        <img
          class="w-[244px] h-[236px]"
          src="~@/assets/images/account/视频认证.png"
        />

        <span class="text-[32px] font-bold">视频认证</span>

        <span class="text-[18px] text-[#929292] mt-[35px]">
          完成视频认证后，您将可以在 C2C 交易中发布更高金额的委托单。
        </span>
        <div
          class="w-full py-[16px] px-[14px] bg-[#F9F9F9] flex flex-col gap-[11px] text-black text-[14px]"
        >
          <div class="flex items-center justify-between">
            <span>总交易限额</span>
            <span>无限额</span>
          </div>
          <div class="flex items-center justify-between">
            <span>总交易限额</span>
            <span>无限额</span>
          </div>
        </div>

        <el-button
          class="bg-black text-white w-full !mt-[47px]"
          type="primary"
          round
          @click="videoAuthenticationDialog.visible = false"
        >
          好的
        </el-button>
      </div>
    </el-dialog>

    <!-- 编辑快捷回复 -->
    <el-dialog
      title="编辑快捷回复"
      :visible="wuickReplyDialog.visible"
      custom-class=" !rounded-[10px] "
      width="562px"
      @close="wuickReplyDialog.visible = false"
    >
      <el-input
        type="textarea"
        value="您的收款账户异常，不能正常给您转账，请提供新的收款账号。"
        placeholder=""
        maxlength="1000"
      >
      </el-input>
      <span slot="footer" class="dialog-footer">
        <el-button round @click="wuickReplyDialog.visible = false"
          >取消</el-button
        >
        <el-button
          class="bg-black text-white"
          type="primary"
          round
          @click="wuickReplyDialog.visible = false"
        >
          更新
        </el-button>
      </span>
    </el-dialog>

    <!--  confirm-->
    <el-dialog
      :visible.sync="confirmDialog.visible"
      class=" "
      custom-class="!rounded-[10px] [&>.el-dialog__header]:hidden"
      width="562px"
      :show-close="false"
    >
      <div class="flex flex-col  px-[32px]">
        <span v-if="confirmDialog.title" class="mb-[46px]  text-[22px] font-bold flex items-center gap-[16px]">
          <i
            v-if="confirmDialog.icon"
            class="el-icon-info text-[#F6921A] text-[26px]"
          ></i>
          {{ confirmDialog.title }}
        </span>
        <span class="text-[18px] text-[#929292]">
          {{ confirmDialog.content }}
        </span>
      </div>

      <span
        v-if="confirmDialog.cancelText||confirmDialog.confirmText"
        slot="footer"
        class="dialog-footer"
      >
        <el-button
          v-if="confirmDialog.cancelText"
          round
          @click="confirmDialog.visible = false"
        >
          {{ confirmDialog.cancelText }}
        </el-button>
        <el-button
          v-if="confirmDialog.confirmText"
          class="bg-black text-white"
          :class="confirmDialog.confirmClass"
          type="primary"
          round
          @click="confirmDialog.visible = false"
        >
          {{ confirmDialog.confirmText }}
        </el-button>
      </span>
    </el-dialog>
  </main>
</template>
<script>

export default {
  name: "UserCenter",
  data() {
    return {
      tabValue:'1',
      receivingAccountDialog:{
        visible:false,
        type:'add', // add, edit
      },
      confirmDialog: {
        visible: false,
        title: "",
        content: "",
        icon:false,
        confirmText: "确定",
        cancelText: "取消",
      },
      // 编辑快捷回复
      wuickReplyDialog:{
        visible:false
      },
      // 视频认证
      videoAuthenticationDialog:{
        visible:false
      }
    };
  },
  created() {},
  methods: {
    onEditReceivingAccount(){
      this.receivingAccountDialog.visible = true;
      this.receivingAccountDialog.type = 'edit';
    },
    // 取消关注
    onCancelFollow() {
      this.confirmDialog.visible = true;
      this.confirmDialog.title = "取消关注";
      this.confirmDialog.content = "确定取消关注该用户";
      this.confirmDialog.confirmText = "确定";
      this.confirmDialog.cancelText = "取消";
    },
    // 确认解绑
    onConfirmUnbind() {
      this.confirmDialog.visible = true;
      this.confirmDialog.title = "确认解绑吗？";
      this.confirmDialog.content = "您需要添加至少一种支付方式来接收买家的资金";
      this.confirmDialog.confirmText = "确定";
      this.confirmDialog.confirmClass = "!text-[#F6465D]";
      this.confirmDialog.cancelText = "取消";
    },
    // 确定要删除快捷回复
    onConfirmDeleteQuickReply() {
      this.confirmDialog.visible = true;
      this.confirmDialog.title = "";
      this.confirmDialog.content = "您确定要删除这条快捷回复吗？";
      this.confirmDialog.confirmText = "删除";
      this.confirmDialog.cancelText = "取消";
    },
  },
};
</script>
<style scoped lang="css">
.usercenter-page .header{
    background-color: #FFFFFF;
    padding: 42px 149px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
}
.usercenter-page .header .left {
    display: flex;
    gap: 24px;
}
.usercenter-page .header .avatar {
    width: 62px;
    height: 62px;
    border-radius: 50%;
    background-color: #F5F7FE;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: PingFang HK;
    font-weight: 600;
    font-size: 36px;
    line-height: 100%;
    letter-spacing: 0%;
}
.usercenter-page .header .info {
    display: flex;
    flex-direction: column;
    gap: 7px;
}
.usercenter-page .header .info .name {
    font-family: PingFang HK;
    font-weight: 400;
    font-size: 24px;
    line-height: 100%;
    letter-spacing: 0%;
    color: #000000;
}
.usercenter-page .header .info .safa{
    display: flex;
    align-items: center;
    gap: 12px;

    font-family: PingFang HK;
    font-weight: 400;
    font-size: 16px;
    line-height: 18px;
    letter-spacing: 0%;
    vertical-align: middle;
    color: #31BD65;
}
.usercenter-page .header .info .safa span{
    display: flex;
    align-items: center;
}
.usercenter-page .header .info .register-info{
    display: flex;
    align-items: center;
    gap: 10px;
}

.usercenter-page .header .info .register-info span{
    display: flex;
    align-items: center;
    font-family: PingFang HK;
    font-weight: 400;
    font-size: 16px;
    line-height: 18px;
    letter-spacing: 0%;
    vertical-align: middle;
    color: #000000;
}


.usercenter-page .content{
    background-color: #F9F9F9;
    padding: 32px 149px;
    display: flex;
    flex-direction: column;
}
.usercenter-page .content .card{
    background-color: #FFFFFF;
    box-shadow: 0px 4px 10px 0px #0000000D;
    padding:28px 38px ;
    display: flex;

    /* gap: 45px; */
}
.usercenter-page .content .card.card-col{
    flex-direction: column;
}



.usercenter-page .content .card .divider{
    height: 100%;
    width: 1px;
    background-color: #F3F3F3;
}

.usercenter-page .content .card .panel{
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 31px;


    font-family: PingFang HK;
    font-weight: 400;
    font-size: 18px;
    line-height: 18px;
    letter-spacing: 0%;
    vertical-align: middle;
    color: #000000;
}

.usercenter-page .content .card .panel:not(:last-child):not(:first-child)
{
    padding: 0 45px;

    /* border: 1px solid #F3F3F3 */
    border-left: 1px solid #F3F3F3;
    border-right: 1px solid #F3F3F3;
}
.usercenter-page .content .card .panel:last-child{
    padding-left: 45px;
}

.usercenter-page .content .card .panel:first-child{
    padding-right: 45px;
}

.usercenter-page .content .card .panel>div{
    display: flex;
    align-items: center;
    justify-content:space-between;
}
.usercenter-page .content .card .panel>div>span{
    display: flex;
    align-items: center;
    gap: 10px;
}
.usercenter-page .content .card .panel .title{
   font-family: PingFang HK;
    font-weight: 600;
    font-size: 22px;
    line-height: 18px;
    letter-spacing: 0%;
    vertical-align: middle;
    color: #000000;
}
.usercenter-page .buy-tag,
.usercenter-page .sell-tag{
    padding-left: 12px;
    position: relative;
}
.usercenter-page .buy-tag::after,
.usercenter-page .sell-tag::after{
    content: "";
    position: absolute;
    height: 100%;
    width: 2px;
    left: 0;
}
.usercenter-page .buy-tag::after{
    background-color: #31BD65;
}

.usercenter-page .sell-tag::after{
    background-color: #E65372;
}


.usercenter-page .personal-settings{
    font-family: PingFang HK;
    font-weight: 600;
    font-size: 28px;
    line-height: 18px;
    letter-spacing: 0%;
    vertical-align: middle;
    margin-top: 65px;
    margin-bottom: 52px;
}

.usercenter-page .card .title1{
    font-family: PingFang HK;
    font-weight: 600;
    font-size: 26px;
    line-height: 18px;
    letter-spacing: 0%;
    vertical-align: middle;
    color: #000000;
    padding-bottom: 38px;
    border-bottom: 1px solid #F3F3F3;
    margin-bottom: 38px;
    display: flex;
    align-items: center;
}
.usercenter-page .card .title1>*:first-child{
    flex: 1;
}
.usercenter-page .card .title1 .sub-title{
  font-family: PingFang HK;
  font-weight: 400;
  font-size: 18px;
  line-height: 18px;
  letter-spacing: 2%;
  vertical-align: middle;
  color: #929292;
  margin-top: 23px;
    display: inline-block;
}

.usercenter-page .cell{
    display: flex;
    align-items: center;

}
.usercenter-page .cell>.ext{
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: PingFang HK;
    font-weight: 400;
    font-size: 22px;
    line-height: 18px;
    letter-spacing: 0%;
    text-align: right;
    vertical-align: middle;
    cursor: pointer;

}
.usercenter-page .cell>.title-box{
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 21px;
}
.usercenter-page .cell>.title-box .title{
    font-family: PingFang HK;
    font-weight: 400;
    font-size: 22px;
    line-height: 18px;
    letter-spacing: 0%;
    vertical-align: middle;
    color: #000000;
}
.usercenter-page .cell>.title-box .sub-title{
    font-family: PingFang HK;
    font-weight: 400;
    font-size: 16px;
    line-height: 18px;
    letter-spacing: 0%;
    vertical-align: middle;
    color: #929292;
    display: flex;
    align-items: center;
}
/* .usercenter-page .cell>.title-box .sub-title>*:first-child{
    flex: 1;
} */

 .gap-20{
  gap: 20px;
 }
 .gap-4{
  gap: 4px;
 }
 .gap-8{
  gap: 8px;
 }
 .mt-20{
  margin-top: 20px;
 }
 .alert{
  background-color: #E653720D;
  color: #000000;
  font-size: 12px;
  padding: 9px 19px;
  border-radius: 5px;
  font-family: PingFang HK;
  font-weight: 400;
  font-size: 12px;
  line-height: 100%;
  letter-spacing: 0%;
 }
 .text-black{
  color: black;
 }
 .gap-10{
  gap: 10px;
 }

 .alert /deep/ .el-alert__content{
  padding: 0 !important;
 }
.alert i{
    color:#F6465D ;size: 16.62px;margin-right: 10px;
}

.table /deep/ thead tr{
  border-bottom: 1px solid #F3F3F3 !important;
}
.table /deep/ .el-tabs__header{
  margin: 0;
}
.table /deep/ th{
  padding: 14px 0;
}
.table /deep/ th .cell{
  font-family: PingFang HK;
  font-weight: 400;
  font-size: 16px;
  line-height: 100%;
  letter-spacing: 0%;
  text-transform: uppercase;
  color:#929292;
  padding: 0;
}
.table /deep/ tbody .cell{
  font-family: PingFang HK;
  font-weight: 400;
  font-size: 18px;
  line-height: 100%;
  letter-spacing: 0%;
  text-transform: uppercase;
  color: #000000;
  padding: 0 !important;
}
/* 收款方式 */
.payment-method{
  font-family: PingFang HK;
font-weight: 400;
font-size: 18px;
line-height: 100%;
letter-spacing: 0%;
text-transform: uppercase;
color: black;

    padding-left: 12px;
    position: relative;
}

.payment-method::after{
    content: "";
    position: absolute;
    height: 100%;
    width: 2px;
    left: 0;
}
.payment-method::after{
    background-color: #649AFF;
}

.table .btn{
  width: 24px;
  height: 24px;
  cursor: pointer;
}
.btn{

  cursor: pointer;
}
.btn.size-22{
  width: 22px;
  height: 22px;
}
.flex-1{
  flex: 1;
}


.tabs /deep/ .el-tabs__nav-wrap::after{
  display: none;
}
.tabs /deep/ .el-icon-close{
  display: none;
}
.tabs /deep/ .is-active{
  font-family: PingFang HK;
  font-weight: 600;
  font-size: 20px;
  line-height: 100%;
  letter-spacing: 0%;
  text-align: center;
  color: #000000 !important;
}
.tabs /deep/ .el-tabs__active-bar{
  background-color: black !important;
  height: 3px !important;
}
.link{
  font-family: PingFang HK;
font-weight: 400;
font-size: 18px;
line-height: 100%;
letter-spacing: 0%;
text-align: right;
text-transform: uppercase;
color: #4285F4;
cursor: pointer;
}
.button,
.button:active{
  background-color: transparent !important;
  color: #000000 !important;
}
.button:hover{
  background-color: #000000 !important;
  color: white !important;
}

.share{
  border-radius: 8px;
  padding: 18px;
  display: flex;
  flex-direction: column;
}
.gap-28{
  gap: 28px;
}
.share span{
  font-family: Inter;
font-weight: 500;
font-size: 22px;
line-height: 100%;
letter-spacing: 0%;
color: #000000;
}
</style>
