/*
 * @Author: your name
 * @Date: 2022-03-04 22:01:03
 * @LastEditTime: 2022-05-20 23:05:16
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \www-pro\src\api\login\login.js
 */
import Axios from '../../util/http'
//登录
function login(data){
    return Axios.fetch('/api/user!login.action',data)
}
//获取邮箱或手机号的验证码 
function getVeriCode(data){
    return Axios.fetch('/api/idcode!execute.action',data)
}
//手机号或邮箱注册
function resgister(data){
    return  Axios.fetch('/api/localuser!register.action',data)
}
//根据用户名和类型获取它的验证方式，接口会返回邮箱或手机号。之前用于重置密码界面，目前此接口弃用。
function forgotVericode(data){
    return Axios.fetch('api/user!getUserNameVerifTarget.action',data)
}
//通过邮箱或手机号，或谷歌重置密码
function fixResgister(data){
    return Axios.fetch('api/user!resetpsw.action',data)
}
//退出登录
function loginOut(){
    return Axios.fetch('api/user!logout.action')
}
//用账户名注册时，获取接口返回的base64图片
function imageVerifica(){
    return Axios.fetch('api/localuser!getImageCode.action')
}
//账号名注册
function accountRegister(data){
    return Axios.fetch('api/localuser!register_username.action',data)
}

///通过谷歌验证器重置密码
function resetpswByGoogle(data){
    return Axios.fetch('/api/user!resetpswByGoogle.action',data)
}


export default{
    login,getVeriCode,resgister,forgotVericode,fixResgister,loginOut,imageVerifica,accountRegister,resetpswByGoogle
} 