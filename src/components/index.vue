<template>
	<div class="user_not_login">
		<div class="doc_head">
			<div class="fedui-header-pc" id="head_nav">
				<div class="fedui-header-left">
					<h1 class="fedui-header-logo logo-tit2" style="height: 40px;"><a href="#"></a></h1>
					
					<nav class="fedui-header-nav" v-if="localLan == 'zh-CN'">
						<a rel="nofollow" href="../zh/index.html" class="fedui-theme-text fedui-nav-otc">{{lanInfo.index}}</a>
						<a href="../zh/market.html">{{lanInfo.markets}}</a>
						<a href="#" @click="changeTypeIndex(1)" class="cur">{{lanInfo.trade}}</a>
						<a href="#" @click="changeTypeIndex(2)" class="cur">{{lanInfo.exchange}}</a>

						<!-- <a href="../zh/financial.html">{{lanInfo.financial}}</a> -->
						<!-- <a href="../zh/about.html">{{lanInfo.about}}</a>
						<a href="../zh/news.html">{{lanInfo.news}}</a> -->
						<!-- <a href="../zh/userknow-pop.html">{{lanInfo.qs}}</a> -->

						<a href="../zh/novice.html">{{lanInfo.phone_ex}}</a>
						<a :href="baseUrl+'/#/'">{{lanInfo.new_do}}</a>
						
					</nav>
					<nav class="fedui-header-nav" v-if="localLan == 'en'">
						<a rel="nofollow" href="../index.html" class="fedui-theme-text fedui-nav-otc">{{lanInfo.index}}</a>
						<a href="../market.html">{{lanInfo.markets}}</a>
						<a href="#" @click="changeTypeIndex(1)" class="cur">{{lanInfo.trade}}</a>
						<a href="#" @click="changeTypeIndex(2)" class="cur">{{lanInfo.exchange}}</a>

						<!-- <a href="../financial.html">{{lanInfo.financial}}</a> -->
						<!-- <a href="../about.html">{{lanInfo.about}}</a>
						<a href="../news.html">{{lanInfo.news}}</a> -->
						<!-- <a href="../userknow-pop.html">{{lanInfo.qs}}</a> -->

						<a href="../novice.html">{{lanInfo.phone_ex}}</a>
						<a :href="baseUrl+'/#/'">{{lanInfo.new_do}}</a>

					</nav>
					<nav class="fedui-header-nav" v-if="localLan == 'CN'">
						<a rel="nofollow" href="../cn/index.html" class="fedui-theme-text fedui-nav-otc">{{lanInfo.index}}</a>
						<a href="../cn/market.html">{{lanInfo.markets}}</a>
						<a href="#" @click="changeTypeIndex(1)" class="cur">{{lanInfo.trade}}</a>
						<a href="#" @click="changeTypeIndex(2)" class="cur">{{lanInfo.exchange}}</a>

						<!-- <a href="../cn/financial.html">{{lanInfo.financial}}</a> -->
						<!-- <a href="../cn/about.html">{{lanInfo.about}}</a>
						<a href="../cn/news.html">{{lanInfo.news}}</a> -->
						<!-- <a href="../cn/userknow-pop.html">{{lanInfo.qs}}</a> -->

						<a href="../cn/novice.html">{{lanInfo.phone_ex}}</a>
						<a :href="baseUrl+'/#/'">{{lanInfo.new_do}}</a>

					</nav>
					
				</div>
				<div class="fedui-header-right">

					<div class="bps" v-if="localLan == 'en'"><a href="../image/IdealCoinEX_en.pdf">{{lanInfo.white_paper}}</a></div>
					<div class="bps" v-if="localLan == 'zh-CN'"><a href="../image/IdealCoinEX_zh.pdf">{{lanInfo.white_paper}}</a></div>
					<div class="bps" v-if="localLan == 'CN'"><a href="../image/IdealCoinEX_ft.pdf">{{lanInfo.white_paper}}</a></div>

					<div class="fedui-header-nologin" v-if="localLan == 'en'&&!userInfo.username">
						<a href="../login.html" class="fedui-theme-text">{{lanInfo.login}}</a>
						<a href="../register.html" class="fedui-header-register fedui-theme-text">{{lanInfo.regis}}</a>
					</div>
					<div class="fedui-header-nologin" v-if="localLan == 'zh-CN'&&!userInfo.username">
						<a href="../zh/login.html" class="fedui-theme-text">{{lanInfo.login}}</a>
						<a href="../zh/register.html" class="fedui-header-register fedui-theme-text">{{lanInfo.regis}}</a>
					</div>
					<div class="fedui-header-nologin" v-if="localLan == 'CN'&&!userInfo.username">
						<a href="../cn/login.html" class="fedui-theme-text">{{lanInfo.login}}</a>
						<a href="../cn/register.html" class="fedui-header-register fedui-theme-text">{{lanInfo.regis}}</a>
					</div>
					
					
					<div class="fedui-header-nologin" v-if="userInfo.username">
						<a href="javascript:void(0)" class="fedui-theme-text">{{userInfo.username}}</a>
						<a href="javascript:void(0)" @click="logout" class="fedui-header-register fedui-theme-text">{{lanInfo.logout}}</a>
					</div>
					
					<div class="fedui-header-download">
						<a class="fedui-theme-text">{{lanInfo.download}} APP</a>
						<div class="fedui-header-download-dropdowns">
							<div class="fedui-header-download-qr" id="qrimage"><img style="height: 90px; width: 90px;" src="../assets/image/dw.jpg" /></div>
							<div class="fedui-header-download-qrtext">
								<p>{{lanInfo.scan}} APP</p>
								<p><strong>iOS &amp; Android</strong></p>
								<a v-if="localLan == 'en'" target="_blank" href="../app.html">
									{{lanInfo.more}}
									<i class="fedui-icon-youjiantou"></i>
								</a>
								<a v-if="localLan == 'zh-CN'" target="_blank" href="../zh/app.html">
									{{lanInfo.more}}
									<i class="fedui-icon-youjiantou"></i>
								</a>
								<a v-if="localLan == 'CN'" target="_blank" href="../cn/app.html">
									{{lanInfo.more}}
									<i class="fedui-icon-youjiantou"></i>
								</a>
							</div>
						</div>
					</div>
					
					<div class="fedui-header-locales" v-if="localLan == 'zh-CN'">
						<div @click="changeLan('zh-CN')" class="fedui-header-locales-text fedui-theme-text">
							<span>简体中文</span>
							<i class="fedui-icon-xiajiantou"></i>
						</div>
						<div class="fedui-header-locales-dropdowns">
							<a @click="changeLan('en')" href="javascript:void(0)">English</a>
							<a @click="changeLan('CN')" href="javascript:void(0)">繁體中文</a>
						</div>
					</div>
					<div class="fedui-header-locales" v-if="localLan == 'en'">
						<div @click="changeLan('en')" class="fedui-header-locales-text fedui-theme-text">
							<span>English</span>
							<i class="fedui-icon-xiajiantou"></i>
						</div>
						<div class="fedui-header-locales-dropdowns">
							<a @click="changeLan('zh-CN')" href="javascript:void(0)">简体中文</a>
							<a @click="changeLan('CN')" href="javascript:void(0)">繁體中文</a>
						</div>
					</div>
					<div class="fedui-header-locales" v-if="localLan == 'CN'">
						<div @click="changeLan('CN')" class="fedui-header-locales-text fedui-theme-text">
							<span>繁體中文</span>
							<i class="fedui-icon-xiajiantou"></i>
						</div>
						<div class="fedui-header-locales-dropdowns">
							<a @click="changeLan('zh-CN')" href="javascript:void(0)">简体中文</a>
							<a @click="changeLan('en')" href="javascript:void(0)">English</a>
						</div>
					</div>
					
				</div>
			</div>
		</div>
		<div class="market-n">
			<div class="market-main">
				<div class="market-left">
					<div class="mar-l-t">
						<a href="#" v-show="index == typeIndex" :class="index == typeIndex ? 'no' : ''" @click="changeTypeIndex(index)" v-for="(item, index) in typeList" :key="index">{{ item.name }}</a>
					</div>
					<!-- <div class="mar-l-s">
						<div class="mar-input-box"><input class="mar-input" type="text" placeholder="搜索" /></div>
						<a href="#" class="mar-rb">CNY</a>
					</div> -->
					<div class="mar-left">
						<dl class="usdt">
							<dt>
								<span class="currency">
									{{lanInfo.symbol}}
									<i></i>
								</span>
								<span class="price">
									{{lanInfo.new_price}}
									<i></i>
								</span>
								<span class="rate-left">
									{{lanInfo.radio}}
									<i></i>
								</span>
							</dt>
							<dd v-for="(item, index) in itemList" :key="index">
								<a href="#" @click="changeSymbol(item.symbol)">
									<span class="currency2">
										<i class="iconfont icon-leftarrow:before"></i>
										{{ item.name }}
									</span>
									<span class="price2">{{ item.close }}</span>
									<span class="rate2" :class="item.change_ratio >= 0 ? 'c-g' : 'c-r'">{{ item.change_ratio }}%</span>
								</a>
							</dd>
						</dl>
					</div>
				</div>
				<div class="market-middle">
					<div class="mid-tit">
						<div class="mid-t">{{ moneyInfo.name }}</div>
						<div class="mid-t1">
							<span :class="moneyInfo.change_ratio >= 0 ? 'c-g' : 'c-r'" class="f14">{{ moneyInfo.close }}</span>
							<p>≈ {{ (moneyInfo.close * rate).toFixed(2) }} {{currency}}</p>
						</div>
						<div class="mid-t2">
							{{lanInfo.radio}}
							<p :class="moneyInfo.change_ratio >= 0 ? 'c-g' : 'c-r'" class="c-g">{{ moneyInfo.change_ratio }}%</p>
						</div>
						<div class="mid-t2">
							24H{{lanInfo.high}}
							<p>{{ moneyInfo.high }}</p>
						</div>
						<div class="mid-t2">
							24H{{lanInfo.low}}
							<p>{{ moneyInfo.low }}</p>
						</div>
						<div class="mid-t2">
							24H{{lanInfo.volume}}
							<p>{{ moneyInfo.volume }}</p>
						</div>
					</div>
					<div class="mid-tit2">
						<li>
							<button :class="index==timeIndex?'mid-time-bnt1':'mid-time-bnt2'"
							v-for="(item,index) in timeTypeList" :key="index" @click="changeTimeIndex(index)">{{item}}</button>
						</li>
					</div>
					<div class="mid-hq" id="echartsLine" v-show="lineShow"></div>
					<div class="mid-hq" id="echartsK" v-show="!lineShow"></div>
					
					<div class="mid-li"></div>
					<trade :userName="userInfo.username" :symbol="symbolItem" :symbolname="moneyInfo.name" @doFresh="doFresh" @openLogin="openLogin" ref="trade" v-show="typeList[typeIndex].type == 1"></trade>
					<exchange :userName="userInfo.username" :symbol="symbolItem" @openLogin="openLogin" @doFresh="doFresh" :close="moneyInfo.close" ref="exchange" v-show="typeList[typeIndex].type == 2"></exchange>
				</div>
				<div class="market-right">
					<div id="TabbedPanels1" class="TabbedPanels">
						<ul class="TabbedPanelsTabGroup">
							<li class="TabbedPanelsTab TabbedPanelsTabSelected" tabindex="0">{{lanInfo.handicap}}</li>
							<!-- <li class="TabbedPanelsTab" tabindex="0">实时成交</li> -->
						</ul>
						<div class="TabbedPanelsContentGroup" style=" height:100%;">
							<div class="TabbedPanelsContent">
								<!-- <div class="mar-b-v">
									<div class="mar-b bo-c-blue"><img class="mar-b-img" src="../assets/image/hq-ico01.png" /></div>
									<div class="mar-b"><img src="../assets/image/hq-ico02.png" /></div>
									<div class="mar-b"><img src="../assets/image/hq-ico03.png" /></div>
									<div class="mar-b" style="padding-top:0;">
										0.001
										<i class="iconfont icon-leftarrow:before font12"></i>
									</div>
								</div> -->
								<div class="pad10">
									<dl class="usdt2">
										<dt>
											<span class="currency3">{{lanInfo.price}}(USDT)</span>
											<span class="price3">{{lanInfo.number}}(HB10)</span>
											<!-- <span class="rate3">{{lanInfo.acount}}(HB10)</span> -->
										</dt>
										<dd v-for="(item, index) in listBids" :key="index">
											<span class="currency3 c-g">{{ item.price }}</span>
											<span class="price3">{{ item.amount }}</span>
											<!-- <span class="rate3">3241.34</span> -->
										</dd>
									</dl>
								</div>
								<div class="mar-m" :class="moneyInfo.change_ratio >= 0 ? 'c-g' : 'c-r'">
									{{ moneyInfo.close }}
									<!-- <a class="mar-more" href="#">更多</a> -->
								</div>

								<div class="pad10">
									<dl class="usdt2">
										<dd v-for="(item, index) in listAsks" :key="index">
											<span class="currency3 c-r">{{ item.price }}</span>
											<span class="price3">{{ item.amount }}</span>
											<!-- <span class="rate3">3241.34</span> -->
										</dd>
									</dl>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="market-new">
				<div id="TabbedPanels3" class="TabbedPanels">
					<ul class="TabbedPanelsTabGroup" v-if="typeList[typeIndex].type==1">
						<li class="TabbedPanelsTab" :class="index==listForType?'TabbedPanelsTabSelected':''"
						v-for="(item,index) in listForWord" :key="index" @click="changeListForType(index)">
							{{item}}
						</li>
					</ul>
					<ul class="TabbedPanelsTabGroup" v-if="typeList[typeIndex].type==2">
						<li class="TabbedPanelsTab" :class="index==listType?'TabbedPanelsTabSelected':''"
						v-for="(item,index) in listWord" :key="index" @click="changeListType(index)">
							{{item}}
						</li>
					</ul>
					<div class="TabbedPanelsContentGroup">
						<div class="TabbedPanelsContent min-h">
							<div class="pad10">
								<table v-if="typeList[typeIndex].type==1&&(listForType==0||listForType==1)" class="tab01" width="100%" border="0" cellspacing="0" cellpadding="0">
									<tr>
										<th scope="col">{{lanInfo.tra_symbol}}</th>
										<th scope="col">{{lanInfo.direction}}</th>
										<th scope="col">{{lanInfo.profit}}</th>
										<th scope="col">{{lanInfo.open_price}}</th>
										<th scope="col">{{lanInfo.avia_price}}</th>
										<th scope="col">{{lanInfo.amount}}</th>
										<th scope="col">{{lanInfo.fee}}</th>
										<th scope="col">{{lanInfo.buy_price}}</th>
										<th scope="col">{{lanInfo.close_price}}</th>
										<th scope="col">{{lanInfo.order_no}}</th>
										<th scope="col">{{lanInfo.open_time}}</th>
										<th scope="col">{{lanInfo.close_time}}</th>
										<th scope="col">{{lanInfo.state}}</th>
										<th scope="col">{{lanInfo.operate}}</th>
									</tr>
									<tr v-for="(itemList,index) in tableForData" :key="index">
										<td>{{itemList.name}}</td>
										<td class="c-g" v-if="itemList.direction=='buy'">{{lanInfo.buy_up}}</td>
										<td class="c-r" v-if="itemList.direction=='sell'">{{lanInfo.nuy_down}}</td>
										<td><span :class="itemList.change_ratio >= 0?'rate-style-green':'rate-style-red'">{{itemList.profit}}({{itemList.change_ratio}}%)</span></td>
										<td>{{itemList.amount_open}}</td>
										<td>{{itemList.amount}}</td>
										<td>{{itemList.deposit}}</td>
										<td>{{itemList.fee}}</td>
										<td>{{itemList.trade_avg_price}}</td>
										<td>{{itemList.close_avg_price&&itemList.state=='created'?itemList.close_avg_price:'--'}}</td>
										<td>{{itemList.order_no}}</td>
										<td>{{itemList.create_time}}</td>
										<td>{{itemList.close_time?itemList.close_time:'--'}}</td>
										<td class="c-g" v-if="itemList.state == 'submitted'">{{lanInfo.hold}}</td>
										<td v-if="itemList.state == 'created'">{{lanInfo.closed}}</td>
										<td v-else-if="itemList.state == 'submitted'"><span @click="close(itemList.order_no)" class="rate-style-red">{{lanInfo.close}}</span></td>
										<td v-else><span></span></td>
									</tr>
									<tr v-if="tableForData.length == 0">
										<td colspan="14" class="tab-cen">
											<span class="icon iconfont" style="font-size:40px;"></span>
											<p>{{lanInfo.not_record}}</p>
										</td>
									</tr>
								</table>
								<table v-if="typeList[typeIndex].type==1&&(listForType==2||listForType==3)" class="tab01" width="100%" border="0" cellspacing="0" cellpadding="0">
									<tr>
										<th scope="col">{{lanInfo.tra_symbol}}</th>
										<th scope="col">{{lanInfo.direction}}</th>
										<th scope="col">{{lanInfo.w_amount}}</th>
										<th scope="col">{{lanInfo.last_amonut}}</th>
										<th scope="col">{{lanInfo.amount}}</th>
										<th scope="col">{{lanInfo.fee}}</th>
										<th scope="col">{{lanInfo.order_type}}</th>
										<th scope="col">{{lanInfo.limit_price}}</th>
										<th scope="col">{{lanInfo.order_no}}</th>
										<th scope="col">{{lanInfo.w_time}}</th>
										<th scope="col">{{lanInfo.state}}</th>
										<th scope="col">{{lanInfo.operate}}</th>
									</tr>
									<tr v-for="(itemList,index) in tableForData" :key="index">
										<td>{{itemList.name}}</td>
										<td>
											<span v-if="itemList.offset=='open' && itemList.direction=='buy'" class="c-g" >
												{{lanInfo.buy_up}}
											</span>
											<span v-if="itemList.offset=='open' && itemList.direction=='sell'" class="c-g">
												{{lanInfo.nuy_down}}
											</span>
											<span v-if="itemList.offset=='close' && itemList.direction=='buy'" class="c-r">
												{{lanInfo.close_up}}
											</span>
											<span v-if="itemList.offset=='close' && itemList.direction=='sell'" class="c-r">
												{{lanInfo.close_down}}
											</span>
										</td>
										<td>{{itemList.amount_open}}</td>
										<td>{{itemList.amount}}</td>
										<td>{{itemList.deposit}}</td>
										<td>{{itemList.fee}}</td>
										<td v-if="itemList.order_price_type=='opponent'">{{lanInfo.oppont}}</td>
										<td v-if="itemList.order_price_type=='limit'">{{lanInfo.limit}}</td>
										<td>{{itemList.price?itemList.price:'--'}}</td>
										<td>{{itemList.order_no}}</td>
										<td>{{itemList.create_time}}</td>
										<td class="c-r" v-if="itemList.state == 'canceled'">{{lanInfo.cancel}}</td>
										<td v-if="itemList.state == 'submitted'">{{lanInfo.uncreate}}</td>
										<td class="c-g" v-if="itemList.state == 'created'">{{lanInfo.created}}</td>
										<td v-if="itemList.state == 'submitted'"><span @click="cancel(itemList.order_no)" class="rate-style-red">{{lanInfo.cancel}}</span></td>
										<td v-else><span>--</span></td>
									</tr>
									<tr v-if="tableForData.length == 0">
										<td colspan="12" class="tab-cen">
											<span class="icon iconfont" style="font-size:40px;"></span>
											<p>{{lanInfo.not_record}}</p>
										</td>
									</tr>
								</table>
								<table v-if="typeList[typeIndex].type==2" class="tab01" width="100%" border="0" cellspacing="0" cellpadding="0">
									<tr>
										<th scope="col">{{lanInfo.tra_symbol}}</th>
										<th scope="col">{{lanInfo.direction}}</th>
										<th scope="col">{{lanInfo.w_amount}}</th>
										<th scope="col">{{lanInfo.fee}}</th>
										<th scope="col">{{lanInfo.order_type}}</th>
										<th scope="col">{{lanInfo.limit_price}}</th>
										<th scope="col">{{lanInfo.order_no}}</th>
										<th scope="col">{{lanInfo.w_time}}</th>
										<th scope="col">{{lanInfo.state}}</th>
										<th scope="col">{{lanInfo.operate}}</th>
									</tr>
									<tr v-for="(itemList,index) in tableData" :key="index">
										<td>{{itemList.name}}</td>
										<td class="c-g" v-if="itemList.offset == 'open'">{{lanInfo.buy}}</td>
										<td class="c-r" v-if="itemList.offset == 'close'">{{lanInfo.sell}}</td>
										<td>{{itemList.volume}}</td>
										<td>{{itemList.fee}}</td>
										<td v-if="itemList.order_price_type=='opponent'">{{lanInfo.oppont}}</td>
										<td v-if="itemList.order_price_type=='limit'">{{lanInfo.limit}}</td>
										<td>{{itemList.price?itemList.price:'--'}}</td>
										<td>{{itemList.order_no}}</td>
										<td>{{itemList.create_time}}</td>
										<td class="c-r" v-if="itemList.state == 'canceled'">{{lanInfo.cancel}}</td>
										<td v-if="itemList.state == 'submitted'">{{lanInfo.uncreate}}</td>
										<td class="c-g" v-if="itemList.state == 'created'">{{lanInfo.created}}</td>
										<td v-if="itemList.state == 'submitted'"><span @click="cancelExchange(itemList.order_no)" class="rate-style-red">{{lanInfo.cancel}}</span></td>
										<td v-else><span>--</span></td>
									</tr>
									<tr v-if="tableData.length == 0">
										<td colspan="10" class="tab-cen">
											<span class="icon iconfont" style="font-size:40px;"></span>
											<p>{{lanInfo.not_record}}</p>
										</td>
									</tr>
								</table>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="mid-li"></div>
		<div class="layout_footer">
			<div class="w">
				<div class="foot_logo logo-tit3">&nbsp;</div>
				<div class="foot_nav">
					<a v-if="localLan == 'zh-CN'" href="../zh/about.html">{{lanInfo.about}}</a>

					<a v-if="localLan == 'zh-CN'" href="../zh/news.html">{{lanInfo.news}}</a>

					<!-- <a v-if="localLan == 'zh-CN'" href="../image/IdealCoinEX_zh.pdf">{{lanInfo.white_paper}}</a> -->
					<a v-if="localLan == 'zh-CN'" target="_blank" rel="noopener noreferrer" href="../zh/app.html">{{lanInfo.download}} APP</a>

					
					<a v-if="localLan == 'CN'" href="../cn/about.html">{{lanInfo.about}}</a>

					<a v-if="localLan == 'CN'" href="../cn/news.html">{{lanInfo.news}}</a>

					<!-- <a v-if="localLan == 'CN'" href="../image/IdealCoinEX_ft.pdf">{{lanInfo.white_paper}}</a> -->
					<a v-if="localLan == 'CN'" target="_blank" rel="noopener noreferrer" href="../cn/app.html">{{lanInfo.download}} APP</a>

					
					<a v-if="localLan == 'en'" href="../about.html">{{lanInfo.about}}</a>

					<a v-if="localLan == 'en'" href="../news.html">{{lanInfo.news}}</a>

					<!-- <a v-if="localLan == 'en'" href="../image/IdealCoinEX_en.pdf">{{lanInfo.white_paper}}</a> -->
					<a v-if="localLan == 'en'" target="_blank" rel="noopener noreferrer" href="../app.html">{{lanInfo.download}} APP</a>

					
					<a target="_blank" rel="noopener noreferrer" :href="baseUrl+'#/pages/login/index'">{{lanInfo.phone_login}}</a>
					<p>
						<a href="">{{lanInfo.contact}}</a>
						丨 @ 2016-2020
					</p>
				</div>
			</div>
		</div>
		<login ref="login" v-if="loginShow" @closeLogin="closeLogin"></login>
	</div>
