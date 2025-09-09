<template>
	<div class="mid-gm">
		<div id="TabbedPanels2" class="TabbedPanels">
			<div class="TabbedPanelsTabGroup">
				<div class="TabbedPanelsTab" @click="changeType(0)" :class="buyType == 0 ? 'TabSelected-g' : ''">{{lanInfo.open}}</div>
				<div class="TabbedPanelsTab" @click="changeType(1)" :class="buyType == 1 ? 'TabSelected-r' : ''">{{lanInfo.close}}</div>
				<div class="symbol-name">{{ symbolName }}</div>
			</div>
			<div class="mar-b1">
				<span :class="priceType == 0 ? 'no' : ''" @click="changePriceType(0)">{{lanInfo.limit}}</span>
				<span :class="priceType == 1 ? 'no' : ''" @click="changePriceType(1)" class="margin2">{{lanInfo.oppont}}</span>
			</div>
			<div class="TabbedPanelsContentGroup">
				<div class="TabbedPanelsContent">
					<div class="mar-tab-con">
						<div class="mar-tab-l">
							<div class="pad10">
								<div class="mar-b2" v-if="priceType == 0">
									<span>{{lanInfo.b_price}}</span>
									<input v-if="buyType == 0" v-model="paramsOpen.price" class="mar-b2-ip" type="text" value="" :placeholder="lanInfo.b_price_word" />
									<input v-if="buyType == 1" v-model="paramsClose.price" class="mar-b2-ip" type="text" value="" :placeholder="lanInfo.b_price_word" />
									<span class="mar-tr">USDT</span>
								</div>
								<div class="mar-b2" v-if="buyType == 0">
									<span>{{lanInfo.gRate}}</span>
									<el-select class="black-el" v-model="paramsOpen.lever_rate" :placeholder="lanInfo.p_choose">
										<el-option v-for="item in precentArray" :key="item" :label="item" :value="item"></el-option>
									</el-select>
								</div>
								<div class="mar-b2">
									<span>{{lanInfo.b_num}}</span>
									<input v-if="buyType == 0" v-model="paramsOpen.volume" class="mar-b2-ip" type="text" :placeholder="lanInfo.b_num_word" />
									<input v-if="buyType == 1" v-model="paramsClose.volume" class="mar-b2-ip" type="text" :placeholder="lanInfo.b_num_word" />
									<span class="mar-tr">{{lanInfo.zhang}}</span>
								</div>
								<div class="mar-gdt">
									<el-slider v-if="buyType == 0" @change="changeOpen" class="slider-green" v-model="sliderValueOpen" :step="5"
									 :marks="marks"></el-slider>
									<el-slider v-if="buyType == 1" @change="changeClose" class="slider-green" v-model="sliderValueClose" :step="5"
									 :marks="marks"></el-slider>
								</div>
								<div class="mar-b3 c-g" v-if="buyType == 0">
									{{lanInfo.can_open_up}}
									<span class="mar-tr font12f c-g">{{ maxVolume }}{{lanInfo.zhang}}</span>
								</div>
								<div class="mar-b3 c-g" v-if="buyType == 1">
									{{lanInfo.can_close_up}}
									<span class="mar-tr font12f c-g">{{ maxCloseVolume }}{{lanInfo.zhang}}</span>
								</div>

								<div class="mar-b3" v-if="buyType == 0">
									{{lanInfo.h_money}}
									<span class="mar-tr font12f">{{ paramsOpen.volume * unit_amount * parseInt(paramsOpen.lever_rate) }}</span>
								</div>
								<div class="mar-b3" v-if="buyType == 0">
									{{lanInfo.amount}}
									<span class="mar-tr font12f">{{ paramsOpen.volume * unit_amount * parseInt(paramsOpen.lever_rate) }}</span>
								</div>
								<div class="mar-b3" v-if="buyType == 0">
									{{lanInfo.j_fee}}
									<span class="mar-tr font12f">{{ paramsOpen.volume * unit_fee }}</span>
								</div>

								<div class="mar-b3" v-if="buyType == 1">
									{{lanInfo.h_money}}
									<span class="mar-tr font12f">{{ paramsClose.volume * unit_closeAmount }}</span>
								</div>

								<div @click="createOrder(0)" class="mar-b4 rate-style-green" v-if="name">{{ buyType == 0 ? lanInfo.buy_up : lanInfo.close_up }}</div>
								<div class="mar-b4" v-else>
									<a href="#" @click="goLogin">{{lanInfo.login}}</a>
									{{lanInfo.or}}
									<a href="#" @click="goRegis">{{lanInfo.regis}}</a>
								</div>
							</div>
						</div>
						<div class="mar-tab-r">
							<div class="pad10">
								<div class="mar-b2" v-if="priceType == 0">
									<span>{{lanInfo.s_price}}</span>
									<input v-if="buyType == 0" v-model="paramsOpenTwo.price" class="mar-b2-ip" type="text" :placeholder="lanInfo.b_price_word" />
									<input v-if="buyType == 1" v-model="paramsCloseTwo.price" class="mar-b2-ip" type="text" :placeholder="lanInfo.b_price_word" />
									<span class="mar-tr">USDT</span>
								</div>
								<div class="mar-b2" v-if="buyType == 0">
									<span>{{lanInfo.gRate}}</span>
									<el-select class="black-el" v-model="paramsOpenTwo.lever_rate" :placeholder="lanInfo.p_choose">
										<el-option v-for="item in precentArray" :key="item" :label="item" :value="item"></el-option>
									</el-select>
								</div>
								<div class="mar-b2">
									<span>{{lanInfo.s_num}}</span>
									<input v-if="buyType == 0" v-model="paramsOpenTwo.volume" class="mar-b2-ip" type="text" :placeholder="lanInfo.b_num_word" />
									<input v-if="buyType == 1" v-model="paramsCloseTwo.volume" class="mar-b2-ip" type="text" :placeholder="lanInfo.b_num_word" />
									<span class="mar-tr">{{lanInfo.zhang}}</span>
								</div>
								<div class="mar-gdt">
									<el-slider v-if="buyType == 0" @change="changeOpenTwo" class="slider-red" v-model="sliderValueOpenTwo" :step="5"
									 :marks="marks"></el-slider>
									<el-slider v-if="buyType == 1" @change="changeCloseTwo" class="slider-red" v-model="sliderValueCloseTwo" :step="5"
									 :marks="marks"></el-slider>
								</div>
								<div class="mar-b3 c-r" v-if="buyType == 0">
									{{lanInfo.can_open_down}}
									<span class="mar-tr font12f c-r">{{ maxVolume }}{{lanInfo.zhang}}</span>
								</div>
								<div class="mar-b3 c-r" v-if="buyType == 1">
									{{lanInfo.can_close_down}}
									<span class="mar-tr font12f c-r">{{ maxCloseVolumeTwo }}{{lanInfo.zhang}}</span>
								</div>

								<div class="mar-b3" v-if="buyType == 0">
									{{lanInfo.h_money}}
									<span class="mar-tr font12f">{{ paramsOpenTwo.volume * unit_amount * parseInt(paramsOpenTwo.lever_rate) }}</span>
								</div>
								<div class="mar-b3" v-if="buyType == 0">
									{{lanInfo.amount}}
									<span class="mar-tr font12f">{{ paramsOpenTwo.volume * unit_amount * parseInt(paramsOpenTwo.lever_rate) }}</span>
								</div>
								<div class="mar-b3" v-if="buyType == 0">
									{{lanInfo.j_fee}}
									<span class="mar-tr font12f">{{ paramsOpenTwo.volume * unit_fee }}</span>
								</div>

								<div class="mar-b3" v-if="buyType == 1">
									{{lanInfo.h_money}}
									<span class="mar-tr font12f">{{ paramsCloseTwo.volume * unit_closeAmount }}</span>
								</div>

								<div @click="createOrder(1)" class="mar-b4 rate-style-red" v-if="name">{{ buyType == 0 ? lanInfo.nuy_down : lanInfo.close_down }}</div>
								<div class="mar-b4" v-else>
									<a href="#" @click="goLogin">{{lanInfo.login}}</a>
									{{lanInfo.or}}
									<a href="#" @click="goRegis">{{lanInfo.regis}}</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
	import enInfo from '../assets/lan/en.js';
	import zhCNInfo from '../assets/lan/zh-CN.js';
	import CNInfo from '../assets/lan/CN.js';
	var enlang = enInfo.exchange;
	var zhCNlang = zhCNInfo.exchange;
	var CNlang = CNInfo.exchange;

	export default {
		name: 'trade',
		props: ['symbol', 'symbolname', 'userName'],
		data() {
			return {
				sliderValueOpen: 0,
				sliderValueClose: 0,
				sliderValueOpenTwo: 0,
				sliderValueCloseTwo: 0,
				marks: {
					0: '',
					20: '',
					40: '',
					60: '',
					80: '',
					100: ''
				},
				name: '',
				symbolItem: '',
				symbolName: '',
				buyType: 0,
				priceType: 0,
				paramsOpen: {
					stop_price_profit: '',
					stop_price_loss: '',
					volume: '',
					price: '',
					lever_rate: '1x'
				},
				paramsClose: {
					volume: '',
					price: '',
					lever_rate: '1x'
				},
				paramsOpenTwo: {
					stop_price_profit: '',
					stop_price_loss: '',
					volume: '',
					price: '',
					lever_rate: '1x'
				},
				paramsCloseTwo: {
					volume: '',
					price: '',
					lever_rate: '1x'
				},
				precentArray: ['1x'],
				maxVolume: 0,
				unit_fee: 0,
				unit_amount: 0,
				unit_closeAmount: 0,
				maxCloseVolume: 0,
				maxCloseVolumeTwo: 0,
				localLan: 'zh-CN',
				lanInfo: {},
			};
		},
		watch: {
			symbolname: {
				handler: function(newValue) {
					this.symbolName = newValue;
				},
				deep: true
			},
			symbol: {
				handler: function(newValue) {
					this.symbolItem = newValue;
					this.getOpenview();
					this.getCloseview(0);
					this.getCloseview(1);
					this.initLan();
					this.sliderValueOpen = 0;
					this.sliderValueClose = 0;
					this.sliderValueOpenTwo = 0;
					this.sliderValueCloseTwo = 0;
				},
				deep: true
			},
			userName: {
				handler: function(newValue) {
					this.name = newValue;
				},
				deep: true
			}
		},
		mounted() {},
		methods: {
			initLan() {
				if (localStorage.getItem("localLan")) {
					this.localLan = localStorage.getItem("localLan");
				}
				if (this.localLan == 'en') {
					this.lanInfo = enlang
				} else if (this.localLan == 'zh-CN') {
					this.lanInfo = zhCNlang
				} else if (this.localLan == 'CN') {
					this.lanInfo = CNlang
				}
			},
			changeOpen(value) {
				this.paramsOpen.volume = parseInt(this.maxVolume * value / 100);
			},
			changeClose(value) {
				this.paramsClose.volume = parseInt(this.maxCloseVolume * value / 100);
			},
			changeOpenTwo(value) {
				this.paramsOpenTwo.volume = parseInt(this.maxVolume * value / 100);
			},
			changeCloseTwo(value) {
				this.paramsCloseTwo.volume = parseInt(this.maxCloseVolumeTwo * value / 100);
			},
			getOpenview() {
				this.$fetch('api/contractapplyorder!openview.action', {
					symbol: this.symbolItem
				}).then(res => {
					var jsonArray = res;
					this.paramsOpen.session_token = jsonArray.data.session_token;
					this.paramsOpenTwo.session_token = jsonArray.data.session_token;
					this.maxVolume = jsonArray.data.volume;
					this.unit_fee = jsonArray.data.unit_fee;
					this.unit_amount = jsonArray.data.unit_amount;
					if (jsonArray.data.lever.length > 0) {
						this.precentArray = jsonArray.data.lever.map(function(item) {
							return item.lever_rate + 'x';
						});
						this.precentArray.unshift('1x');
					}
				});
			},
			getCloseview(index) {
				var direction = '';
				if (index == 0) {
					direction = 'buy';
				} else if (index == 1) {
					direction = 'sell';
				}
				var params = {
					symbol: this.symbolItem,
					direction: direction
				};
				this.$fetch('api/contractapplyorder!closeview.action', params).then(res => {
					var jsonArray = res;
					this.paramsClose.session_token = jsonArray.data.session_token;
					this.paramsCloseTwo.session_token = jsonArray.data.session_token;
					if (jsonArray.data.unit_amount) {
						this.unit_closeAmount = jsonArray.data.unit_amount;
					}
					if (index == 0) {
						this.maxCloseVolume = jsonArray.data.volume;
					} else if (index == 1) {
						this.maxCloseVolumeTwo = jsonArray.data.volume;
					}
				});
			},
			openLogin() {
				// this.$emit("openLogin")
				window.location.href = '../login.html';
			},
			goLogin() {
				if (this.localLan == 'CN') {
					window.location.href = "../cn/login.html";
				} else if (this.localLan == 'zh-CN') {
					window.location.href = "../zh/login.html";
				} else if (this.localLan == 'en') {
					window.location.href = "../login.html";
				}
			},
			goRegis() {
				if (this.localLan == 'CN') {
					window.location.href = "../cn/register.html";
				} else if (this.localLan == 'zh-CN') {
					window.location.href = "../zh/register.html";
				} else if (this.localLan == 'en') {
					window.location.href = "../register.html";
				}
			},
			changeType(index) {
				this.buyType = index;
				if (index == 0) {
					this.getOpenview();
				} else if (index == 1) {
					this.getCloseview(0);
					this.getCloseview(1);
				}
			},
			changePriceType(index) {
				this.priceType = index;
			},
			createOrder(tabIndex) {
				var me = this;
				var orderParams = {};
				if (tabIndex == 0 && this.buyType == 0) {
					//开多
					orderParams = me.paramsOpen;
					orderParams.lever_rate = parseInt(orderParams.lever_rate);
				} else if (tabIndex == 0 && this.buyType == 1) {
					//平多
					orderParams = me.paramsClose;
					delete orderParams['lever_rate'];
				} else if (tabIndex == 1 && this.buyType == 0) {
					//开空
					orderParams = me.paramsOpenTwo;
					orderParams.lever_rate = parseInt(orderParams.lever_rate);
				} else if (tabIndex == 1 && this.buyType == 1) {
					//平空
					orderParams = me.paramsCloseTwo;
					delete orderParams['lever_rate'];
				}
				if (tabIndex == 0) {
					orderParams.direction = 'buy';
				} else if (tabIndex == 1) {
					orderParams.direction = 'sell';
				}
				orderParams.symbol = this.symbol;
				if (this.priceType == 1) {
					orderParams.order_price_type = 'opponent';
				} else if (this.priceType == 0) {
					orderParams.order_price_type = 'limit';
				}
				if (this.priceType == 0 && (orderParams.price == 0 || orderParams.price == '')) {
					//this.i18n.please_input_limit_price
					this.$message(this.lanInfo.input_limit_price);
					return;
				}
				if (orderParams.volume == 0 || orderParams.volume == '') {
					this.$message(this.lanInfo.input_number);
					return;
				}

				if (this.buyType == 0) {
					this.$confirm(this.lanInfo.can_order, this.lanInfo.tips, {
							confirmButtonText: this.lanInfo.comfirm,
							cancelButtonText: this.lanInfo.cancel,
							type: 'warning'
						})
						.then(() => {
							me.$fetch('api/contractapplyorder!open.action', orderParams).then(res => {
								if(res.code == 0){
									me.paramsOpen.volume = 0;
									me.paramsOpen.price = '';
									me.paramsOpenTwo.volume = 0;
									me.paramsOpenTwo.price = '';
									this.$message({
										message: this.lanInfo.do_succ,
										type: 'success'
									});
								}
								this.$emit('doFresh');
								me.getOpenview();
							});
						})
						.catch(() => {});
				} else if (this.buyType == 1) {
					this.$confirm(this.lanInfo.can_order, this.lanInfo.tips, {
							confirmButtonText: this.lanInfo.comfirm,
							cancelButtonText: this.lanInfo.cancel,
							type: 'warning'
						})
						.then(() => {
							me.$fetch('api/contractapplyorder!close.action', orderParams).then(res => {
								if(res.code == 0){
									me.paramsClose.volume = 0;
									me.paramsClose.price = '';
									me.paramsCloseTwo.volume = 0;
									me.paramsCloseTwo.price = '';
									this.$message({
										message: this.lanInfo.do_succ,
										type: 'success'
									});
								}
								this.$emit('doFresh');
								me.getCloseview(0);
								me.getCloseview(1);
							});
						})
						.catch(() => {});
				}
			}
		}
	};
</script>

<style>
	.el-slider__runway {
		margin: 5px 0 10px 0;
	}

	.el-slider__stop {
		width: 12px;
		height: 12px;
		top: -3px;
		border: 1px solid #171b2b;
	}

	.slider-green .el-slider__button {
		border-color: #093;
	}

	.slider-green .el-slider__bar {
		background-color: #093;
	}

	.slider-red .el-slider__button {
		border-color: #c30;
	}

	.slider-red .el-slider__bar {
		background-color: #c30;
	}
</style>
