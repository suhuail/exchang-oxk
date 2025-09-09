<template>
  <div>
    <div class="home-container" key="home-containe">
      <div id="app">
        <div class="trade-box">
          <div class="trade-header-box" data-testid="trade-header-box">
            <div class="trade-row-box compute-trade-header">
              <div class="header-left">
                <div class="strategy-select-box" data-testid="order-mode">
                  <div class="okui-tabs">
                    <div
                      class="okui-tabs-pane-list okui-tabs-pane-list-xs okui-tabs-pane-list-grey okui-tabs-pane-list-segmented header"
                    >
                      <div
                        class="okui-tabs-pane-list-wrapper segmented-special-style"
                      >
                        <div class="okui-tabs-pane-list-nav">
                          <div
                            class="okui-tabs-pane-list-nav-icon icon-left icon-hide"
                          >
                            <i
                              class="icon iconfont icon-Chevrons2 icon-left-inner"
                            ></i>
                          </div>
                          <div
                            class="okui-tabs-pane-list-nav-icon icon-right icon-hide"
                          >
                            <i class="icon iconfont icon-Chevrons2"></i>
                          </div>
                        </div>
                        <div
                          class="okui-tabs-pane-list-container okui-tabs-pane-list-average"
                        ></div>
                      </div>
                    </div>
                    <div class="okui-tabs-panel-list">
                      <div class="okui-tabs-panel okui-tabs-panel-show"></div>
                      <div class="okui-tabs-panel"></div>
                    </div>
                  </div>
                  <div class="split okg-sm-hide">|</div>
                </div>
                <div class="ticker-xl-box" data-testid="ticker-xl-box">
                  <div class="watch-drop-box" data-testid="watch-drop-box">
                    <!-- <picture class="okui-image ccy-img-box ticker-logo">
                      <div
                        class="okui-image-picture-sizer"
                        style="padding-top: 100%"
                      ></div>
                      <img
                        class="okui-image-layout okui-image-layout-responsive"
                        :src="
                          pageData.symbol
                            ? require('../../../public/symbol/' +
                                pageData.symbol +
                                '.png')
                            :'../../../public/symbol/bian.png'
                        "
                        alt="logo"
                      /> </picture
                    > -->
                    <el-image
                      :src="`${ConfigURL.HOST_URL}/symbol/${pageData.symbol}.png`"
                      class="el-img-style"
                    >
                      <div slot="error" class="image-slot">
                        <img
                          :src="`${ConfigURL.HOST_URL}/symbol/noCoins.png`"
                          class="el-img-style"
                        />
                      </div>
                    </el-image>
                    <span class="ticker-title">{{ pageData.name }}</span
                    ><i class="icon iconfont icon-Mul_Dropdown arrow-icon"></i>
                  </div>
                  <div
                    :class="[
                      'ticker-last-box',
                      pageData.change_ratio > 0 ? 'color-up' : 'color-down',
                    ]"
                  >
                    <span class="last">{{ pageData.close }}</span
                    ><span class="text-after-last"
                      ><span class="chg">{{
                        pageData.change_ratio | addAndSubtr
                      }}</span></span
                    >
                  </div>
                  <div class="ticker-top-box">
                    <div class="ticker-item" data-testid="ticker-item">
                      <span class="label">{{ $t("message.home.meiyuan") }}</span
                      ><span class="value">${{ pageData.close }}</span>
                    </div>
                    <div class="ticker-item" data-testid="ticker-item">
                      <span class="label"
                        >24h {{ $t("message.home.zuidi") }}</span
                      ><span class="value">{{ pageData.low }}</span>
                    </div>
                    <div class="ticker-item" data-testid="ticker-item">
                      <span class="label"
                        >24h {{ $t("message.home.zuigao") }}</span
                      ><span class="value">{{ pageData.high }}</span>
                    </div>
                    <div class="ticker-item" data-testid="ticker-item">
                      <span class="label"
                        >24h {{ $t("message.home.liang") }}(BTC)</span
                      ><span class="value">{{ pageData.amount }} </span>
                    </div>
                    <div class="ticker-item" data-testid="ticker-item">
                      <span class="label"
                        >24h {{ $t("message.home.e") }}(USDT)</span
                      ><span class="value">{{ pageData.volume }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="operation-box">
                <!-- <div class="ticker-opera">
                  <div class="ticker-btn">
                    <i class="icon iconfont icon-Mul_data"></i
                    ><span class="okg-sm-hide okg-md-hide">{{$t('message.home.jiaoyishuju')}}</span>
                  </div>
                  <div class="ticker-btn">
                    <i class="icon iconfont icon-Mul_info"></i
                    ><span class="okg-sm-hide okg-md-hide"
                      >{{$t('message.home.jiaoyi')}} / {{$t('message.home.shichangxinxi')}}</span
                    >
                  </div>
                  <div class="vertical-separator okg-sm-hide okg-md-hide"></div>
                  <div class="ticker-btn okg-xl">
                    <div
                      class="okui-popup okui-tooltip okui-tooltip-informative"
                    >
                      <i class="icon iconfont icon-Mul_layout"></i>
                      <div
                        class="okui-tooltip okui-tooltip-informative okui-popup-arrow-md okui-popup-placement-md-bottom okui-popup-layer okui-popup-layer-visible"
                        id="popup-1654516536598"
                        data-popper-placement="bottom-end"
                        style="
                          z-index: 9000;
                          position: absolute;
                          left: 7.5px;
                          top: 0px;
                          margin: 0px;
                          transform: translate3d(-95px, 20px, 0px);
                        "
                      >
                        <div
                          data-popper-arrow="true"
                          class="okui-popup-layer-arrow"
                          style="
                            position: absolute;
                            left: 0px;
                            transform: translate3d(92px, 0px, 0px);
                          "
                        >
                          <div class="okui-popup-layer-arrow-inner"></div>
                        </div>
                        <div
                          class="okui-popup-layer-content"
                          style="max-width: 500px"
                        >
                          {{$t('message.home.dianjizhelixiugaibuju')}}
                        </div>
                      </div>
                    </div>
                  </div>
                  <i class="icon iconfont ticker-btn icon-Mul_setting"></i>
                </div> -->
              </div>
            </div>
          </div>
          <div class="trade-panel-box" style="">
            <div class="react-grid-layout layout-xl-box" style="height: 1366px">
              <div
                class="react-grid-item react-draggable cssTransforms react-resizable"
                style="
                  transform: translate(374px, 473px);
                  width: 1044px;
                  height: 561px;
                  position: absolute;
                "
              >
                <div class="rgl-drag-zone">
                  <div class="rgl-drag"></div>
                </div>
                <div class="place-order-container-common place-order-xl-box">
                  <component
                    :is="key"
                    :pageData="pageData"
                    :clickData="clickData"
                  />
                </div>
                <span
                  class="react-resizable-handle react-resizable-handle-se"
                ></span>
              </div>
              <div
                class="react-grid-item react-draggable cssTransforms react-resizable"
                style="
                  transform: translate(1421px, 3px);
                  width: 371px;
                  height: 1031px;
                  position: absolute;
                "
              >
                <div class="rgl-drag-zone">
                  <div class="rgl-drag"></div>
                </div>
                <div class="market-box" data-initdone="1">
                  <div class="flexlayout__layout order-history-layout">
                    <div
                      dir="ltr"
                      data-layout-path="/ts0"
                      class="flexlayout__tabset"
                      style="
                        left: 0px;
                        top: 0px;
                        width: 371px;
                        height: 1031px;
                        position: absolute;
                      "
                    >
                      <div
                        class="flexlayout__tabset_tabbar_outer flexlayout__tabset_tabbar_outer_top"
                        data-layout-path="/ts0/tabstrip"
                        style="height: 54px; top: 0px"
                      >
                        <div
                          class="flexlayout__tabset_tabbar_inner flexlayout__tabset_tabbar_inner_top"
                        >
                          <div
                            class="flexlayout__tabset_tabbar_inner_tab_container flexlayout__tabset_tabbar_inner_tab_container_top"
                            style="left: 0px"
                          >
                            <div
                              data-layout-path="/ts0/tb0"
                              class="flexlayout__tab_button tab-button flexlayout__tab_button_top flexlayout__tab_button--selected tab-button-select"
                            >
                              <div class="flexlayout__tab_button_leading"></div>
                              <div
                                class="flexlayout__tab_button_content tab-content"
                              >
                                {{ $t("message.home.weituodingdan") }}
                              </div>
                            </div>
                            <div
                              data-layout-path="/ts0/tb1"
                              class="flexlayout__tab_button tab-button flexlayout__tab_button_top flexlayout__tab_button--unselected tab-button-unselect"
                            >
                              <div class="flexlayout__tab_button_leading"></div>
                            </div>
                          </div>
                        </div>
                        <div class="flexlayout__tab_toolbar"></div>
                      </div>
                    </div>
                    <div
                      class="flexlayout__tab tab-layout"
                      data-layout-path="/ts0/t0"
                      style="
                        left: 0px;
                        top: 54px;
                        width: 371px;
                        height: 977px;
                        position: absolute;
                      "
                    >
                      <div class="order-book-box" data-testid="order-book-box">
                        <div class="order-book-wrap">
                          <div class="order-book-head">
                            <div class="position-wrap">
                              <i
                                class="center active"
                                data-position="center"
                              ></i
                              ><i class="top" data-position="top"></i
                              ><i class="bottom" data-position="bottom"></i>
                            </div>
                            <div class="ladder-wrap">
                              <div class="okui-select text-select">
                                <div class="okui-select-value-box">
                                  <div
                                    class="okui-select-text-value input-md align-right"
                                  >
                                    <div class="value">0.1</div>
                                    <i
                                      class="icon iconfont icon-Chevrons1 icon-sign select-up"
                                    ></i>
                                  </div>
                                </div>
                                <div
                                  class="okui-popup select-popup-reference"
                                ></div>
                              </div>
                            </div>
                          </div>
                          <div class="order-book-body">
                            <div class="title-wrap">
                              <span class="price"
                                >{{ $t("message.home.jiage") }}(USDT)</span
                              ><span class="amount"
                                >{{ $t("message.home.shuliang") }}(BTC)</span
                              >
                            </div>
                            <div class="book-body-wrap">
                              <div class="ticker-box center">
                                <div class="ticker-wrap">
                                  <div class="price-wrap up">
                                    <span class="ticker-price">31,393.1</span
                                    ><i
                                      class="icon iconfont icon-Mul_Arrowup"
                                    ></i
                                    ><span class="local-price"
                                      ><span class="current-local-price"
                                        >$31,372.69</span
                                      ></span
                                    >
                                  </div>
                                  <div class="to-center">
                                    {{ $t("message.home.fanhuipankou") }}
                                  </div>
                                </div>
                              </div>
                              <div
                                class="virtual-list"
                                style="
                                  position: relative;
                                  height: 923px;
                                  width: 100%;
                                  overflow: auto;
                                  will-change: transform;
                                  direction: ltr;
                                "
                              >
                                <ul style="height: auto; width: 100%">
                                  <li
                                    data-index="27"
                                    class="order-book-item asks"
                                    style=""
                                    v-for="(item, index) in filterDown"
                                    :key="'a' + index"
                                    @click="clickDownData(item)"
                                  >
                                    <span
                                      data-position="price"
                                      class="content price"
                                      ><em>{{ item.price }}</em></span
                                    ><span
                                      data-position="amount"
                                      class="content amount"
                                      >{{ item.amount }}
                                    </span>
                                    <div
                                      class="process-bar"
                                      :style="
                                        'transform:translateX(-' +
                                        compuBar(item.amount) +
                                        ')'
                                      "
                                    ></div>
                                  </li>
                                  <div
                                    class="ticker-box"
                                    style="height: 32px; width: 100%"
                                  >
                                    <div class="ticker-wrap">
                                      <div
                                        :class="[
                                          'ticker-last-box',
                                          pageData.change_ratio > 0
                                            ? 'color-up'
                                            : 'color-down',
                                        ]"
                                      >
                                        <span class="ticker-price">{{
                                          pageData.close
                                        }}</span
                                        ><i
                                          :class="[
                                            'icon',
                                            'iconfont',
                                            'icon-Mul_Arrowup',
                                            pageData.change_ratio > 0
                                              ? 'icon-up'
                                              : 'icon-down',
                                          ]"
                                        ></i
                                        ><span class="local-price"
                                          ><span class="current-local-price">{{
                                            pageData.close
                                          }}</span></span
                                        >
                                      </div>
                                    </div>
                                  </div>
                                  <li
                                    data-index="0"
                                    class="order-book-item bids"
                                    style="height: 20px; width: 100%"
                                    v-for="(item, index) in filterTop"
                                    :key="'x' + index"
                                    @click="clickTopData(item)"
                                  >
                                    <span
                                      data-position="price"
                                      class="content price"
                                      ><em>{{ item.price }}</em></span
                                    ><span
                                      data-position="amount"
                                      class="content amount"
                                      >{{ item.amount }}</span
                                    >
                                    <div
                                      class="process-bar"
                                      :style="
                                        'transform:translateX(-' +
                                        compuBar(item.amount) +
                                        ')'
                                      "
                                    ></div>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      class="flexlayout__tab tab-layout"
                      data-layout-path="/ts0/t1"
                      style="
                        left: 0px;
                        top: 54px;
                        width: 371px;
                        height: 977px;
                        position: absolute;
                        display: none;
                      "
                    ></div>
                    <div
                      class="flexlayout__tabset_header_sizer"
                      style="visibility: hidden"
                    >
                      FindHeaderBarSize
                    </div>
                    <div
                      class="flexlayout__tabset_sizer"
                      style="visibility: hidden"
                    >
                      FindTabBarSize
                    </div>
                    <div
                      class="flexlayout__border_sizer"
                      style="visibility: hidden"
                    >
                      FindBorderBarSize
                    </div>
                  </div>
                </div>
                <span
                  class="react-resizable-handle react-resizable-handle-se"
                ></span>
              </div>
              <div
                class="react-grid-item react-draggable cssTransforms react-resizable"
                style="
                  z-index: 99;
                  transform: translate(374px, 3px);
                  width: 1044px;
                  height: 467px;
                  position: absolute;
                "
              >
                <div class="rgl-drag-zone">
                  <div class="rgl-drag"></div>
                </div>
                <div class="kline-box comb-trade-kline-box">
                  <div class="module-header-box k-header-box">
                    <div class="okui-tabs k-header-tabs" style="height: 43px">
                      <div
                        class="okui-tabs-pane-list okui-tabs-pane-list-lg okui-tabs-pane-list-blue okui-tabs-pane-list-underline okui-tabs-pane-list-underline-no-line"
                      >
                        <div class="okui-tabs-pane-list-wrapper">
                          <div class="okui-tabs-pane-list-nav">
                            <div
                              class="okui-tabs-pane-list-nav-icon icon-left icon-hide"
                            >
                              <i
                                class="icon iconfont icon-Chevrons2 icon-left-inner"
                              ></i>
                            </div>
                            <div
                              class="okui-tabs-pane-list-nav-icon icon-right icon-hide"
                            >
                              <i class="icon iconfont icon-Chevrons2"></i>
                            </div>
                          </div>
                          <div class="okui-tabs-pane-list-container">
                            <div class="okui-tabs-pane-list-flex">
                              <div
                                class="okui-tabs-pane okui-tabs-pane-lg okui-tabs-pane-blue okui-tabs-pane-underline okui-tabs-pane-no-padding okui-tabs-pane-underline-active k-header-tabs-active"
                              >
                                {{ $t("message.home.tubiao") }}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="okui-select">
                      <div class="okui-select-value-box">
                        <i
                          class="icon iconfont num-icon icon-Mul_4k"
                          data-testid="icon-Mul_4k"
                        ></i>
                      </div>
                      <div class="okui-popup select-popup-reference"></div>
                    </div>
                  </div>
                  <div class="kline-table">
                    <div class="chart-tr">
                      <div class="chart-td" id="parent_trade_k1">
                        <div class="chart-box">
                          <div class="chart-kline" id="trade_k1">
                            <div
                              class="kline-wrap"
                              style="
                                position: relative;
                                z-index: auto;
                                width: 1042px;
                                height: 421px;
                              "
                            >
                              <div class="k-toolbar-wrap">
                                <div
                                  class="k-toolbar dark"
                                  style="
                                    background: rgb(18, 18, 18);
                                    height: 36px;
                                  "
                                >
                                  <div class="iconDiv">
                                    <el-image
                                      :src="`${ConfigURL.HOST_URL}/symbol/${pageData.symbol}.png`"
                                      class="el-img-style"
                                    >
                                      <div slot="error" class="image-slot">
                                        <img
                                          :src="`${ConfigURL.HOST_URL}/symbol/noCoins.png`"
                                          class="el-img-style"
                                        />
                                      </div>
                                    </el-image>
                                    <!-- <img
                                      class=""
                                      :src="
                                        pageData.symbol
                                          ? require('../../../public/symbol/' +
                                              pageData.symbol +
                                              '.png')
                                          :'../../../public/symbol/bian.png'
                                      "
                                      alt="logo"
                                    /> -->
                                    <span class="klineName-title">{{
                                      pageData.name
                                    }}</span>
                                  </div>
                                  <div class="k-toolbar-btn">
                                    <div
                                      class="k-toolbar-left"
                                      style="display: flex"
                                    >
                                      <div class="periods">
                                        <div class="collect">
                                          <ul>
                                            <li
                                              v-for="(item, index) in indexArr"
                                              :key="index"
                                              :class="
                                                klineDataIndex == item.data
                                                  ? 'selected'
                                                  : ''
                                              "
                                              @click="tabIndex(item)"
                                            >
                                              {{ item.title }}
                                            </li>
                                          </ul>
                                        </div>
                                        <div class="border-line"></div>
                                      </div>
                                      <div class="main-style">
                                        <div class="collect">
                                          <ul>
                                            <li
                                              name=""
                                              key="CandleStickHLC"
                                              class="hide"
                                            >
                                              <i
                                                class="iconfont iconcandlestickhlc"
                                              ></i>
                                            </li>
                                            <li name="" key="OHLC" class="hide">
                                              <!-- <div
                                                class="dropdown hide"
                                                style="
                                                  top: 35px;
                                                  left: 425px;
                                                  max-height: 775px;
                                                "
                                              >
                                                <ul>
                                                  <li
                                                    key="CandleStick"
                                                    class=""
                                                  >
                                                    <i
                                                      class="iconfont iconcandlestick"
                                                    ></i
                                                    ><span key="CandleStick"
                                                      >CandleStick</span
                                                    >
                                                    <div
                                                      class="collected collect-icon"
                                                    >
                                                      <i
                                                        class="iconfont iconStar"
                                                      ></i>
                                                    </div>
                                                  </li>
                                                  <li
                                                    key="CandleStickHLC"
                                                    class="selected"
                                                  >
                                                    <i
                                                      class="iconfont iconcandlestickhlc"
                                                    ></i
                                                    ><span key="CandleStickHLC"
                                                      >CandleStickHLC</span
                                                    >
                                                    <div
                                                      class="collected collect-icon"
                                                    >
                                                      <i
                                                        class="iconfont iconStar"
                                                      ></i>
                                                    </div>
                                                  </li>
                                                  <li key="OHLC" class="">
                                                    <i
                                                      class="iconfont iconohlc"
                                                    ></i
                                                    ><span key="OHLC"
                                                      >OHLC</span
                                                    >
                                                    <div
                                                      class="collected collect-icon"
                                                    >
                                                      <i
                                                        class="iconfont iconStar"
                                                      ></i>
                                                    </div>
                                                  </li>
                                                </ul>
                                              </div> -->
                                            </li>
                                            <li class="arrow">
                                              <span
                                                style="
                                                  transition-duration: 0.5s;
                                                  transform: rotate(0deg);
                                                "
                                                ><i
                                                  class="iconfont iconUnfold"
                                                ></i
                                              ></span>
                                            </li>
                                          </ul>
                                        </div>

                                        <div class="border-line"></div>
                                      </div>
                                      <div class="indicator icon-button">
                                        <li
                                          name="技术指标"
                                          @click="technoIndex"
                                        >
                                          <i
                                            class="iconfont iconzhibiaozhuanqu"
                                          ></i>
                                        </li>
                                      </div>
                                      <div class="line-tool icon-button">
                                        <!-- <li class="selected" name="画线工具">
                                          <i
                                            class="iconfont iconmeasure-tool"
                                          ></i>
                                        </li> -->
                                      </div>
                                    </div>
                                    <div class="k-toolbar-right">
                                      <div
                                        class="price-type hide"
                                        style="display: flex"
                                      >
                                        <div class="collect">
                                          <ul class="select-full">
                                            <li class="arrow">
                                              <span
                                                ><i
                                                  class="iconfont iconUnfold"
                                                ></i
                                              ></span>
                                            </li>
                                          </ul>
                                        </div>

                                        <div class="border-line"></div>
                                      </div>
                                      <div class="toggle">
                                        <span
                                          :class="
                                            mapIndex == index ? 'selected' : ''
                                          "
                                          v-for="(item, index) in mapClass"
                                          @click="tabMap(index)"
                                          :key="index"
                                          >{{ item }}</span
                                        >
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                class="kline-body-wrap"
                                id="okline-wrap"
                                style="display: flex"
                              >
                                <div
                                  id="kline-Box"
                                  style="
                                    background: rgb(18, 18, 18);
                                    width: 1042px;
                                    height: 385px;
                                    position: relative;
                                  "
                                >
                                  <kline-Box
                                    :data="KLInedata"
                                    :klineIndex="klineIndex"
                                    v-if="mapIndex == 0"
                                  />
                                  <deep-chart
                                    v-else-if="mapIndex == 1"
                                    :deepBuy="deepBuy"
                                    :deepSell="deepSell"
                                  />
                                  <div
                                    class="draw-line-box"
                                    style="height: 385px; width: auto"
                                  >
                                    <ul class="tool-panel hide-bottom">
                                      <li class="arrow arrow-top">
                                        <i class="iconfont icon-fold"></i>
                                      </li>
                                      <li key="CURSOR" class="" name="光标">
                                        <i
                                          class="iconfont icon-kline-cursor"
                                        ></i>
                                      </li>
                                      <li
                                        key="CROSS_CURSOR"
                                        class="selected"
                                        name="十字光标"
                                      >
                                        <i
                                          class="iconfont icon-kline_tool_a"
                                        ></i>
                                      </li>
                                      <li key="SEG" class="" name="线段">
                                        <i
                                          class="iconfont icon-kline_tool_b"
                                        ></i>
                                      </li>
                                      <li key="STRAIGHT" class="" name="直线">
                                        <i
                                          class="iconfont icon-kline_tool_c"
                                        ></i>
                                      </li>
                                      <li key="RAY" class="" name="射线">
                                        <i
                                          class="iconfont icon-kline_tool_d"
                                        ></i>
                                      </li>
                                      <li key="ARROW" class="" name="箭头">
                                        <i
                                          class="iconfont icon-kline_tool_e"
                                        ></i>
                                      </li>
                                      <li key="H_SEG" class="" name="水平线段">
                                        <i
                                          class="iconfont icon-kline_tool_f"
                                        ></i>
                                      </li>
                                      <li
                                        key="H_STRAIGHT"
                                        class=""
                                        name="水平直线"
                                      >
                                        <i
                                          class="iconfont icon-kline_tool_g"
                                        ></i>
                                      </li>
                                      <li key="H_RAY" class="" name="水平射线">
                                        <i
                                          class="iconfont icon-kline_tool_h"
                                        ></i>
                                      </li>

                                      <li key="PRICE" class="" name="价格线">
                                        <i
                                          class="iconfont icon-kline_tool_j"
                                        ></i>
                                      </li>
                                      <li
                                        key="TRI_PARALLEL"
                                        class=""
                                        name="价格通道线"
                                      >
                                        <i
                                          class="iconfont icon-kline_tool_k"
                                        ></i>
                                      </li>
                                      <li
                                        key="BI_PARALLEL"
                                        class=""
                                        name="平行直线"
                                      >
                                        <i
                                          class="iconfont icon-kline_tool_l"
                                        ></i>
                                      </li>
                                      <li
                                        key="BI_PARALLEL_RAY"
                                        class=""
                                        name="平行射线"
                                      >
                                        <i
                                          class="iconfont icon-kline_tool_m"
                                        ></i>
                                      </li>
                                      <li
                                        key="FIB_RETRACE"
                                        class=""
                                        name="斐波纳契回调"
                                      >
                                        <i
                                          class="iconfont icon-kline_tool_n"
                                        ></i>
                                      </li>
                                      <li
                                        key="FIB_FANS"
                                        class="tool-bottom-end"
                                        name="斐波纳契扇形"
                                      >
                                        <i
                                          class="iconfont icon-kline_tool_o"
                                        ></i>
                                      </li>
                                      <li
                                        key="SHOW_ALL"
                                        class="tool-bottom hide"
                                        name="显示所有绘图工具"
                                      >
                                        <i class="iconfont icon-Mul_hide"></i>
                                      </li>
                                      <li
                                        key="HIDE_ALL"
                                        class="tool-bottom"
                                        name="隐藏所有绘图工具"
                                      >
                                        <i class="iconfont icon-Mul_show"></i>
                                      </li>
                                      <li
                                        key="DELETE_ALL"
                                        class="tool-bottom"
                                        name="删除所有绘图工具"
                                      >
                                        <i class="iconfont icon-Mul_delete"></i>
                                      </li>
                                      <li class="arrow arrow-bottom">
                                        <i class="iconfont icon-Unfold"></i>
                                      </li>
                                    </ul>

                                    <ul class="draw-operation hide">
                                      <li key="HIDE" name="">
                                        <i class="iconfont icon-Mul_show"></i>
                                      </li>
                                      <li key="DELETE" name="">
                                        <i class="iconfont icon-Mul_delete"></i>
                                      </li>
                                    </ul>
                                    <div
                                      class="popover right hide"
                                      style="left: 37px; top: 220px"
                                    >
                                      <div class="triangle"></div>
                                      <div class="split"></div>
                                    </div>
                                  </div>

                                  <div
                                    v-if="isShowLoading"
                                    class="kline-loading"
                                    style="
                                      width: 100%;
                                      height: 100%;
                                      position: absolute;
                                      background-color: #000000;
                                      top: 0%;
                                      left: 16px;
                                      z-index: 100;
                                      /* display: none; */
                                    "
                                  >
                                    <div class="kline-loading-dot"></div>
                                  </div>
                                </div>
                              </div>
                              <!-- <div
                                class="kline-body-wrap"
                                id="tv-kline-wrap"
                                style="
                                  display: none;
                                  background-color: rgb(18, 18, 18);
                                "
                              ></div> -->

                              <div
                                class="kline-body-wrap"
                                id="depth-kline-wrap"
                                style="display: none"
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <span
                  class="react-resizable-handle react-resizable-handle-se"
                ></span>
              </div>
              <!-- <personal-contract-vue :keys="key" :symbol="pageData.symbol" /> -->
              <component
                :is="orderKey"
                :keys="key"
                :symbol="pageData.symbol"
                :pageData="pageData"
              />
              <div
                class="react-grid-item react-draggable cssTransforms react-resizable"
                style="
                  transform: translate(0px, 3px);
                  width: 371px;
                  height: 1031px;
                  position: absolute;
                "
              >
                <div class="rgl-drag-zone">
                  <div class="rgl-drag"></div>
                </div>
                <div class="watch-list-box">
                  <div class="module-header-box">
                    {{ $t("message.home.shichang") }}
                  </div>
                  <div class="search-input-box">
                    <div class="okui-input input-sm search-input">
                      <div class="okui-input-box">
                        <span class="okui-input-prefix"
                          ><i
                            class="icon iconfont prefix-icon icon-Mul_search"
                            @click="search"
                          ></i></span
                        ><input
                          :placeholder="$t('message.home.sousuo_bizhongbidui')"
                          class="okui-input-input"
                          autocapitalize="off"
                          autocorrect="off"
                          value=""
                          @keyup.enter="search"
                          v-model.trim="searchData"
                        />
                        <i
                          class="el-icon-error"
                          v-if="isError"
                          @click="clear"
                        ></i>
                        <div class="okui-input-suffix"></div>
                      </div>
                    </div>
                  </div>
                  <div class="main-box">
                    <div class="slide-tab-box grade—1">
                      <div class="slide-content" style="max-width: inherit">
                        <div class="okui-tabs">
                          <div
                            class="okui-tabs-pane-list okui-tabs-pane-list-md okui-tabs-pane-list-blue okui-tabs-pane-list-underline okui-tabs-pane-list-underline-no-line slide-header"
                          >
                            <div class="okui-tabs-pane-list-wrapper">
                              <div class="okui-tabs-pane-list-nav">
                                <div
                                  class="okui-tabs-pane-list-nav-icon icon-left slide-nav-left"
                                >
                                  <i
                                    class="icon iconfont icon-Chevrons2 icon-left-inner"
                                  ></i>
                                </div>
                                <div
                                  class="okui-tabs-pane-list-nav-icon icon-right slide-nav-right"
                                >
                                  <i class="icon iconfont icon-Chevrons2"></i>
                                </div>
                              </div>
                              <div class="okui-tabs-pane-list-container">
                                <div
                                  class="okui-tabs-pane-list-flex fix-tabs-pane-list-flex"
                                >
                                  <div
                                    :class="[
                                      'okui-tabs-pane',
                                      'okui-tabs-pane-md',
                                      'okui-tabs-pane-blue',
                                      'okui-tabs-pane-underline',
                                      'type-item',
                                      tabArrChecked == index ? 'checked' : '',
                                    ]"
                                    v-for="(item, index) in tabArr"
                                    :key="index"
                                    @click="onClickCheckeb(index)"
                                  >
                                    {{ item }}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="okui-tabs-panel-list">
                            <div class="okui-tabs-panel"></div>
                            <div class="okui-tabs-panel"></div>
                            <div class="okui-tabs-panel"></div>
                            <div class="okui-tabs-panel"></div>
                            <div
                              class="okui-tabs-panel okui-tabs-panel-show"
                            ></div>
                            <div class="okui-tabs-panel"></div>
                            <div class="okui-tabs-panel"></div>
                            <div class="okui-tabs-panel"></div>
                            <div class="okui-tabs-panel"></div>
                            <div class="okui-tabs-panel"></div>
                          </div>
                        </div>
                      </div>
                      <div class="slide-right">
                        <div
                          class="okui-popup okui-tooltip okui-tooltip-neutral"
                        >
                          <div class="mode-switch" data-testid="mode-switch">
                            <i class="icon iconfont icon-Mul_exchange1"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      class="ticker-table-box ticker-scroll watch-scroll-box"
                      style="
                        position: relative;
                        height: 1031px;
                        width: 100%;
                        overflow: auto;
                        will-change: transform;
                        direction: ltr;
                      "
                    >
                      <div style="height: auto; width: 100%">
                        <default-compon
                          :staticDta="defaultData"
                          v-if="isShow"
                        />
                        <div
                          v-else-if="left_List_Data.length > 0"
                          class="item"
                          data-type="COIN"
                          data-id="AGLD"
                          style="height: 50px; width: 100%"
                          v-for="(item, index) in left_List_Data"
                          :key="index"
                          @click="tabItemLeft(item)"
                        >
                          <div class="left">
                            <i
                              class="icon iconfont icon-Mul_favorite star checked"
                            ></i>
                            <el-image
                              :src="`${ConfigURL.HOST_URL}/symbol/${item.symbol}.png`"
                              style="
                                width: 20px;
                                height: auto;
                                margin-right: 5px;
                              "
                            >
                              <div slot="error" class="image-slot">
                                <img
                                  :src="`${ConfigURL.HOST_URL}/symbol/noCoins.png`"
                                  style="width: 20px; height: auto"
                                />
                              </div>
                            </el-image>
                            <!-- <picture class="okui-image ccy-img-box">
                              <div
                                class="okui-image-picture-sizer"
                                style="padding-top: 100%"
                              ></div>
                              <img
                                class="okui-image-layout okui-image-layout-responsive"
                                :src="
                                  require('../../../public/symbol/' +
                                    item.symbol +
                                    '.png')
                                "
                                alt="logo"
                              />
                            </picture> -->
                            <div class="name-wrapper">
                              <span
                                ><span class="name">{{ item.name }}</span></span
                              ><span class="full-name">{{ item.name }}</span>
                            </div>
                          </div>
                          <div class="right">
                            <span class="text-end">${{ item.close }}</span
                            ><span
                              :class="[
                                'text-end',
                                item.change_ratio >= 0
                                  ? 'color-up'
                                  : 'color-down',
                              ]"
                              >{{ item.change_ratio | addAndSubtr }}</span
                            >
                          </div>
                        </div>
                        <div
                          v-else-if="left_List_Data.length == 0"
                          style="text-align: center"
                        >
                          {{ $t("message.home.zanwushuju") }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <span
                  class="react-resizable-handle react-resizable-handle-se"
                ></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <kline-dialog ref="kline_dialog" />
    <div
      id="okFloatLayer"
      class="entrance ok-float-layer"
      style="display: block"
    >
      <div
        class="wrapper ok-float-layer-box"
        id="backTopBox"
        style="display: none"
      >
        <i class="iconfont icon-backtothetop"></i>
      </div>
      <div
        class="wrapper ok-float-layer-box"
        id="checkOtcGuide"
        style="display: none"
      >
        <i class="iconfont icon-watchvideo"></i>
      </div>
      <div
        class="wrapper im-chat ok-float-layer-box"
        id="otcImChat"
        style="display: none"
      >
        <i class="iconfont icon-dialogue"></i>
        <span class="red-dot" id="otcImRedDot" style="display: none"></span>
      </div>
    </div>
    <div id="okGlobalFloatLayer" class="ok-global-float-layer"></div>
  </div>
</template>
<script>
import { mapState } from "vuex";
import Axios from "@/api/currency/currency";
import { WhrWebSocket } from "@/common/common.js";
import defaultCompon from "./components/defaultCompon.vue";
import klineDialog from "./components/klineDialog.vue";
import AxiosKline from "@/api/kline/kline.js";
import klineBox from "@/components/kline.vue";
import deepChart from "@/components/deepChart.vue";
import PerpeContractVue from "./components/perpeContract.vue";
import personalContractVue from "./components/personalContract.vue";
import currencyTrade from "./components/currencyTrade.vue";
import currencyDelegateList from "./components/currencyDelegateList.vue";
import deliveryTrade from "./components/deliveryTrade.vue";
import deliveryDelegateList from "./components/deliveryDelegateList.vue";
const math = require("mathjs");
import ConfigURL from "@/config/index";
export default {
  name: "tradePage",
  data() {
    return {
      ConfigURL,
      host_url: "",
      key: "PerpeContractVue",
      orderKey: "personalContractVue",
      isError: false,
      searcIndexhData: [],
      searchData: "",
      deep: undefined,
      deepBuy: [],
      deepSell: [],
      mapClass: [
        this.$t("message.jiaoyi.jibenban"),
        this.$t("message.jiaoyi.shendutu"),
      ],
      mapIndex: 0,
      listData: [],
      left_List_Data: [],
      currentTimer: undefined,
      lineTimer: undefined,
      pageTimer: undefined,
      pageData: {},
      Hotcurrency: [],
      tabArr: [
        this.$t("message.jiaoyi.quanbu"),
        this.$t("message.jiaoyi.remenbizhong"),
        this.$t("message.jiaoyi.zixuan"),
      ],
      tabArrChecked: 0,
      defaultData: [],
      isShow: true,
      Trade: undefined,
      rightData: [],
      filterTop: [],
      filterDown: [],
      bigIndex: undefined,
      KLInedata: undefined,
      varLine: "1day",
      klineDataIndex: "1day",
      isShowLoading: true,
      klineIndex: "",
      clickData: undefined,
      indexArr: [
        { data: "minHour", title: this.$t("message.jiaoyi.fenshi") },
        { data: "1min", title: this.$t("message.jiaoyi.1fenzhong") },
        { data: "5min", title: this.$t("message.jiaoyi.5fenzhong") },
        { data: "15min", title: this.$t("message.jiaoyi.12fenzhong") },
        { data: "30min", title: this.$t("message.jiaoyi.30fenzhong") },
        { data: "60min", title: this.$t("message.jiaoyi.60fenzhong") },
        { data: "4hour", title: this.$t("message.jiaoyi.4xiaoshi") },
        { data: "1day", title: this.$t("message.jiaoyi.1ri") },
        { data: "1week", title: this.$t("message.jiaoyi.1zhou") },
        { data: "1mon", title: this.$t("message.jiaoyi.1yue") },
      ],
    };
  },
  components: {
    defaultCompon,
    klineBox,
    deepChart,
    klineDialog,
    PerpeContractVue,
    personalContractVue,
    currencyTrade,
    currencyDelegateList,
    deliveryTrade,
    deliveryDelegateList,
  },
  computed: {
    ...mapState(["currency"]),
  },
  filters: {
    addAndSubtr(val) {
      if (val >= 0) {
        return "+" + val + "%";
      } else if (val < 0) {
        return val + "%";
      } else {
        return "--";
      }
    },
    mathDatarandom(val) {
      var a = Number(val);
      var b = Math.round(Math.random() * 10) / 100;
      var data = math.format(a + b, 6);
      return data;
    },
  },
  watch: {
    "$route.query.RouterName"(val) {
      this.initRouteComponent();
    },
    searchData(val) {
      if (val) {
        this.isError = true;
      } else {
        this.isError = false;
      }
    },
    currency(val, oldval) {
      this.defaultData = val;
      this.$nextTick(() => {
        this.$store.commit("SETCURRENCY", val);
      });
      // this.$store.commit('SETCURRENCY',val)
    },
    KLInedata(val) {
      if (val.length > 0) {
        this.isShowLoading = false;
      }
    },
  },
  created() {
    this.host_url = window.location.hostname;
    this.initWebSocket();
  },
  mounted() {
    this.initRouteComponent();
    this.initDataTime();
    clearInterval(this.lineTimer);
    this.lineTimer = setInterval(() => {
      this.getKlineData();
    }, 500);
  },
  destroyed() {
    clearInterval(this.currentTimer);
    clearInterval(this.lineTimer);
    this.Trade.close();
    this.deep.close();
  },
  methods: {
    clickDownData(val) {
      this.clickData = val.price;
    },
    clickTopData(val) {
      this.clickData = val.price;
    },
    initRouteComponent() {
      switch (this.$route.query.RouterName) {
        case "sustainable":
          this.key = "PerpeContractVue";
          this.orderKey = "personalContractVue";
          break;
        case "delivery":
          this.key = "deliveryTrade";
          this.orderKey = "deliveryDelegateList";
          break;
        case "SpotGoods":
          this.key = "currencyTrade";
          this.orderKey = "currencyDelegateList";
          break;
      }
    },
    clear() {
      this.searchData = "";
      this.initDataTime();
    },
    initDataTime(val) {
      this.listData = this.currency
        .map((val) => {
          return val.symbol;
        })
        .join(",");
      this.Hotcurrency = this.currency.filter((vals) => {
        return vals.isTop == "1";
      });
      clearInterval(this.currentTimer);
      this.currentTimer = setInterval(() => {
        this.getRealTimeData(this.listData, val);
      }, 500);
    },
    search() {
      if (this.searchData) {
        if (this.listData.indexOf(this.searchData.toLowerCase()) == -1) {
          clearInterval(this.currentTimer);
          this.left_List_Data.length = 0;
        } else {
          // clearInterval(this.currentTimer);
          this.initDataTime(this.searchData.toLowerCase());

          //  clearInterval(this.currentTimer);
          //  this.getRealTimeData()
        }
        // console.log("this.listData", this.listData.indexOf(this.searchData));
        // this.left_List_Data.length = 0;
        // clearInterval(this.currentTimer);
        // this.getRealTimeData(this.searchData, "search");
      }
    },
    technoIndex() {
      this.$refs.kline_dialog.close();
    },
    tabMap(index) {
      this.mapIndex = index;
    },
    tabItemLeft(item) {
      this.Trade.close();
      this.deep.close();
      this.initWebSocket(item.symbol);
      this.$router.push(`/trade/${item.symbol}`);
    },
    tabIndex(item) {
      if (item.data != "minHour") {
        this.varLine = item.data;
        this.klineIndex = "";
      } else {
        this.klineIndex = "minHour";
      }
      this.klineDataIndex = item.data;
    },
    getKlineData() {
      AxiosKline.getKline({
        symbol: this.$route.params.id,
        line: this.varLine,
      }).then((res) => {
        if (res.code == "0") {
          this.KLInedata = res.data.map((val) => {
            return {
              close: val.close,
              high: val.high,
              low: val.low,
              open: val.open,
              timestamp: val.ts,
              volume: val.volume,
            };
          });
        }
      });
    },
    compuBar(val) {
      var data = val / this.bigIndex / 100;
      return data + Math.random() * 100 + "%";
    },
    getTradeMessage({ data }) {
      var TradeData = JSON.parse(data);
      if (TradeData.code == "0") {
        this.rightData = TradeData.data.data;
        var filterData = this.rightData.map((val) => {
          return val.amount;
        });
        this.bigIndex = Math.max(...filterData);
        this.filterTop = this.rightData.filter((val) => {
          return val.direction == "buy";
        });
        this.filterDown = this.rightData.filter((val) => {
          return val.direction == "sell";
        });
      }
      //
    },
    getDeepMessage({ data }) {
      var deepData = JSON.parse(data);
      if (deepData.code == "0") {
        this.deepBuy = deepData.data.bids;
        this.deepSell = deepData.data.asks;
        // var filterData = this.rightData.map((val) => {
        //   return val.amount;
        // });
        // this.bigIndex = Math.max(...filterData);
        // this.filterTop = this.rightData.filter((val) => {
        //   return val.direction == "buy";
        // });
        // this.filterDown = this.rightData.filter((val) => {
        //   return val.direction == "sell";
        // });
      }
    },
    initWebSocket(val) {
      //交易记录
      if (!val) {
        this.Trade = new WhrWebSocket({
          path: `${ConfigURL.WS_URL}/2/${this.$route.params.id}`,
          onmessage: this.getTradeMessage,
        });
        this.deep = new WhrWebSocket({
          path: `${ConfigURL.WS_URL}/3/${this.$route.params.id}`,
          onmessage: this.getDeepMessage,
        });
      } else {
        this.Trade = new WhrWebSocket({
          path: `${ConfigURL.WS_URL}/2/${val}`,
          onmessage: this.getTradeMessage,
        });
        this.deep = new WhrWebSocket({
          path: `${ConfigURL.WS_URL}/3/${val}`,
          onmessage: this.getDeepMessage,
        });
      }

      this.Trade.init();
      this.deep.init();
    },
    onClickCheckeb(val) {
      this.tabArrChecked = val;
      this.isShow = true;
      if (val == 1) {
        this.defaultData = this.Hotcurrency;
        this.listData = this.Hotcurrency.map((val) => {
          return val.symbol;
        }).join(",");
      } else if (val == 0) {
        this.listData = this.currency
          .map((val) => {
            return val.symbol;
          })
          .join(",");
        this.defaultData = this.currency;
      }
    },
    getRealTimeData(val, search) {
      Axios.getRealtime({ symbol: val }).then((res) => {
        if (res.code == "0") {
          // this.left_List_Data
          var data = res.data;
          // var maxArr = res.data.map((val) => {
          //   return val.a;
          // });
          if (data.length > 0) {
            this.isShow = false;
          } else {
            clearInterval(this.currentTimer);
            // this.initDataTime()
          }
          var filtersVal = data.filter(
            (val) => val.symbol == this.$route.params.id
          );
          this.pageData = filtersVal[0];
          if (!search) {
            this.left_List_Data = data;
          } else if (search) {
            this.left_List_Data = data.filter((vals) => {
              return vals.symbol == search;
            });
          }
        }
      });
    },
  },
};
</script>
<style scoped>
@import url("../../assets/trade.css");
</style>
