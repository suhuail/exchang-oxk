<!-- 提现 -->
<template>
  <div id="__APP">
    <div style="position: relative"></div>
    <div class="css-tq0shg">
      <div class="css-14rvj6w">
        <div class="css-jrzkh7">
          <div id="header_global_js_wxgy34nj" class="css-1aac2e"></div>
        </div>
      </div>
      <main class="css-1wr4jig">
        <main class="css-xry4yv">
          <div class="css-1w42vtu">
            <div class="css-n1tycz">
              <div class="css-11y6cix">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  class="css-rxoglf"
                  @click="OnClickPre"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M11.934 12l3.89 3.89-1.769 1.767L8.398 12l1.768-1.768 3.89-3.889 1.767 1.768-3.889 3.89z"
                    fill="currentColor"
                  ></path>
                </svg>
                <div data-bn-type="text" class="css-1djsyd6">
                  {{ $t("message.user.xian1") }}
                </div>
              </div>
            </div>
            <div class="css-h4euq4">
              <div class="css-1k549dr">
                <div class="css-17kv38s"><div class="css-yc6oq3"></div></div>
                <div class="css-162e6pn">
                  <div class="css-unl981">
                    <div class="css-av4be8">
                      <div data-bn-type="text" class="css-1x9w05y">
                        {{ $t("message.user.xian2") }}
                      </div>
                      <div class="css-pnaw5u">
                        <div class="css-16vu25q">
                          <div data-bn-type="text" class="css-7ng27">
                            {{ $t("message.user.xian3") }}
                          </div>
                          <div class="css-1dozx3h" @click="OnclickShow">
                            <div class="css-1pysja1">
                              <div class="css-hwqc42">
                                <div class="css-1pi1v2y">
                                  <img
                                    flex="1"
                                    :src="
                                      require('../../../public/symbol/' +
                                        listOpData[biChooseIndex].icon +
                                        '.png')
                                    "
                                    width="24"
                                    height="24"
                                  />
                                  <div class="css-15k81fw">
                                    <div class="css-vurnku">
                                      <span
                                        data-bn-type="text"
                                        class="css-1c82c04"
                                        >{{
                                          listOpData[biChooseIndex].name
                                        }}</span
                                      >
                                    </div>

                                    <div
                                      data-bn-type="text"
                                      title="Bitcoin"
                                      class="css-ruyrf1"
                                    >
                                      {{ listOpData[biChooseIndex].name }}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 16 16"
                              fill="none"
                              class="css-1nlwvj5"
                            >
                              <path
                                d="M11 5.632v1.4L8.2 10 5.4 7.032v-1.4H11z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="css-1oi6dii">
                      <div data-bn-type="text" class="css-1x9w05y">
                        {{ $t("message.user.xian4") }}
                      </div>
                      <div class="css-pnaw5u">
                        <div class="css-vurnku">
                          <!-- <div class="css-ylrg3u">
                            <div class="css-4cffwv">
                              <div
                                :class="
                                  m_menuchoose == 0
                                    ? 'css-1xwn3t'
                                    : 'css-vuv0mn'
                                "
                                @click="MenuChoose(0)"
                              >
                                使用新地址
                              </div>
                              <div
                                :class="
                                  m_menuchoose == 1
                                    ? 'css-1vurpwy'
                                    : 'css-q8u9rk'
                                "
                                @click="MenuChoose(1)"
                              >
                                地址簿
                              </div>
                            </div>
                            <router-link to="/addressma">
                              <div
                                data-bn-type="link"
                                id="crypto_withdraw_address_management"
                                target="_blank"
                                class="css-lmq5by"
                                href="/zh-CN/my/security/address-management"
                              >
                                地址管理
                              </div>
                            </router-link>
                          </div> -->
                          <div class="css-vurnku">
                            <div class="css-vurnku">
                              <div class="css-1pxm4lx" v-if="m_menuchoose == 1">
                                <div class="css-16vu25q">
                                  <div data-bn-type="text" class="css-7ng27">
                                    {{ $t("message.user.xian5") }}
                                  </div>
                                  <div
                                    class="css-1dozx3h"
                                    @click="OnClickShowAddre"
                                  >
                                    <div
                                      data-bn-type="text"
                                      class="css-1hvffwr"
                                    >
                                      {{ $t("message.user.xian6") }}
                                    </div>
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      viewBox="0 0 16 16"
                                      fill="none"
                                      class="css-1nlwvj5"
                                    >
                                      <path
                                        d="M11 5.632v1.4L8.2 10 5.4 7.032v-1.4H11z"
                                        fill="currentColor"
                                      ></path>
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <div class="css-154a57d" v-if="m_menuchoose == 0">
                                <input
                                  data-bn-type="input"
                                  :placeholder="$t('message.user.xian7')"
                                  class="css-16fg16t"
                                  v-model="address"
                                /><label class="bn-input-label css-5vzups"
                                  ><div data-bn-type="text" class="css-kiaw5d">
                                    {{ $t("message.user.xian8") }}
                                  </div></label
                                >
                              </div>
                            </div>
                          </div>
                          <div class="css-1pxm4lx" v-if="m_menuchoose == 0">
                            <div class="css-vurnku">
                              <div class="css-16vu25q">
                                <div data-bn-type="text" class="css-7ng27">
                                  {{ $t("message.user.xian9") }}
                                </div>
                                <div class="css-1dozx3h" @click="OnclickShow1">
                                  <div
                                    data-bn-type="text"
                                    class="css-1hvffwr"
                                    v-if="listOpData1.length"
                                  >
                                    {{ listOpData1[blockchainIndex].name }}
                                  </div>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    class="css-1nlwvj5"
                                  >
                                    <path
                                      d="M11 5.632v1.4L8.2 10 5.4 7.032v-1.4H11z"
                                      fill="currentColor"
                                    ></path>
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style="margin-bottom: 20px"></div>
                          <div
                            data-v-64a49039=""
                            class="css-vurnku"
                            v-if="m_menuchoose == 0"
                          >
                            <div data-v-64a49039="" class="css-vurnku">
                              <!---->
                              <div data-v-64a49039="" class="css-154a57d">
                                <input
                                  type="number"
                                  data-v-64a49039=""
                                  data-bn-type="input"
                                  :placeholder="$t('message.user.xian10')"
                                  v-model="inputNum"
                                  class="css-16fg16t"
                                /><label
                                  data-v-64a49039=""
                                  class="bn-input-label css-5vzups"
                                  ><div
                                    data-v-64a49039=""
                                    data-bn-type="text"
                                    class="css-kiaw5d"
                                  >
                                    {{ $t("message.user.xian11") }}
                                  </div></label
                                >
                              </div>
                            </div>
                          </div>
                          <div style="margin-bottom: 20px"></div>
                          <div
                            data-v-64a49039=""
                            class="css-vurnku"
                            v-if="m_menuchoose == 0"
                          >
                            <div data-v-64a49039="" class="css-vurnku">
                              <!---->
                              <div data-v-64a49039="" class="css-154a57d">
                                <input
                                  type="password"
                                  data-v-64a49039=""
                                  data-bn-type="input"
                                  :placeholder="$t('message.user.zijinmima')"
                                  v-model="inputPwd"
                                  class="css-16fg16t"
                                /><label
                                  data-v-64a49039=""
                                  class="bn-input-label css-5vzups"
                                  ><div
                                    data-v-64a49039=""
                                    data-bn-type="text"
                                    class="css-kiaw5d"
                                  >
                                    {{ $t("message.user.zijinmima") }}
                                  </div></label
                                >
                              </div>
                            </div>
                          </div>
                          <div
                            data-v-64a49039=""
                            class="css-vurnku"
                            v-if="m_menuchoose == 0"
                          >
                            <div data-v-64a49039="" class="css-vurnku">
                              <div data-v-64a49039="" class="css-8mvhti">
                                <div data-v-64a49039="" class="css-1hythwr">
                                  <div
                                    data-v-64a49039=""
                                    data-bn-type="text"
                                    class="css-kiaw5d"
                                  >
                                    {{ $t("message.user.xian12") }}
                                  </div>
                                  <div
                                    data-v-64a49039=""
                                    data-bn-type="text"
                                    class="css-rjs222"
                                  >
                                    {{ reciveMoney }}
                                  </div>
                                </div>
                                <div data-v-64a49039="" class="css-1hythwr">
                                  <el-button type="primary" @click="formSubmit">
                                    {{ $t("message.user.xian13") }}</el-button
                                  >
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="css-4cffwv">
                    <div data-bn-type="text" class="css-yttbih"></div>
                    <div class="css-1hythwr">
                      <div class="css-8mvhti">
                        <div class="css-1hythwr">
                          <div data-bn-type="text" class="css-v0h2s1">
                            {{ this.listOpData[this.biChooseIndex].name }}
                            {{ $t("message.user.xian14") }}
                          </div>
                          <div data-bn-type="text" class="css-rjs222">
                            {{ itemAllMoney }}
                          </div>
                        </div>
                        <div class="css-1hythwr">
                          <div data-bn-type="text" class="css-v0h2s1">
                            {{ $t("message.user.xian15") }}
                          </div>
                          <div data-bn-type="text" class="css-rjs222">
                            {{ miniMoney }}
                          </div>
                        </div>
                      </div>
                      <div class="css-1dnnrwx">
                        <div class="css-1hythwr">
                          <div data-bn-type="text" class="css-v0h2s1">
                            {{ $t("message.user.xian16") }}
                          </div>
                          <div data-bn-type="text" class="css-rjs222">
                            {{ feeFee }}
                          </div>
                        </div>
                        <div class="css-1hythwr">
                          <div data-bn-type="text" class="css-v0h2s1">
                            {{ $t("message.user.xian17") }}
                          </div>
                          <div data-bn-type="text" class="css-rjs222">
                            <div class="css-4cffwv">
                              <div data-bn-type="text" class="css-qcbo30">
                                {{ itemAllMoney }}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="css-1ejdi4m"></div>
                <div class="css-3cav34">
                  <div data-bn-type="text" class="css-4krk71">
                    {{ $t("message.user.xian18") }}？
                  </div>
                  <div class="css-17bmjki recharge-question-box">
                    <div>{{ $t("message.user.xian19") }}。</div>
                    <div class="recharge-question-text">
                      <div>* {{ $t("message.user.xian20") }}</div>
                    </div>
                  </div>
                  <!-- <el-button type="primary" @click="contactBtn">
                        {{$t('message.user.xian21')}}
                      </el-button> -->
                </div>
                <div class="css-1uvknfx">
                  <div class="css-15owl46">
                    <div
                      data-bn-type="text"
                      class="css-fkm53z"
                      v-if="listData.length > 0"
                    >
                      {{ $t("message.user.xian22") }}
                    </div>
                    <div
                      class="css-pe35up"
                      style="min-height: 0"
                      v-for="item in listData"
                      :key="item.order_no"
                    >
                      <div class="css-1fjndyf">
                        <div class="css-1f4k85w">
                          <div class="css-3j2kqe">
                            <div class="css-uliqdc">
                              <div class="css-1p1xuqp">
                                <div class="css-10nf7hq">
                                  <img
                                    :src="
                                      require('../../../public/symbol/' +
                                        item.coin.toLowerCase() +
                                        '.png')
                                    "
                                    class="css-1leo1x6"
                                  />
                                  <div data-bn-type="text" class="css-rjqmed">
                                    {{ item.volume }} {{ item.coin }}
                                  </div>
                                  <div
                                    class="css-1q5mwn2"
                                    style="
                                      background-color: rgb(201, 148, 0);
                                      color: white;
                                    "
                                    v-if="item.status == 0"
                                  >
                                    {{ $t("message.user.xian23") }}
                                  </div>
                                  <div
                                    class="css-1q5mwn2"
                                    v-if="item.status == 1"
                                  >
                                    {{ $t("message.user.xian24") }}
                                  </div>
                                </div>
                              </div>
                              <div class="css-12iiuk5">
                                <div data-bn-type="text" class="css-7rgokv">
                                  {{ item.createTime }}
                                </div>
                                <div class="css-1i03ndq">
                                  <div class="css-cp92rp">
                                    <div data-bn-type="text" class="css-fhtmef">
                                      {{ $t("message.user.xian25") }}
                                    </div>
                                    <div data-bn-type="text" class="css-af5usq">
                                      {{
                                        item.coin_blockchain
                                          ? item.coin_blockchain
                                          : "--"
                                      }}
                                    </div>
                                    <div
                                      data-bn-type="text"
                                      class="css-fhtmef"
                                      style="margin-left: 15px"
                                    >
                                      {{ $t("message.user.xian26") }}
                                    </div>
                                    <div data-bn-type="text" class="css-af5usq">
                                      {{ item.to }}
                                    </div>
                                    <div class="css-ig082u">
                                      <!-- <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        class="css-dzopqm"
                                      >
                                        <path
                                          d="M6.379 8.5l-1.94 1.94a6.45 6.45 0 109.122 9.12l1.939-1.939-2.121-2.121-1.94 1.94a3.45 3.45 0 01-4.878-4.88L8.5 10.622 6.379 8.5zM12.56 6.56a3.45 3.45 0 014.88 4.88l-1.94 1.939 2.121 2.121 1.94-1.94a6.45 6.45 0 10-9.122-9.12L8.5 6.378 10.621 8.5l1.94-1.94z"
                                          fill="currentColor"
                                        ></path>
                                        <path
                                          fill-rule="evenodd"
                                          clip-rule="evenodd"
                                          d="M9.81 16.31l-2.12-2.12 6.5-6.5 2.12 2.12-6.5 6.5z"
                                          fill="currentColor"
                                        ></path>
                                      </svg> -->
                                      <!-- <div class="css-1f9551p">
                                        <div
                                          class="bn-tooltip-box css-1yof1af"
                                          data-popper-reference-hidden="false"
                                          data-popper-escaped="false"
                                          data-popper-placement="top"
                                          style="
                                            position: absolute;
                                            left: -72px;
                                            top: -40px;
                                            transition: opacity 120ms
                                                ease-in-out 0s,
                                              transform 120ms ease-in-out 0s;
                                            opacity: 0;
                                            transform: translate3d(
                                              0px,
                                              -6px,
                                              0px
                                            );
                                            visibility: hidden;
                                          "
                                        >
                                          <div class="css-1fkj99y">
                                            点击复制
                                          </div>
                                          <div
                                            class="bn-tooltip-arrow css-1u9esp9"
                                            data-popper-arrow="true"
                                            style="
                                              position: absolute;
                                              left: 79px;
                                            "
                                          ></div>
                                          <i class="gap-fill"></i>
                                        </div>
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          class="css-spu744"
                                        >
                                          <path
                                            fill-rule="evenodd"
                                            clip-rule="evenodd"
                                            d="M9 3h11v13h-3V6H9V3zM4 8v13h11V8.02L4 8z"
                                            fill="currentColor"
                                          ></path>
                                        </svg>
                                      </div> -->
                                    </div>
                                  </div>
                                </div>
                                <div class="css-1i03ndq">
                                  <div class="css-cp92rp">
                                    <div
                                      data-bn-type="text"
                                      class="css-190cj18"
                                    >
                                      TxID
                                    </div>
                                    <div data-bn-type="text" class="css-af5usq">
                                      {{ item.tx ? item.tx : "--" }}
                                    </div>
                                    <div class="css-ig082u">
                                      <!-- <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        class="css-dzopqm"
                                      >
                                        <path
                                          d="M6.379 8.5l-1.94 1.94a6.45 6.45 0 109.122 9.12l1.939-1.939-2.121-2.121-1.94 1.94a3.45 3.45 0 01-4.878-4.88L8.5 10.622 6.379 8.5zM12.56 6.56a3.45 3.45 0 014.88 4.88l-1.94 1.939 2.121 2.121 1.94-1.94a6.45 6.45 0 10-9.122-9.12L8.5 6.378 10.621 8.5l1.94-1.94z"
                                          fill="currentColor"
                                        ></path>
                                        <path
                                          fill-rule="evenodd"
                                          clip-rule="evenodd"
                                          d="M9.81 16.31l-2.12-2.12 6.5-6.5 2.12 2.12-6.5 6.5z"
                                          fill="currentColor"
                                        ></path>
                                      </svg> -->
                                      <!-- <div class="css-1f9551p">
                                        <div
                                          class="bn-tooltip-box css-1yof1af"
                                          data-popper-reference-hidden="false"
                                          data-popper-escaped="false"
                                          data-popper-placement="top"
                                          style="
                                            position: absolute;
                                            left: -72px;
                                            top: -40px;
                                            transition: opacity 120ms
                                                ease-in-out 0s,
                                              transform 120ms ease-in-out 0s;
                                            opacity: 0;
                                            transform: translate3d(
                                              0px,
                                              -6px,
                                              0px
                                            );
                                            visibility: hidden;
                                          "
                                        >
                                          <div class="css-1fkj99y">
                                            点击复制
                                          </div>
                                          <div
                                            class="bn-tooltip-arrow css-1u9esp9"
                                            data-popper-arrow="true"
                                            style="
                                              position: absolute;
                                              left: 79px;
                                            "
                                          ></div>
                                          <i class="gap-fill"></i>
                                        </div>
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          class="css-spu744"
                                        >
                                          <path
                                            fill-rule="evenodd"
                                            clip-rule="evenodd"
                                            d="M9 3h11v13h-3V6H9V3zM4 8v13h11V8.02L4 8z"
                                            fill="currentColor"
                                          ></path>
                                        </svg>
                                      </div> -->
                                    </div>
                                  </div>
                                </div>
                                <div
                                  class="css-1i03ndq"
                                  style="margin-left: 10px"
                                >
                                  <div data-bn-type="text" class="css-fhtmef">
                                    {{ $t("message.user.xian27") }}
                                  </div>
                                  <div data-bn-type="text" class="css-af5usq">
                                    {{ $t("message.user.xian28") }}
                                  </div>
                                </div>
                              </div>
                            </div>
                            <!-- 右箭头 -->
                            <!-- <div class="css-10nf7hq">
                              <div class="css-e3hfdh">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  class="chevronRight css-i3hh3o"
                                >
                                  <path
                                    fill-rule="evenodd"
                                    clip-rule="evenodd"
                                    d="M12.288 12l-3.89 3.89 1.768 1.767L15.823 12l-1.768-1.768-3.889-3.889-1.768 1.768 3.89 3.89z"
                                    fill="currentColor"
                                  ></path>
                                </svg>
                              </div>
                            </div> -->
                          </div>
                        </div>
                      </div>
                    </div>
                    <!-- 查看全部跳转到钱包历史记录页面 -->
                    <div class="margin-top20 mouse-cursor">
                      <a
                        v-if="listData.length > 0"
                        data-bn-type="text"
                        class="css-1911t1t"
                        @click="goRouter('/wallet/walletHistory')"
                      >
                        {{ $t("message.user.xian29") }}</a
                      >
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </main>
      <list-coins
        :inTitle="listTitle"
        :inIsShowPop="showListcoin"
        :callbackState="ListChangeShow"
        :inLstOption="listOpData"
        :callbackChoose="cbCoinChoose"
      ></list-coins>
      <address-choose
        :inIsShowPop="showAddreChoose"
        :callbackState="AddressChangeShow"
        :callback="cbAdressChoose"
      ></address-choose>
      <list-coins
        :inTitle="listTitle1"
        :inIsShowPop="showListcoin1"
        :callbackState="ListChangeShow1"
        :inLstOption="listOpData1"
        :callbackChoose="cbCoinChoose1"
      ></list-coins>
    </div>
  </div>
