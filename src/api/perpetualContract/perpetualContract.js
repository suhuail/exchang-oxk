import Axios from '../../util/http'
function contractApplyOrder(data){
    return Axios.fetch('/api/contractApplyOrder!openview.action',data)
}
function contractApplyOrderOpen(data){
    return Axios.fetch('/api/contractApplyOrder!open.action',data)
}
function contractApplyOrderOpenList(data){
    return Axios.fetch('/api/contractApplyOrder!list.action',data)
}
///api/contractApplyOrder!cancelAll.action
function cancelAll(){
    return Axios.fetch('/api/contractApplyOrder!cancelAll.action')
}
function cancel(data){
    return Axios.fetch('/api/contractApplyOrder!cancel.action',data)
}
function contractOrderList(data){
    return Axios.fetch('/api/contractOrder!list.action',data)
}
function orderClose(data){
    return Axios.fetch('/api/contractOrder!close.action',data)
}
function orderOpenview(data){
    return Axios.fetch('/api/contractApplyOrder!closeview.action',data)
}
//  /api/withdraw!apply.action
// /api/contractApplyOrder!openview.action
// //api/contractApplyOrder!get.action
export default{
    contractApplyOrder,contractApplyOrderOpen,contractApplyOrderOpenList,cancelAll,cancel,contractOrderList,orderClose,orderOpenview
}