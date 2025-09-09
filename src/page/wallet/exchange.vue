<!-- 兑换 -->
<template>
  <div id="__APP">
    <div class="hidden-header-in-bnc css-vurnku">
      <div class="css-14rvj6w">
        <div class="css-jrzkh7">
          <div id="header_global_js_wxgy34nj" class="css-1aac2e"></div>
        </div>
      </div>
    </div>
    <div class="css-ye7z7w">
      <div class="header css-uliqdc">
        <h1 data-bn-type="text" class="main css-vurnku">
          {{ $t("message.user.dui1") }}
        </h1>
        <!-- <div class="sub css-4cffwv">
          <div class="sub-item css-4cffwv">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              class="css-2bgdwr"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M20 12a8 8 0 10-16 0 8 8 0 0016 0zM12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2z"
                fill="#76808F"
              ></path>
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M7.293 15.293l8-8 1.414 1.414-8 8-1.414-1.414z"
                fill="#76808F"
              ></path>
              <path
                d="M7.293 8.707l1.414 1.414 1.414-1.414-1.414-1.414-1.414 1.414zM16.707 15.293l-1.414-1.414-1.414 1.414 1.414 1.414 1.414-1.414z"
                fill="#76808F"
              ></path>
            </svg>
            <div data-bn-type="text" class="text css-vurnku">零费率</div>
          </div>
          <div class="sub-item css-4cffwv">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              class="css-2bgdwr"
            >
              <path d="M13 13V7h-2v6h2zM13 17v-2h-2v2h2z" fill="#76808F"></path>
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M16.591 4.045l-1.68-2.911-2.912 1.68-2.912-1.68-1.68 2.911H4.043v3.363l-2.911 1.68L2.813 12l-1.68 2.911 2.91 1.681v3.362h3.363l1.681 2.912L12 21.185l2.911 1.68 1.681-2.91h3.362v-3.362l2.912-1.682L21.184 12l1.68-2.912-2.911-1.681V4.045H16.59zm-8.03 2l1.258-2.18L12 5.126l2.18-1.26 1.258 2.18h2.516v2.517l2.18 1.258L18.875 12l1.258 2.18-2.18 1.258v2.516h-2.516l-1.259 2.18-2.18-1.259-2.179 1.259-1.258-2.18H6.044v-2.517l-2.18-1.258L5.125 12 3.863 9.82l2.18-1.258V6.045H8.56z"
                fill="#76808F"
              ></path>
            </svg>
            <div data-bn-type="text" class="text css-vurnku">无滑点</div>
          </div>
          <div class="sub-item css-4cffwv">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              class="css-2bgdwr"
            >
              <path
                d="M9 13.5l1.5 1.5L9 16.5 7.5 15 9 13.5z"
                fill="#76808F"
              ></path>
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M8.062 8.062A7.001 7.001 0 0122 9c0 3.548-2.64 6.48-6.062 6.938A7.001 7.001 0 012 15c0-3.548 2.64-6.48 6.062-6.938zM15 4a5 5 0 01.917 9.916 7.005 7.005 0 00-5.833-5.833A5.002 5.002 0 0115 4zm-6 6a5 5 0 110 10 5 5 0 010-10z"
                fill="#76808F"
              ></path>
            </svg>
            <div data-bn-type="text" class="text css-vurnku">
              更多交易对组合
            </div>
          </div>
        </div> -->
      </div>

      <div class="content css-81xrsn">
        <div>
          <div class="title-box-view">
            <div class="css-11y6cix">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                class="css-146agw4"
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
                {{ $t("message.user.dui2") }}
              </div>
            </div>
            <div>
              <el-button
                type="info"
                plain
                size="small"
                @click="goRouter('/order/exchangeHistory')"
                >{{ $t("message.user.dui3") }}</el-button
              >
            </div>
          </div>
        </div>
        <!-- <div class="tab css-4cffwv">
          <div class="btns css-4cffwv">
            <div id="type-market" class="btn on css-vurnku">市价</div>
            <div id="type-limit" class="btn css-vurnku">限价</div>
          </div>
          <div class="order css-4cffwv">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              class="css-ifou49"
            >
              <path d="M8 15h8v2H8v-2z" fill="currentColor"></path>
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M4 2h9.414L20 8.586V22H4V2zm2 2v16h12v-9h-7V4H6zm7 .414V9h4.586L13 4.414z"
                fill="currentColor"
              ></path>
            </svg>
            <div data-bn-type="text" class="t css-lzd0h4">订单</div>
          </div>
        </div> -->
        <div class="css-19he09o">
          <div class="first-row css-vurnku">
            <div class="label css-3j2kqe">
              <div data-bn-type="text" class="css-vurnku">
                {{ $t("message.user.dui4") }}
              </div>
              <div class="css-fqmucm" v-if="walletList.length > 0">
                {{ $t("message.user.dui5")
                }}<!-- -->&nbsp;
                <div data-bn-type="text" class="balance css-vurnku">
                  {{ walletList[itemChooseIndex].value }}
                </div>
                &nbsp;<!-- -->
                {{ walletList[itemChooseIndex].name }}
              </div>
            </div>
            <div class="css-15owl46">
              <div class="css-16qol6v">
                <input
                  type="number"
                  data-bn-type="input"
                  v-model="InputMoney"
                  :placeholder="$t('message.user.dui6')"
                  class="css-16fg16t"
                />
                <div class="bn-input-suffix css-vurnku">
                  <div class="css-10nf7hq">
                    <div class="css-1qwckn7" @click="OnClickMax">
                      {{ $t("message.user.dui7") }}
                    </div>
                    <div class="css-tiagpy">
                      <div class="css-1yv94dx"></div>
                      <div class="css-9wgib6" v-if="walletList.length > 0">
                        <img
                          :src="
                            require('../../../public/symbol/' +
                              walletList[itemChooseIndex].name.toLowerCase() +
                              '.png')
                          "
                          class="css-1bmz5aq"
                        />
                        {{ walletList[itemChooseIndex].name }}
                      </div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="#76808E"
                        class="css-jb1vj2"
                      >
                        <path
                          d="M16 9v2l-4 4.24L8 11V9h8z"
                          fill="currentColor"
                        ></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div class="search css-1e9tnd" @click="OnclickShow">
                <div class="bn-input-md css-1vd5j1n">
                  <input
                    data-bn-type="input"
                    value="USDT"
                    class="bn-sdd-input css-rivkf9"
                  />
                  <div class="bn-input-suffix css-vurnku">
                    <div class="css-13c2b5p">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        class="css-1mv284k"
                      >
                        <path
                          d="M16.5 8.49v2.25L12 15.51l-4.5-4.77V8.49h9z"
                          fill="currentColor"
                        ></path>
                      </svg>
                    </div>
                  </div>
                </div>
                <div
                  class="bn-sdd-dropdown showing css-16j7pg9"
                  v-if="optionShow"
                >
                  <div class="bn-sdd-innerInputContainer css-16vu25q">
                    <div class="bn-input-md css-1ra7cyk">
                      <div class="bn-input-prefix css-vurnku">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          class="bn-sdd-icon css-1d886ym"
                        >
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M11 6a5 5 0 110 10 5 5 0 010-10zm0-3a8 8 0 017.021 11.838l3.07 3.07-1.59 1.591-1.591 1.591-3.07-3.07A8 8 0 1111 3z"
                            fill="currentColor"
                          ></path>
                        </svg>
                      </div>
                      <input data-bn-type="input" class="css-jl5e70" value="" />
                      <div class="bn-input-suffix css-vurnku">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          class="bn-sdd-icon css-1cv87yd"
                        >
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-7.233 0l3.006 3.005-1.768 1.768L12 13.767l-3.005 3.005-1.768-1.768 3.005-3.005-3.005-3.005 1.768-1.767L12 10.23l3.005-3.005 1.768 1.767L13.767 12z"
                            fill="currentColor"
                          ></path>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <ul role="listbox" class="bn-sdd-list css-2rl2kr">
                    <li
                      role="option"
                      id="BTC"
                      title="BTC"
                      class="bn-sdd-option-item css-88fj32"
                      v-for="(item, index) in walletList"
                      :key="index"
                      @click="OnclickItem(index)"
                    >
                      <div class="bn-sdd-option css-4cffwv">
                        <div class="css-1pysja1">
                          <div class="css-176wmh3">
                            <img
                              :src="
                                require('../../../public/symbol/' +
                                  item.name.toLowerCase() +
                                  '.png')
                              "
                              class="css-1m0agl6"
                            />{{ item.name }}
                          </div>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div class="revert able css-4cffwv">
            <div class="icon css-4cffwv">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                class="css-ew2l8i"
                @click="OnClickSwap"
              >
                <path
                  d="M7 2l5.5 5.49-1.42 1.41L8 5.81V21H6V5.81L2.92 8.9 1.51 7.49 7 2zM17 22l-5.5-5.5 1.42-1.41L16 18.18V3h2v15.18l3.09-3.09 1.41 1.41L17 22z"
                  fill="#76808F"
                ></path>
              </svg>
            </div>
          </div>
          <div class="second-row css-vurnku">
            <div class="label css-4cffwv">
              <div data-bn-type="text" class="css-vurnku">
                {{ $t("message.user.dui8") }}
              </div>
            </div>
            <div class="css-15owl46">
              <div class="css-16qol6v">
                <input
                  type="number"
                  data-bn-type="input"
                  value=""
                  :placeholder="$t('message.user.dui9')"
                  class="css-16fg16t"
                />
                <div class="bn-input-suffix css-vurnku">
                  <div class="css-10nf7hq">
                    <div class="css-tiagpy">
                      <div class="css-1yv94dx"></div>
                      <div class="css-9wgib6" v-if="walletList.length > 0">
                        <img
                          :src="
                            require('../../../public/symbol/' +
                              walletList[itemChooseIndex1].name.toLowerCase() +
                              '.png')
                          "
                          class="css-1bmz5aq"
                        />{{ walletList[itemChooseIndex1].name }}
                      </div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="#76808E"
                        class="css-jb1vj2"
                      >
                        <path
                          d="M16 9v2l-4 4.24L8 11V9h8z"
                          fill="currentColor"
                        ></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div class="search css-1e9tnd">
                <div class="bn-input-md css-1vd5j1n" @click="OnclickShow1">
                  <input
                    data-bn-type="input"
                    value="BTC"
                    class="bn-sdd-input css-rivkf9"
                  />
                  <div class="bn-input-suffix css-vurnku">
                    <div class="css-13c2b5p">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        class="css-1nlwvj5"
                      >
                        <path
                          d="M16.5 8.49v2.25L12 15.51l-4.5-4.77V8.49h9z"
                          fill="currentColor"
                        ></path>
                      </svg>
                    </div>
                  </div>
                </div>
                <div
                  class="bn-sdd-dropdown showing css-16j7pg9"
                  v-if="optionShow1"
                >
                  <div class="bn-sdd-innerInputContainer css-16vu25q">
                    <div class="bn-input-md css-1ra7cyk">
                      <div class="bn-input-prefix css-vurnku">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          class="bn-sdd-icon css-1d886ym"
                        >
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M11 6a5 5 0 110 10 5 5 0 010-10zm0-3a8 8 0 017.021 11.838l3.07 3.07-1.59 1.591-1.591 1.591-3.07-3.07A8 8 0 1111 3z"
                            fill="currentColor"
                          ></path>
                        </svg>
                      </div>
                      <input data-bn-type="input" class="css-jl5e70" value="" />
                      <div class="bn-input-suffix css-vurnku">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          class="bn-sdd-icon css-1cv87yd"
                        >
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-7.233 0l3.006 3.005-1.768 1.768L12 13.767l-3.005 3.005-1.768-1.768 3.005-3.005-3.005-3.005 1.768-1.767L12 10.23l3.005-3.005 1.768 1.767L13.767 12z"
                            fill="currentColor"
                          ></path>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <ul role="listbox" class="bn-sdd-list css-2rl2kr">
                    <li
                      role="option"
                      id="BTC"
                      title="BTC"
                      class="bn-sdd-option-item css-88fj32"
                      v-for="(item, index) in walletList"
                      :key="index"
                      @click="OnclickItem1(index)"
                    >
                      <div class="bn-sdd-option css-4cffwv">
                        <div class="css-1pysja1">
                          <div class="css-176wmh3">
                            <img
                              :src="
                                require('../../../public/symbol/' +
                                  item.name.toLowerCase() +
                                  '.png')
                              "
                              class="css-1m0agl6"
                            />{{ item.name }}
                          </div>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <button
            data-bn-type="button"
            disabled=""
            class="css-1ugffcr"
            v-if="InputMoney > 0"
          >
            {{ $t("message.user.dui10") }}
          </button>
          <button
            data-bn-type="button"
            class="css-1ugffcr"
            v-if="
              InputMoney >= 0 &&
              itemChooseIndex !== itemChooseIndex1 &&
              !StateYulan
            "
            @click="OnClickYuLan"
          >
            {{ $t("message.user.dui11") }}
          </button>
          <div
            class="css-11h9ki5"
            v-if="StateYulan && itemChooseIndex !== itemChooseIndex1"
          >
            <div class="css-vurnku">
              <div class="css-1fxp3sh">
                <div data-bn-type="text" class="css-vurnku">
                  {{ $t("message.user.dui12") }}
                </div>
                <div data-bn-type="text" class="css-vurnku">
                  {{ str1 }}
                </div>
              </div>
              <div class="css-u2x846">
                <div data-bn-type="text" class="css-vurnku">
                  {{ $t("message.user.dui13") }}
                </div>
                <div data-bn-type="text" class="css-vurnku">
                  {{ str2 }}
                </div>
              </div>
              <div class="css-195wmkv">
                <div data-bn-type="text" class="css-1auudvs">
                  {{ $t("message.user.dui14") }}
                </div>
                <div data-bn-type="text" class="css-ypadzx">
                  {{ str3 }}
                </div>
              </div>
              <div class="css-1ufr6xa">
                <div data-bn-type="text" class="css-fzyuis">
                  <!-- 该报价已过期，请重新获取报价。 -->
                </div>
              </div>
              <div class="css-dr9j81">
                <button
                  data-bn-type="button"
                  class="css-119bdia"
                  @click="OnClickBack"
                >
                  {{ $t("message.user.dui15") }}</button
                ><button
                  data-bn-type="button"
                  class="css-poesxm"
                  @click="OnClickDuiHuan"
                >
                  {{ $t("message.user.dui16") }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- <div class="css-81xrsn">
        <div class="css-xk9hw4">
          <div data-bn-type="text" class="css-x5m9zc">常见问题</div>
          <div class="css-2abds3">
            <div class="col css-4cffwv">
              <div class="css-wd59s7">
                <div class="css-4cffwv">
                  <div class="css-wq0nu2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      class="css-1mj8t3j"
                    >
                      <path d="M4 11h16v2H4v-2z" fill="currentColor"></path>
                      <path d="M13 4v16h-2V4h2z" fill="currentColor"></path>
                    </svg>
                  </div>
                  <div data-bn-type="text" class="css-1jejl12">
                    1. 使用闪兑交易平台的条件是什么？
                  </div>
                </div>
                <div
                  visibility="static"
                  style="overflow: hidden; height: 0px"
                  height="0"
                  class="sc-bdnxRM feyIro"
                >
                  <div class="css-bv4rv1">
                    在您登录币安账号之后，便能使用所有闪兑交易平台功能(预览报价/确定交易)。请留意币安平台提现限制。如果您使用的币安账户未经过身份认证，24小时内只能提现2BTC。
                  </div>
                </div>
              </div>
              <div class="css-wd59s7">
                <div class="css-4cffwv">
                  <div class="css-wq0nu2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      class="css-1mj8t3j"
                    >
                      <path d="M4 11h16v2H4v-2z" fill="currentColor"></path>
                      <path d="M13 4v16h-2V4h2z" fill="currentColor"></path>
                    </svg>
                  </div>
                  <div data-bn-type="text" class="css-1jejl12">
                    2. 使用闪兑交易平台的优势是什么？
                  </div>
                </div>
                <div
                  visibility="static"
                  style="overflow: hidden; height: 0px"
                  height="0"
                  class="sc-bdnxRM feyIro"
                >
                  <div class="css-bv4rv1">
                    用户可以轻松兑换不同数字资产，无需担心订单簿及交易手续费等复杂问题。您可以在这里找到使用闪兑交易平台进行<a
                      data-bn-type="link"
                      href="/zh-CN/blog/421499824684900491/Making-a-Big-Trade-Try-Our-Convert--OTC-Portal"
                      class="css-m2io66"
                      >场外大宗交易的优势</a
                    >
                    (10,000美金以上的单笔交易)，了解更多，您可以从注册币安平台开始！
                  </div>
                </div>
              </div>
              <div class="css-wd59s7">
                <div class="css-4cffwv">
                  <div class="css-wq0nu2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      class="css-1mj8t3j"
                    >
                      <path d="M4 11h16v2H4v-2z" fill="currentColor"></path>
                      <path d="M13 4v16h-2V4h2z" fill="currentColor"></path>
                    </svg>
                  </div>
                  <div data-bn-type="text" class="css-1jejl12">
                    3. 单笔交易的最小/最大额是多少？
                  </div>
                </div>
                <div
                  visibility="static"
                  style="overflow: hidden; height: 0px"
                  height="0"
                  class="sc-bdnxRM feyIro"
                >
                  <div class="css-bv4rv1">
                    单笔最小交易额平均为10美金，每个币种的具体交易上限/下限都有所不同，可在输入具体交易额之前的交易框中查看。
                  </div>
                </div>
              </div>
              <div class="css-wd59s7">
                <div class="css-4cffwv">
                  <div class="css-wq0nu2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      class="css-1mj8t3j"
                    >
                      <path d="M4 11h16v2H4v-2z" fill="currentColor"></path>
                      <path d="M13 4v16h-2V4h2z" fill="currentColor"></path>
                    </svg>
                  </div>
                  <div data-bn-type="text" class="css-1jejl12">
                    4. 交易如何进行结算？
                  </div>
                </div>
                <div
                  visibility="static"
                  style="overflow: hidden; height: 0px"
                  height="0"
                  class="sc-bdnxRM feyIro"
                >
                  <div class="css-bv4rv1">
                    交易直接在币安现货钱包结算，通常在您确认后，自动结算会迅速完成。
                  </div>
                </div>
              </div>
              <div class="css-wd59s7">
                <div class="css-4cffwv">
                  <div class="css-wq0nu2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      class="css-1mj8t3j"
                    >
                      <path d="M4 11h16v2H4v-2z" fill="currentColor"></path>
                      <path d="M13 4v16h-2V4h2z" fill="currentColor"></path>
                    </svg>
                  </div>
                  <div data-bn-type="text" class="css-1jejl12">
                    5. 我如何进行闪兑交易的充值和提现？
                  </div>
                </div>
                <div
                  visibility="static"
                  style="overflow: hidden; height: 0px"
                  height="0"
                  class="sc-bdnxRM feyIro"
                >
                  <div class="css-bv4rv1">
                    闪兑交易平台不设置单独钱包，在现货钱包发起充值/提现即可。
                  </div>
                </div>
              </div>
            </div>
            <div class="col css-4cffwv">
              <div class="css-wd59s7">
                <div class="css-4cffwv">
                  <div class="css-wq0nu2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      class="css-1mj8t3j"
                    >
                      <path d="M4 11h16v2H4v-2z" fill="currentColor"></path>
                      <path d="M13 4v16h-2V4h2z" fill="currentColor"></path>
                    </svg>
                  </div>
                  <div data-bn-type="text" class="css-1jejl12">
                    6. 有交易手续费吗？
                  </div>
                </div>
                <div
                  visibility="static"
                  style="overflow: hidden; height: 0px"
                  height="0"
                  class="sc-bdnxRM feyIro"
                >
                  <div class="css-bv4rv1">
                    闪兑交易平台不产生任何交易手续费，闪兑价格与现货盘口价格存在一定的差价
                    (如果您在买入，我们的价格会比现货盘口价高，如果您在卖出，我们的价格会比现货盘口价低)。
                  </div>
                </div>
              </div>
              <div class="css-wd59s7">
                <div class="css-4cffwv">
                  <div class="css-wq0nu2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      class="css-1mj8t3j"
                    >
                      <path d="M4 11h16v2H4v-2z" fill="currentColor"></path>
                      <path d="M13 4v16h-2V4h2z" fill="currentColor"></path>
                    </svg>
                  </div>
                  <div data-bn-type="text" class="css-1jejl12">
                    7. 我收到“余额不足”的提示是怎么回事？
                  </div>
                </div>
                <div
                  visibility="static"
                  style="overflow: hidden; height: 0px"
                  height="0"
                  class="sc-bdnxRM feyIro"
                >
                  <div class="css-bv4rv1">
                    当确认闪兑平台的某笔交易时，交易账户的现货钱包内必须有相对应的资产。比如，如果您想用USDT买10个BTC，而BTC当时价格为10,000
                    USDT, 那在现货钱包至少需要持有100,000
                    USDT可用余额才能成功确认交易。
                  </div>
                </div>
              </div>
              <div class="css-wd59s7">
                <div class="css-4cffwv">
                  <div class="css-wq0nu2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      class="css-1mj8t3j"
                    >
                      <path d="M4 11h16v2H4v-2z" fill="currentColor"></path>
                      <path d="M13 4v16h-2V4h2z" fill="currentColor"></path>
                    </svg>
                  </div>
                  <div data-bn-type="text" class="css-1jejl12">
                    8. 在哪可以查看交易记录？
                  </div>
                </div>
                <div
                  visibility="static"
                  style="overflow: hidden; height: 0px"
                  height="0"
                  class="sc-bdnxRM feyIro"
                >
                  <div class="css-bv4rv1">
                    登录账户，点击此处链接查看<a
                      data-bn-type="link"
                      href="/zh-CN/my/orders/convert/history"
                      class="css-m2io66"
                      >兑换历史</a
                    >。
                  </div>
                </div>
              </div>
              <div class="css-wd59s7">
                <div class="css-4cffwv">
                  <div class="css-wq0nu2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      class="css-1mj8t3j"
                    >
                      <path d="M4 11h16v2H4v-2z" fill="currentColor"></path>
                      <path d="M13 4v16h-2V4h2z" fill="currentColor"></path>
                    </svg>
                  </div>
                  <div data-bn-type="text" class="css-1jejl12">
                    9.
                    我能凭借信用确认交易吗（在我的币安现货钱包中没有币的情况下）？
                  </div>
                </div>
                <div
                  visibility="static"
                  style="overflow: hidden; height: 0px"
                  height="0"
                  class="sc-bdnxRM feyIro"
                >
                  <div class="css-bv4rv1">
                    不能，确认交易时，币安现货钱包（非杠杆钱包或期货钱包）中必须要有一定的持仓量。
                  </div>
                </div>
              </div>
              <div class="css-wd59s7">
                <div class="css-4cffwv">
                  <div class="css-wq0nu2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      class="css-1mj8t3j"
                    >
                      <path d="M4 11h16v2H4v-2z" fill="currentColor"></path>
                      <path d="M13 4v16h-2V4h2z" fill="currentColor"></path>
                    </svg>
                  </div>
                  <div data-bn-type="text" class="css-1jejl12">
                    10. 为什么有旧币？(LEND、ADXOLD等)？
                  </div>
                </div>
                <div
                  visibility="static"
                  style="overflow: hidden; height: 0px"
                  height="0"
                  class="sc-bdnxRM feyIro"
                >
                  <div class="css-bv4rv1">
                    闪兑交易平台支持旧币换新币，比如说项目团队执行换币后，就有可能会产生新币。旧币只能兑换成新币。
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> -->
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      options: [
        {
          value: "选项1",
          label: "USDT",
        },
        {
          value: "选项2",
          label: "BTC",
        },
        {
          value: "选项3",
          label: "XTZ",
        },
        {
          value: "选项4",
          label: "ADA",
        },
        {
          value: "选项5",
          label: "YFII",
        },
        {
          value: "选项5",
          label: "MLN",
        },
        {
          value: "选项5",
          label: "YFI",
        },

        {
          value: "选项5",
          label: "ETC",
        },
        {
          value: "选项5",
          label: "XRP",
        },
        {
          value: "选项5",
          label: "LTC",
        },
        {
          value: "选项5",
          label: "BHD",
        },
        {
          value: "选项5",
          label: "QTUM",
        },
        {
          value: "选项5",
          label: "ETH",
        },
      ],
      itemChooseIndex: 0,
      optionShow: false,
      itemChooseIndex1: 0,
      optionShow1: false,
      InputMoney: null,
      StateYulan: false,
      walletList: [],
      str1: "",
      str2: "",
      str3: "",
      session_token: "",
    };
  },
  mounted() {
    this.getWalletList();
    this.getExchangeapplyorderView();
  },
  watch: {
    InputMoney(newInputMoney, oldInputMoney) {
      if (
        newInputMoney >= 10 &&
        this.itemChooseIndex != this.itemChooseIndex1
      ) {
        this.getFee();
      }
    },
  },
  methods: {
    OnClickSwap() {
      let tempid = this.itemChooseIndex;
      this.itemChooseIndex = this.itemChooseIndex1;
      this.itemChooseIndex1 = tempid;
    },
    OnClickMax() {
      this.InputMoney = this.walletList[this.itemChooseIndex].value;
    },
    getWalletList() {
      this.$fetch("api/wallet!list.action").then((res) => {
        var jsonArray = res;
        this.walletList = [{ name: "USDT", value: 0 }];
        for (var i in jsonArray.data) {
          if (i == "USDT") {
            this.walletList[0].value = jsonArray.data[i].money;
          } else {
            this.walletList.push({
              name: i,
              value: jsonArray.data[i].amount,
            });
          }
        }
      });
    },
    getFee() {
      var params = {};
      params = {
        symbol: this.walletList[this.itemChooseIndex].name,
        symbol_to: this.walletList[this.itemChooseIndex1].name,
        volume: this.InputMoney,
      };
      this.$fetch("api/exchangeapplyorder!buy_and_sell_fee.action", params)
        .then((res) => {
          var jsonArray = res;
          console.error(res);
          var temp = "1 {0} = {1} {2} ";
          this.str1 = temp.format(
            this.walletList[this.itemChooseIndex].name,
            jsonArray.data.get_rate,
            this.walletList[this.itemChooseIndex1].name
          );
          this.str2 = temp.format(
            this.walletList[this.itemChooseIndex1].name,
            1 / jsonArray.data.get_rate,
            this.walletList[this.itemChooseIndex].name
          );
          temp = "{0} {1}";
          this.str3 = temp.format(
            jsonArray.data.get_rate * this.InputMoney,
            this.walletList[this.itemChooseIndex1].name
          );
          //   this.fee = jsonArray.data.get_rate;
          //  this.money = jsonArray.data.get_volume;
        })
        .catch((params) => {
          // this.fee = 0;
          //this.money = 0;
        });
    },
    OnClickYuLan() {
      this.StateYulan = true;
      this.getFee();
    },
    OnClickDuiHuan() {
      console.error("aa");
      if (this.InputMoney > this.walletList[this.itemChooseIndex].value) {
        this.$message.error(this.$t("message.user.jinebuzu"));
        return;
      }
      this.getTrans();
    },
    getExchangeapplyorderView() {
      this.$fetch("api/exchangeapplyorder!view.action").then((res) => {
        this.session_token = res.data.session_token;
      });
    },
    getTrans() {
      var params = {
        symbol: this.walletList[this.itemChooseIndex].name,
        symbol_to: this.walletList[this.itemChooseIndex1].name,
        volume: this.InputMoney,
        session_token: this.session_token,
      };
      this.$fetch("api/exchangeapplyorder!buy_and_sell.action", params).then(
        (res) => {
          var jsonArray = res;
          if (jsonArray.code == 0) {
            this.$message.success(this.$t("message.user.duihuanchenggong"));
          } else if (jsonArray.code == 1) {
          }
          this.getExchangeapplyorderView();
        }
      );
    },
    OnClickBack() {
      this.StateYulan = false;
    },
    OnclickItem(i) {
      this.itemChooseIndex = i;
      this.StateYulan = false;
    },
    OnclickShow() {
      this.optionShow = !this.optionShow;
    },
    OnclickItem1(i) {
      this.itemChooseIndex1 = i;
      this.optionShow1 = false;
      this.StateYulan = false;
    },
    OnclickShow1() {
      this.optionShow1 = !this.optionShow1;
    },
    OnClickPre() {
      this.$router.go(-1);
    },
    //跳转到兑换历史
    goRouter(parmas) {
      this.$router.push(parmas);
    },
  },
};
</script>
<style scoped lang="css">
.diff {
  margin-bottom: 100px;
}

.title-box-view {
  border-bottom: 1px solid #e5e5e5;
  display: flex;
  justify-content: space-between;
  width: 588px;
  padding-bottom: 15px;
  margin-bottom: 10px;
}

@import url("../../assets/wallet/recharge.css");
@import url("../../assets/wallet/exchange.css");
</style>
