import zhLocale from "element-ui/lib/locale/lang/zh-TW";
import login from "./zh_cht/login";
import home from "./zh_cht/home";
import user from "./zh_cht/user";
import hangqing from "./zh_cht/hangqing";
import jiaoyi from "./zh_cht/jiaoyi";
import menu from "./zh_cht/menu";
import help from "./zh_cht/help";
import learn from "./zh_cht/learn";
import workOrder from "./zh_cht/workOrder";
const cn = {
  language: "繁体中文",
  message: {
    login: login,
    home: home,
    user: user,
    hangqing: hangqing,
    jiaoyi: jiaoyi,
    menu: menu,
    help: help,
    learn: learn,
    workOrder: workOrder,
  },
  ...zhLocale,
};

export default cn;
