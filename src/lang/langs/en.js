import enLocale from "element-ui/lib/locale/lang/en";
import login from "./english/login";
import home from "./english/home";
import user from "./english/user";
import hangqing from "./english/hangqing";
import jiaoyi from "./english/jiaoyi";
import menu from "./english/menu";
import discover from "./english/discover";
import account from "./english/account";
import asset from "./english/asset";
import transaction from "./english/transaction";
import help from "./english/help";
import learn from "./english/learn";
import workOrder from "./english/workOrder";
const en = {
  language: "English",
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
  ...enLocale,
};

export default en;
