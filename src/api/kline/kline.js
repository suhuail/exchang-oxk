import Axios from '../../util/http'
function getKline(data){
    return Axios.fetch('/api/hobi!getKline.action',data)
}
export default{
    getKline
}