</template>

<script>
import config from '../config/index.js'
	
import dataOption from './kLineOption.js';
var optionDataK = dataOption.data;

import dataOptionLine from './lineOption.js';
var lineOption = dataOptionLine;

import enInfo from '../assets/lan/en.js';
import zhCNInfo from '../assets/lan/zh-CN.js';
import CNInfo from '../assets/lan/CN.js';
var enlang = enInfo.exchange;
var zhCNlang = zhCNInfo.exchange;
var CNlang = CNInfo.exchange;

import trade from './trade.vue';
import exchange from './exchange.vue';
import login from './login.vue';
export default {
	name: 'index',
	components: {
		trade,
		exchange,
		login
	},
	data() {
		return {
			baseUrl: config.BASE_URL,
			lineShow: true,
			loginShow: false,
			myChart: null,
			myChartLine: null,
			option: lineOption,
			optionK: optionDataK,
			optionline: {},//线图展示起始位置储存
			optionsKline: {}, //k线图展示起始位置储存
			itemList: [],
			timeIndex: 0,
			timeTypeList: ['Time','1m','5m','15m','30m','1h','4h','1D','1W','1M'],
			typeList: [
				{
					name: '全部',
					type: 1
				},
				{
					name: '永续交易',
					type: 1
				},
				{
					name: '币币交易',
					type: 2
				}
			],
			typeIndex: 0,
			symbol: '',
			symbolOne: '',
			symbolTwo: '',
			symbolThree: '',
			symbolItem: '',
			rate: 1,
			currency: 'CNY',
			moneyInfo: {
				name: '',
				high: 0,
				close: 0,
				amount: 0,
				change_ratio: 0
			},
			listAsks: [],
			listBids: [],
			tableForData:[],
			tableData:[],
			tableWtData:[],
			tableWtHisData:[],
			tableCcData:[],
			tableCcHisData:[],
			page_no: 1,
			page_noFor: 1,
			page_noCc: 1,
			listType: 0,
			listWord: ['当前委托','历史委托'],
			listForType: 0,
			listForWord: ['当前持仓','历史持仓','当前委托','历史委托'],
			setInt: null,
			echartsData: {},
			userInfo: {},
			localLan: 'zh-CN',
			lanInfo: {}
		};
	},
	watch: {
		optionK: {
			handler: function() {
				this.updateEcharts();
			},
			deep: true
		},
		option: {
			handler: function() {
				this.updateEchartsLine();
			},
			deep: true
		}
	},
	mounted() {
		this.initLan();
		
		this.initEcharts();
		this.getRate();
		this.getSymbol('');
		this.getSymbol('DELIVERY');
		this.getSymbol('FOREVER');
		this.getSymbol('FOREVER', 'isBiBi');
		this.getUserInfo();
		this.echartsData = this.$store.state.echartsData;
		
		var spAsseType = localStorage.getItem("spAsseType");
		if(spAsseType){this.typeIndex = spAsseType;}
		
		var spSymbolItem = localStorage.getItem("spSymbolItem");
		if(spSymbolItem){this.symbolItem = spSymbolItem;}
			
	},
	beforeDestroy() {
		clearInterval(this.setInt);
	},
	destroyed() {
		clearInterval(this.setInt);
	},
	methods: {
		initLan(){
			if(localStorage.getItem("localLan")){
				this.localLan = localStorage.getItem("localLan");
			}
			if(this.localLan == 'en'){this.lanInfo = enlang}
			else if(this.localLan == 'zh-CN'){this.lanInfo =zhCNlang}
			else if(this.localLan == 'CN'){this.lanInfo =CNlang}
			
			this.typeList[0].name = this.lanInfo.all;
			this.typeList[1].name = this.lanInfo.swap;
			this.typeList[2].name = this.lanInfo.exchange;
			this.listWord[0] = this.lanInfo.now_w;
			this.listWord[1] = this.lanInfo.his_w;
			this.listForWord[0] = this.lanInfo.now_hold;
			this.listForWord[1] = this.lanInfo.his_hold;
			this.listForWord[2] = this.lanInfo.now_w;
			this.listForWord[3] = this.lanInfo.his_w;
			
			if(this.typeList[this.typeIndex].type == 2){
				this.$refs.exchange.initLan();
			}else{
				this.$refs.trade.initLan();
			}
		},
		changeLan(lan){
			localStorage.setItem("localLan",lan);
			this.initLan();
			location.reload();
		},
		getUserInfo() {
			this.$fetch('api/localuser!get.action').then(res => {
				var jsonArray = res;
				this.userInfo = jsonArray.data;
			});
		},
		changeTimeIndex(index){
			this.timeIndex = index;
			this.doCharts(index);
		},
		doCharts(index){
			if(index==0){this.lineShow = true;}
			else{this.lineShow = false;}
			switch (index){
				case 0:
					this.getLineChartsData();
					break;
				case 1:
					this.getChartsData("1min");
					break;
				case 2:
					this.getChartsData("5min");
					break;
				case 3:
					this.getChartsData("15min");
					break;
				case 4:
					this.getChartsData("30min");
					break;
				case 5:
					this.getChartsData("60min");
					break;
				case 6:
					this.getChartsData("4hour");
					break;
				case 7:
					this.getChartsData("1day");
					break;
				case 8:
					this.getChartsData("1week");
					break;
				case 9:
					this.getChartsData("1mon");
					break;
				default:
					break;
			}
		},
		openLogin(){
			// this.loginShow = true;
		},
		closeLogin(){
			this.loginShow = false;
			this.getUserInfo();
		},
		doFresh(){
			this.getUserInfo();
			this.changeListForType(this.listForType);
			this.changeListType(this.listType)
		},
		initEcharts() {
			this.myChart = this.$echarts.init(document.getElementById('echartsK'));
			this.myChart.setOption(this.optionK);
			var me = this;
			this.myChart.on('datazoom', function() {
				var opt = me.myChart.getOption();
				var dz = opt.dataZoom[0];
				var s = dz.start;
				var d = dz.end;
				var options = {
					start: s,
					end: d
				};
				me.optionsKline = options;
				if (options.end) {
					me.optionK.dataZoom[0].start = options.start;
					me.optionK.dataZoom[0].end = options.end;
					me.optionK.dataZoom[1].start = options.start;
					me.optionK.dataZoom[1].end = options.end;
				}
			});
			
			this.myChartLine = this.$echarts.init(document.getElementById('echartsLine'));
			this.myChartLine.setOption(this.option);
			var me = this;
			this.myChartLine.on('datazoom', function() {
				var opt = me.myChartLine.getOption();
				var dz = opt.dataZoom[0];
				var s = dz.start;
				var d = dz.end;
				var options = {
					start: s,
					end: d
				};
				me.optionline = options;
				if (options.end) {
					me.option.dataZoom[0].start = options.start;
					me.option.dataZoom[0].end = options.end;
					me.option.dataZoom[1].start = options.start;
					me.option.dataZoom[1].end = options.end;
				}
			});
			
			
			window.onresize = function() {
				me.myChartLine.resize();
				me.myChart.resize();
			};
		},
		onViewClickK(options) {
			this.optionsKline = options;
			if (options.end) {
				this.optionK.dataZoom[0].start = options.start;
				this.optionK.dataZoom[0].end = options.end;
				this.optionK.dataZoom[1].start = options.start;
				this.optionK.dataZoom[1].end = options.end;
			}
		},
		updateEcharts() {
			if (this.myChart) {
				this.myChart.setOption(this.optionK);
			}
		},
		updateEchartsLine() {
			if (this.myChart) {
				this.myChartLine.setOption(this.option);
			}
		},
		changeOption(xData,data,dataZhu) {
			var me = this;
			this.$nextTick(function(){
				me.myChartLine.resize();
			})
			this.option.xAxis[0].data = xData;
			this.option.xAxis[1].data = xData;
			this.option.series[0].data = data;
			this.option.series[1].data = dataZhu;
			this.option.yAxis[0].min = Math.min.apply(null, data);
			this.option.yAxis[1].min = Math.min.apply(null, dataZhu);
			this.echartsData.line = {
				xD: xData,
				yD: data,
				zD: dataZhu
			};
			this.$store.commit('updateChartData',this.echartsData);
		},
		getLineChartsData(){
			var keyName = 'line';
			if(this.echartsData[keyName]){
				// 可视区间段40条数据
				// var len = this.echartsData[keyName].xD.categoryData.length;
				// var bRate = 1;
				// if (len > 100) {
				// 	bRate = 100 / len;
				// }
				// var start = 100 - bRate * 100;
				// if (!this.optionsLine.start) {
				// 	this.optionK.dataZoom[0].start = start;
				// 	this.optionK.dataZoom[1].start = start;
				// }
				this.changeOption(this.echartsData['line'].xD,this.echartsData['line'].yD,this.echartsData['line'].zD);
			}
			
			this.$fetch('api/trend!execute.action', ({symbol: this.symbolItem})).then(res => {
				var jsonArray = res;
				var xdata = jsonArray.data.map(function(item){
					return item.current_time
				});
				var data = jsonArray.data.map(function(item){
					return item.trend
				});
				var dataZhu = jsonArray.data.map(function(item){
					return item.volume
				});
				this.changeOption(xdata,data,dataZhu);
			});
			
			
		},
		getChartsData(lineType) {
			var keyName = 'kLine'+this.timeIndex;
			if(this.echartsData[keyName]){
				// 可视区间段40条数据
				var len = this.echartsData[keyName].xD.categoryData.length;
				var bRate = 1;
				if (len > 100) {
					bRate = 100 / len;
				}
				var start = 100 - bRate * 100;
				if (!this.optionsKline.start) {
					this.optionK.dataZoom[0].start = start;
					this.optionK.dataZoom[1].start = start;
				}
				this.changeOptionK(this.echartsData[keyName].xD);
			}
			
			this.$fetch('api/kline!execute.action', { symbol: this.symbolItem, line: lineType }).then(res => {
				var jsonArray = res;
				var xdataK = jsonArray.data.map(function(item) {
					return item.current_time;
				});
				// 可视区间段40条数据
				var len = xdataK.length;
				var bRate = 1;
				if (len > 100) {
					bRate = 100 / len;
				}
				var start = 100 - bRate * 100;
				if (!this.optionsKline.start) {
					this.optionK.dataZoom[0].start = start;
					this.optionK.dataZoom[1].start = start;
				}

				var valueK = jsonArray.data.map(function(item) {
					var dataK = [];
					dataK[0] = item.open;
					dataK[1] = item.close;
					dataK[2] = item.low;
					dataK[3] = item.high;
					dataK[4] = item.volume;
					return dataK;
				});
				var volumeK = jsonArray.data.map(function(item, index) {
					var itemOb = [];
					itemOb[0] = index;
					itemOb[1] = item.volume;
					if(item.close>=item.open){
						itemOb[2] = -1
					}else{
						itemOb[2] = 1
					}
					return itemOb;
				});
				var kOption = {
					categoryData: xdataK,
					values: valueK,
					volumes: volumeK
				};
				this.changeOptionK(kOption);
			});
		},
		changeOptionK(xData) {
			var me = this;
			this.$nextTick(function(){
				me.myChart.resize();
			})
			this.optionK.xAxis[0].data = xData.categoryData;
			this.optionK.xAxis[1].data = xData.categoryData;
			this.optionK.series[0].data = xData.values;
			this.optionK.series[1].data = this.calculateMA(5, xData);
			this.optionK.series[2].data = this.calculateMA(10, xData);
			this.optionK.series[3].data = this.calculateMA(20, xData);
			this.optionK.series[4].data = this.calculateMA(30, xData);
			this.optionK.series[5].data = xData.volumes;

			var keyName = 'kLine'+this.timeIndex;
			this.echartsData[keyName] = {
				xD: xData
			}
			this.$store.commit('updateChartData',this.echartsData);
		},
		calculateMA(dayCount, data) {
			var result = [];
			for (var i = 0, len = data.values.length; i < len; i++) {
				if (i < dayCount) {
					result.push('-');
					continue;
				}
				var sum = 0;
				for (var j = 0; j < dayCount; j++) {
					sum += data.values[i - j][1];
				}
				result.push(+(sum / dayCount).toFixed(3));
			}
			return result;
		},
		getListDetail() {
			this.$fetch('api/depth.action', { symbol: this.symbolItem }).then(res => {
				var jsonArray = res;
				this.listBids = jsonArray.data.bids.slice(0, 10).reverse();
				this.listAsks = jsonArray.data.asks.slice(0, 10);
			});
		},
		getRate() {
			this.$fetch('api/exchangerateuserconfig!get.action').then(res => {
				var jsonArray = res.data;
				this.rate = jsonArray.rate;
				this.currency = jsonArray.currency;
			});
		},
		changeSymbol(symbol) {
			this.symbolItem = symbol;
			localStorage.setItem('spSymbolItem', symbol);
			
			this.getDetail();
			this.getListDetail();
			this.doCharts(this.timeIndex);
			this.changeListForType(this.listForType);
			this.changeListType(this.listType)
		},
		getDetail() {
			this.$fetch('api/realtime!execute.action', { symbol: this.symbolItem }).then(res => {
				var jsonArray = res;
				this.moneyInfo = jsonArray.data[0];
			});
		},
		logout() {
			this.$fetch('api/user!logout.action', {}).then(res => {
				var jsonArray = res;
				if(res.code==0){
					localStorage.setItem('spToken', '');
					this.userInfo.username='';
				}
			});
		},
		getSymbol(type, isBiBi) {
			// this.$fetch('api/item!list.action', { market: type})
			this.$fetch('api/item!list.action', { market: ''})
				.then(res => {
					var symbol = res.data;
					if (!type) {
						if(!this.symbolItem){
							this.symbolItem = symbol[0];
						}
						this.symbol = symbol.join(',');
						this.getList(this.symbol);
						this.getDetail();
						this.getListDetail();
						this.getLineChartsData();
						// this.getChartsData("1min");
						this.getCcData(0);
						this.changeListForType(this.listForType);
						this.changeListType(this.listType)
						this.setInt = setInterval(() => {
							this.doList();
							this.doTableList();
							this.getDetail();
							this.getListDetail();
							this.doCharts(this.timeIndex);
						}, 1000);
					} else if (type == 'DELIVERY') {
						this.symbolOne = symbol.join(',');
					} else if (type == 'FOREVER' && isBiBi != 'isBiBi') {
						this.symbolTwo = symbol.join(',');
					} else if (type == 'FOREVER' && isBiBi == 'isBiBi') {
						this.symbolThree = symbol.join(',');
					}
				});
		},
		getList(symbol) {
			this.$fetch('api/realtime!execute.action', { symbol: symbol }).then(res => {
				var jsonArray = res;
				this.itemList = jsonArray.data;
			});
		},
		changeTypeIndex(index) {
			this.typeIndex = index;
			localStorage.setItem('spAsseType', index);
			this.doList();
		},
		doList() {
			var type = this.typeList[this.typeIndex].type;
			if (this.typeIndex == 0) {
				this.getList(this.symbol);
			} else if (type == 0) {
				this.getList(this.symbolOne);
			} else if (type == 1) {
				this.getList(this.symbolTwo);
			} else if (type == 2) {
				this.getList(this.symbolThree);
			}
		},
		doTableList(){
			var symbolType =  this.typeList[this.typeIndex].type;
			if(this.listForType == 0&&symbolType==1){
				this.getCcData(0);
			}else if(this.listForType == 2&&symbolType==1){
				this.getForWtData(0);
			}else if(this.listType == 0&&symbolType==2){
				this.getWtData(0);
			}
		},
		changeListForType(index){
			this.listForType = index;
			switch (index){
				case 0:
					this.getCcData(0);
					break;
				case 1:
					this.getCcData(1);
					break;
				case 2:
					this.getForWtData(0);
					break;
				case 3:
					this.getForWtData(1);
					break;
				default:
					break;
			}
		},
		changeListType(index){
			this.listType = index;
			this.getWtData(index);
		},
		getCcData(type){
			var typeWord = '';
			var listParams = {};
			if (type == 0) {
				typeWord = 'orders'
				listParams = {
					type: typeWord,
					symbol: ''
					// symbol: this.symbolItem
				}
			} else if (type == 1) {
				typeWord = 'hisorders'
				listParams = {
					type: typeWord,
					page_no: this.page_noCc,
					symbol: ''
					// symbol: this.symbolItem
				}
			}
			this.$fetch('api/contractorder!list.action',listParams).then(res => {
				var jsonArray = res.data;
				this.tableForData = jsonArray
			})
		},
		getForWtData(type){
			var typeWord = '';
			var listParams = {};
			if (type == 0) {
				typeWord = 'orders'
				listParams = {
					type: typeWord,
					symbol: ''
					// symbol: this.symbolItem
				}
			} else if (type == 1) {
				typeWord = 'hisorders'
				listParams = {
					type: typeWord,
					page_no: this.page_noFor,
					symbol: ''
					// symbol: this.symbolItem
				}
			}
			this.$fetch('api/contractapplyorder!list.action',listParams).then(res => {
				var jsonArray = res.data;
				this.tableForData = jsonArray
			})
		},
		getWtData(listType){
			var typeWord = '';
			var listParams = {};
			if(listType==0){
				typeWord = 'orders'
				listParams = {
					// symbol: this.symbolItem,
					symbol: '',
					type: typeWord
				}
			}else if(listType==1){
				typeWord = 'hisorders'
				listParams = {
					// symbol: this.symbolItem,
					symbol: '',
					type: typeWord,
					page_no: this.page_no
				}
			}
			this.$fetch('api/exchangeapplyorder!list.action', listParams).then(res => {
				var jsonArray = res.data;
				this.tableData = jsonArray;
				if(listType==0){
					this.tableWtData = jsonArray;
				}else if(listType==1){
					this.tableWtHisData = jsonArray;
				}
			})
		},
		cancelExchange(order_no){
			this.$confirm(this.lanInfo.can_cancel, this.lanInfo.tips, {
				confirmButtonText: this.lanInfo.comfirm,
				cancelButtonText: this.lanInfo.cancel,
				type: 'warning'
			}).then(() => {
				this.$fetch('api/exchangeapplyorder!cancel.action', { order_no: order_no }).then(res => {
					this.$message({
						message: this.lanInfo.do_succ,
						type: 'success'
					});
					this.changeListForType(this.listForType);
					this.changeListType(this.listType);
				});
			}).catch(() => {          
			});
		},
		cancel(order_no){
			this.$confirm(this.lanInfo.can_cancel, this.lanInfo.tips, {
				confirmButtonText: this.lanInfo.comfirm,
				cancelButtonText: this.lanInfo.cancel,
				type: 'warning'
			}).then(() => {
				this.$fetch('api/contractapplyorder!cancel.action', { order_no: order_no }).then(res => {
					this.$message({
						message: this.lanInfo.do_succ,
						type: 'success'
					});
					this.changeListForType(this.listForType);
					this.changeListType(this.listType);
				});
			}).catch(() => {          
			});
		},
		close(order_no){
			this.$confirm(this.lanInfo.can_close, this.lanInfo.tips, {
				confirmButtonText: this.lanInfo.comfirm,
				cancelButtonText: this.lanInfo.cancel,
				type: 'warning'
			}).then(() => {
				this.$fetch('api/contractorder!close.action', { order_no: order_no }).then(res => {
					this.$message({
						message: this.lanInfo.do_succ,
						type: 'success'
					});
					this.changeListForType(this.listForType);
					this.changeListType(this.listType);
				});
			}).catch(() => {          
			});
		}
	}
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
@import url('../assets/all.css');
@import url('../assets/iconfont.css');
@import url("../assets/markets.css");
</style>
