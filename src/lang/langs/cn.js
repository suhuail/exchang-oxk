import zhLocale from "element-ui/lib/locale/lang/zh-CN";
import login from "./china/login";
import home from "./china/home";
import user from "./china/user";
import hangqing from "./china/hangqing";
import jiaoyi from "./china/jiaoyi";
import menu from "./china/menu";
import discover from "./china/discover";
import account from "./china/account";
import asset from "./china/asset";
import transaction from "./china/transaction";
import help from "./china/help";
import learn from "./china/learn";
import workOrder from "./china/workOrder";
const cn = {
  language: "简体中文",
  message: {
    login: login,
    home: home,
    user: user,
    hangqing: hangqing,
    jiaoyi: jiaoyi,
    menu: menu,
    discover: discover,
    account: account,
    asset: asset,
    transaction: transaction,
    help: help,
    learn: learn,
    workOrder: workOrder,
  },
  ...zhLocale,
};

export default cn;
