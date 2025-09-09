<!-- 充值 -->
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
          <div class="css-1ay57iv">
            <div class="css-8hzjvg">
              <div class="css-1eklhqk">
                <div class="css-190uhut">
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
                      {{ $t("message.user.shuzihuobichongzhi") }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="css-1dihobw">
              <div class="css-1eklhqk">
                <div class="css-tu2ioc">
                  <div class="css-1ekpz1z">
                    <div class="css-15owl46">
                      <div class="css-av4be8">
                        <div data-bn-type="text" class="css-1x9w05y">
                          {{ $t("message.user.xuanzebizhong") }}
                        </div>
                        <div class="css-pnaw5u">
                          <div class="css-vurnku">
                            <div class="css-16vu25q">
                              <div data-bn-type="text" class="css-7ng27">
                                {{ $t("message.user.bizhong2") }}
                              </div>
                              <div class="css-1dozx3h" @click="OnclickShow">
                                <div class="css-1pysja1">
                                  <div class="css-hwqc42">
                                    <div class="css-gg0wwx">
                                      <img
                                        :src="
                                          require('../../../public/symbol/' +
                                            listOpData[biChooseIndex].icon +
                                            '.png')
                                        "
                                        width="24"
                                        height="24"
                                      />
                                      <div class="css-15k81fw">
                                        <div class="css-4cffwv">
                                          <span
                                            data-bn-type="text"
                                            class="css-1jq4ozh"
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
                      </div>
                      <div class="css-1oi6dii">
                        <div data-bn-type="text" class="css-1x9w05y">
                          {{ $t("message.user.chongzhidizhi") }}
                        </div>
                        <div class="css-pnaw5u">
                          <div class="css-vurnku">
                            <div class="css-vurnku">
                              <div class="css-6hm6tl">
                                <div class="css-16vu25q">
                                  <div data-bn-type="text" class="css-7ng27">
                                    {{ $t("message.user.zhuanzhangwangluo") }}
                                  </div>
                                  <div class="css-1dozx3h">
                                    <div
                                      class="css-1pysja1"
                                      @click="OnclickShow1"
                                    >
                                      <div class="css-151whd6">
                                        <div
                                          data-bn-type="text"
                                          class="css-1c82c04"
                                        >
                                          {{
                                            listOpData1[blockchainIndex].name
                                          }}
                                        </div>
                                        <div
                                          data-bn-type="text"
                                          class="css-195n22a"
                                        >
                                          {{
                                            listOpData1[blockchainIndex].name
                                          }}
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
                            <div class="css-vurnku"></div>
                            <div class="css-vurnku">
                              <div class="css-vurnku">
                                <div class="css-15owl46">
                                  <div
                                    :class="
                                      m_showCode
                                        ? 'css-cks8qc'
                                        : 'css-cks8qcnone'
                                    "
                                    @click="ShowCode"
                                  >
                                    <img
                                      :src="this.imgURl"
                                      style="height: 120px; width: 120px"
                                    />
                                    <div
                                      data-bn-type="text"
                                      class="css-1izcvkj"
                                    >
                                      {{ $t("message.user.shiyongjiaoyiping") }}
                                    </div>
                                  </div>
                                  <div class="css-1pxm4lx">
                                    <div class="css-10nf7hq">
                                      <div class="css-6hm6tl">
                                        <div
                                          data-bn-type="text"
                                          class="css-1o8ypu8"
                                        >
                                          {{ $t("message.user.dizhi") }}
                                        </div>
                                        <div
                                          data-bn-type="text"
                                          class="css-1cgf63r"
                                        >
                                          <div class="css-1h690ep">
                                            <input
                                              type="text"
                                              name="FirstName"
                                              v-model="address"
                                              ref="copytxt"
                                              readonly
                                              class="css-vurnku noborder"
                                              style="width: 460px"
                                            />

                                            <div class="css-c1olmu">
                                              <div class="css-1f9551p">
                                                <div
                                                  class="bn-tooltip-box css-1yof1af"
                                                  data-popper-reference-hidden="false"
                                                  data-popper-escaped="false"
                                                  data-popper-placement="top"
                                                  style="
                                                    position: absolute;
                                                    left: -68px;
                                                    top: -40px;
                                                    transition: opacity 120ms
                                                        ease-in-out 0s,
                                                      transform 120ms
                                                        ease-in-out 0s;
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
                                                    {{
                                                      $t(
                                                        "message.user.dianjifuzhi"
                                                      )
                                                    }}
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
                                                  class="css-kmjxx1"
                                                  @click="copy"
                                                >
                                                  <path
                                                    fill-rule="evenodd"
                                                    clip-rule="evenodd"
                                                    d="M9 3h11v13h-3V6H9V3zM4 8v13h11V8.02L4 8z"
                                                    fill="currentColor"
                                                  ></path>
                                                </svg>
                                              </div>
                                            </div>
                                            <div class="css-xzt8zj">
                                              <div class="css-1lmwr0j">
                                                <div class="css-1f9551p">
                                                  <div
                                                    class="bn-tooltip-box css-1yof1af"
                                                    data-popper-reference-hidden="false"
                                                    data-popper-escaped="false"
                                                    data-popper-placement="top"
                                                    style="
                                                      position: absolute;
                                                      left: -120px;
                                                      top: -302px;
                                                      transition: opacity 120ms
                                                          ease-in-out 0s,
                                                        transform 120ms
                                                          ease-in-out 0s;
                                                      opacity: 0;
                                                      transform: translate3d(
                                                        0px,
                                                        -6px,
                                                        0px
                                                      );
                                                      visibility: hidden;
                                                    "
                                                  >
                                                    <div class="css-1k57s1j">
                                                      <div
                                                        data-bn-type="text"
                                                        class="css-1wh8urx"
                                                      >
                                                        {{
                                                          $t(
                                                            "message.user.shiyongjiaoyipingtaisaoma"
                                                          )
                                                        }}
                                                      </div>
                                                      <!-- <div class="css-81xrsn">
                                                        <div class="css-n3mo0a">
                                                          <canvas
                                                            height="320"
                                                            width="320"
                                                            style="
                                                              height: 160px;
                                                              width: 160px;
                                                            "
                                                          ></canvas
                                                          ><img
                                                            src="https://bin.bnbstatic.com/image/admin_mgs_image_upload/20201110/87496d50-2408-43e1-ad4c-78b47b448a6a.png"
                                                            style="
                                                              display: none;
                                                            "
                                                          />
                                                        </div>
                                                      </div> -->
                                                      <div class="css-95t24d">
                                                        <ul>
                                                          <li>
                                                            {{
                                                              $t(
                                                                "message.user.cidizhikejieshao"
                                                              )
                                                            }}<span
                                                              data-bn-type="text"
                                                              class="css-vr1wsl"
                                                              >BTC</span
                                                            >
                                                          </li>
                                                          <li>
                                                            {{
                                                              $t(
                                                                "message.user.qingzaiciquerenninxuanze"
                                                              )
                                                            }}<span
                                                              data-bn-type="text"
                                                              class="css-1s8b8jd"
                                                              >BNB Beacon Chain
                                                              (BEP2)</span
                                                            >
                                                          </li>
                                                        </ul>
                                                      </div>
                                                    </div>
                                                    <div
                                                      class="bn-tooltip-arrow css-1u9esp9"
                                                      data-popper-arrow="true"
                                                      style="
                                                        position: absolute;
                                                        left: 129px;
                                                      "
                                                    ></div>
                                                    <i class="gap-fill"></i>
                                                  </div>
                                                  <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    class="css-1en91pv"
                                                    @click="ShowCode"
                                                  >
                                                    <path
                                                      fill-rule="evenodd"
                                                      clip-rule="evenodd"
                                                      d="M4 4h7v7H4V4zm0 9h7v7H4v-7zm11 0h-2v4h4v-2h3v-2h-4v2h-1v-2zm5 3h-2v2h-2v2h4v-4zm-5 2h-2v2h2v-2zM13 4h7v7h-7V4zM8.5 6.5h-2v2h2v-2zm-2 9h2v2h-2v-2zm11-9h-2v2h2v-2z"
                                                      fill="currentColor"
                                                    ></path>
                                                  </svg>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div></div>
                                  <div class="css-1pxm4lx">
                                    <div class="css-4cffwv">
                                      <div class="css-15slc0p">
                                        <div
                                          data-bn-type="text"
                                          class="css-1hufmyh"
                                        >
                                          {{ $t("message.user.yujidaozhang") }}
                                        </div>
                                        <div
                                          data-bn-type="text"
                                          class="css-s3l2jm"
                                        >
                                          <span
                                            data-bn-type="text"
                                            class="css-197ji3y"
                                            >1</span
                                          >
                                          {{
                                            $t("message.user.ciwangluoqueren")
                                          }}
                                        </div>
                                      </div>
                                      <div class="css-15slc0p">
                                        <div
                                          data-bn-type="text"
                                          class="css-1hufmyh"
                                        >
                                          {{ $t("message.user.yujijiesuo") }}
                                        </div>
                                        <div
                                          data-bn-type="text"
                                          class="css-s3l2jm"
                                        >
                                          <span
                                            data-bn-type="text"
                                            class="css-197ji3y"
                                            >1</span
                                          >
                                          {{
                                            $t("message.user.ciwangluoqueren2")
                                          }}
                                        </div>
                                      </div>
                                    </div>
                                    <div class="css-1dnnrwx">
                                      <div class="css-15slc0p">
                                        <div
                                          data-bn-type="text"
                                          class="css-1hufmyh"
                                        >
                                          {{
                                            $t(
                                              "message.user.zuixiaobizhongshuliang"
                                            )
                                          }}
                                        </div>
                                        <div
                                          data-bn-type="text"
                                          class="css-s3l2jm"
                                        >
                                          <div
                                            data-bn-type="text"
                                            class="css-8mokm4"
                                          >
                                            0.00000001 BTC
                                          </div>
                                        </div>
                                      </div>
                                      <div class="css-15slc0p">
                                        <div
                                          data-bn-type="text"
                                          class="css-1hufmyh"
                                        >
                                          <div class="css-10nf7hq">
                                            {{ $t("message.user.ti1") }}
                                            <div class="css-1f9551p">
                                              <div
                                                class="bn-tooltip-box css-1yof1af"
                                                data-popper-reference-hidden="true"
                                                data-popper-escaped="false"
                                                data-popper-placement="top"
                                                style="
                                                  position: absolute;
                                                  left: -150px;
                                                  top: -56px;
                                                  transition: opacity 120ms
                                                      ease-in-out 0s,
                                                    transform 120ms ease-in-out
                                                      0s;
                                                  opacity: 0;
                                                  transform: translate3d(
                                                    0px,
                                                    -6px,
                                                    0px
                                                  );
                                                  visibility: hidden;
                                                "
                                              >
                                                <div
                                                  data-bn-type="text"
                                                  class="css-1y45qk4"
                                                >
                                                  {{ $t("message.user.ti2") }}。
                                                </div>
                                                <div
                                                  class="bn-tooltip-arrow css-1u9esp9"
                                                  data-popper-arrow="true"
                                                  style="
                                                    position: absolute;
                                                    left: 157px;
                                                  "
                                                ></div>
                                                <i class="gap-fill"></i>
                                              </div>
                                              <div class="css-4cffwv">
                                                <!-- <svg
                                                  xmlns="http://www.w3.org/2000/svg"
                                                  viewBox="0 0 24 24"
                                                  fill="none"
                                                  class="css-bwkxhq"
                                                >
                                                  <path
                                                    fill-rule="evenodd"
                                                    clip-rule="evenodd"
                                                    d="M12 21a9 9 0 100-18 9 9 0 000 18zM10.75 8.5V6h2.5v2.5h-2.5zm0 9.5v-7h2.5v7h-2.5z"
                                                    fill="currentColor"
                                                  ></path>
                                                </svg> -->
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div
                                          data-bn-type="text"
                                          class="css-s3l2jm"
                                        >
                                          <div class="css-f5h6sg">
                                            <div
                                              data-bn-type="text"
                                              class="css-8mokm4"
                                            >
                                              {{ $t("message.user.ti3") }}
                                            </div>
                                            <!-- <span
                                              data-bn-type="text"
                                              class="css-12c8nmk"
                                              >更改</span
                                            > -->
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div class="css-1pxm4lx">
                                  <div class="css-1mky3oo">
                                    <ul>
                                      <li>
                                        {{ $t("message.user.ti4")
                                        }}<span
                                          data-bn-type="text"
                                          class="css-vr1wsl"
                                          >{{ coin }}</span
                                        >
                                      </li>
                                      <li>
                                        {{ $t("message.user.ti5")
                                        }}<span
                                          data-bn-type="text"
                                          class="css-1s8b8jd"
                                          >{{ blockchain_name }}</span
                                        >
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <!-- 充币数量 -->
                      <div class="css-1oi6dii">
                        <div data-bn-type="text" class="css-1x9w05y">
                          {{ $t("message.user.ti6") }}
                        </div>
                        <div style="display: flex; width: 100%">
                          <el-input
                            :placeholder="$t('message.user.ti7')"
                            data-bn-type="text"
                            class="css-1c82c04"
                            v-model="quantity"
                          ></el-input>
                        </div>
                      </div>
                      <!-- 充币按钮 -->
                      <div class="css-1oi6dii">
                        <div data-bn-type="text" class="css-1x9w05y"></div>
                        <div style="display: flex; width: 100%">
                          <el-button
                            type="primary"
                            style="width: 100%"
                            @click="rechargeBtn"
                          >
                            {{ $t("message.user.ti8") }}</el-button
                          >
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="css-dlrcpm"></div>
                  <div class="css-107bu5v">
                    <div class="css-vurnku">
                      <div class="css-1qe50pw">
                        <div class="css-10nf7hq">
                          <div data-bn-type="text" class="css-4krk71">
                            {{ $t("message.user.ti9") }}？
                          </div>
                        </div>
                        <!-- <a
                          data-bn-type="link"
                          href="/zh-CN/support/faq/4d1347b4d6d44564ba44ea785703a4fd"
                          target="_blank"
                          class="css-1vunmdl"
                          >查看详情</a
                        > -->
                      </div>
                      <div class="css-17bmjki recharge-question-box">
                        <div>{{ $t("message.user.ti10") }}。</div>
                        <div class="recharge-question-text">
                          <div>* {{ $t("message.user.ti11") }}</div>
                          <div>* {{ $t("message.user.ti12") }}Tag/Memo</div>
                          <div>* {{ $t("message.user.ti13") }}</div>
                        </div>
                      </div>
                      <!-- <el-button type="primary">
                        {{$t('message.user.ti14')}}
                      </el-button> -->
                      <!-- <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          class="css-1vjuluv"
                        >
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M21 11.999l-7.071-7.071-1.768 1.768 4.055 4.054H2.999v2.5h13.216l-4.054 4.053 1.768 1.768L21 12v-.001z"
                            fill="currentColor"
                          ></path>
                        </svg> -->
                    </div>
                  </div>
                  <div class="css-wmh5d4">
                    <div class="css-vurnku">
                      <div
                        data-bn-type="text"
                        class="css-1k1bx0u"
                        v-if="listData.length > 0"
                      >
                        {{ $t("message.user.ti15") }}
                      </div>
                      <div
                        class="css-r27jgl"
                        v-for="item in listData"
                        :key="item.order_no"
                      >
                        <div class="css-1pysja1">
                          <div class="css-60y5z1">
                            <div class="css-10nf7hq">
                              <div class="css-10nf7hq">
                                <img
                                  class="css-1plro70"
                                  :src="
                                    require('../../../public/symbol/' +
                                      item.coin.toLowerCase() +
                                      '.png')
                                  "
                                />
                                <div data-bn-type="text" class="css-1iq5991">
                                  {{ item.amount }} {{ item.coin }}
                                </div>
                              </div>
                              <div class="css-vurnku">
                                <div class="css-1f9551p">
                                  <div
                                    class="bn-tooltip-box css-1yof1af"
                                    data-popper-reference-hidden="true"
                                    data-popper-escaped="true"
                                    data-popper-placement="top"
                                    style="
                                      position: absolute;
                                      left: -84px;
                                      top: -40px;
                                      transition: opacity 120ms ease-in-out 0s,
                                        transform 120ms ease-in-out 0s;
                                      opacity: 0;
                                      transform: translate3d(0px, -6px, 0px);
                                      visibility: hidden;
                                    "
                                  >
                                    <div class="css-148ky1p">
                                      <div
                                        data-bn-type="text"
                                        class="css-vurnku"
                                      >
                                        {{ $t("message.user.ti16") }}。
                                      </div>
                                    </div>
                                    <div
                                      class="bn-tooltip-arrow css-1u9esp9"
                                      data-popper-arrow="true"
                                      style="position: absolute; left: 117px"
                                    ></div>
                                    <i class="gap-fill"></i>
                                  </div>
                                  <div
                                    class="css-jyc5uj"
                                    style="
                                      background-color: rgb(201, 148, 0);
                                      color: white;
                                    "
                                    v-if="item.status == 0"
                                  >
                                    {{ $t("message.user.ti17") }}
                                  </div>
                                  <div
                                    class="css-jyc5uj"
                                    v-if="item.status == 1"
                                  >
                                    {{ $t("message.user.ti18") }}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="css-kzcb6r">
                            <div class="css-cp92rp">
                              <div class="css-ig082u">
                                {{ item.createTime }}
                              </div>
                            </div>
                            <div class="css-cp92rp">
                              <div data-bn-type="text" class="css-190cj18">
                                {{ $t("message.user.ti19") }}
                              </div>
                              <div class="css-ig082u">
                                {{ item.coin_blockchain }}
                              </div>
                            </div>
                            <div class="css-cp92rp">
                              <div data-bn-type="text" class="css-190cj18">
                                {{ $t("message.user.ti20") }}
                              </div>
                              <div class="css-ig082u">
                                {{ item.from }}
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
                                </svg>
                                <div class="css-1f9551p">
                                  <div
                                    class="bn-tooltip-box css-1yof1af"
                                    data-popper-reference-hidden="true"
                                    data-popper-escaped="true"
                                    data-popper-placement="top"
                                    style="
                                      position: absolute;
                                      left: -72px;
                                      top: -40px;
                                      transition: opacity 120ms ease-in-out 0s,
                                        transform 120ms ease-in-out 0s;
                                      opacity: 0;
                                      transform: translate3d(0px, -6px, 0px);
                                      visibility: hidden;
                                    "
                                  >
                                    <div class="css-1fkj99y">点击复制</div>
                                    <div
                                      class="bn-tooltip-arrow css-1u9esp9"
                                      data-popper-arrow="true"
                                      style="position: absolute; left: 79px"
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
                            <div class="css-cp92rp">
                              <div data-bn-type="text" class="css-190cj18">
                                TxID
                              </div>
                              <div class="css-ig082u">
                                <div class="css-1f9551p">
                                  <div
                                    class="bn-tooltip-box css-1yof1af"
                                    data-popper-reference-hidden="true"
                                    data-popper-escaped="true"
                                    data-popper-placement="top"
                                    style="
                                      position: absolute;
                                      left: -73px;
                                      top: -56px;
                                      transition: opacity 120ms ease-in-out 0s,
                                        transform 120ms ease-in-out 0s;
                                      opacity: 0;
                                      transform: translate3d(0px, -6px, 0px);
                                      visibility: hidden;
                                    "
                                  >
                                    <!-- 鼠标浮上去显示的哈希地址 -->
                                    <div
                                      data-bn-type="text"
                                      class="css-1w6p4b0"
                                    >
                                      {{ item.tx }}
                                    </div>
                                    <div
                                      class="bn-tooltip-arrow css-1u9esp9"
                                      data-popper-arrow="true"
                                      style="position: absolute; left: 129px"
                                    ></div>
                                    <i class="gap-fill"></i>
                                  </div>
                                  <div data-bn-type="text" class="css-vurnku">
                                    {{ item.tx ? item.tx : "--" }}
                                  </div>
                                </div>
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
                                </svg>
                                <div class="css-1f9551p">
                                  <div
                                    class="bn-tooltip-box css-1yof1af"
                                    data-popper-reference-hidden="true"
                                    data-popper-escaped="true"
                                    data-popper-placement="top"
                                    style="
                                      position: absolute;
                                      left: -72px;
                                      top: -40px;
                                      transition: opacity 120ms ease-in-out 0s,
                                        transform 120ms ease-in-out 0s;
                                      opacity: 0;
                                      transform: translate3d(0px, -6px, 0px);
                                      visibility: hidden;
                                    "
                                  >
                                    <div class="css-1fkj99y">点击复制</div>
                                    <div
                                      class="bn-tooltip-arrow css-1u9esp9"
                                      data-popper-arrow="true"
                                      style="position: absolute; left: 79px"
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
                            <div class="css-cp92rp">
                              <div data-bn-type="text" class="css-190cj18">
                                {{ $t("message.user.ti21") }}
                              </div>
                              <div class="css-ig082u">
                                {{ $t("message.user.ti22") }}
                              </div>
                            </div>
                          </div>
                        </div>
                        <!-- 右剪头图标 -->
                        <!-- <div class="chevronRight css-x7hwef">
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
                        </div> -->
                      </div>
                      <!-- 查看全部跳转到钱包历史记录页面 -->
                      <div class="margin-top20 mouse-cursor">
                        <a
                          v-if="listData.length > 0"
                          data-bn-type="text"
                          class="css-1911t1t"
                          @click="goRouter('/wallet/walletHistory')"
                        >
                          {{ $t("message.user.ti23") }}</a
                        >
                      </div>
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
      <list-coins
        :inTitle="listTitle1"
        :inIsShowPop="showListcoin1"
        :callbackState="ListChangeShow1"
        :noteTitle="noteTitle"
        :inLstOption="listOpData1"
        :callbackChoose="cbCoinChoose1"
      ></list-coins>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      showListcoin: false,
      listTitle: this.$t("message.user.ti24"),
      listOpData: [
        { icon: "usdt", name: "USDT" },
        { icon: "btc", name: "BTC" },
        { icon: "eth", name: "ETH" },
      ],
      biChooseIndex: 0,
      showListcoin1: false,
      listTitle1: this.$t("message.user.ti25"),
      noteTitle: this.$t("message.user.ti26"),
      listOpData1: [
        { icon: "usdt", name: "Trc20", code: "USDT" },
        { icon: "btc", name: "Trc201", code: "USDT" },
        { icon: "eth", name: "Trc202", code: "USDT" },
      ],
      blockchainIndex: 0,
      blockchain_name: "",
      coin: "USDT",
      address: "",
      codeImg: "",
      blockchain: {},
      imgURl: "",
      m_showCode: false,
      quantity: "", //充币数量
      session_token: "", //用于充币提交接口需传的参数
      listData: [], //列表数据
    };
  },
  mounted() {
    this.getAdre();
    this.getSessionToken();
    this.getRechargeRecord();
  },
  methods: {
    ShowCode() {
      this.m_showCode = !this.m_showCode;
    },
    cbCoinChoose(id) {
      this.biChooseIndex = id;
      this.showListcoin = false;
      this.coin = this.listOpData[id].name;
      this.getAdre();
    },

    OnclickShow() {
      this.showListcoin = true;
      // this.showListcoin = !this.showListcoin;
      //console.error(this.showListcoin);
    },
    ListChangeShow(state) {
      this.showListcoin = state;
    },

    cbCoinChoose1(id) {
      this.blockchainIndex = id;
      this.address = this.blockchain[id].address;
      this.blockchain_name = this.blockchain[id].blockchain_name;
      this.showListcoin1 = false;
    },

    OnclickShow1() {
      this.showListcoin1 = !this.showListcoin;
    },
    ListChangeShow1(state) {
      this.showListcoin1 = state;
    },
    //获取sessionToken
    getSessionToken() {
      this.$fetch("/api/rechargeBlockchain!recharge_open.action").then(
        (res) => {
          this.session_token = res.data.session_token;
        }
      );
    },
    getAdre() {
      this.$fetch("api/channelBlockchain!getBlockchainName.action", {
        coin: this.coin,
      }).then((res) => {
        var jsonArray = res;

        this.blockchain = jsonArray.data;

        this.listOpData1 = [];
        for (var i in jsonArray.data) {
          this.listOpData1.push({
            icon: jsonArray.data[i].coin,
            name: jsonArray.data[i].blockchain_name,
          });
        }
        this.blockchainIndex = 0;
        this.address = this.blockchain[0].address;
        this.imgURl = this.blockchain[0].img;
        this.codeImg =
          this.blockchain[0].img + "&timestamp=" + new Date().getTime();
        this.blockchain_name = this.blockchain[0].blockchain_name;
        this.coin = this.blockchain[0].coin;
      });
    },
    copy() {
      var input = this.$refs["copytxt"];

      input.select();
      console.error("a");
      document.execCommand("Copy"); // 执行浏览器复制命令
      this.$message({
        message: this.$t("message.user.fuzhichenggong"),
        type: "success",
      });
    },
    //充币
    rechargeBtn() {
      this.$fetch("api/rechargeBlockchain!recharge.action", {
        session_token: this.session_token,
        amount: this.quantity,
        from: this.address,
        blockchain_name: this.blockchain_name,
        coin: this.coin,
        channel_address: this.address,
        tx: "",
      }).then((res) => {
        if (res.code == "0") {
          this.$message.success(this.$t("message.user.ti27"));
          this.quantity = "";
          this.getRechargeRecord();
        }
        this.getSessionToken();
      });
    },
    OnClickPre() {
      this.$router.go(-1);
    },
    //充币记录
    getRechargeRecord() {
      this.$fetch("api/rechargeBlockchain!list.action", {
        page_no: 1,
      }).then((res) => {
        this.listData = res.data.slice(0, 5);
      });
    },
    goRouter(parmas) {
      this.$router.push(parmas);
    },
  },
};
</script>
<style scoped lang="css">
.noborder {
  border: 0px;
}

@import url("../../assets/wallet/recharge.css");
.css-cks8qc {
  box-sizing: border-box;
  margin: 24px 0px 0px;
  min-width: 0px;
  display: flex;
  -webkit-box-align: center;
  align-items: center;
  flex-direction: column;
  padding-top: 24px;
  padding-bottom: 24px;
}
.css-cks8qcnone {
  box-sizing: border-box;
  margin: 24px 0px 0px;
  min-width: 0px;
  display: none;
  -webkit-box-align: center;
  align-items: center;
  flex-direction: column;
  padding-top: 24px;
  padding-bottom: 24px;
}
</style>
