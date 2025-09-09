/*
 * @Author: your name
 * @Date: 2022-03-03 21:23:53
 * @LastEditTime: 2022-03-26 00:36:48
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \www-pro\src\router.js
 */
import Vue from "vue";
import Router from "vue-router";

//组件模块
// import Index from './components/index.vue'
// import market from './components/market.vue'
// import coinDetail from './components/coinDetail.vue'
Vue.use(Router);

export default new Router({
  //base:'/pc/',
  routes: [
    {
      path: "",
      component: () => import("@/layout/default"),

      children: [
        {
          path: "account",
          component: () => import("@/page/account"),
          children: [
            {
              path: "usercenter",
              name: "usercenter",
              component: () => import("@/page/account/usercenter"),
            }, //首页

            { path: "", redirect: "overview" },
            {
              path: "overview",
              name: "overview",
              component: () => import("@/page/account/overview"),
            }, //总览

            {
              path: "profile",
              name: "profile",
              component: () => import("@/page/account/profile"),
            }, //个人资料

            {
              path: "relatedAccounts",
              name: "relatedAccounts",
              component: () => import("@/page/account/relatedAccounts"),
            }, //关联账号

            {
              path: "securityCenter",
              name: "securityCenter",
              component: () => import("@/page/account/securityCenter"),
            }, //安全中心

            {
              path: "kyc",
              name: "kyc",
              component: () => import("@/page/account/IDAuthentication"),
            }, //身份验证

            {
              path: "preference",
              name: "preference",
              component: () => import("@/page/account/Preference"),
            }, //偏好设置

            {
              path: "subaccount",
              name: "subaccount",
              component: () => import("@/page/account/SubAccount"),
            }, //子账户

            {
              path: "api",
              name: "api",
              component: () => import("@/page/account/APIManagement"),
            }, //API

            {
              path: "thirdparty",
              name: "thirdparty",
              component: () =>
                import("@/page/account/ThirdPartyAuthentication"),
            }, //ThirdParty
          ],
        },
        {
          path: "account/securityCenter/editEmail",
          name: "editEmail",
          component: () => import("@/page/account/securityCenter/editEmail"),
        }, //编辑邮箱
        {
          path: "account/securityCenter/authApp",
          name: "authApp",
          component: () => import("@/page/account/securityCenter/authApp"),
        }, //身份验证设备
        {
          path: "/account/securityCenter/changePassword",
          component: () =>
            import("@/page/account/securityCenter/changePassword"),
          name: "ChangePassword",
        },
        {
          path: "/account/securityCenter/freezeAccount",
          component: () =>
            import("@/page/account/securityCenter/freezeAccount"),
          name: "FreezeAccount",
        },
        {
          path: "/account/securityCenter/antiPhishingManage",
          component: () =>
            import("@/page/account/securityCenter/antiPhishingManage"),
          name: "AntiPhishingManage",
        },
        { path: "", redirect: "/index" },
        {
          path: "/index",
          name: "index",
          component: () => import("@/page/mainPage"),
        }, //首页
        {
          path: "/login",
          name: "login",
          component: () => import("@/page/login"),
        }, //登录
        {
          path: "/register",
          name: "register",
          component: () => import("@/page/login/register"),
        }, //注册
        {
          path: "/restPwd",
          name: "restPwd",
          component: () => import("@/page/login/restPwd"),
        }, //重置密码
        {
          path: "/coinDetail",
          name: "coinDetail",
          component: () => import("@/page/market/coinDetail"),
        }, //币种详情
        {
          path: "/market",
          name: "market",
          component: () => import("@/page/market/market"),
        }, //行情
        {
          path: "/trade/:id",
          name: "trade",
          component: () => import("@/page/trade/index.vue"),
        }, //交易
        {
          path: "/promote",
          name: "promote",
          component: () => import("@/page/promote/index.vue"),
        }, //推广中心
        {
          path: "/discover",
          name: "discover",
          component: () => import("@/page/discover/discover"),
          children: [
            {
              path: "/discover/opportunity",
              name: "opportunity",
              component: () => import("@/page/discover/opportunity"),
            },
            {
              path: "/discover/market",
              name: "discoverMarket",
              component: () => import("@/page/discover/market"),
            },
            {
              path: "/discover/marketAnomaly",
              name: "marketAnomaly",
              component: () => import("@/page/discover/marketAnomaly"),
            },
          ],
        },
        {
          path: "/institution",
          name: "institution",
          component: () => import("@/page/institution/index.vue"),
        },
        {
          path: "/institution/api",
          name: "institutionApi",
          component: () => import("@/page/institution/api.vue"),
        },
        {
          path: "/publicchain",
          name: "publicchain",
          component: () => import("@/page/publicchain/index.vue"),
          children: [
            {
              path: "xlayer",
              name: "xlayer",
              component: () => import("@/page/publicchain/xlayer/index.vue"),
              children: [
                {
                  path: "home",
                  name: "home",
                  component: () =>
                    import("@/page/publicchain/xlayer/home.vue"),
                },
                {
                  path: "ecosystem",
                  name: "ecosystem",
                  component: () =>
                    import("@/page/publicchain/xlayer/ecosystem.vue"),
                },
                {
                  path: "faucet",
                  name: "faucet",
                  component: () =>
                    import("@/page/publicchain/xlayer/faucet/index.vue"),
                },
                {
                  path: "oracle",
                  name: "oracle",
                  component: () =>
                    import("@/page/publicchain/xlayer/oracle.vue"),
                },
                {
                  path: "bridge",
                  name: "bridge",
                  component: () =>
                    import("@/page/publicchain/xlayer/bridge.vue"),
                },
                {
                  path: "oktc",
                  name: "oktc",
                  component: () =>
                    import("@/page/publicchain/xlayer/oktc.vue"),
                }
              ],
            },
            {
              path: "mainnet",
              name: "mainnet",
              component: () => import("@/page/publicchain/mainnet/index.vue"),
              children: [
                {
                  path: "home",
                  name: "home",
                  component: () =>
                    import("@/page/publicchain/mainnet/home.vue"),
                },
                {
                  path: "blockchain/tran",
                  name: "transaction",
                  component: () =>
                    import("@/page/publicchain/mainnet/transaction.vue"),
                },
                {
                  path: "blockchain/l1tran",
                  name: "l1transaction",
                  component: () =>
                    import("@/page/publicchain/mainnet/l1tran.vue"),
                },
                {
                  path: "blockchain/l2tran",
                  name: "l2transaction",
                  component: () =>
                    import("@/page/publicchain/mainnet/l2tran.vue"),
                },
                {
                  path: "blockchain/confirmedtran",
                  name: "confirmedtransaction",
                  component: () =>
                    import("@/page/publicchain/mainnet/confirmedtran.vue"),
                },
                {
                  path: "blockchain/block",
                  name: "block",
                  component: () =>
                    import("@/page/publicchain/mainnet/block.vue"),
                },
                {
                  path: "blockchain/batch",
                  name: "batch",
                  component: () =>
                    import("@/page/publicchain/mainnet/batch.vue"),
                },
                {
                  path: "blockchain/chain",
                  name: "chain",
                  component: () =>
                    import("@/page/publicchain/mainnet/chain.vue"),
                },
                {
                  path: "token/erc20",
                  name: "erc20",
                  component: () =>
                    import("@/page/publicchain/mainnet/erc20.vue"),
                },
                {
                  path: "token/nft",
                  name: "nft",
                  component: () => import("@/page/publicchain/mainnet/nft.vue"),
                },
                {
                  path: "developer/verification",
                  name: "verification",
                  component: () =>
                    import("@/page/publicchain/mainnet/verification.vue"),
                },
                {
                  path: "developer/comparison",
                  name: "comparison",
                  component: () =>
                    import("@/page/publicchain/mainnet/comparison.vue"),
                },
                {
                  path: "developer/contractsearch",
                  name: "contractsearch",
                  component: () =>
                    import("@/page/publicchain/mainnet/contractsearch.vue"),
                },
                {
                  path: "developer/decompile",
                  name: "decompile",
                  component: () =>
                    import("@/page/publicchain/mainnet/decompile.vue"),
                },
                {
                  path: "eco/defi",
                  name: "defi",
                  component: () =>
                    import("@/page/publicchain/mainnet/defi.vue"),
                },
                {
                  path: "eco/project",
                  name: "project",
                  component: () =>
                    import("@/page/publicchain/mainnet/project/index.vue"),
                },
                {
                  path: "more/authorization",
                  name: "authorization",
                  component: () =>
                    import("@/page/publicchain/mainnet/more/authorization.vue"),
                },
                {
                  path: "more/largetransfer",
                  name: "largetransfer",
                  component: () =>
                    import("@/page/publicchain/mainnet/more/largetransfer.vue"),
                },
                {
                  path: "more/gastracker",
                  name: "gastracker",
                  component: () =>
                    import("@/page/publicchain/mainnet/more/gastracker.vue"),
                },
                {
                  path: "statistics",
                  name: "statistics",
                  component: () =>
                    import("@/page/publicchain/mainnet/more/statistics.vue"),
                },
              ],
            },
          ],
        },
        {
          path: "/discover/tradingSquare",
          name: "tradingSquare",
          component: () => import("@/page/discover/tradingSquare/index.vue"),
        },
        {
          path: "/discover/tradingSquare/tradingExpert",
          name: "tradingExpert",
          component: () =>
            import("@/page/discover/tradingSquare/tradingExpert.vue"),
        },
        {
          path: "/discover/tradingSquare/tradingSignal",
          name: "tradingSignal",
          component: () =>
            import("@/page/discover/tradingSquare/tradingSignal.vue"),
        },
        {
          path: "/discover/tradingSquare/contractCopy",
          name: "contractCopy",
          component: () =>
            import("@/page/discover/tradingSquare/contractCopy.vue"),
        },
        {
          path: "/discover/tradingSquare/popularStar",
          name: "popularStar",
          component: () =>
            import("@/page/discover/tradingSquare/popularStar.vue"),
        },
        {
          path: "/discover/tradingSquare/HelpCenter",
          name: "HelpCenter",
          component: () =>
            import("@/page/discover/tradingSquare/HelpCenter.vue"),
        },
        {
          path: "/discover/tradingSquare/my",
          name: "tradingSquareMy",
          component: () => import("@/page/discover/tradingSquare/my.vue"),
        },
        {
          path: "/discover/tradingSquare/personalHomepage",
          name: "personalHomepage",
          component: () =>
            import("@/page/discover/tradingSquare/personalHomepage.vue"),
        },
        {
          path: "/my",
          name: "my",
          redirect: "/my/dashboard",
          component: () => import("@/page/my/index.vue"),
          // component: () => import("@/page/my/tempIndex"),
          children: [
            {
              path: "/my/dashboard",
              name: "dashboard",
              component: () => import("@/page/my/dashboard.vue"),
            }, //我的资产
            {
              path: "/my/security",
              name: "security",
              component: () => import("@/page/my/mysecurity.vue"),
            }, //帐户安全
            {
              path: "/my/payment",
              name: "payment",
              component: () => import("@/page/my/payment.vue"),
            }, //收款方式
            {
              path: "/my/universal",
              name: "universal",
              component: () => import("@/page/my/universal.vue"),
            }, //通用
            {
              path: "/my/helpCenter",
              name: "helpCenter",
              component: () => import("@/page/my/helpCenter.vue"),
            }, //帮助中心

            {
              path: "/my/announcement",
              name: "Announcement",
              component: () => import("@/page/my/announcement.vue"),
            }, //公告中心
          ],
        },
        {
          path: "/wallet",
          name: "walletIndex",
          component: () => import("@/page/wallet/walletIndex"),
          children: [
            {
              path: "/wallet/walletOverview",
              name: "walletOverview",
              component: () => import("@/page/wallet/walletOverview"),
            }, //钱包总览
            {
              path: "/wallet/spot",
              name: "spot",
              component: () => import("@/page/wallet/spot"),
            }, //现货账户
            {
              path: "/wallet/contractAccounts",
              name: "contractAccounts",
              component: () => import("@/page/wallet/contractAccounts"),
            }, //合约账户
            {
              path: "/wallet/financialAccounts",
              name: "financialAccounts",
              component: () => import("@/page/wallet/financialAccounts"),
            }, //理财账户
            {
              path: "/wallet/walletHistory",
              name: "walletHistory",
              component: () => import("@/page/wallet/walletHistory"),
            }, //钱包历史记录
          ],
        },
        {
          path: "/order",
          name: "orderIndex",
          component: () => import("@/page/order/orderIndex"),
          children: [
            {
              path: "/order/contractHistoryOrder",
              name: "contractHistoryOrder",
              component: () => import("@/page/order/contractHistoryOrder"),
            }, //合约历史
            {
              path: "/order/financialHistory",
              name: "financialHistory",
              component: () => import("@/page/order/financialHistory"),
            }, //理财历史
            {
              path: "/order/changeRecord",
              name: "changeRecord",
              component: () => import("@/page/order/changeRecord"),
            }, //账变记录
            {
              path: "/order/exchangeHistory",
              name: "exchangeHistory",
              component: () => import("@/page/order/exchangeHistory"),
            }, //兑换历史
          ],
        },
        {
          path: "/exchange",
          name: "exchange",
          component: () => import("@/page/wallet/exchange"),
        }, //兑换
        {
          path: "/addressma",
          name: "address-management",
          component: () => import("@/page/wallet/address-management"),
        }, //地址管理
        {
          path: "/fundMa",
          name: "fundMa",
          component: () => import("@/page/wealth/financialManage"),
        }, //基金理财
        {
          path: "/fundMakc",
          name: "FundManageKuangChi",
          component: () => import("@/page/wealth/lockMiner"),
        }, //矿池锁仓
        {
          path: "/helpCenter",
          name: "helpCenter",
          component: () => import("@/page/other/helpCenter.vue"),
        }, //帮助中心
        {
          path: "/learn",
          name: "learn",
          component: () => import("@/page/learn"),
        },
        {
          path: "/help/search",
          name: "helpSearch",
          component: () => import("@/page/other/helpSearch.vue"),
        }, //帮助中心搜索
        {
          path: "/helpCenter/:link",
          name: "helpArticleDetail",
          component: () => import("@/page/other/helpArticleDetail.vue"),
        },
        {
          path: "/help/section/*",
          name: "helpSection",
          component: () => import("@/page/other/helpSection.vue"),
        },
        {
          path: "/learn/:link",
          name: "LearnFeaturedArticle",
          component: () => import("@/page/learn/LearnFeaturedArticle.vue"),
        },
        {
          path: "/learn/tag/:tagname",
          name: "LearnTag",
          component: () => import("@/page/learn/tag.vue"),
        },
        {
          path: "/aboutUs",
          name: "aboutUs",
          component: () => import("@/page/other/aboutUs"),
        }, //关于我们
        {
          path: "/serviceTerms",
          name: "serviceTerms",
          component: () => import("@/page/other/serviceTerms"),
        }, //服务协议
        {
          path: "/privacy",
          name: "privacy",
          component: () => import("@/page/other/privacy"),
        }, //隐私声明
        {
          path: "/asset",
          name: "asset",
          component: () => import("@/page/asset"),
        }, //assetManagement

        {
          path: "/recharge",
          name: "recharge",
          component: () => import("@/page/transaction/deposit"),
        },
        {
          path: "/withdraw",
          name: "withdraw",
          component: () => import("@/page/transaction/withdraw"),
        }, //提现
        {
          path: "/address-manage",
          name: "address-manage",
          component: () => import("@/page/transaction/addressbook"),
        }, //Address Book
        {
          path: "/address-manage/add",
          name: "add-address",
          component: () => import("@/page/transaction/addressbook/add.vue"),
        }, //Add Address Book
        {
          path: "/transfer",
          name: "TransferFunds",
          component: () => import("@/page/transaction/transfer"),
        },
        {
          path: "/my/workOrder",
          name: "workOrder",
          component: () => import("@/page/my/workOrder.vue"),
        }, //我的客服工单
        {
          path: "/my/workOrder/:id",
          name: "workOrderDetail",
          component: () => import("@/page/my/workOrderDetail.vue"),
        }, //工单详情
      ],
    },
  ],
});
