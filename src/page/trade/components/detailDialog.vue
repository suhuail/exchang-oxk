<template>
  <div v-if="isShow">
    <div
      class="okui-transition-fade okui-dialog comb-ord-dtl-dlg okui-dialog-float okui-transition-fade-entered"
      style="transition-duration: 100ms; z-index: 10022"
    >
      <div
        class="okui-dialog-window okui-dialog-window-float bottom-align no-margin"
        style="width: 600px"
      >
        <div class="okui-dialog-title-container">
          <div class="okui-dialog-top-l okui-dialog-top-action-hidden">
            <i
              class="icon iconfont okui-dialog-top-action-hidden iconicn-left-arrow-glyph-sm-copy okui-dialog-b-btn"
            ></i>
          </div>
          <div class="okui-dialog-title-block">
            <span class="modal-title"
              ><div class="table-item-horizontal">
                <div class="table-item-title" data-testid="link-box">
                  {{$t('message.home.chengjiaomingxi')}} {{ obj.name }} {{$t('message.home.yongxu2')}}
                </div>
                <ul class="table-item-tag" data-testid="sub-info">
                  <li class="tag-normal">
                    <span class="text-small">{{$t('message.home.quancang')}}</span>
                  </li>
                  <li
                    :class="obj.direction == 'buy' ? 'tag-up' : 'tag-down'"
                    data-testid="lg-lever-info"
                  >
                    <div>
                      <span class="text-small">{{
                        obj.direction | directionFilter
                      }}</span
                      ><span class="text-small">{{
                        obj.lever_rate | leverFilter
                      }}</span>
                    </div>
                  </li>
                </ul>
              </div></span
            >
          </div>
          <div class="okui-dialog-top-r">
            <i
              class="icon iconfont iconicn-close-outline-lg-copy okui-dialog-c-btn"
              @click="open"
            ></i>
          </div>
        </div>
        <div id="scroll-box" class="okui-dialog-scroll-box">
          <div class="okui-dialog-container">
            <div class="table-max">
              <div
                class="fix_fixed-table-container fixed-table-scrollX table-ping-left fix-table-Height"
                data-testid="fixed-table-container"
              >
                <table class="comb-table lg undefined" data-testid="table-lg">
                  <colgroup>
                    <col />
                    <col />
                    <col />
                    <col />
                    <col />
                    <col />
                  </colgroup>
                  <thead>
                    <tr>
                      <th class="" style="position: sticky; top: 0px">
                        <span>{{$t('message.home.chengjiaoshijian')}}</span>
                      </th>
                      <th
                        class=""
                        style="text-align: right; position: sticky; top: 0px"
                      >
                        <span>{{$t('message.home.dingdanhao')}}</span>
                      </th>
                      <th
                        class=""
                        style="text-align: right; position: sticky; top: 0px"
                      >
                        <span>{{$t('message.home.weituozongshuliang')}}</span>
                      </th>
                      <th
                        class=""
                        style="text-align: right; position: sticky; top: 0px"
                      >
                        <span>{{$t('message.home.yiweituozongshuliang')}}</span>
                      </th>
                      <th
                        class=""
                        style="text-align: right; position: sticky; top: 0px"
                      >
                        <span>{{$t('message.home.jiage')}}</span>
                      </th>
                      <th
                        class=""
                        style="text-align: right; position: sticky; top: 0px"
                      >
                        <span>{{$t('message.home.weituoshuliangshengyu')}}</span>
                      </th>
                      <th
                        class=""
                        style="text-align: right; position: sticky; top: 0px"
                      >
                        <span>{{$t('message.home.weituoshuliang')}}</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="">
                      <td class="table-last-row-cell">
                        <span
                          ><ul class="table-isolate">
                            <li>{{ obj.create_time }}</li>
                          </ul></span
                        >
                      </td>
                      <td class="table-last-row-cell" style="text-align: right">
                        <span
                          ><span>{{ obj.order_no }}</span></span
                        >
                      </td>
                      <td class="table-last-row-cell" style="text-align: right">
                        <span
                          ><span>{{ obj.amount }}</span></span
                        >
                      </td>
                      <td class="table-last-row-cell" style="text-align: right">
                        <span
                          ><span>{{ obj.amount_open }}</span></span
                        >
                      </td>
                      <td class="table-last-row-cell" style="text-align: right">
                        <span
                          ><span>{{ obj.price }}</span></span
                        >
                      </td>
                      <td class="table-last-row-cell" style="text-align: right">
                        <span
                          ><span>{{ obj.volume }}</span></span
                        >
                      </td>
                      <td class="table-last-row-cell" style="text-align: right">
                        <span
                          ><span>{{ obj.volume_open }}</span></span
                        >
                      </td>
                      <!-- <td class="table-last-row-cell" style="text-align: right">
                        <span><span>{{obj.amount}}</span></span>
                      </td>
                         <td class="table-last-row-cell" style="text-align: right">
                        <span><span>{{obj.amount}}</span></span>
                      </td>
                      <td class="table-last-row-cell" style="text-align: right">
                        <span><span>{{obj.open_amount}}</span></span>
                      </td>
                      <td class="table-last-row-cell" style="text-align: right">
                        <span><span>{{obj.volume}}</span></span>
                      </td>
                      <td class="table-last-row-cell" style="text-align: right">
                        <span><span>挂单</span></span>
                      </td>
                         <td class="table-last-row-cell" style="text-align: right">
                        <span><span>挂单</span></span>
                      </td>
                      <td class="table-last-row-cell" style="text-align: right">
                        <span><span>-0.427962 USDT</span></span>
                      </td> -->
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "detail",
  data() {
    return {
      isShow: false,
      Obj: {},
    };
  },
  filters: {
    leverFilter(val) {
      var data = Number(val).toFixed(2);
      return data + "X";
    },
    directionFilter(val) {
      if (val == "buy") {
        return this.$t('message.home.kaiduo');
      } else if (val == "sell") {
        return this.$t('message.home.kaikong');
      }
    },
  },
  methods: {
    open(val) {
      this.obj = val;
      this.isShow = !this.isShow;
    },
  },
};
</script>
<style scoped>
@import url("../../../assets/detailDialog.css");
</style>
