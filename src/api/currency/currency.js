import Axios from '../../util/http'
function currencyDetails(data){
    return Axios.fetch('/api/item!list.action',data)
 }

 function getRealtime(data){
     return Axios.fetch('/api/hobi!getRealtime.action',data)
 }

 //币币交易买入开仓页面参数
 function BuyOpenView(data) {
    return Axios.fetch('/api/exchangeapplyorder!openview.action',data)
 }

  //币币交易卖出开仓页面参数
  function SellOpenView(data) {
    return Axios.fetch('/api/exchangeapplyorder!closeview.action',data)
 }

 //获取可得数量
function getbuySellFee(data) {
   return Axios.fetch('/api/exchangeapplyorder!buy_and_sell_fee.action',data)
}

 //币币买入
 function currencyBuy(data) {
    return Axios.fetch('/api/exchangeapplyorder!open.action',data)
 }

 //币币卖出
 function currencySell(data) {
    return Axios.fetch('/api/exchangeapplyorder!close.action',data)
 }

 //币币交易记录
 function currencyTadeRecord(data) {
   return Axios.fetch('/api/exchangeapplyorder!list.action',data)
 }

 //撤销当前委托单
 function cancelCurrencyOrder(data) {
   return Axios.fetch('/api/exchangeapplyorder!cancel.action',data)
 }
//关于我们
function getAboutUs(data) {
  return Axios.fetch('/api/cms!get.action',data)
}
//获取汇率
function getExchangerateuserconfigInfo(){
   return Axios.fetch('/api/exchangerateuserconfig!get.action')
 }
 //设置汇率
 function userSetRate(data) {
   return Axios.fetch('/api/exchangerateuserconfig!userSetRate.action',data)
 }
 

export default{
    currencyDetails,getRealtime,BuyOpenView,SellOpenView,getbuySellFee,currencyBuy,currencySell,currencyTadeRecord,cancelCurrencyOrder,getAboutUs,getExchangerateuserconfigInfo,userSetRate
}