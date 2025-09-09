/* eslint-disable vue/valid-v-bind */
<template>
  <div class="css-ph4aey">
    <div class="css-tq0shg">
      <div class="css-14rvj6w">
        <div class="css-ovbogu">
          <div id="header_global_js_wxgy34nj" class="css-1aac2e"></div>
        </div>
      </div>
      <main class="css-1wr4jig">
        <div class="css-1pysja1">
          <div class="css-6nqu2s">
            <div class="css-b22026">
              <div class="css-1vs5d4i">
                <div data-bn-type="text" class="css-o32gok">
                  {{ $t("message.hangqing.hangqing") }}
                </div>
                <div class="css-ykl0r1">
                  <div id="market_sector_overview" class="css-8puzml">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      class="css-1iztezc"
                    >
                      <path
                        d="M2 12C2 6.477 6.477 2 12 2v10l7.071 7.071A9.97 9.97 0 0112 22C6.477 22 2 17.523 2 12z"
                        fill="url(#chart-pie-g_svg__paint0_linear)"
                      ></path>
                      <path
                        d="M19.071 4.929c3.905 3.905 3.905 10.237 0 14.142L12 12l7.071-7.071z"
                        fill="#76808F"
                      ></path>
                      <defs>
                        <linearGradient
                          id="chart-pie-g_svg__paint0_linear"
                          x1="10.536"
                          y1="22"
                          x2="10.536"
                          y2="2"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stop-color="#F0B90B"></stop>
                          <stop offset="1" stop-color="#F8D33A"></stop>
                        </linearGradient>
                      </defs>
                    </svg>
                    <div data-bn-type="text" class="css-16t6rmo">
                      {{ $t("message.hangqing.shichanggailan") }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="css-1t9l9dt">
              <div class="css-19xf66x">
                <div
                  class="css-s0lcmx"
                  v-for="(item, index) in itemlist4"
                  :key="index"
                >
                  <div class="css-yzeiu4">
                    <div data-bn-type="text" class="css-58sp9s">
                      {{ item.name }}
                    </div>
                  </div>
                  <div
                    class="css-18y3wgq"
                    v-for="(item1, index1) in item.data"
                    :key="index1"
                  >
                    <div class="css-tpev2q">
                      <el-image
                        :src="`${ConfigURL.HOST_URL}/symbol/${item1.symbol}.png`"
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
                          :src="
                            require('../../../public/symbol/' +
                              item1.symbol +
                              '.png')
                          "
                          class="css-1vwi1ih"
                        /> -->

                      <div data-bn-type="text" class="css-1pfyy1z">
                        {{ item1.name }}
                      </div>
                    </div>
                    <div class="css-t2ni5l" style="margin-left: 25px">
                      <div
                        data-bn-type="text"
                        :class="
                          item1.change_ratio > 0 ? 'css-u806ax' : 'css-1dn1vhw'
                        "
                        style="direction: ltr"
                      >
                        {{ item1.close }}
                      </div>
                    </div>
                    <div
                      data-bn-type="text"
                      :class="
                        item1.change_ratio > 0 ? 'css-1dc7q2e' : 'css-rgwu21'
                      "
                      style="direction: ltr"
                    >
                      {{ item1.change_ratio }}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="css-194m5n4" style="margin-top: 30px">
            <div class="css-1m4ys10">
              <div id="tabContainer" class="css-6g4rnu">
                <div class="css-1vii3zc" style="display: none">
                  <div class="css-3q7vd9">
                    <div class="css-efdobj">
                      <div class="css-1rc537s">
                        <div class="css-z2wfdb">
                          <div id="tab-favorite" class="css-ov54vn">
                            <div
                              :class="
                                btnChooseIndex == 0
                                  ? 'active css-gih38l'
                                  : 'css-gih38l'
                              "
                              @click="changeBtnIndex(0)"
                            >
                              <a prefetch="true" style="color: inherit">
                                <div
                                  id="market_sector_Favorite"
                                  class="css-19kh8e3"
                                  style="direction: ltr"
                                >
                                  <div class="css-81xrsn">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      class="css-1wt1hhv"
                                    >
                                      <path
                                        fill-rule="evenodd"
                                        clip-rule="evenodd"
                                        d="M11.173 3.007L12.768 3l2.41 5.11 5.326.831.496 1.495-3.89 4.013.895 5.636-1.298.915-4.735-2.648L7.236 21l-1.296-.923.946-5.632L3 10.436l.496-1.495 5.322-.83 2.355-5.104z"
                                        fill="currentColor"
                                      ></path>
                                    </svg>
                                    <div data-bn-type="text" class="css-vurnku">
                                      {{ $t("message.hangqing.zixuan") }}
                                    </div>
                                  </div>
                                </div>
                              </a>
                            </div>
                          </div>
                          <div id="tab-coinInfo" class="css-ov54vn">
                            <div
                              :class="
                                btnChooseIndex == 1
                                  ? 'active css-gih38l'
                                  : 'css-gih38l'
                              "
                              @click="changeBtnIndex(1)"
                            >
                              <a prefetch="true" style="color: inherit">
                                <div
                                  id="market_sector_Zone"
                                  class="css-19kh8e3"
                                  style="direction: ltr"
                                >
                                  <div class="css-81xrsn">
                                    <div data-bn-type="text" class="css-vurnku">
                                      {{ $t("message.hangqing.suoyoubizhong") }}
                                    </div>
                                  </div>
                                </div>
                              </a>
                            </div>
                          </div>
                          <div id="tab-spot" class="css-ov54vn">
                            <div
                              :class="
                                btnChooseIndex == 2
                                  ? 'active css-gih38l'
                                  : 'css-gih38l'
                              "
                              @click="changeBtnIndex(2)"
                            >
                              <a prefetch="true" style="color: inherit">
                                <div
                                  id="market_sector_Spot"
                                  class="css-19kh8e3"
                                  style="direction: ltr"
                                >
                                  <div class="css-81xrsn">
                                    <div data-bn-type="text" class="css-vurnku">
                                      {{ $t("message.hangqing.bibihangqing") }}
                                    </div>
                                  </div>
                                </div>
                              </a>
                            </div>
                          </div>
                          <div id="tab-futures" class="css-ov54vn">
                            <div
                              :class="
                                btnChooseIndex == 3
                                  ? 'active css-gih38l'
                                  : 'css-gih38l'
                              "
                              @click="changeBtnIndex(3)"
                            >
                              <a prefetch="true" style="color: inherit">
                                <div
                                  id="market_sector_Futures"
                                  class="css-19kh8e3"
                                  style="direction: ltr"
                                >
                                  <div class="css-81xrsn">
                                    <div data-bn-type="text" class="css-vurnku">
                                      {{ $t("message.hangqing.heyueshichang") }}
                                    </div>
                                  </div>
                                </div>
                              </a>
                            </div>
                          </div>
                          <div id="tab-newListing" class="css-ov54vn">
                            <div
                              :class="
                                btnChooseIndex == 4
                                  ? 'active css-gih38l'
                                  : 'css-gih38l'
                              "
                              @click="changeBtnIndex(4)"
                            >
                              <a prefetch="true" style="color: inherit">
                                <div
                                  id="market_sector_NewListing"
                                  class="css-19kh8e3"
                                  style="direction: ltr"
                                >
                                  <div class="css-81xrsn">
                                    <div data-bn-type="text" class="css-vurnku">
                                      {{
                                        $t("message.hangqing.zuixinshangshi")
                                      }}
                                    </div>
                                  </div>
                                </div>
                              </a>
                            </div>
                          </div>
                        </div>
                        <div class="css-eg65yg"></div>
                        <div class="css-wkg4e3"></div>
                        <div class="css-eg65yg"></div>
                        <div class="css-eg65yg"></div>
                        <div class="css-eg65yg"></div>
                      </div>
                      <div class="css-1l38v9h">
                        <div class="css-1lcs7oa">
                          <div class="css-8puh95">
                            <div class="bn-input-prefix css-vurnku">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                class="css-16ywgns"
                              >
                                <path
                                  fill-rule="evenodd"
                                  clip-rule="evenodd"
                                  d="M11 6a5 5 0 110 10 5 5 0 010-10zm0-3a8 8 0 017.021 11.838l3.07 3.07-1.59 1.591-1.591 1.591-3.07-3.07A8 8 0 1111 3z"
                                  fill="currentColor"
                                ></path>
                              </svg>
                            </div>
                            <input
                              data-bn-type="input"
                              id="markets_main_search"
                              :placeholder="$t('message.hangqing.sousuo')"
                              class="css-1vs0no5"
                              value=""
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="css-72ldqd">
                  <div class="css-k76h31">
                    <div id="market_filter_coinInfo" class="css-15owl46">
                      <div class="css-z2wfdb">
                        <div id="tab-" class="css-ov54vn">
                          <!-- <div class="active css-1v04fx5"> -->
                          <!-- <a
                                prefetch="true"
                                href="/zh-CN/markets/coinInfo-"
                                style="color: inherit"
                              >  -->
                          <!-- <div class="css-16kj554">
                                  <div data-bn-type="text" class="css-5do4ya">
                                    {{ $t('message.hangqing.quanbu') }}
                                  </div>
                                </div> -->
                          <!-- </a>  -->
                          <!-- </div> -->
                        </div>
                        <!--                          <div id="tab-Metaverse" class="css-ov54vn">-->
                        <!--                            <div class="css-1v04fx5">-->
                        <!--                              <a-->
                        <!--                                prefetch="true"-->
                        <!--                                href="/zh-CN/markets/coinInfo-Metaverse"-->
                        <!--                                style="color: inherit"-->
                        <!--                              >-->
                        <!--                                <div class="css-16kj554">-->
                        <!--                                  <div data-bn-type="text" class="css-5do4ya">-->
                        <!--                                    Metaverse-->
                        <!--                                  </div>-->
                        <!--                                </div>-->
                        <!--                              </a>-->
                        <!--                            </div>-->
                        <!--                          </div>-->
                      </div>
                      <div class="css-wkg4e3"></div>
                      <div class="css-eg65yg"></div>
                      <div class="css-eg65yg"></div>
                      <div class="css-eg65yg"></div>
                      <div class="css-eg65yg"></div>
                      <div class="css-eg65yg"></div>
                      <div class="css-eg65yg"></div>
                      <div class="css-eg65yg"></div>
                      <div class="css-eg65yg"></div>
                      <div class="css-eg65yg"></div>
                      <div class="css-eg65yg"></div>
                      <div class="css-eg65yg"></div>
                      <div class="css-eg65yg"></div>
                      <div class="css-eg65yg"></div>
                      <div class="css-eg65yg"></div>
                      <div class="css-eg65yg"></div>
                    </div>
                  </div>
                  <div class="css-qbmpwo">
                    <div class="css-vurnku" style="min-width: 896px">
                      <div class="css-13euu76">
                        <div
                          data-area="left"
                          class="css-1e8pqe6"
                          style="width: 220px; flex: 220 1 0%"
                        >
                          <div class="css-lkqrqt">
                            <div
                              data-bn-type="text"
                              title="名称"
                              class="css-1i04fkn"
                              style="
                                overflow: hidden;
                                -webkit-line-clamp: 1;
                                line-height: 16px;
                              "
                            >
                              {{ $t("message.hangqing.mingcheng") }}
                            </div>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              class="css-1gflh9a"
                            >
                              <path
                                d="M9 10.368v-1.4L11.968 6l2.968 2.968v1.4H9zM14.936 13v1.4l-2.968 2.968L9 14.4V13h5.936z"
                                fill="#C1C6CD"
                              ></path>
                            </svg>
                          </div>
                        </div>
                        <div
                          data-area="left"
                          class="css-1e8pqe6"
                          style="width: 100px; flex: 100 1 0%"
                        >
                          <div class="css-lkqrqt">
                            <div
                              data-bn-type="text"
                              title="价格"
                              class="css-1i04fkn"
                              style="
                                overflow: hidden;
                                -webkit-line-clamp: 1;
                                line-height: 16px;
                              "
                            >
                              {{ $t("message.hangqing.jiage") }}
                            </div>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              class="css-1gflh9a"
                            >
                              <path
                                d="M9 10.368v-1.4L11.968 6l2.968 2.968v1.4H9zM14.936 13v1.4l-2.968 2.968L9 14.4V13h5.936z"
                                fill="#C1C6CD"
                              ></path>
                            </svg>
                          </div>
                        </div>
                        <div
                          data-area="right"
                          class="css-1e8pqe6"
                          style="width: 100px; flex: 100 1 0%"
                        >
                          <div class="css-lkqrqt">
                            <div
                              data-bn-type="text"
                              title="24H涨跌"
                              class="css-1i04fkn"
                              style="
                                overflow: hidden;
                                -webkit-line-clamp: 1;
                                line-height: 16px;
                              "
                            >
                              {{ $t("message.hangqing.24hzhangfu") }}
                            </div>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              class="css-1gflh9a"
                            >
                              <path
                                d="M9 10.368v-1.4L11.968 6l2.968 2.968v1.4H9zM14.936 13v1.4l-2.968 2.968L9 14.4V13h5.936z"
                                fill="#C1C6CD"
                              ></path>
                            </svg>
                          </div>
                        </div>
                        <div
                          data-area="right"
                          class="css-1e8pqe6"
                          style="width: 130px; flex: 130 1 0%"
                        >
                          <div class="css-lkqrqt">
                            <div
                              data-bn-type="text"
                              title="24h交易量"
                              class="css-1i04fkn"
                              style="
                                overflow: hidden;
                                -webkit-line-clamp: 1;
                                line-height: 16px;
                              "
                            >
                              {{ $t("message.hangqing.24hjiaoyiliang") }}
                            </div>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              class="css-1gflh9a"
                            >
                              <path
                                d="M9 10.368v-1.4L11.968 6l2.968 2.968v1.4H9zM14.936 13v1.4l-2.968 2.968L9 14.4V13h5.936z"
                                fill="#C1C6CD"
                              ></path>
                            </svg>
                          </div>
                        </div>
                        <!-- <div
                            data-area="right"
                            class="css-1e8pqe6"
                            style="width: 130px; flex: 130 1 0%"
                          >
                            <div class="css-lkqrqt">
                              <div
                                data-bn-type="text"
                                title="市值"
                                class="css-1i04fkn"
                                style="
                                  overflow: hidden;
                                  -webkit-line-clamp: 1;
                                  line-height: 16px;
                                "
                              >
                                {{ $t('message.hangqing.shizhi') }}
                              </div>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                class="css-1gflh9a"
                              >
                                <path
                                  opacity="0.5"
                                  d="M9 10.153V8.5L12.25 5l3.25 3.501v1.652H9z"
                                  fill="#848E9C"
                                ></path>
                                <path
                                  d="M15.5 13.257v1.652l-3.25 3.5L9 14.91v-1.652h6.5z"
                                  fill="url(#sorting-down-color-s24_svg__paint0_linear)"
                                ></path>
                                <defs>
                                  <linearGradient
                                    id="sorting-down-color-s24_svg__paint0_linear"
                                    x1="9"
                                    y1="18.41"
                                    x2="15.5"
                                    y2="18.41"
                                    gradientUnits="userSpaceOnUse"
                                  >
                                    <stop stop-color="#EFB80B"></stop>
                                    <stop
                                      offset="1"
                                      stop-color="#FBDA3C"
                                    ></stop>
                                  </linearGradient>
                                </defs>
                              </svg>
                            </div>
                          </div> -->
                        <div
                          data-area="right"
                          class="css-1e8pqe6"
                          style="width: 180px; flex: 180 1 0%"
                        >
                          <div
                            data-bn-type="text"
                            class="css-1sq9fz1"
                            style="
                              overflow: hidden;
                              -webkit-line-clamp: 1;
                              line-height: 16px;
                            "
                          ></div>
                        </div>
                      </div>
                      <div class="css-1vuj9rf" style="min-height: 1030px">
                        <div
                          direction="ltr"
                          class="css-vlibs4"
                          v-for="(item, index) in itemList"
                          :key="index"
                        >
                          <div
                            class="css-leyy1t"
                            style="cursor: pointer; text-decoration: none"
                          >
                            <div
                              data-area="left"
                              class="css-14yoi5o"
                              style="width: 220px; flex: 220 1 0%"
                            >
                              <div class="">
                                <el-image
                                  :src="`${ConfigURL.HOST_URL}/symbol/${item.symbol}.png`"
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
                                    :src="
                                      require('../../../public/symbol/' +
                                        item.symbol +
                                        '.png')
                                    "
                                    class="css-1vwi1ih"
                                  /> -->
                              </div>
                              <div class="css-y492if">
                                <div data-bn-type="text" class="css-1wp9rgv">
                                  {{ item.symbol.toUpperCase() }} /USDT
                                </div>
                              </div>
                              <!-- <div class="css-74g683">
                                  <div data-bn-type="text" class="css-1ap5wc6">
                                    {{ item.symbol }}
                                  </div>
                                </div> -->
                            </div>
                            <div
                              data-area="left"
                              class="css-ydcgk2"
                              style="width: 100px; flex: 100 1 0%"
                            >
                              <div
                                data-bn-type="text"
                                style="direction: ltr"
                                :class="item.change_ratio > 0 ? 'green' : 'red'"
                              >
                                ${{ item.close }}
                              </div>
                            </div>
                            <div
                              data-area="right"
                              class="css-18yakpx"
                              style="width: 100px; flex: 100 1 0%"
                            >
                              <div
                                data-bn-type="text"
                                :class="item.change_ratio > 0 ? 'green' : 'red'"
                                style="direction: ltr"
                              >
                                {{ item.change_ratio }}%
                              </div>
                            </div>
                            <div
                              data-bn-type="text"
                              data-area="right"
                              title="29,773.07M"
                              class="css-102bt5g"
                              style="
                                width: 130px;
                                flex: 130 1 0%;
                                direction: ltr;
                              "
                            >
                              {{ item.volume }}
                            </div>
                            <!-- <div
                                data-area="right"
                                class="css-18yakpx"
                                style="width: 130px; flex: 130 1 0%"
                              >
                                <div
                                  data-bn-type="text"
                                  title="$829,153.28M"
                                  class="css-s779xv"
                                  style="direction: ltr"
                                >
                                  $829,153.28M
                                </div>
                              </div> -->
                            <div
                              data-area="right"
                              class="css-4cffwv"
                              style="width: 180px; flex: 180 1 0%"
                            >
                              <!--                                <div-->
                              <!--                                  class="css-1mql1kh"-->
                              <!--                                  @click="goDetail(item.symbol)"-->
                              <!--                                >-->
                              <!--                                  {{$t('message.hangqing.xiangqing')}}-->
                              <!--                                </div>-->
                              <div
                                class="css-10nf7hq"
                                @click="goDetail(item.symbol)"
                              >
                                <div data-bn-type="text" class="css-1jvj56t">
                                  {{ $t("message.hangqing.jiaoyi") }}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <!-- <div class="css-1ttcc5">
                      <div class="css-b0tuh4">
                        <button
                          data-bn-type="button"
                          class="mirror css-11xno5y"
                          disabled=""
                          aria-label="Previous page"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            class="css-1iztezc"
                          >
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              d="M11.934 12l3.89 3.89-1.769 1.767L8.398 12l1.768-1.768 3.89-3.889 1.767 1.768-3.889 3.89z"
                              fill="currentColor"
                            ></path>
                          </svg></button
                        ><button
                          data-bn-type="button"
                          aria-label="Page number 1"
                          disabled=""
                          class="css-5jht7o"
                        >
                          1</button
                        ><button
                          data-bn-type="button"
                          aria-label="Page number 2"
                          class="css-hlqxzb"
                        >
                          2</button
                        ><button
                          data-bn-type="button"
                          aria-label="Page number 3"
                          class="css-hlqxzb"
                        >
                          3</button
                        ><button
                          data-bn-type="button"
                          aria-label="Page number -1"
                          disabled=""
                          class="css-hlqxzb"
                        >
                          ...</button
                        ><button
                          data-bn-type="button"
                          aria-label="Page number 18"
                          class="css-hlqxzb"
                        >
                          18</button
                        ><button
                          data-bn-type="button"
                          class="mirror css-1w7smpm"
                          aria-label="Next page"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            class="css-1iztezc"
                          >
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              d="M12.288 12l-3.89 3.89 1.768 1.767L15.823 12l-1.768-1.768-3.889-3.889-1.768 1.768 3.89 3.89z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </button>
                      </div>
                    </div> -->
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer-view></footer-view>
    </div>
  </div>
</template>

<script>
const math = require("mathjs");
import ConfigURL from "@/config/index";
export default {
  data() {
    return {
      ConfigURL,
      listdata: ["apple", "orange", "banana"],
      itemList: [],
      symbol: "",
      itemlist4: [
        { name: this.$t("message.hangqing.liangdianbizhong"), data: [] },
        { name: this.$t("message.hangqing.zuixinshangshi"), data: [] },
        { name: this.$t("message.hangqing.zuidazhangfubizhong"), data: [] },
        {
          name: this.$t("message.hangqing.zuigaojiaoyiliangbizhong"),
          data: [],
        },
      ],
      btnChooseIndex: 0,
      timerId2: null,
      host_url: "", //域名
    };
  },
  beforeDestroy() {
    clearInterval(this.timerId2);
    this.timerId2 = null;
  },
  mounted() {
    this.getSymbol();
    this.host_url = window.location.hostname;
  },
  methods: {
    goDetail(id) {
      console.error(id);
      // localStorage.setItem("chooseItem", id);
      this.$router.push({
        path: `trade/${id}`,
        query: { timestamp: Date.now(), RouterName: "sustainable" },
      });
    },

    changeBtnIndex(index) {
      this.btnChooseIndex = index;
    },
    getUserInfo() {
      this.$fetch("api/localuser!get.action").then((res) => {
        //var jsonArray = res;
        //	this.userInfo = jsonArray.data;
      });
    },
    mathDatarandom(val) {
      var a = Number(val);
      var b = Math.round(Math.random() * 10) / 100;
      var data = math.format(a + b, 6);
      return data;
    },
    getSymbol() {
      var t = this;
      this.$fetch("api/item!list.action", { market: "" }).then((res) => {
        this.symbol = res.data
          .map((val) => {
            return val.symbol;
          })
          .join(",");
        this.getList(this.symbol);
        this.timerId2 = window.setInterval(function sdd() {
          t.$fetch("api/hobi!getRealtime.action", { symbol: t.symbol }).then(
            (res) => {
              console.log("res", res);
              t.itemList = res.data;
              for (var i = 0; i < res.data.length; i++) {
                var jiage = +t.itemList[i]["close"] * 10000;
                jiage = jiage / 10000;
                t.itemList[i]["close"] = jiage.toFixed(4);
              }
              t.itemlist4[0].data = [];
              t.itemlist4[1].data = [];
              t.itemlist4[2].data = [];
              t.itemlist4[3].data = [];
              for (var i = 0; i < 3; ++i) {
                t.itemlist4[0].data.push(t.itemList[i]);
                t.itemlist4[1].data.push(t.itemList[i + 3]);
                t.itemlist4[2].data.push(t.itemList[i + 6]);
                t.itemlist4[3].data.push(t.itemList[i + 6]);
              }
            }
          );
        }, 500);
      });
    },
    getList(symbol) {
      this.$fetch("api/hobi!getRealtime.action", { symbol: symbol }).then(
        (res) => {
          var jsonArray = res;
          this.itemList = jsonArray.data;
          this.itemlist4[0].data = [];
          this.itemlist4[1].data = [];
          this.itemlist4[2].data = [];
          this.itemlist4[3].data = [];
          for (var i = 0; i < 3; ++i) {
            this.itemlist4[0].data.push(this.itemList[i]);
            this.itemlist4[1].data.push(this.itemList[i + 3]);
            this.itemlist4[2].data.push(this.itemList[i + 6]);
            this.itemlist4[3].data.push(this.itemList[i + 6]);
          }
        }
      );
    },
  },
};
</script>

<style scoped lang="css">
@import url("../../assets/market/bamarket.css");
</style>
