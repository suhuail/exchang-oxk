<template>
  <main class="overview-page w-[1630px] mx-auto">
    <div class=" mt-[36px] flex items-center">
      <div class="w-[85px] h-[85px] rounded-full">
        <img class="w-full h-full" src="~@/assets/images/account/avatar.png" />
      </div>
      <div class="ml-[20px] flex flex-col justify-between">
        <span class="text-[24px] font-semibold">198***@qq.com</span>
        <span class="text-[18px] text-[#999999] flex items-center gap-[5px]">
          625418179654137611
          <img
            class="w-[17px] h-[17px]"
            src="~@/assets/images/account/copy.png"
          />
        </span>
        <div class="flex">
          <img
            class="w-[25px] h-[25px]"
            src="~@/assets/images/account/apple.png"
          />
        </div>
      </div>
      <div class="w-[1px] h-[52px] bg-[#929292] mx-[39px]"></div>
      <div class="flex items-center flex-1 justify-between">
        <div class="flex flex-col justify-center">
          <span class="text-[16px] text-[#929292]">{{$t("message.account.email")}}</span>
          <span class="text-[24px] font-semibold">198***@qq.com</span>
        </div>
        <div class="flex flex-col justify-center">
          <span class="text-[16px] text-[#929292]">
            {{$t("message.account.overview.idVerification")}}
            <i class="el-icon-arrow-right"></i>
          </span>
          <span class="text-[24px] font-semibold flex items-center gap-[7px]">
            <img
              class="w-[24px] h-[24px]"
              src="~@/assets/images/account/安全.png"
            />
            {{$t("message.account.verified")}}
          </span>
        </div>

        <div class="flex flex-col justify-center">
          <span class="text-[16px] text-[#929292]">
            {{$t("message.account.countryRegion")}}
            <i class="el-icon-arrow-right"></i>
          </span>
          <span class="text-[24px] font-semibold flex items-center gap-[7px]">
            {{$t("message.account.china")}}
          </span>
        </div>

        <div class="flex flex-col justify-center">
          <span class="text-[16px] text-[#929292]">
            {{$t("message.account.tradingFeeTier")}}
            <i class="el-icon-arrow-right"></i>
          </span>
          <span class="text-[24px] font-semibold flex items-center gap-[7px]">
            Level 1
          </span>
        </div>
      </div>
      <div class="ml-[80px] ">
        <button
          class="flex gap-[13px] items-center py-[9px] px-[18px] rounded-full border border-[#D9D9D9]"
        >
          <img
            class="w-[20px] h-[20px]"
            src="~@/assets/images/account/资料.png"
          />
          {{$t("message.account.overview.viewProfile")}}
        </button>
      </div>
    </div>

    <div class="flex gap-[68px] mt-[42px]">
      <div class="flex-1 flex flex-col">
        <span class="text-[24px] flex items-center gap-[11px]"
          >{{$t("message.account.overview.totalAssets")}} <i class="el-icon-view text-[#929292]"></i
        ></span>
        <span class="text-[44px] flex items-baseline gap-[9px]">
          1.37
          <span class="flex items-center gap-[9px] text-[16px]">
            USDT
            <i class="el-icon-arrow-down text-[#929292]"></i>
          </span>
        </span>
        <div class="mt-[13px] flex items-center text-[18px] gap-[7px]">
          <span
            class="underline decoration-dashed decoration-1 decoration-black underline-offset-4"
            >{{$t("message.account.overview.today")}}</span
          >
          <span class="text-[#E65372]">-₮0.03(-2.14%)</span>
        </div>

        <div class="flex items-center gap-[14px] mt-[29px]">
          <button
            class="bg-[#000000] text-white rounded-full h-[35px] px-[24.5px] border border-[#EAECEF] flex items-center justify-center text-[16px] "
          >
          {{$t("message.account.overview.deposit")}}
          </button>
          <button
            class=" rounded-full h-[35px] px-[24.5px] border border-[#EAECEF] flex items-center justify-center text-[16px] text-[#000000]"
          >
          {{$t("message.account.overview.instantMatch")}}
          </button>
          <button
            class=" rounded-full h-[35px] px-[24.5px] border border-[#EAECEF] flex items-center justify-center text-[16px] text-[#000000]"
          >
          {{$t("message.account.overview.withdraw")}}
          </button>
          <button
            class=" rounded-full h-[35px] px-[24.5px] border border-[#EAECEF] flex items-center justify-center text-[16px] text-[#000000]"
          >
          {{$t("message.account.overview.transfer")}}
          </button>
        </div>

        <div class="flex justify-end gap-[10px] items-center">
          <div
            class=" cursor-pointer px-[14px] h-[35px] flex items-center text-black bg-[#EAECEF] text-[18px]"
          >
            1{{$t("message.account.day")}}
          </div>
          <div
            class=" cursor-pointer  px-[14px] h-[35px] flex items-center text-[#929292] text-[18px]"
          >
            1{{$t("message.account.week")}}
          </div>
          <div
            class=" cursor-pointer  px-[14px] h-[35px] flex items-center text-[#929292] text-[18px]"
          >
            1{{$t("message.account.month")}}
          </div>
          <div
            class=" cursor-pointer  px-[14px] h-[35px] flex items-center text-[#929292] text-[18px]"
          >
          {{$t("message.account.halfYear")}}
          </div>
        </div>

        <div class="w-full px-[34px] flex flex-col gap-[16px] items-center">
          <svg
            width="1004"
            height="229"
            viewBox="0 0 1004 229"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.5 0.5H35L43 25.5H154.5L161.5 49L170.5 25.5L189.5 100H196L210.5 150L219.5 126H265.5L273.5 150H329.5L338.5 177H344L352 150H358L366.5 177H447L456 150L465.5 177H477L484.5 150L492 177L499.5 150H518L526.5 177L535.5 150H555L562.5 177L569.5 150H624L633 177H638L648 150H680.5L689 177H765L772.5 201L780.5 177H828.5L834.5 201H842.5L849 226.5L856 201H863L871.5 226.5L877.5 201H1003"
              stroke="#E65372"
              stroke-linecap="round"
            />
          </svg>

          <div class="w-full h-[1px] bg-[#929292]"></div>
          <span class="text-[22px] flex items-center"
            >{{$t("message.account.overview.viewAssets")}} <i class="el-icon-arrow-right"></i
          ></span>
        </div>
        <div
          class="mt-[71px] border border-[#D9D9D9] rounded-[8px] py-[21px] px-[27px] flex flex-col"
        >
          <span class="text-[32px]">{{$t("message.account.overview.marketOverview")}}</span>
          <el-tabs class="mt-[21px]" :value="'1'">
            <el-tab-pane
              :label="$t('message.account.overview.favourite')"
              name="1"
              class="flex flex-col items-center"
            >
              <el-table :data="[1]" style="width: 100%">
                <el-table-column :label="$t('message.account.overview.name')">
                  <template #default="{}">
                    <div class="flex items-center gap-[5px] text-black">
                      <img
                        class="w-[35px] h-[35px]"
                        src="~@/assets/images/account/btc.png"
                      />
                      <span class="text-[20px]">BTC</span>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column :label="$t('message.account.overview.price')" width="300" align="right">
                  <template #default="{}">
                    <span class="text-[18px] text-black">$95,661.80</span>
                  </template>
                </el-table-column>
                <el-table-column :label="$t('message.account.overview.change')" width="300" align="right">
                  <template #default="{}">
                    <span class="text-[18px] text-[#E65372]">-2.29%</span>
                  </template>
                </el-table-column>
              </el-table>
              <span
                class=" cursor-pointer mt-[21px] text-[20px] underline mx-auto underline-offset-4"
              >
                {{$t('message.account.viewMore')}}
              </span>
            </el-tab-pane>
            <el-tab-pane :label="$t('message.account.overview.top')" name="2"></el-tab-pane>
            <el-tab-pane :label="$t('message.account.overview.hot')" name="3"></el-tab-pane>
            <el-tab-pane :label="$t('message.account.overview.gainers')" name="4"></el-tab-pane>
            <el-tab-pane :label="$t('message.account.overview.new')" name="5"></el-tab-pane>
          </el-tabs>
        </div>
      </div>
      <div class="w-[521px] flex flex-col gap-[33px]">
        <div
          class="border border-[#D9D9D9] rounded-[8px] py-[21px] px-[27px] flex items-center gap-[10px]"
        >
          <div class="flex flex-col">
            <span class="text-[16px] text-[#929292]">{{$t('message.account.overview.receiveReward')}}</span>
            <span class="text-[19px] mt-[8px]"
              >{{$t('message.account.overview.rewardDescription')}}</span
            >
            <span
              class=" cursor-pointer mt-[43px] font-[PingFang_HK] font-normal text-[19px] leading-[100%] tracking-[0%] uppercase underline decoration-solid decoration-[0%] underline-offset-[0%] [text-decoration-skip-ink:auto]"
              >{{$t('message.account.overview.joinNow')}}</span
            >
          </div>
          <img
            class="w-[162px] h-[119px]"
            src="~@/assets/images/account/活动.png"
          />
        </div>

        <div
          class="border border-[#D9D9D9] rounded-[8px] py-[21px] px-[27px] flex flex-col"
        >
          <div class="flex items-center justify-between">
            <span class="text-[32px] font-semibold">{{$t('message.account.overview.announcement')}}</span>
            <span class="text-[22px] text-[#000000] flex gap-[6px] items-center"
              >{{$t('message.account.overview.more')}} <i class="el-icon-arrow-right"></i
            ></span>
          </div>
          <div class="mt-[10px] flex flex-col">
            <div
              class="border-t border-[#929292] py-[18px] px-[7px] flex flex-col gap-[10px]"
            >
              <span class="text-[16px] text-[#929292]">2025/01/08</span>
              <span class="text-[18px]">
                {{$t('message.account.overview.announcementContent1')}}
              </span>
            </div>

            <div
              class="border-t border-[#929292] py-[18px] px-[7px] flex flex-col gap-[10px]"
            >
              <span class="text-[16px] text-[#929292]">2025/01/08</span>
              <span class="text-[18px]">
                {{$t('message.account.overview.announcementContent2')}}
              </span>
            </div>

            <div
              class="border-t border-[#929292] py-[18px] px-[7px] flex flex-col gap-[10px]"
            >
              <span class="text-[16px] text-[#929292]">2025/01/08</span>
              <span class="text-[18px]"> {{$t('message.account.overview.announcementContent3')}} </span>
            </div>

            <div
              class="border-t border-[#929292] py-[18px] px-[7px] flex flex-col gap-[10px]"
            >
              <span class="text-[16px] text-[#929292]">2025/01/08</span>
              <span class="text-[18px]">
                {{$t('message.account.overview.announcementContent4')}}
              </span>
            </div>
          </div>
        </div>

        <div
          class="border border-[#D9D9D9] rounded-[8px] py-[21px] px-[27px] flex flex-col gap-[21px]"
        >
          <span class="text-[24px] font-medium"
            >{{$t('message.account.overview.downloadApp')}}</span
          >
          <div class="flex gap-[17px]">
            <img
              class="w-[100px] h-[100px]"
              src="~@/assets/images/account/下载二维码.png"
            />
            <div class="flex flex-col gap-[14px]">
              <span class="text-[20px]">{{$t('message.account.overview.okx')}} App</span>
              <span class="text-[18px] text-[#929292]"
                >{{$t('message.account.overview.scan')}}</span
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
<script>
export default {
  name: "AccountOverview",
  components: {
},
  data() {
    return {

    };
  },
  created() {
  },
  methods: {

  },
};
</script>
<style scoped lang="css">
.overview-page /deep/ .el-tabs .el-tabs__active-bar{
    background-color: #000000 !important;
}
/* .el-tabs__content{} */
</style>
