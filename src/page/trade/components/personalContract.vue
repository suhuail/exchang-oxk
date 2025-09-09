<template>
  <div>
    <div
      data-v-f9db01ee=""
      class="react-grid-item react-draggable cssTransforms react-resizable"
      style="
        transform: translate(0px, 1037px);
        width: 80%;
        height: auto;
        position: absolute;
      "
    >
      <div data-v-f9db01ee="" class="rgl-drag-zone">
        <div data-v-f9db01ee="" class="rgl-drag"></div>
      </div>
      <div data-v-f9db01ee="" class="account-box">
        <div data-v-f9db01ee="" class="account-tab-box">
          <div data-v-f9db01ee="" class="okui-tabs account-tab">
            <div
              data-v-f9db01ee=""
              class="okui-tabs-pane-list okui-tabs-pane-list-lg okui-tabs-pane-list-grey okui-tabs-pane-list-underline account-tab-header"
            >
              <div
                data-v-f9db01ee=""
                class="okui-tabs-pane-list-wrapper underline-special-style"
              >
                <div data-v-f9db01ee="" class="okui-tabs-pane-list-nav">
                  <div
                    data-v-f9db01ee=""
                    class="okui-tabs-pane-list-nav-icon icon-left icon-hide"
                  >
                    <i
                      data-v-f9db01ee=""
                      class="icon iconfont icon-Chevrons2 icon-left-inner"
                    ></i>
                  </div>
                  <div
                    data-v-f9db01ee=""
                    class="okui-tabs-pane-list-nav-icon icon-right icon-hide"
                  >
                    <i
                      data-v-f9db01ee=""
                      class="icon iconfont icon-Chevrons2"
                    ></i>
                  </div>
                </div>
                <div data-v-f9db01ee="" class="okui-tabs-pane-list-container">
                  <div data-v-f9db01ee="" class="okui-tabs-pane-list-flex">
                    <div
                      data-v-f9db01ee=""
                      :class="[
                        'okui-tabs-pane',
                        'okui-tabs-pane-lg',
                        'okui-tabs-pane-grey',
                        'okui-tabs-pane-underline',
                        'okui-tabs-pane-no-padding',
                        checkedIndexType == item.type
                          ? 'okui-tabs-pane-underline-active'
                          : '',
                      ]"
                      @click="tabIndex(item.type)"
                      v-for="(item, index) in typeArrChange"
                      :key="index"
                    >
                      {{ item.title }}
                    </div>
                  </div>
                </div>
              </div>
              <div data-v-f9db01ee="" class="okui-tabs-pane-list-slot">
                <div data-v-f9db01ee="" class="account-slot-box"></div>
              </div>
            </div>
            <div
              data-v-f9db01ee=""
              class="okui-tabs-panel-list"
              v-if="!existToken"
              @click="goLogin"
            >
              <div
                data-v-f9db01ee=""
                class="okui-tabs-panel okui-tabs-panel-show"
              >
                <div
                  data-v-f9db01ee=""
                  data-testid="no-data"
                  class="empty-box no-login"
                >
                  <span data-v-f9db01ee="" class="empty-icon"></span
                  ><span data-v-f9db01ee="" class="empty-desc">{{
                    $t("message.home.dengluhouchakan")
                  }}</span>
                  <el-button type="primary" size="small">{{
                    $t("message.home.denglu")
                  }}</el-button>
                </div>
              </div>
              <!-- <div class="empty-box" data-testid="no-data" v-else>
                <span class="empty-icon"></span
                ><span class="empty-desc">暂无记录</span>
              </div> -->
            </div>
            <div
              class="open-order-box table-max"
              v-else-if="
                checkedIndexType == 'orders' &&
                currententRustedOrderList.length > 0
              "
            >
              <div class="order-table-box">
                <div
                  class="fixed-table-container"
                  data-testid="fixed-table-container"
                >
                  <table
                    class="comb-table lg undefined trade"
                    data-testid="table-lg"
                  >
                    <colgroup>
                      <col />
                      <col />
                      <col />
                      <col />
                      <col />
                      <col />
                      <col />
                      <col />
                      <col />
                      <col />
                    </colgroup>
                    <thead
                      style="
                        background: #000000;
                        position: sticky;
                        top: 0px;
                        z-index: 3;
                        left: 0px;
                      "
                    >
                      <tr>
                        <th class="table-fixed-cell table-cell-fix-left-last">
                          <span>{{ $t("message.home.jiaoyipinzhong") }}</span>
                        </th>
                        <th
                          class=""
                          style="text-align: right; position: sticky; top: 0px"
                        >
                          {{ $t("message.home.weituoshijian") }}
                        </th>
                        <th
                          class=""
                          style="text-align: right; position: sticky; top: 0px"
                        >
                          <span>{{ $t("message.home.jiaoyifangxiang") }}</span>
                        </th>
                        <th
                          class=""
                          style="text-align: right; position: sticky; top: 0px"
                        >
                          <span
                            >{{ $t("message.home.yichengjiao") }} |
                            {{ $t("message.home.weituozongliang") }}</span
                          >
                        </th>
                        <th
                          class=""
                          style="text-align: right; position: sticky; top: 0px"
                        >
                          <span>{{ $t("message.home.dingdanguanli") }}</span>
                        </th>
                        <th
                          class="table-fixed-cell table-cell-fix-right-first"
                          style="
                            text-align: right;
                            position: sticky;
                            top: 0px;
                            z-index: 3;
                            right: 0px;
                          "
                        >
                          <span
                            @click="openCancel"
                            v-if="currententRustedOrderList.length > 0"
                            ><a class="cancel-all">{{
                              $t("message.home.yijianchedan")
                            }}</a></span
                          >
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr
                        class="trItewm"
                        v-for="(item, index) in currententRustedOrderList"
                        :key="index"
                      >
                        <td
                          class="table-fixed-cell table-cell-fix-left-last table-last-row-cell"
                          style="position: sticky; left: 0px"
                        >
                          <span
                            ><div class="">
                              <div
                                class="table-item-title link"
                                data-testid="link-box"
                              >
                                {{ item.name
                                }}<i
                                  class="icon iconfont icon-Mul_arrow"
                                  data-testid="icon-arrow"
                                ></i>
                              </div>
                              <ul class="table-item-tag" data-testid="sub-info">
                                <li class="tag-normal">
                                  <span class="text-small">{{
                                    $t("message.home.quancang")
                                  }}</span>
                                </li>
                                <li
                                  :class="
                                    item.direction == 'buy'
                                      ? 'tag-up'
                                      : 'tag-down'
                                  "
                                  data-testid="lg-lever-info"
                                >
                                  <div>
                                    <span class="text-small">{{
                                      item.lever_rate | leverFilter
                                    }}</span>
                                  </div>
                                </li>
                              </ul>
                            </div></span
                          >
                        </td>
                        <td
                          class="table-last-row-cell"
                          style="text-align: right"
                        >
                          <span
                            ><ul class="table-isolate deal-date">
                              <li>{{ item.create_time }}</li>
                            </ul></span
                          >
                        </td>
                        <td
                          class="table-last-row-cell"
                          style="text-align: right"
                        >
                          <span
                            ><span
                              :class="item.direction == 'buy' ? 'up' : 'down'"
                              >{{ item.direction | directionFilter }}</span
                            ></span
                          >
                        </td>
                        <td
                          class="table-last-row-cell"
                          style="text-align: right"
                        >
                          <span
                            ><div class="order-edit">
                              <ul class="table-isolate isolate-split">
                                <li>
                                  <span>{{ item.amount_open }}</span>
                                </li>
                                <li>
                                  <span
                                    >&nbsp;{{
                                      item.amount + "/" + item.name
                                    }}</span
                                  >
                                </li>
                              </ul>
                            </div></span
                          >
                        </td>
                        <td
                          class="table-last-row-cell"
                          style="text-align: right"
                        >
                          <span
                            ><span>{{ item.state | stateFilter }}</span></span
                          >
                        </td>
                        <td
                          class="table-fixed-cell table-cell-fix-right-first table-last-row-cell"
                          style="
                            text-align: right;
                            position: sticky;
                            right: 0px;
                          "
                        >
                          <span
                            ><div class="table-opera">
                              <button
                                type="button"
                                class="okui-btn btn-xs btn-outline-primary"
                                @click="cancelOrders(item.order_no)"
                              >
                                <span class="btn-content">{{
                                  $t("message.home.chedan")
                                }}</span>
                              </button>
                            </div></span
                          >
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div
              class="open-order-box table-max"
              v-else-if="
                checkedIndexType == 'hisorders' &&
                currententRustedHisList.length > 0
              "
            >
              <div class="order-table-box">
                <div
                  class="fixed-table-container"
                  data-testid="fixed-table-container"
                >
                  <table
                    class="comb-table lg undefined trade"
                    data-testid="table-lg"
                  >
                    <colgroup>
                      <col />
                      <col />
                      <col />
                      <col />
                      <col />
                      <col />
                      <col />
                      <col />
                      <col />
                      <col />
                    </colgroup>
                    <thead
                      style="
                        background: #000000;
                        position: sticky;
                        top: 0px;
                        z-index: 3;
                        left: 0px;
                      "
                    >
                      <tr>
                        <th class="table-fixed-cell table-cell-fix-left-last">
                          <span>{{ $t("message.home.jiaoyipinzhong") }}</span>
                        </th>
                        <th
                          class=""
                          style="text-align: right; position: sticky; top: 0px"
                        >
                          {{ $t("message.home.weituoshijian") }}
                        </th>
                        <th
                          class=""
                          style="text-align: right; position: sticky; top: 0px"
                        >
                          <span>{{ $t("message.home.jiaoyifangxiang") }}</span>
                        </th>
                        <th
                          class=""
                          style="text-align: right; position: sticky; top: 0px"
                        >
                          <span
                            >{{ $t("message.home.yichengjiao") }} |
                            {{ $t("message.home.weituozongliang") }}</span
                          >
                        </th>
                        <th
                          class=""
                          style="text-align: right; position: sticky; top: 0px"
                        >
                          <span>{{ $t("message.home.dingdanguanli") }}</span>
                        </th>
                        <th
                          class="table-fixed-cell table-cell-fix-right-first"
                          style="
                            text-align: right;
                            position: sticky;
                            top: 0px;
                            z-index: 3;
                            right: 0px;
                          "
                        >
                          <span
                            ><a class="">{{
                              $t("message.home.caozuo")
                            }}</a></span
                          >
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr
                        class="trItewm"
                        v-for="(item, index) in currententRustedHisList"
                        :key="index"
                      >
                        <td
                          class="table-fixed-cell table-cell-fix-left-last table-last-row-cell"
                          style="position: sticky; left: 0px"
                        >
                          <span
                            ><div class="">
                              <div
                                class="table-item-title link"
                                data-testid="link-box"
                              >
                                {{ item.name
                                }}<i
                                  class="icon iconfont icon-Mul_arrow"
                                  data-testid="icon-arrow"
                                ></i>
                              </div>
                              <ul class="table-item-tag" data-testid="sub-info">
                                <li class="tag-normal">
                                  <span class="text-small">{{
                                    $t("message.home.quancang")
                                  }}</span>
                                </li>
                                <li
                                  :class="
                                    item.direction == 'buy'
                                      ? 'tag-up'
                                      : 'tag-down'
                                  "
                                  data-testid="lg-lever-info"
                                >
                                  <div>
                                    <span class="text-small">{{
                                      item.lever_rate | leverFilter
                                    }}</span>
                                  </div>
                                </li>
                              </ul>
                            </div></span
                          >
                        </td>
                        <td
                          class="table-last-row-cell"
                          style="text-align: right"
                        >
                          <span
                            ><ul class="table-isolate deal-date">
                              <li>{{ item.create_time }}</li>
                            </ul></span
                          >
                        </td>
                        <td
                          class="table-last-row-cell"
                          style="text-align: right"
                        >
                          <span
                            ><span
                              :class="item.direction == 'buy' ? 'up' : 'down'"
                              >{{ item.direction | directionFilter }}</span
                            ></span
                          >
                        </td>
                        <td
                          class="table-last-row-cell"
                          style="text-align: right"
                        >
                          <span
                            ><div class="order-edit">
                              <ul class="table-isolate isolate-split">
                                <li>
                                  <span>{{ item.amount_open }}</span>
                                </li>
                                <li>
                                  <span
                                    >&nbsp;{{
                                      item.amount + "/" + item.name
                                    }}</span
                                  >
                                </li>
                              </ul>
                            </div></span
                          >
                        </td>
                        <td
                          class="table-last-row-cell"
                          style="text-align: right"
                        >
                          <span
                            ><span>{{ item.state | stateFilter }}</span></span
                          >
                        </td>
                        <td
                          class="table-fixed-cell table-cell-fix-right-first table-last-row-cell"
                          style="
                            text-align: right;
                            position: sticky;
                            right: 0px;
                          "
                        >
                          <span
                            ><div class="table-opera">
                              <button
                                type="button"
                                class="okui-btn btn-xs btn-outline-primary"
                                @click="detail(item)"
                              >
                                <span class="btn-content">{{
                                  $t("message.home.chakanxiangqing")
                                }}</span>
                              </button>
                            </div></span
                          >
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div
              class="open-order-box table-max fixList"
              v-else-if="
                checkedIndexType == 'currentOrders' && currenHoldList.length > 0
              "
            >
              <div
                class="pos-item-box"
                v-for="(item, index) in currenHoldList"
                :key="index"
              >
                <div class="pos-main-info">
                  <div class="pos-current">
                    <span>{{ $t("message.home.dangqian") }}</span>
                  </div>
                  <div class="pos-head-box">
                    <div class="pos-info-box">
                      <div class="pos-name can-change-inst is-lg">
                        <picture class="okui-image ccy-img-box ccy-icon"
                          ><div
                            class="okui-image-picture-sizer"
                            style="padding-top: 100%"
                          ></div>
                          <!-- <img
                            class="okui-image-layout okui-image-layout-responsive"
                            src="https://static.okx.com/cdn/oksupport/asset/currency/icon/btc.png?x-oss-process=image/format,webp"
                            alt="BTC-USDT-SWAP"
                        /> -->
                        <el-image :src="`${ConfigURL.HOST_URL}/symbol/${ item.symbol}.png`"  class="el-img-style">
                          <div slot="error" class="image-slot">
                            <img :src="`${ConfigURL.HOST_URL}/symbol/noCoins.png`" class="el-img-style"/>
                          </div>
                        </el-image>                         
                          <!-- <img
                            class="okui-image-layout okui-image-layout-responsive"
                            :src="
                              item.symbol
                                ? require('../../../../public/symbol/' +
                                    item.symbol +
                                    '.png')
                                : '../../../../public/symbol/bian.png'
                            "
                            alt="logo"
                          /> -->
                        </picture>
                        <span class="inst-id"
                          >{{ item.name }} {{ $t("message.home.yongxu") }}</span
                        ><i class="icon iconfont icon-Mul_arrow"></i>
                      </div>
                      <div class="pos-info">
                        <span class="mgn-mode">{{
                          $t("message.home.quancang")
                        }}</span>
                        <div
                          :class="[
                            'side-lever-box',
                            (item.direction = 'buy' ? 'green' : 'red'),
                          ]"
                        >
                          <span class="pos-side">{{
                            item.direction | fliterDir
                          }}</span
                          ><span class="lever">{{
                            item.lever_rate | leverFilter
                          }}</span
                          ><span data-id="461407340451995649"></span>
                        </div>

                        <div class="okui-popup okui-popover okui-popover-md">
                          <div class="semaphore-box">
                            <span class="semaphore-item semaphore-1"></span
                            ><span class="semaphore-item"></span
                            ><span class="semaphore-item"></span
                            ><span class="semaphore-item"></span
                            ><span class="semaphore-item"></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <ul class="pos-info-list">
                    <li>
                      <div class="original-item">
                        <div
                          class="okui-popup okui-tooltip okui-tooltip-neutral"
                        >
                          <span class="item-title"
                            ><em class="has-tooltip">{{
                              $t("message.home.chicangliang")
                            }}</em></span
                          >
                        </div>
                        <span class="item-content"
                          >{{ item.amount_open }}/{{ item.amount }}</span
                        >
                      </div>
                      <div class="original-item">
                        <span class="item-title">{{
                          $t("message.home.kaicangjunjia")
                        }}</span
                        ><span class="item-content">{{
                          item.close_avg_price
                        }}</span>
                      </div>
                    </li>
                    <li>
                      <div class="original-item">
                        <span class="item-title">{{
                          $t("message.home.chushihuabaozhengjin")
                        }}</span
                        ><span class="item-content"
                          >{{ item.deposit_open }}USDT</span
                        >
                      </div>
                      <div class="original-item">
                        <span class="item-title">{{
                          $t("message.home.biaojijiage")
                        }}</span
                        ><span class="item-content">{{ item.mark_price }}</span>
                      </div>
                    </li>
                    <li>
                      <div class="original-item">
                        <span class="item-title">{{
                          $t("message.home.kaicangbaozhengjin")
                        }}</span
                        ><span class="item-content">{{ item.deposit }}</span>
                      </div>
                      <div class="original-item">
                        <span class="item-title">{{
                          $t("message.home.chengjiaojunjia")
                        }}</span
                        ><span class="item-content">{{
                          item.trade_avg_price
                        }}</span>
                      </div>
                    </li>
                    <li class="pos-profit">
                      <div class="original-item">
                        <span class="item-title">{{
                          $t("message.home.shouyi")
                        }}</span
                        ><span
                          :class="[
                            'item-content',
                            'font-weight-500',
                            'positive-pl',
                            item.profit < 0 ? 'red' : 'green',
                          ]"
                          >{{ item.profit }}USDT</span
                        >
                      </div>
                      <div class="original-item">
                        <span class="item-title">{{
                          $t("message.home.shouyilv")
                        }}</span
                        ><span
                          :class="[
                            'item-content',
                            'font-weight-500',
                            'positive-pl',
                            item.change_ratio < 0 ? 'red' : 'green',
                          ]"
                          >{{ item.change_ratio }}%
                          <div class="item-content-handler">
                            <span class="pos-ratio-share"> </span></div
                        ></span>
                      </div>
                    </li>
                  </ul>
                </div>
                <div class="close-pos-box">
                  <div class="close-btn-box">
                    <button
                      type="button"
                      class="okui-btn btn-xs btn-fill-grey close-btn"
                      @click="closeThePos(item)"
                    >
                      <span class="btn-content">{{
                        $t("message.home.pingcang")
                      }}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div
              class="open-order-box table-max fixList"
              v-else-if="
                checkedIndexType == 'currentHisorders' &&
                currenHoldHisList.length > 0
              "
            >
              <div
                class="pos-item-box"
                v-for="(item, index) in currenHoldHisList"
                :key="index"
              >
                <div class="pos-main-info">
                  <div class="pos-current">
                    <span>{{ $t("message.home.dangqian") }}</span>
                  </div>
                  <div class="pos-head-box">
                    <div class="pos-info-box">
                      <div class="pos-name can-change-inst is-lg">
                        <picture class="okui-image ccy-img-box ccy-icon"
                          ><div
                            class="okui-image-picture-sizer"
                            style="padding-top: 100%"
                          ></div>
                          <!-- <img
                            class="okui-image-layout okui-image-layout-responsive"
                            src="https://static.okx.com/cdn/oksupport/asset/currency/icon/btc.png?x-oss-process=image/format,webp"
                            alt="BTC-USDT-SWAP"
                        /> -->
                          <img
                            class="okui-image-layout okui-image-layout-responsive"
                            :src="
                              item.symbol
                                ? require('../../../../public/symbol/' +
                                    item.symbol +
                                    '.png')
                                : '../../../../public/symbol/bian.png'
                            "
                            alt="logo"
                          />
                        </picture>
                        <span class="inst-id"
                          >{{ item.name }} {{ $t("message.home.yongxu") }}</span
                        ><i class="icon iconfont icon-Mul_arrow"></i>
                      </div>
                      <div class="pos-info">
                        <span class="mgn-mode">{{
                          $t("message.home.quancang")
                        }}</span>
                        <div
                          :class="[
                            'side-lever-box',
                            (item.direction = 'buy' ? 'red' : 'green'),
                          ]"
                        >
                          <span class="pos-side">{{
                            item.direction | fliterDir
                          }}</span
                          ><span class="lever">{{
                            item.lever_rate | leverFilter
                          }}</span
                          ><span data-id="461407340451995649"></span>
                        </div>

                        <div class="okui-popup okui-popover okui-popover-md">
                          <div class="semaphore-box">
                            <span class="semaphore-item semaphore-1"></span
                            ><span class="semaphore-item"></span
                            ><span class="semaphore-item"></span
                            ><span class="semaphore-item"></span
                            ><span class="semaphore-item"></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <ul class="pos-info-list">
                    <li>
                      <div class="original-item">
                        <div
                          class="okui-popup okui-tooltip okui-tooltip-neutral"
                        >
                          <span class="item-title"
                            ><em class="has-tooltip">{{
                              $t("message.home.chicangliang")
                            }}</em></span
                          >
                        </div>
                        <span class="item-content"
                          >{{ item.amount_open }}/{{ item.amount }}</span
                        >
                      </div>
                      <div class="original-item">
                        <span class="item-title">{{
                          $t("message.home.kaicangjunjia")
                        }}</span
                        ><span class="item-content">{{
                          item.close_avg_price
                        }}</span>
                      </div>
                    </li>
                    <li>
                      <div class="original-item">
                        <span class="item-title">{{
                          $t("message.home.chushibaozhengjin")
                        }}</span
                        ><span class="item-content"
                          >{{ item.deposit_open }}USDT</span
                        >
                      </div>
                      <div class="original-item">
                        <span class="item-title">{{
                          $t("message.home.biaojijiage")
                        }}</span
                        ><span class="item-content">{{ item.mark_price }}</span>
                      </div>
                    </li>
                    <li>
                      <div class="original-item">
                        <span class="item-title">{{
                          $t("message.home.kaicangbaozhengjin")
                        }}</span
                        ><span class="item-content">{{ item.deposit }}</span>
                      </div>
                      <div class="original-item">
                        <span class="item-title">{{
                          $t("message.home.chengjiaojiage")
                        }}</span
                        ><span class="item-content">{{
                          item.trade_avg_price
                        }}</span>
                      </div>
                    </li>
                    <li class="pos-profit">
                      <div class="original-item">
                        <span class="item-title">{{
                          $t("message.home.shouyi")
                        }}</span
                        ><span class="item-content font-weight-500 positive-pl"
                          >{{ item.profit }}USDT</span
                        >
                      </div>
                      <div class="original-item">
                        <span class="item-title">{{
                          $t("message.home.shouyilv")
                        }}</span
                        ><span class="item-content font-weight-500 positive-pl"
                          >{{ item.change_ratio }}%
                          <div class="item-content-handler">
                            <span class="pos-ratio-share"> </span></div
                        ></span>
                      </div>
                    </li>
                  </ul>
                </div>
                <div class="close-pos-box">
                  <div class="close-btn-box">
                    <button
                      type="button"
                      class="okui-btn btn-xs btn-fill-grey close-btn"
                      @click="detail(item)"
                    >
                      <span class="btn-content">{{
                        $t("message.home.chakanxiangqing")
                      }}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div class="empty-box" data-testid="no-data" v-else>
              <span class="empty-icon"></span
              ><span class="empty-desc">{{
                $t("message.home.zanwujilu")
              }}</span>
            </div>
          </div>
        </div>
        <cance-all-dialog-vue ref="refCance" />
      </div>
      <span
        data-v-f9db01ee=""
        class="react-resizable-handle react-resizable-handle-se"
      ></span>
    </div>
    <detailDialogVue ref="detaPop" />
    <closeDialogVue ref="closDialog" />
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import Axios from "@/api/perpetualContract/perpetualContract.js";
import canceAllDialogVue from "./canceAllDialog.vue";
import { EventBus } from "@/event-bus";
import detailDialogVue from "./detailDialog.vue";
import closeDialogVue from "./closeDialog.vue";
import ConfigURL from "@/config/index";
import { re } from "mathjs";
export default {
  name: "personalContract",
  props: {
    keys: {
      type: String,
    },
    symbol: {
      type: String,
    },
  },
  components: {
    canceAllDialogVue,
    detailDialogVue,
    closeDialogVue,
  },
  data() {
    return {
      ConfigURL,
      host_url:"",
      typeArr: [
        {
          title: this.$t("message.home.yongxudangqianweituodan"),
          type: "orders",
        },
        {
          title: this.$t("message.home.yongxudangqianchicang"),
          type: "currentOrders",
        },
        {
          title: this.$t("message.home.yongxulishiweituodan"),
          type: "hisorders",
        },
        {
          title: this.$t("message.home.yongxulishichicangdan"),
          type: "currentHisorders",
        },
      ],
      checkedIndexType: "orders",
      currententRustedOrderList: [],
      currententRustedHisList: [],
      currenHoldList: [],
      currenHoldHisList: [],
      timerCurre: undefined,
    };
  },

  filters: {
    fliterDir(val) {
      if (val == "buy") {
        return this.$t("message.home.kaiduo");
      } else if (val == "sell") {
        return this.$t("message.home.kaiduo");
      }
    },
    leverFilter(val) {
      if (val) {
        var data = Number(val).toFixed(2);
        return data + "X";
      } else {
        return "1.00X";
      }
    },
    directionFilter(val) {
      if (val == "buy") {
        return this.$t("message.home.kaiduo");
      } else if (val == "sell") {
        return this.$t("message.home.kaikong");
      }
    },
    stateFilter(val) {
      switch (val) {
        case "submitted":
          return this.$t("message.home.yichengjiao");
          break;
        case "canceled":
          return this.$t("message.home.yichexiao");
          break;
        case "created":
          return this.$t("message.home.weituowancheng");
          break;
      }
    },
  },
  mounted() {
    this.host_url = window.location.hostname;
    this.switchList(this.keys);
    EventBus.$on("PerpeContractVue", (msg) => {
      if (msg) {
        if (this.existToken) {
          this.getList("PerpeContractVue");
        }

        //  this.paneId
        //   this.klineData.removeTechnicalIndicator(this.paneId);
      }
    });
    if (this.existToken) {
      this.initcurrentGetListTimer();
      this.initClosePos();
    }
  },
  watch: {
    checkedIndexType(val) {
      if (val != "currentOrders") {
        clearInterval(this.timerCurre);
      } else {
        this.initcurrentGetListTimer();
      }
    },
    keys(val) {
      //console.log("valkeyskeyskeyskeys", val);
    },
    "$route.params.id"(val) {
      if (this.existToken) {
        this.getList(val);
      }
    },
    symbol: {
      handler(val) {
        if (this.existToken) {
          this.getList("PerpeContractVue");
        }
      },
      immediate: true,
    },
  },
  methods: {
    goLogin() {
      this.$router.push("/login");
    },
    initClosePos() {
      if (this.symbol) {
        Axios.orderOpenview({ symbol: this.symbol }).then((res) => {
          if (res.code == "0") {
          }
        });
      }
    },
    initcurrentGetListTimer() {
      clearInterval(this.timerCurre);
      this.timerCurre = setInterval(() => {
        this.currentGetList("orders");
      }, 1000);
    },
    closeThePos(item) {
      this.$refs.closDialog.open(item);
    },
    detail(val) {
      this.$refs.detaPop.open(val);
    },
    cancelOrders(val) {
      Axios.cancel({ order_no: val }).then((res) => {
        if (res.code == "0") {
          this.getList("PerpeContractVue");
        }
      });
    },
    openCancel() {
      this.$refs.refCance.open();
    },
    tabIndex(val) {
      this.checkedIndexType = val;
      if (this.existToken) {
        if (val == "orders" || val == "hisorders") {
          this.getList("PerpeContractVue");
        } else if (val == "currentOrders") {
          this.currentGetList("orders");
        } else if (val == "currentHisorders") {
          this.currentGetList("hisorders");
        }
      }
    },
    switchList(val) {
      if (this.existToken) {
        switch (val) {
          case "PerpeContractVue":
            this.getList("PerpeContractVue");
            break;
          case 1:
            alert("2sssssssss");
            break;
          case 2:
            alert("3sssssssss");
            break;
          case 3:
            alert("4sssssssss");
            break;
          case 4:
            alert("5sssssssss");
            break;
          case 5:
            alert("6sssssssss");
            break;
          case 6:
            alert("7sssssssss");
            break;
        }
      }
    },
    getList(val) {
      if ((val = "PerpeContractVue")) {
        if (this.existToken) {
          Axios.contractApplyOrderOpenList({
            symbol: this.symbol,
            type: this.checkedIndexType,
            page_no: 1,
          }).then((res) => {
            if (res.code == "0") {
              if (this.checkedIndexType == "orders") {
                this.currententRustedOrderList = res.data;
              } else if (this.checkedIndexType == "hisorders") {
                this.currententRustedHisList = res.data;
              }
            }
          });
        }
      }
    },
    currentGetList(val) {
      Axios.contractOrderList({
        symbol: this.symbol,
        type: val,
        page_no: 1,
      }).then((res) => {
        if (res.code == "0") {
          if (this.checkedIndexType == "currentOrders") {
            this.currenHoldList = res.data;
          } else if (this.checkedIndexType == "currentHisorders") {
            this.currenHoldHisList = res.data;
          }
        }
      });
    },
  },
  computed: {
    ...mapGetters(["existToken"]),
    typeArrChange: function () {
      var data = [
        {
          title: `(${
            this.$t("message.home.yongxudangqianweituodan") +
            this.currententRustedOrderList.length
          })`,
          type: "orders",
        },
        {
          title: this.$t("message.home.yongxudangqianchicang"),
          type: "currentOrders",
        },
        {
          title: this.$t("message.home.yongxulishiweituodan"),
          type: "hisorders",
        },
        {
          title: this.$t("message.home.yongxulishichicangdan"),
          type: "currentHisorders",
        },
      ];
      return data;
    },
  },
  destroyed() {
    clearInterval(this.timerCurre);
  },
};
</script>
<style scoped>
.fixList {
  overflow: scroll;
  height: 300px;
}
.trItewm:nth-last-child() {
  margin-bottom: 35px;
}
@import url("../../../assets/personalContract.css");
@import url("../../../assets/tableContract.css");
@import url("../../../assets/tableOrderListContract.css");
</style>
