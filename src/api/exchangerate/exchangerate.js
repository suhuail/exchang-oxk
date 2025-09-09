import Axios from '../../util/http'
function getRealtime(data){
    return Axios.post('/api/exchangerate!list.action',data)
}
function userSetRate(data){
    return Axios.post('/api/exchangerateuserconfig!userSetRate.action',data)
}
// api/exchangerateuserconfig!userSetRate.action

export default{
    getRealtime,userSetRate
}