</template>
<script>
import AddressChoose from "./addressChoose.vue";
import DataManager from "@/api/DataManager";
export default {
  components: { AddressChoose },
  data() {
    return {
      showListcoin: false,
      listTitle: this.$t("message.user.xian30"),

      listOpData: [
        { icon: "usdt", name: "USDT", min: 10 },
        { icon: "btc", name: "BTC", min: 0.0000094 },
        { icon: "eth", name: "ETH", min: 0.000094 },
      ],
      biChooseIndex: 0,
      m_menuchoose: 0,
      showAddreChoose: false,

      showListcoin1: false,
      listTitle1: this.$t("message.user.xian31"),
      listOpData1: [],
      // listOpData1: [
      //   { icon: "usdt", name: "Trc20", code: "USDT" },
      //   { icon: "btc", name: "Trc201", code: "USDT" },
      //   { icon: "eth", name: "Trc202", code: "USDT" },
      // ],
      blockchainIndex: 0,
      address: "",

      walletList: [],

      blockchain: [], //"ERC20", "TRC20", "OMNI"
      feeFee: "",
      miniMoney: "",
      m_minMoeny: 0,
      reciveMoney: "",
      itemAllMoney: "",
      moneymap: null,
      inputNum: "1",
      session_token: "",
      inputPwd: "",
      listData: [], //提现记录列表数据
    };
  },
  mounted() {
    this.moneymap = new Map();
    this.getWallet();
    this.getList();
    this.getWithdraw_open();
    this.getWithdrawRecord();
  },
  watch: {
    inputNum(val) {
      this.getFee(this);
    },
  },
  methods: {
    getWallet() {
      DataManager.ApiFun(
        "api/wallet!list.action",
        {},
        function (res, tthis) {
          var jsonArray = res;
          for (var i in jsonArray.data) {
            if (i == "USDT") {
              jsonArray.data[i].amount = jsonArray.data[i].money;
            }

            tthis.moneymap.set(i, jsonArray.data[i]);
          }
          tthis.ShowNowMoney();
        },
        this
      );
    },
    getList() {
      DataManager.ApiFun(
        "api/channelBlockchain!getBlockchainName.action",
        {
          coin: this.listOpData[this.biChooseIndex].name,
        },
        function (res, tthis) {
          var jsonArray = res;
          tthis.blockchain = jsonArray.data;
          tthis.listOpData1 = [];
          for (var i in jsonArray.data) {
            tthis.listOpData1.push({
              icon: jsonArray.data[i].coin,
              name: jsonArray.data[i].blockchain_name,
            });
          }
          tthis.blockchainIndex = 0;
          tthis.getFee(tthis);
          tthis.getMinMoney(tthis);
        },
        this
      );
    },

    getMinMoney(tthis) {
      var channel = tthis.listOpData[tthis.biChooseIndex].name;
      this.$fetch("api/withdraw!limit.action", {
        channel: channel,
      }).then((res) => {
        tthis.miniMoney = res.data.limit;
      });
    },
    getFee(tthis) {
      var channel = tthis.listOpData[tthis.biChooseIndex].name;
      this.$fetch("api/withdraw!fee.action", {
        amount: this.inputNum,
        channel: channel,
      }).then((res) => {
        this.reciveMoney = res.data.volume_last;
        this.feeFee = res.data.fee;
      });
    },
    getWithdraw_open() {
      this.$fetch("api/withdraw!withdraw_open.action").then((res) => {
        this.session_token = res.data.session_token;
      });
    },
    formSubmit() {
      if (this.address.length < 1) {
        this.$message.error(this.$t("message.user.xian32"));
        return;
      }
      if (this.inputNum.length < 1) {
        this.$message.error(this.$t("message.user.xian33"));
        return;
      }
      let num = Number(this.inputNum);
      if (num < this.m_minMoeny) {
        this.$message.error(this.$t("message.user.xian34"));
        return;
      }
      let name = this.listOpData[this.biChooseIndex].name;
      let item = this.moneymap.get(name);

      if (num > item.amount) {
        this.$message.error(this.$t("message.user.xian35"));
        return;
      }
      if (this.inputPwd.length < 1) {
        this.$message.error(this.$t("message.user.xian36"));
        return;
      }
      var channel =
        this.listOpData[this.biChooseIndex].name +
        "_" +
        this.blockchain[this.blockchainIndex].blockchain_name;

      var withdrawParams = {
        from: this.address,
        channel: channel,
        amount: this.inputNum,
        safeword: this.inputPwd,
        session_token: this.session_token,
      };

      this.$fetch("api/withdraw!apply.action", withdrawParams).then((res) => {
        var jsonArray = res;
        if (jsonArray.code == 0) {
          this.$message.success(this.$t("message.user.xian37"));
          this.address = "";
          this.inputPwd = "";
          this.getWithdrawRecord();
        } else if (jsonArray.code == "105") {
          this.$message.error(
            this.$t("message.user.xian38") +
              jsonArray.msg +
              this.$t("message.user.xian39")
          );
        }
        this.getWithdraw_open();
      });
    },

    cbAdressChoose(add) {
      this.address = add;
      this.showAddreChoose = false;
      this.m_menuchoose = 0;
    },
    cbCoinChoose(id) {
      this.biChooseIndex = id;
      this.showListcoin = false;
      //this.coin = this.listOpData[id].code;
      //this.getAdre();
      this.getList();
      this.ShowNowMoney();
    },
    ShowNowMoney() {
      let name = this.listOpData[this.biChooseIndex].name;
      let item = this.moneymap.get(name);
      this.itemAllMoney = "{0}{1}".format(item.amount, name);
    },

    OnclickShow() {
      this.showListcoin = !this.showListcoin;
    },
    ListChangeShow(state) {
      this.showListcoin = state;
    },

    MenuChoose(id) {
      this.m_menuchoose = id;
    },

    OnClickShowAddre() {
      this.showAddreChoose = !this.showAddreChoose;
    },
    AddressChangeShow(state) {
      this.showAddreChoose = state;
    },
    cbCoinChoose1(id) {
      this.blockchainIndex = id;
      this.showListcoin1 = false;
    },

    OnclickShow1() {
      this.showListcoin1 = !this.showListcoin;
      console.error(this.showListcoin);
    },
    ListChangeShow1(state) {
      this.showListcoin1 = state;
    },
    OnClickPre() {
      this.$router.go(-1);
    },
    //查询提币记录
    getWithdrawRecord() {
      this.$fetch("api/withdraw!list.action", {
        page_no: 1,
      }).then((res) => {
        this.listData = res.data.slice(0, 5);
      });
    },
    // //联系在线客服
    // contactBtn() {

    // },
    goRouter(parmas) {
      this.$router.push(parmas);
    },
  },
};
</script>
<style scoped lang="css">
.css-kiaw5d {
  box-sizing: border-box;
  margin: 0px;
  min-width: 0px;
  font-size: 14px;
  line-height: 20px;
}
.btnQu {
  margin: 0px;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  font-family: inherit;
  text-align: center;
  text-decoration: none;
  outline: none;
  padding: 6px 12px;
  min-width: 52px;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  word-break: keep-all;
  color: rgb(30, 35, 41);
  border-radius: 4px;
  min-height: 24px;
  border: none;
  background-color: rgb(241 192 34);

  max-width: 200px;
}
@import url("../../assets/wallet/withdraw.css");
/*! CSS Used from: Embedded */
a,
a:active,
a:visited {
  text-decoration: none;
}
/*! CSS Used from: Embedded */
a {
  background-color: transparent;
}
/*! CSS Used from: Embedded */
.css-lmq5by {
  box-sizing: border-box;
  margin: 0px 0px 0px 24px;
  min-width: 0px;
  text-decoration: none;
  color: rgb(201, 148, 0);
  font-size: 14px;
  line-height: 20px;
}
.css-lmq5by:hover {
  text-decoration: underline;
  color: rgb(240, 185, 11);
}
.css-vuv0mn {
  box-sizing: border-box;
  margin: 0px;
  min-width: 0px;
  padding: 10px 16px;
  font-size: 14px;
  line-height: 20px;
  color: rgb(112, 122, 138);
  background-color: rgb(255, 255, 255);
  border-radius: 4px;
  cursor: pointer;
  text-align: center;
}
.css-q8u9rk {
  box-sizing: border-box;
  margin: 0px 0px 0px 24px;
  min-width: 0px;
  padding: 10px 16px;
  font-size: 14px;
  line-height: 20px;
  color: rgb(112, 122, 138);
  background-color: rgb(255, 255, 255);
  border-radius: 4px;
  cursor: pointer;
  text-align: center;
}
.css-1vurpwy {
  box-sizing: border-box;
  margin: 0px 0px 0px 24px;
  min-width: 0px;
  padding: 10px 16px;
  font-size: 14px;
  line-height: 20px;
  color: rgb(30, 35, 41);
  background-color: rgb(245, 245, 245);
  border-radius: 4px;
  cursor: pointer;
  text-align: center;
}
</style>
