export default {
  helpCenter: {
    title: "帮助中心",
    support24h: "24小时客服支持",
    searchPlaceholder: "搜索帮助内容...",
    selfService: "自助服务",
    hotQuestion: "热门问题",
    newUserGuide: "新手必读",
    commonQuestions: "常见问题",
    announcement: "公告",
    docss: "产品文档",
    moreHelp: "还需更多帮助？",
    updatedAt: "更新于",
    seeMore: "查看更多",
    section: {
      breadcrumb: {
        supportCenter: "支持中心",
        faq: "常见问题",
      },
      search: {
        placeholder: "搜索常见问题文章",
      },
      categories: {
        gettingStarted: "新手指南",
        topQuestions: "热门问题",
        pay: {
          title: "支付",
          children: {
            payGeneralInfo: "支付基本信息",
          },
        },
        accountSecurity: {
          title: "账户、安全和验证",
          children: {
            individualVerification: "个人验证",
            accountManagementSecurity: "账户管理和安全",
            institutionalOnboarding: "机构入驻",
          },
        },
        riskFraud: {
          title: "风险和欺诈",
          children: {
            fraudPrevention: "欺诈预防",
            accountWalletSafeguard: "账户和钱包保护措施",
          },
        },
        depositWithdrawal: {
          title: "充值和提现",
          children: {
            cryptoDeposit: "加密货币充值",
            cryptoWithdrawal: "加密货币提现",
            cashDeposit: "现金充值",
          },
        },
        buySell: {
          title: "买卖加密货币",
          children: {
            debitCreditCards: "借记卡和信用卡",
            thirdPartyPayment: "第三方支付渠道",
          },
        },
        trading: {
          title: "交易",
          children: {
            spotTrading: "现货交易",
            tradingGeneralInfo: "交易基本信息",
            convert: "兑换",
            liquidMarketplace: "流动性市场",
          },
        },
        web3Wallet: {
          title: "Web3钱包",
          children: {
            wallet: "钱包",
            discover: "发现",
            defi: "DeFi",
            marketplace: "市场",
            trade: "交易",
          },
        },
        programsPromotions: {
          title: "项目和促销",
          children: {
            referrals: "推荐",
            rewards: "奖励",
          },
        },
        others: {
          title: "其他",
          children: {
            miscellaneous: "杂项",
          },
        },
      },
      pagination: {
        showing: "显示",
        of: "共",
        articles: "篇文章",
      },
      noArticles: "此部分未找到文章。",
    },
    selfServices: [
      {
        title: "下载欧易 App",
        icon: "el-icon-mobile-phone",
        description: "下载官方移动应用，随时随地交易",
        action: "downloadApp"
      },
      {
        title: "充币未到账",
        icon: "el-icon-refresh",
        description: "与智能客服沟通，解决充币未到账问题",
        action: "handleDepositIssue"
      },
      {
        title: "提币未到账",
        icon: "el-icon-refresh",
        description: "与智能客服沟通，解决提币未到账问题",
        action: "handleWithdrawIssue"
      },
      {
        title: "修改身份验证应用",
        icon: "el-icon-setting",
        description: "更改或重置您的身份验证器应用",
        link: "/account/security/authenticator"
      },
      {
        title: "官方渠道验证",
        icon: "el-icon-circle-check",
        description: "使用此页面验证欧易渠道的真实性",
        link: "/support-center/channel-verification"
      },
      {
        title: "营运状况",
        icon: "el-icon-data-analysis",
        description: "实时了解系统维护信息，故障说明及币种充提状态",
        link: "/status"
      },
      {
        title: "修改手机号",
        icon: "el-icon-phone",
        description: "更改您账户绑定的手机号码",
        link: "/account/security/phone"
      },
      {
        title: "修改邮箱地址",
        icon: "el-icon-message",
        description: "更改您账户绑定的邮箱地址",
        link: "/account/security/email"
      },
      {
        title: "修改登录密码",
        icon: "el-icon-key",
        description: "重置或修改您的登录密码",
        link: "/account/security/password"
      },
      {
        title: "冻结账号",
        icon: "el-icon-lock",
        description: "临时冻结您的账户以保护资产安全",
        link: "/account/freeze"
      },
      {
        title: "我的客服工单",
        icon: "el-icon-tickets",
        description: "查看和管理您的客服工单",
        link: "/my/workOrder"
      },
    ],
    hotQuestions: [
      {
        title: "如何在 iPhone 上下载应用？",
        date: "2025-06-04",
        postDate: { title: "发表于", date: "2025-06-03" },
        likes: 1982,
        link: "how-to-download-the-app-on-iphone",
        descriptions:
          "您可以通过两种方式在 iPhone 上下载本平台应用。扫描官网二维码下载，或参考下方图文在 App Store 下载欧易 App：",
        subTopics: [
          {
            title: "1. 官方苹果 App 下载步骤",
            description: [
              {
                items: [
                  { type: "text", content: "<b>1. 进入 App Store</b>" },
                  {
                    type: "image",
                    content:
                      "/images/help/how-to-download-the-app-on-iphone/1.webp",
                  },
                ],
              },
              {
                items: [
                  {
                    type: "text",
                    content: "<b>2. 点击个人头像进入 Apple ID 账户页面</b>",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-to-download-the-app-on-iphone/2.webp",
                  },
                ],
              },
              {
                items: [
                  {
                    type: "text",
                    content: "<b>3. 点击头像，找到国家/地区设置</b>",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-to-download-the-app-on-iphone/3.webp",
                  },
                ],
              },
              {
                items: [
                  { type: "text", content: "<b>4. 选择您的国家/地区</b>" },
                  {
                    type: "image",
                    content:
                      "/images/help/how-to-download-the-app-on-iphone/4.webp",
                  },
                ],
              },
              {
                items: [
                  {
                    type: "text",
                    content:
                      "<b><i>如果您还没有 Apple ID，可按照下方步骤注册（注册需遵守苹果服务条款）。</i></b>",
                  },
                ],
              },
            ],
          },
          {
            title: "2. 注册新的 Apple ID",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content:
                      "<b>1. 访问苹果官网：https://appleid.apple.com/account</b>",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-to-download-the-app-on-iphone/5.webp",
                  },
                ],
              },
              {
                items: [
                  {
                    type: "text",
                    content:
                      "<b>2. 点击个人账户图标，进入 Apple ID 账户页面</b>",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-to-download-the-app-on-iphone/6.webp",
                  },
                ],
              },
              {
                items: [
                  { type: "text", content: "<b>3. 选择您的国家/地区</b>" },
                  {
                    type: "image",
                    content:
                      "/images/help/how-to-download-the-app-on-iphone/7.webp",
                  },
                ],
              },
              {
                items: [
                  {
                    type: "text",
                    content: "<b>4. 填写可接收验证码的邮箱和手机号</b>",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-to-download-the-app-on-iphone/8.webp",
                  },
                ],
              },
              {
                items: [
                  {
                    type: "text",
                    content:
                      "<b>5. 输入邮箱和手机收到的验证码后，即可成功注册 Apple ID</b>",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-to-download-the-app-on-iphone/9.webp",
                  },
                ],
              },
            ],
          },
          {
            title: "3. 在 App Store 搜索并下载 OKX",
            description: [
              {
                items: [
                  { type: "text", content: "<b>1. 打开 App Store</b>" },
                  {
                    type: "image",
                    content:
                      "/images/help/how-to-download-the-app-on-iphone/10.webp",
                  },
                ],
              },
              {
                items: [
                  {
                    type: "text",
                    content: "<b>2. 点击头像进入 Apple ID 账户页面</b>",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-to-download-the-app-on-iphone/11.webp",
                  },
                ],
              },
              {
                items: [
                  {
                    type: "text",
                    content: "<b>3. 进入账户设置，找到“国家/地区”选项</b>",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-to-download-the-app-on-iphone/12.webp",
                  },
                ],
              },
              {
                items: [
                  {
                    type: "text",
                    content: "<b>4. 确认您的国家或地区</b>",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-to-download-the-app-on-iphone/13.webp",
                  },
                ],
              },
              {
                items: [
                  {
                    type: "text",
                    content: "<b>5. 搜索“欧易”并完成下载</b>",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-to-download-the-app-on-iphone/14.webp",
                  },
                ],
              },
              {
                items: [
                  {
                    type: "text",
                    content:
                      "<b>iOS 官方 App 开发者为“OKX MALTA LTD”，其他开发者均为假冒。请务必认准，避免下载假冒应用导致资产损失。</b>",
                  },
                ],
              },
            ],
            tips: [
              {
                title: "<b>温馨提示：</b>",
                description: [
                  {
                    text: "如已创建钱包，请务必在更新或卸载应用前妥善备份。如未妥善备份，钱包丢失后将无法找回资产。",
                  },
                  {
                    text: "如已创建无密钥钱包，请在更新或卸载 App 前确认：① 绑定无密钥钱包的交易所账户可正常登录；② 云备份密码可记住。如忘记云密码，将无法通过云端恢复无密钥钱包，建议妥善保存云备份密码。",
                  },
                ],
              },
            ],
          },
          {
            title: "4. 扫描官网二维码下载安装",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content:
                      "打开官网，点击下载图标，用手机扫描二维码。建议使用谷歌浏览器或手机自带浏览器扫码，微信扫码可能导致网页无法访问。",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-to-download-the-app-on-iphone/15.webp",
                  },
                ],
              },
            ],
            tips: [
              {
                title: "<b>温馨提示：</b>",
                description: [
                  {
                    text: "如在下载过程中遇到问题，可联系我们寻求帮助。",
                  },
                  {
                    text: "如为安卓用户，请查看：安卓 App 下载常见问题（含链接）",
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description:
            "本文仅供参考，不构成（i）投资建议或投资推荐；（ii）购买、出售或持有数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。持有数字资产（包括稳定币和 NFT）风险较高，价格可能大幅波动。请根据自身财务状况谨慎考虑是否适合交易或持有数字资产。如有具体情况，请咨询您的法律/税务/投资专业人士。请您自行了解并遵守当地适用法律法规。",
        },
      },
      {
        title: "如何防范以“OKX”名义发送的钓鱼短信？",
        date: "2025-06-18",
        postDate: { title: "发表于", date: "2025-06-17" },
        likes: 54841,
        link: "how-do-i-stay-safe-from-phishing-sms-using-the-name-okx",
        description: `随着数字诈骗手段不断升级，骗子正以越来越隐蔽的方式针对用户。近期出现了一种新型手法：<b>以“OKX”名义发送的钓鱼短信</b>。这些假短信不仅内容具有误导性，外观上也极具迷惑性，常常与我们真实的短信通知混在同一对话框中。<br /><br />下文将为您详细解析这些骗局的运作方式、为何如此具有欺骗性，以及您可以采取哪些措施来<b>保护自己和您的数字资产</b>。`,
        subTopics: [
          {
            title: "发生了什么？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `近期我们收到用户反馈，<b>收到以“OKX”为发件人名义的诈骗短信</b>。这些钓鱼短信伪装成官方通知，内容紧急，诱导用户快速操作而不加核实，制造紧张和恐慌感。`,
                  },
                ],
              },
            ],
          },
          {
            title: "为什么这些短信如此具有欺骗性？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `由于短信技术限制，发件人名称很容易被伪造。这样，诈骗短信就能<b>与您真实的 OKX 通知并列显示</b>，如登录、提币等提醒，<b>让人难以一眼分辨真伪</b>。这种短信发件人伪造手法使钓鱼攻击更具危险性和迷惑性。`,
                  },
                ],
              },
            ],
          },
          {
            title: "钓鱼短信是如何运作的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `这些骗局的主要目的是<b>诱骗您泄露敏感信息</b>，如账户登录信息、密钥或验证码，或<b>诱导您点击恶意链接</b>，跳转到伪造的钓鱼网站窃取数据。有时短信还会<b>提供虚假的“客服”电话</b>，如您拨打，将接通冒充客服的骗子，对方会引导您进行虚假验证，最终导致钱包被盗。`,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-stay-safe-from-phishing-sms-using-the-name-okx/1.webp",
                  },
                  {
                    type: "text",
                    content: `<i>钓鱼短信示例：这些<b>并非 OKX 官方短信</b>，回复可能导致<b>账户被盗或资产损失</b>。</i>`,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-stay-safe-from-phishing-sms-using-the-name-okx/2.webp",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-stay-safe-from-phishing-sms-using-the-name-okx/3.webp",
                  },
                ],
              },
            ],
          },
          {
            title: "我该如何保护自己？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `保持警惕和信息透明非常重要。以下是一些简单但有效的防骗建议：`,
                  },
                ],
              },
            ],
          },
          {
            title: "建议您这样做：",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                    <li><b>务必通过 OKX App 或官网核实信息</b>，不要仅凭短信判断。</li>
                    <li><b>开启双重验证（2FA）</b>，提升账户安全性。</li>
                    <li><b>定期在 App 内检查登录设备和 IP</b>，发现异常及时处理。</li>
                    <li><b>仅保存并使用 OKX 官网（https://www.okx.com/）</b>，并从正规应用商店下载 App。</li>
                    <li>如有疑问，<b>通过 App 联系 OKX 官方客服</b>获取帮助。</li>
                  </ul>`,
                  },
                ],
              },
            ],
          },
          {
            title: "请勿这样做：",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li>不要点击可疑或陌生短信中的链接。</li>
                      <li>不要拨打短信中的电话，除非已通过官方渠道核实。</li>
                      <li>不要向任何人泄露密码、2FA 验证码或钱包密钥，即使对方自称 OKX 官方。</li>
                      <li>不要从未知或非官方渠道下载 App、插件或钱包。</li>
                    </ul>
                    <br/>
                    随着骗子手法升级，保持警惕和信息透明是最好的防线。即使是有经验的用户也可能因疏忽而中招。
                    <br/><br/>
                    请牢记：
                    <br/><br/>
                    <b>OKX 永远不会要求您通过短信中的电话或链接验证账户。</b>
                    <br/><br/>
                    如有疑问，请暂停操作，通过 OKX App 或官网核实。多一分谨慎，守护您的全部资产。
                    <br/><br/>
                    祝您安全无忧。
                    <br/><br/>
                    您可在此处核查官方渠道真实性，如有疑问，<b>请联系 OKX 官方客服</b>，我们随时为您服务。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何查找我的充值地址和标签/备注？",
        date: "2025-05-07",
        postDate: { title: "发表于", date: "2025-05-06" },
        likes: 4880,
        link: "how-do-i-find-my-deposit-address-and-tag-memo-comment",
        description: `当您从第三方交易所或非托管钱包向本平台充值时，您需要充值地址，有些币种还需填写标签/备注。以下是查找充值地址和标签/备注的方法。`,
        subTopics: [
          {
            title: "在 App 上操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 打开 OKX App，选择<b>充值加密货币</b><br/>
                    2. 选择您要充值的<b>币种</b>，并选择指定的充值网络<br/>
                    3. 如需填写标签/备注，页面会显示<b>充值地址</b>和<b>标签/备注</b><br/>
                    <b>注意：</b>如所选币种需填写标签/备注，需先阅读并确认<b>充值提醒</b>后才能查看充值详情。<br/>
                    4. 可点击<b>复制</b>，复制充值地址和标签/备注，或点击<b>分享</b>发送给亲友`,
                  },
                ],
              },
            ],
          },
          {
            title: "在网页端操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登录 <b>okx.com</b>，进入<b>资产</b>，选择<b>充值</b><br/>
                    2. 选择您要充值的<b>币种</b>，并选择指定的<b>充值网络</b><br/>
                    3. 如需填写标签/备注，页面会显示<b>充值地址</b>和<b>标签/备注</b><br/>
                    <b>注意：</b>如所选币种需填写标签/备注，需先阅读并确认<b>充值提醒</b>后才能查看充值详情。<br/>
                    4. 可点击<b>复制</b>，复制充值地址和标签/备注，或点击<b>分享</b>发送给亲友
                    <br/><br/>
                    <b>注意：</b>
                    <br/><br/>
                    <ul>
                      <li>复制充值地址和标签/备注，粘贴到您选择的平台提币页面，按提示完成充值。</li>
                      <li>确保所选平台的提币网络与本平台充值地址一致。</li>
                      <li>并非所有币种和网络都需要标签/备注。如需填写，请务必填写完整，否则可能导致资产损失；如无需填写，仅填写充值地址即可。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "邀请返佣计划常见问题",
        date: "2025-07-14",
        postDate: { title: "发表于", date: "2025-07-13" },
        likes: 8474,
        link: "referral-program-faq",
        description: `<b>注意：</b>本活动不适用于 OKX 新加坡用户。`,
        subTopics: [
          {
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `专属邀请奖励
                    <br/><br/>
                    邀请好友加入 OKX，即可获得专属奖励。
                    <br/><br/>
                    <ul>
                      <li>每期邀请活动奖励可能不同。例如，我们可能提供最高价值随机奖励，或每个合格邀请固定奖励。登录账户并访问邀请页面可查看您可获得的奖励。</li>
                      <li>随机奖励可能包括等值加密货币、返佣卡、交易赠金或合约券等。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "邀请奖励资格",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `邀请好友通过您的邀请码注册 OKX 账户，完成以下简单任务即可获得奖励：
                    <ul>
                      <li>通过您的专属邀请链接注册。</li>
                      <li>完成身份认证。</li>
                      <li>完成充值任务：好友需在活动期间完成指定金额的交易。</li>
                    </ul>
                    <br/>
                    <b>注意：</b>该邀请功能并非对所有用户开放，具体以页面显示为准。参与者需使用 6.66.0 及以上版本 App 才可参与本活动。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "常见问题",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<h4><b>如何邀请好友？</b></h4>
                    <br/>
                    <b>网页版</b><br/>
                    <ul>
                      <li>登录 <b>okx.com</b>，进入<b>邀请返佣</b>页面（可在<b>更多</b> > <b>邀请返佣</b>中找到）。</li>
                      <li>复制您的邀请码或邀请链接，分享给好友。</li>
                    </ul>
                    <b>App 端</b><br/>
                    <ul>
                      <li>登录<b>OKX App</b>，进入<b>个人中心 > 邀请返佣</b>。</li>
                      <li>复制您的邀请码或邀请链接，分享给好友。</li>
                    </ul>
                    <br/><br/>
                    <b>注意：</b>
                    <ul>
                      <li>您可在邀请记录页面领取返佣奖励。好友奖励需在当前活动期内领取。</li>
                      <li>邀请好友数量不限，但每期最多可领取 3 次返佣奖励。</li>
                      <li>奖励有<b>14 天锁定期</b>，期间不可提取或交易，锁定期结束后自动解锁。</li>
                      <li>好友将自动加入平台新用户奖励计划。</li>
                    </ul>
                    <br/>

                    <h4><b>好友如何完成充值任务？</b></h4>
                    <br/>
                    活动期间，受邀好友需完成以下充值任务：
                    <ul>
                      <li>充值任务：通过链上充值或 P2P 交易完成单笔指定金额（内部转账、红包、奖励、空投等方式不计入）。</li>
                    </ul>
                    <br/>

                    <h4><b>好友已完成任务，为何我未收到奖励？</b></h4>
                    <br/>
                    <ul>
                      <li><b>本期奖励已达上限</b>：请查看邀请记录。如本期已领取 3 次奖励，仍可继续邀请，但无法再获得奖励，未领取奖励不会顺延至下期。奖励上限每期首日 00:00（UTC+8）重置。</li>
                      <li><b>未满足奖励资格</b>：OKX 将严格审核受邀好友资格。如发现好友存在违规行为，OKX 有权取消相关用户参与及获奖资格。详情请参阅<b>条款与细则</b>。</li>
                    </ul>
                    <br/>

                    <h4><b>14 天锁定期后为何无法提取奖励？</b></h4>
                    <br/>
                    奖励受严格风控系统和实时监控，若无异常，锁定期结束后自动解锁，可提取或交易。
                    </br></br>
                    如发现受邀好友存在违规行为，平台有权收回奖励资格。详情请参阅<b>OKX 服务条款</b>。
                    <br/><br/>
                    
                    <h4><b>升级为代理或子代理后还能获得邀请奖励吗？</b></h4>
                    <br/>
                    不能，代理及子代理仅可参与代理计划奖励，无法参与邀请返佣计划。
                    <br/><br/>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "条款与细则",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    <ul>
                      <li>每项奖励可能包含加密货币或返佣卡，奖励需在活动期内通过 OKX App 领取，逾期作废，仅可在 App 内领取。</li>
                      <li>您可在 OKX App 的<b>邀请 > 邀请记录</b>页面查看已获得的返佣奖励，领取后可在<b>邀请 > 邀请记录</b>页面查看奖励。</li>
                      <li>充值相关任务不计入内部转账、红包、奖励、P2P 分享订单等方式。</li>
                      <li>代理用户仅可获得代理计划奖励，邀请好友不再获得返佣奖励。</li>
                      <li>子账户不可参与本活动、领取奖励或作为被邀请人。</li>
                      <li>奖励价值可能波动，实际可提取时价值可能与领取时不同。数字资产（包括稳定币）价格随时波动，可能增值或亏损。</li>
                      <li>如发现有虚假注册、买卖、伪造身份认证等违规行为，OKX 将严格审核并有权取消相关用户参与及获奖资格。</li>
                      <li>因系统或特殊情况导致奖励发放延迟，若好友完成任务 48 小时后仍未收到奖励，请联系客服，我们将积极跟进。</li>
                      <li>OKX 有权根据适用法律或服务条款暂停、冻结、封禁用户账户及资产。</li>
                      <li>如发现任何参与者存在作弊、滥用等不诚信行为，包括但不限于刷号、注册多个账户、冒用他人账户或 KYC 信息、伪造 KYC、使用设备农场等恶意工具、洗钱交易、违反 OKX 或活动规则、违反当地监管规定等，OKX 有权取消其参与及奖励资格。</li>
                      <li>详情请参阅<b>OKX 服务条款</b>。</li>
                    </ul>
                    <b>注意：</b>为遵守当地法规，部分功能可能在您所在地区无法使用。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "新用户奖励计划 - 条款与细则",
        date: "2025-06-18",
        postDate: { title: "发表于", date: "2025-06-17" },
        likes: 97194,
        link: "new-user-bonus-program-terms",
        description: `通过好友邀请或指定活动渠道注册后，您将自动加入<b>新用户奖励</b>计划并有机会获得丰富的新手奖励：
        <br/>
        <ul>
          <li>注册 OKX 账户后，可在<b>活动中心</b>查看需完成的简单任务及可获得的奖励</li>
          <li>在任务有效期内完成指定任务即可获得奖励</li>
          <li>在 OKX 官网或 App 的<b>活动中心</b>领取奖励</li>
        </ul>
        <b>注意：</b>新用户奖励及任务内容会根据注册国家/地区有所不同。
        `,
        subTopics: [
          {
            title: "条款与细则：",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    <ul>
                      <li>每项奖励可能包含加密货币或返佣卡，奖励需在 30 天内通过 OKX App 领取，逾期作废。</li>
                      <li>您可在<b>活动中心 > 任务</b>查看新用户奖励计划获得的奖励，领取后可在<b>奖励中心</b>查看。注册 180 天后将无法再查看新用户奖励计划任务及奖励。</li>
                      <li>充值相关任务不计入内部转账、红包、奖励、P2P 分享订单等方式。</li>
                      <li>子账户不可参与本活动或领取奖励。</li>
                      <li>奖励价值可能波动，实际可提取时价值可能与领取时不同。数字资产（包括稳定币）价格随时波动，可能增值或亏损。</li>
                      <li>如发现有虚假注册、买卖、伪造身份认证等违规行为，OKX 将严格审核并有权取消相关用户参与及获奖资格。</li>
                      <li>因系统或特殊情况导致奖励发放延迟，若完成任务 48 小时后仍未收到奖励，请联系客服，我们将积极跟进。</li>
                      <li>OKX 有权根据适用法律或服务条款暂停、冻结、封禁用户账户及资产。</li>
                      <li>OKX 有权随时终止本计划，并有权随时解释或修改本计划条款，无需另行通知。</li>
                      <li>详情请参阅<b>OKX 服务条款</b>。</li>
                    </ul>
                    <br/>
                    <i>注意：为遵守当地法规，部分功能可能在您所在地区无法使用。</i>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    newUserGuides: [
      {
        title: "新手身份验证指南",
        date: "2025-07-14",
        postDate: { title: "发表于", date: "2025-07-13" },
        likes: 6050,
        link: "a-beginner-s-guide-to-identity-verification",
        subTopics: [
          {
            title: "1. 如何提升我的交易和提币额度？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `完成身份验证（KYC）后，您的充值和提币额度将会提升。`,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 我有多个国籍，应该用哪个国籍进行身份验证？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `建议您选择与自身身份最相关的国籍进行验证，以获得最佳体验。`,
                  },
                ],
              },
            ],
          },
          {
            title: "3. 为什么我无法选择选民卡作为身份证件？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `该类型证件在您所在国家/地区可能暂不支持。如有疑问，请联系客服。`,
                  },
                ],
              },
            ],
          },
          {
            title: "4. 哪些政府颁发的证件可以用于身份验证？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `政府颁发的身份证件是指由政府正式颁发、具有法律效力的身份证明。具体可用证件类型会因国家/地区而异，请确保您提交的证件符合当地要求。`,
                  },
                ],
              },
            ],
          },
          {
            title: "5. 我的证件地址已不再居住，可以验证身份吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `可以，您可以将账户绑定的地址更改为新地址。可能需要额外提供地址证明材料以完成验证。`,
                  },
                ],
              },
            ],
          },
          {
            title: "6. 为什么需要我的居住地址？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `为满足合规要求，我们需要收集您的居住地址以完成身份验证，同时也有助于保障您的账户安全。`,
                  },
                ],
              },
            ],
          },
          {
            title: "7. 未满18岁为什么无法注册？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `根据当地法律法规，您必须年满18岁才能使用我们的服务。`,
                  },
                ],
              },
            ],
          },
          {
            title: "8. 为什么身份验证需要上传自拍照？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `我们需要您的自拍照与证件照片进行比对，以确保账户安全。您的照片会被安全存储，不会与第三方共享。`,
                  },
                ],
              },
            ],
          },
          {
            title: "9. 哪些文件可以用于验证居住地址？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `以下文件可用于地址验证：
                    <ul>
                      <li>驾照（需显示并与所填地址一致）</li>
                      <li>带有现居住地址的政府颁发证件</li>
                      <li>近3个月内的水、电、燃气账单、银行账单、物业管理发票，需显示现居住地址和法定姓名</li>
                      <li>近3个月内由政府、雇主人力资源/财务部门、大学等机构出具的包含完整地址和法定姓名的证明或选民证</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "10. 可以用收到的信件或包裹验证地址吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `不可以。请使用上述支持的文件进行地址验证。`,
                  },
                ],
              },
            ],
          },
          {
            title: "11. 我不确定充值金额，后续可以修改吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `不可以。我们收集您的预计金额仅作参考，实际使用平台时金额可根据需要变化。`,
                  },
                ],
              },
            ],
          },
          {
            title: "12. 如何查看我的身份验证信息？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                    <li><b>App：</b>进入<b>个人中心</b>，找到<b>个人资料</b>并选择<b>身份认证</b>。</li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/a-beginner-s-guide-to-identity-verification/1.webp`,
                  },
                  {
                    type: "text",
                    content: `
                    <ul>
                      <li><b>网页版：</b>进入<b>个人资料</b>，选择<b>认证</b>。</li>
                    </ul>
                    `,
                  },
                  {
                    type: "text",
                    content: `
                    <b>注意：</b>
                    <ul>
                      <li>每个账户仅能绑定一个身份证件。</li>
                      <li>如不确定身份证件绑定了哪个账户，请联系客服并提供您的证件号码。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "OKX新手指南",
        date: "2025-07-14",
        postDate: { title: "发表于", date: "2025-07-13" },
        likes: 304,
        link: "okx-beginner-s-guide",
        description: `
        欢迎来到OKX！
        <br/><br/>
        4步开启您的加密之旅：
        `,
        subTopics: [
          {
            title: "第一步：注册账户",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `您可以通过邮箱、Telegram、Apple、Google账号或手机号注册OKX账户。
                    <br/><br/>
                    了解如何注册OKX账户。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "第二步：完成身份认证（KYC）",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `为遵守监管要求，OKX会对您的身份进行验证。这有助于保障您的账户安全并解锁OKX服务。提交审核通常只需几分钟，审核将在24小时内完成。
                    <br/>
                    如需补充材料，我们会通过邮箱联系您，请按要求回复邮件以协助完成认证。
                    <br/>
                    了解更多身份认证信息，请参考帮助中心相关指南：
                    <ul>
                      <li><b>如何进行个人账户认证？</b></li>
                      <li><b>身份认证需要多长时间？</b></li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "第三步：充值资金",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `新用户专属活动，完成充值和交易任务可获得额外奖励，快来参与吧！
                    <br/><br/>
                    开始前，您需要先向账户充值加密货币。部分地区的加密交易需遵守Travel Rule，可能需要补充信息后才能解锁充值。
                    <br/><br/>
                    <b>注意：</b>请先报名活动再充值，报名前的充值不计入任务。
                    <br/><br/>
                    充值操作指引：
                    <ul>
                      <li><b>如何充值？（App）</b></li>
                      <li><b>如何充值？（网页版）</b></li>
                    </ul>
                    <br/><br/>
                    了解Travel Rule：
                    <ul>
                      <li><b>遇到Travel Rule验证如何解锁充值？</b></li>
                      <li><b>Travel Rule常见问题</b></li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "第四步：开始交易",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `您的所有资产（如USDT）将存放在<b>资金账户</b>。如需交易，请先<b>划转资金</b>至<b>交易账户</b>。
                    <br/><br/>
                    <b>如何划转资金？</b>
                    <br/><br/>
                    1. 进入首页 > <b>资产 > 划转</b>
                    <br/><br/>
                    2. 输入金额 > 选择<b>确认</b>，即可将资产从<b>资金账户</b>划转至<b>交易账户</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/okx-beginner-s-guide/1.gif`,
                  },
                  {
                    type: "text",
                    content: `
                    您可以先体验<b>现货交易</b>，轻松买卖加密货币。
                    <br/><br/>
                    1. 打开<b>OKX App</b>，选择<b>交易 > 现货</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/okx-beginner-s-guide/2.gif`,
                  },
                  {
                    type: "text",
                    content: `
                    2. 选择<b>菜单 > 学习中心</b>，了解现货交易操作
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/okx-beginner-s-guide/3.gif`,
                  },
                  {
                    type: "text",
                    content: `
                    <b>了解更多现货交易知识。</b>
                    <br/><br/>
                    准备好后，点击<b>交易</b>按钮，探索更多交易方式。
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/okx-beginner-s-guide/4.png`,
                  },
                  {
                    type: "text",
                    content: `
                    了解更多交易知识。
                    <br/><br/>
                    如有疑问，欢迎前往<b>帮助中心</b>或联系客服。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何绑定身份验证器应用？",
        date: "2025-07-14",
        postDate: { title: "发表于", date: "2025-07-13" },
        likes: 13764,
        link: "how-do-i-link-an-authenticator-app",
        description: `绑定身份验证器应用可提升账户安全。您可选择任意身份验证器应用，如Google Authenticator或Microsoft Authenticator。
        <br/><br/>
        <b>注意：</b>您可随时关闭或更换身份验证器应用。但为保障资产安全，更换后24小时内无法提币或使用P2P交易。
        `,
        subTopics: [
          {
            title: "在App上操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 打开OKX App，进入<b>主菜单</b>，选择<b>个人资料与设置</b>，点击<b>安全</b>，在<b>认证方式</b>下选择<b>身份验证器应用</b>开始设置
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-link-an-authenticator-app/1.png`,
                  },
                  {
                    type: "text",
                    content: `2. 按提示<b>验证手机号或邮箱</b>
                    <br/>
                    3. 如未安装身份验证器应用（如Google Authenticator或Microsoft Authenticator），请先下载。后续需同时使用OKX App和身份验证器App完成设置
                    <br/>
                    4. <b>复制OKX App中的密钥</b>，打开身份验证器App并<b>粘贴密钥</b>，或直接扫描OKX App显示的二维码
                    <ul>
                      <li><b>提示：</b>不同应用界面和设置可能不同，请以实际操作为准。</li>
                    </ul>
                    5. 添加OKX账户后，<b>返回OKX App</b>并点击<b>继续</b>
                    <br/>
                    6. <b>前往身份验证器App</b>，获取<b>6位验证码</b>，输入至OKX App
                    <br/>
                    7. 完成上述步骤后，身份验证器应用绑定成功
                    <br/>
                    8. （可选）为提升安全性，建议<b>关闭身份验证器App的云同步</b>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "在网页版操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登录<b>okx.com</b>，进入<b>安全中心</b>（<b>头像 > 安全</b>）
                    <br/>
                    2. 在<b>安全中心</b>找到<b>身份验证器应用</b>，点击<b>设置</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-link-an-authenticator-app/2.png`,
                  },
                  {
                    type: "text",
                    content: `3. 打开已安装的身份验证器应用，或如未安装请先下载。打开后点击<b>下一步</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-link-an-authenticator-app/3.png`,
                  },
                  {
                    type: "text",
                    content: `4. 用身份验证器App扫描<b>二维码</b>或手动输入<b>密钥</b>
                    <ul>
                      <li><b>提示：</b>不同应用界面和设置可能不同，请以实际操作为准。</li>
                    </ul>
                    5. 添加OKX账户后，在网页点击下一步
                    <br/>
                    6. 在身份验证器App获取6位验证码，输入至网页
                    <br/>
                    7. 完成上述步骤后，身份验证器应用绑定成功
                    <br/>
                    8. （可选）为提升安全性，建议<b>关闭身份验证器App的云同步</b>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何充值？（App）",
        date: "2025-07-14",
        postDate: { title: "发表于", date: "2025-07-13" },
        likes: 1408,
        link: "how-do-i-make-a-deposit-app",
        subTopics: [
          {
            title: "App操作指引",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 充值有两种方式：
                    <ul>
                      <li>打开<b>OKX App</b>，选择<b>充值</b></li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/1.webp`,
                  },
                  {
                    type: "text",
                    content: `<ul>
                        <li>打开<b>OKX App</b>，进入<b>资产</b>，选择<b>充值</b></li>
                      </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/2.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 选择您要充值的<b>币种</b>，再选择<b>充值网络</b>
                    <br/>
                    3. 充值信息会自动生成
                    <br/>
                    4. 在<b>充值到账</b>栏选择您的OKX账户以接收资产
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/3.webp`,
                  },
                  {
                    type: "text",
                    content: `5. 可选择<b>复制</b>充值地址到提币平台，或用提币平台扫描<b>二维码</b>进行充值
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/4.webp`,
                  },
                  {
                    type: "text",
                    content: `6. 可选择<b>分享充值信息</b>给亲友
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/5.webp`,
                  },
                  {
                    type: "text",
                    content: `<b>注意：</b>
                    <ul>
                      <li>请确保OKX和提币平台选择的币种及网络一致，否则资产将丢失。</li>
                      <li>在<b>充值</b>页面可查看最小充值额、所需确认数、合约地址等信息。</li>
                      <li>充值金额低于最小额度将无法到账。</li>
                      <li>部分币种（如XRP）需填写标签/备注，否则资产将丢失。点击了解带标签/备注的充值方法。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何提币？（App）",
        date: "2025-07-14",
        postDate: { title: "发表于", date: "2025-07-13" },
        likes: 122217,
        link: "how-do-i-make-a-withdrawal-app",
        description: `平台支持两种提币方式：
        <ul>
          <li><b>链上提币</b>：通过区块链网络转账至钱包或其他平台。</li>
          <li><b>站内转账</b>：零手续费极速转账至OKX用户。</li>
        </ul>
        `,
        subTopics: [
          {
            title: "快速开始",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `打开<b>OKX App</b>，进入<b>资产</b>，选择<b>提币</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/1.webp`,
                  },
                ],
              },
            ],
          },
          {
            title: "链上提币",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 选择<b>提币到区块链</b>，选择要提币的<b>币种</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/2.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 在<b>选择收款方</b>选择<b>交易所或钱包</b>，再选择<b>网络</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/3.webp`,
                  },
                  {
                    type: "text",
                    content: `3. 填写<b>提币信息</b>并点击<b>提交</b>
                    <ul>
                      <li>填写<b>地址</b><br/><b>注意：</b>可开启白名单保护资产安全。</li>
                      <li>填写<b>提币金额</b><br/><b>注意：</b>金额需大于最小额度且不超过认证等级上限。</li>
                      <li>在<b>选择账户</b>选择<b>提币账户</b><br/><b>注意：</b>可选资金账户或交易账户，若资金账户余额不足，剩余部分将自动从交易账户扣除。</li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/4.webp`,
                  },
                  {
                    type: "text",
                    content: `<ul>
                      <li><b>网络手续费</b><br/><b>注意：</b>手续费由区块链决定，不同网络费用不同。</li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/5.webp`,
                  },
                  {
                    type: "text",
                    content: `4. 完成二次验证（2FA）后点击<b>确认</b>，提币申请提交
                    <br/><br/>
                    <b>注意：</b>部分币种（如XRP）需填写标签，否则资产将丢失。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "站内转账",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 选择<b>提币到区块链</b>，选择要提币的<b>币种</b>
                    <br/>
                    2. 在<b>选择收款方</b>选择<b>OKX用户</b>，再选择<b>网络</b>
                    <br/>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/6.webp`,
                  },
                  {
                    type: "text",
                    content: `3. 填写<b>提币信息</b>并点击<b>提交</b>
                    <ul>
                      <li><b>选择收款人</b>并填写收款信息<b>（手机号/邮箱/子账户/UID）</b><br/>
                      <b>注意：</b>收款人需完成实名认证，了解如何认证</li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/7.webp`,
                  },
                  {
                    type: "text",
                    content: `<ul>
                      <li>填写<b>提币金额</b></li>
                      <br/><b>注意：</b>金额需大于最小额度且不超过认证等级上限。
                      <li>在<b>选择账户</b>选择<b>提币账户</b><br/><b>注意：</b>可选资金账户或交易账户，若资金账户余额不足，剩余部分将自动从交易账户扣除。</li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/8.webp`,
                  },
                  {
                    type: "text",
                    content: `4. 完成二次验证（2FA）后点击<b>确认</b>，提币申请提交
                    <br/><br/>
                    <b>注意：</b>如操作有误，可在1分钟内取消申请且不收取手续费。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    payGeneralInfo: [
      {
        title: "Pay 账户常见问题",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 278,
        link: "pay-account-faq",
        subTopics: [
          {
            title: "什么是 Pay 账户？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                    <li>Pay 账户是一款集成的 Web3 智能钱包，无需密码即可访问，支持在多个以太坊兼容网络上快速便捷地收发加密货币。为提升安全性，还配备了找回功能，确保您不会因遗失密钥而无法访问资产。</li>
                    <li>Pay 账户结合了顶级安全性、跨链兼容性以及如 X Layer 免手续费等便捷功能，让您更轻松地管理加密资产。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "开通 Pay 账户需要有 OKX 交易所账户吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `是的，您需要拥有 OKX 交易所账户并完成身份认证，才能创建 Pay 账户。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "Pay 账户可以做什么？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                    <li>通过 Pay 向您的联系人（朋友和家人）支付 USDC 或 USDT。</li>
                    <li>接收转入您智能钱包的 USDC 或 USDT，并用于支付他人。</li>
                    <li>轻松在 Pay 余额与交易所余额之间转账 USDC 或 USDT。</li>
                    <li>通过 X Layer、以太坊、TRON 及其他网络链上收发 USDC 或 USDT。<br/>
                    <b>注意：</b>链上转账需支付网络原生币的手续费。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何找回我的 Pay 账户？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                    <li>您可以通过 iCloud（iOS）或 Google 密码管理器（Android）进行云备份，同步您的密钥。</li>
                    <li>如无法使用云备份，可联系客户支持团队协助找回您的密钥（Pay 账户）。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何设置我的 Pay 账户？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `设置 Pay 账户非常简单。Pay 内有快速引导流程，您只需在设备上生成密钥即可完成设置，安全又快捷。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "Pay 常见问题",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 278,
        link: "pay-faq",
        subTopics: [
          {
            title: "1. 什么是 Pay？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `Pay 是一款无缝支付解决方案，让您可以在 X Layer 网络上即时收发 USDC 和 USDT，且无需额外手续费。它采用多签名智能钱包，保障资产安全。除了金融交易，Pay 还集成了社交功能，如内置消息沟通和加密货币红包，让数字支付更有趣、更易用。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 我可以使用 Pay 吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `是否可以使用 Pay 取决于您的所在地区。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "3. 如何激活 Pay？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `激活 Pay 非常简单，具体步骤取决于您是否已完成身份认证。<br/><br/>
                    如果尚未完成身份认证：<br/><br/>
                    在 Pay 首页选择 <b>去认证</b> 开始认证。完成后返回首页，点击 <b>立即开通</b>，生成密钥并激活 Pay。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "4. 如何在 Pay 上付款？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `以下是在 OKX App 上付款的简单指南：
                    <br/><br/>
                    1. 在 OKX App 顶部切换到 <b>Pay</b> 模式<br/>
                    2. 在主菜单选择 <b>Pay</b><br/>
                    3. 输入您要支付的金额<br/>
                    4. 通过姓名、手机号或邮箱选择收款人<br/>
                    5. 核对交易信息后点击 <b>支付</b><br/>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "5. 如何将资金转到交易所、链上转账或支付钱包？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 在 OKX App 顶部切换到 <b>Pay</b> 模式<br/>
                    2. 在主菜单点击 <b>Pay</b><br/>
                    3. 再次点击 <b>Pay</b>，进入交易选项
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/pay-faq/1.gif`,
                  },
                ],
              },
            ],
          },
          {
            title: "6. 如何在 Pay 上收款？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 当有人向您发送 <b>USDC 或 USDT</b> 时，OKX App 会立即推送通知，告知您资金已到账。
                    <ul>
                      <li>如果对方通过短信或邮箱分享<b>收款链接</b>，点击后会跳转到我们的<b>App 下载页</b>（如未安装），即可领取资金。<br/>
                      <b>注意：</b>在领取或使用资金前，您<b>必须完成身份认证</b>，以满足合规要求并保障资产安全。<br/>
                      未完成认证将无法接收或管理转入资产。</li>
                    </ul>
                    2. 打开 OKX App 查看金额和发送人信息。
                    <ul>
                      <li>如已开通 Pay 账户，资金会自动进入 Pay 余额。</li>
                      <li>如是 OKX 老用户但未开通 Pay，需先完成 Pay 开通流程，资金才会自动到账。</li>
                      <li>如非 OKX 用户，需先注册 OKX 账户并开通 Pay，资金才会自动到账。</li>
                    </ul>
                    3. 收到款项后，您可以：
                    <ul>
                      <li>转账给他人</li>
                      <li>转入交易所账户并兑换为本地货币</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "7. 可以向没有 OKX 账户的人付款吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `可以，您只需输入对方手机号或邮箱。如果已导入联系人，也可直接搜索对方姓名、手机号或邮箱。若对方没有 OKX 账户，需注册后才能收款。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "8. 使用 Pay 是否必须有 OKX 账户？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `是的，您需要注册 OKX 账户并完成身份认证及 Pay 账户开通，才能通过 Pay 收付款。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "9. Pay 里的“兑换”是什么？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `Pay 目前仅支持在 X Layer 网络上收发稳定币。兑换功能可将您在其他网络收到的加密货币兑换并转入 X Layer，以便在 Pay 中使用。<br/><br/>
                    目前支持从以太坊、TRON、Arbitrum、Base、Avalanche 和 Optimism 兑换资产到 Pay。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "10. 付款发错人了怎么办？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如对方未领取，48 小时后资金会自动退回。如已领取，无法撤回。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "11. Pay 可以在网页端使用吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `目前仅支持在 OKX App 内使用 Pay。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "12. 如何查看可用余额？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `进入 Pay 流程后，USDT 和 USDC 的可用余额会显示在支付金额下方。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "13. 我付款给别人但对方未领取，会怎样？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如收款人未开通 Pay 账户，将有 48 小时时间开通并领取，逾期未领取资金将退回。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "14. 哪里可以查看我的支付记录？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `您可在 Pay 首页的 <b>最近活动</b> 查看支付记录，点击某条记录可查看详情，也可点击 <b>查看全部</b> 获取完整列表。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何为 Pay 余额充值？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 278,
        link: "how-to-add-funds-into-my-pay-balance",
        description:
          "Pay 支持从交易所账户充值，是用户将资产从交易所账户转入 Pay 余额的便捷方式。需先开通 Pay，才能使用从交易所账户充值功能。",
        subTopics: [
          {
            title: "如何充值？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `Pay 模式下有多个充值入口。每个入口都可选择通过交易所账户充值或链上收款，以下为通过交易所账户充值的方式：
                    <br/><br/>
                    充值有四个入口：
                    <ul>
                      <li>首页选择 <b>Pay</b> > 输入支付金额 > 若金额超出可用余额 > 选择 <b>充值</b></li>
                      <li>首页选择 <b>查看余额明细</b> > 选择 <b>充值</b></li>
                      <li>进入 <b>余额明细</b> 页面 > 选择某个币种 > 选择 <b>充值</b></li>
                      <li>进入 <b>奖励</b> 标签页 > 选择 <b>充值</b></li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何使用交易所账户充值？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 选择 <b>充值 > 交易所</b> 后，选择 <b>USDC 或 USDT</b>，输入要充值的金额，点击 <b>下一步</b><br/>
                    2. 在预览页确认信息后点击 <b>充值</b><br/>
                    <b>注意：</b>如充值金额超出每日限额，可能需进行二次验证以保障安全。<br/>
                    3. 页面会显示已收到您的请求并正在处理<br/><br/>
                    <b>注意：</b>如交易所资金账户余额不足，可在转账页将资金从交易账户转入资金账户。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "支持哪些链？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `目前仅支持 X Layer。如需从 TRON、ETH 或其他链充值，建议使用链上收款功能。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "常见问题",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<h4><b>1. 为什么无法进入“从交易所账户充值”？</b></h4>
                    <br>
                    只有当您的交易所账户有足够的 USDC/USDT 可转入 Pay 余额时，才能进入充值流程。如余额不足，将自动跳转至链上收款。
                    <br/><br/>
                    <h4><b>2. 交易所账户余额充足但充值页面未显示？</b></h4>
                    <br>
                    <ul>
                      <li>请检查资金是否在资金账户。页面仅显示资金账户余额，若资金在交易账户则不会显示。</li>
                      <li>充值流程会将交易所资产链上转入 Pay 余额，因此仅显示可提取的 USDC 或 USDT 余额。如果资金账户余额高于显示值，可能部分资产不可提取（如被锁定或保护）。</li>
                    </ul>
                    <br/>
                    <h4><b>3. 充值到 Pay 余额一般多久到账？</b></h4>
                    <br>
                    通常几秒内到账，到账后会有邮件和推送通知。
                    <br/><br/>
                    <h4><b>4. 提交后可以取消充值吗？</b></h4>
                    <br>
                    不支持取消。若需将余额转回交易所，可在 Pay 余额转账至交易所账户。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何在 Pay 聊天中转账？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 278,
        link: "how-to-send-payments-in-im-on-pay",
        description:
          "Pay 支持通过 X Layer 网络向好友快速、安全、<b>零手续费</b>转账。配合即时通讯（IM）功能，支付更便捷。<br/><br/>群聊中可通过红包功能发币。",
        subTopics: [
          {
            title: "步骤 1：与好友发起聊天",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    <ul>
                      <li>在 Pay 内打开 <b>聊天</b> 页面</li>
                      <li>点击右上角 <b>加号（+）</b></li>
                      <li>选择 <b>新聊天</b></li>
                      <li>选择好友发起聊天——可通过手机号添加，或同步手机通讯录查看谁已在 OKX</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "步骤 2：通过 Pay 转账",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `聊天建立后，转账操作如下：<br/>
                    <ul>
                      <li>在聊天页面右下角点击 <b>加号（+）</b></li>
                      <li>选择 <b>Pay</b></li>
                      <li>设置支付金额和币种</li>
                      <li>点击 <b>支付</b> 完成转账</li>
                    </ul>
                    好友需在有效期内领取，否则资金将退回您账户。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何在 Pay 聊天中发红包？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 278,
        link: "how-to-send-crypto-gifts-in-im-on-pay",
        description:
          "Pay 的即时通讯（IM）功能支持在群聊中向好友发放加密货币红包，快速、安全，全部在平台内完成。",
        subTopics: [
          {
            title: "步骤 1：创建群聊",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `红包仅支持在群聊中发放，需先创建群聊，操作如下：
                    <ul>
                      <li>在 Pay 内打开 <b>聊天</b> 页面</li>
                      <li>点击右上角 <b>加号（+）</b></li>
                      <li>选择 <b>新聊天</b>，再点击 <b>新建群聊</b></li>
                      <li>添加至少 <b>两位好友</b> 创建群聊</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "步骤 2：在群聊中发红包",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `群聊创建后即可发红包：<br/>
                    <ul>
                      <li>在群聊页面右下角点击 <b>加号（+）</b></li>
                      <li>选择 <b>红包</b></li>
                      <li>设置红包详情：</li>
                      <ul>
                        <li>选择红包个数</li>
                        <li>设置总金额</li>
                        <li>选择平均分配或随机分配</li>
                      </ul>
                      <li>（可选）添加自定义祝福语</li>
                      <li>点击 <b>发送</b>，红包即发到群聊</li>
                    </ul>
                    好友需在有效期内 <b>领取</b> 红包，且红包未被领完前可领取！
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    individualVerification: [
      {
        title: "如何完成应用中显示的必需任务？",
        date: "2025-07-14",
        postDate: { title: "发表于", date: "2025-07-13" },
        likes: 278,
        link: "how-do-i-complete-the-required-tasks-shown-in-the-app",
        description:
          "为保护您的账户安全并遵守相关法规，我们可能会不定期向您发送<b>信息补充请求（RFI）</b>。这意味着您可能需要在应用内完成一些任务，例如提交额外信息或文件。",
        subTopics: [
          {
            title: "开始操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<h4><b>步骤 1：留意通知</b></h4><br/>
                    如果需要您操作，应用顶部会出现提示横幅。点击该横幅继续操作。
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-complete-the-required-tasks-shown-in-the-app/1.webp",
                  },
                  {
                    type: "text",
                    content: `<b>注意：</b>请务必核实发件人身份，并确认您的<b>防钓鱼码</b>，以防诈骗。请仅通过<b>官方应用</b>完成相关任务。
                    <br/><br/><br/>
                    <h4><b>步骤 2：选择待办任务</b></h4><br/>
                    点击横幅后，您将进入安全任务中心页面，查看需要完成的操作。
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-complete-the-required-tasks-shown-in-the-app/2.webp",
                  },
                  {
                    type: "text",
                    content: `<h4><b>步骤 3：按照指引完成</b></h4><br/>
                    <ul>
                      <li>随后，您可能需要根据要求填写具体信息或上传相关文件。</li>
                      <li>如有需要，您可以上传多份文件，但需保证清晰可读且不超出大小限制。</li>
                      <li>如有额外备注栏，您可补充有助于审核的说明。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "提交后",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li>完成所有信息填写和文件上传后，我们的团队会审核您的提交内容。</li>
                    </ul>
                    如有其他疑问或上传文件遇到问题，欢迎通过<b>帮助中心</b>的智能客服联系我们。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "新手身份验证指南",
        date: "2025-07-14",
        postDate: { title: "发表于", date: "2025-07-13" },
        likes: 6105,
        link: "a-beginners-guide-to-identity-verification",
        subTopics: [
          {
            title: "1. 如何提升我的交易和提现额度？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `完成身份验证并满足 KYC（了解您的客户）要求后，您可以提升您的充值和提现额度。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 我有多个国籍，应该用哪个国籍进行身份验证？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `建议您选择与自身身份最相关的国籍进行验证，以获得最佳体验。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "3. 为什么我无法选择选民卡作为身份证明？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `在您的国家/地区，选民卡可能不被支持作为身份验证文件。如有疑问或认为应被支持，请联系客服。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "4. 哪些政府颁发的证件可以作为有效身份证明？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `政府颁发的身份证件是指由政府正式签发、具有法律效力的身份证明。具体类型因国家/地区而异，请确保您提交的证件符合当地要求。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "5. 我的证件地址已不再居住，能否通过身份验证？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `可以，您可以将账户关联地址更改为新地址。可能需要额外提供地址证明文件以验证新地址。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "6. 为什么需要我的居住地址？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `为满足合规要求并保障账户安全，我们需要收集您的居住地址信息。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "7. 未满 18 岁为何无法注册？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `根据当地法律法规，您必须年满 18 岁才能使用我们的服务。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "8. 为什么身份验证需要上传自拍照？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `我们需要您的自拍照与证件照片进行比对，以确保是您本人操作。您的照片会被安全存储，绝不会与第三方共享。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "9. 哪些文件可以作为账户身份验证的地址证明？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `以下文件可用于地址验证：
                    <ul>
                      <li>驾照（需显示地址且与您提供的地址一致）</li>
                      <li>带有现居地址的政府颁发证件</li>
                      <li>近 3 个月内出具的水、电、燃气账单、银行对账单、物业管理发票，需清晰显示您的现居地址和法定姓名</li>
                      <li>由州/地方政府、雇主人力资源或财务部门、大学/学院在近 3 个月内出具的包含完整地址和法定姓名的证明或选民证</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "10. 可以用寄给我的信件或包裹作为地址验证吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `不可以。请使用上述支持的文件进行地址验证。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "11. 我不确定充值金额，后续可以修改吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `不可以。我们收集您的预计金额仅作参考，理解您后续的使用情况可能会发生变化。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "12. 如何查看我的身份验证信息？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li><b>App：</b>进入<b>用户中心</b>，找到<b>个人资料</b>并选择<b>身份验证</b></li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/a-beginners-guide-to-identity-verification/1.webp",
                  },
                  {
                    type: "text",
                    content: `
                    <ul>
                      <li><b>网页版：</b>进入<b>个人资料</b>并选择<b>验证</b></li>
                    </ul>
                    <b>注意：</b>
                    <ul>
                      <li>每个账户仅能绑定一个身份证件。</li>
                      <li>如不确定哪个账户已绑定您的证件号，请联系客服并提供您的证件号码。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何提交地址证明（POA）？",
        date: "2025-07-14",
        postDate: { title: "发表于", date: "2025-07-13" },
        likes: 6105,
        link: "how-do-i-submit-my-proof-of-address-poa",
        description:
          "请前往<b>个人资料</b>并选择<b>验证</b>，完成 KYC（了解您的客户）身份验证。",
        subTopics: [
          {
            title: "支持哪些地址证明？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li>有效的银行对账单</li>
                      <li>税务表格、税单或报税单</li>
                      <li>包含居住地址的工资单</li>
                      <li>有效的租赁合同（剩余租期不少于 2 个月）</li>
                      <li>有效的水、电、燃气、有线电视或宽带账单、固定电话账单（不接受手机账单）</li>
                    </ul>
                    <b>注意：</b>
                    <ul>
                      <li>地址证明必须为您的居住地址</li>
                      <li>地址证明上的全名需与您的法定姓名一致</li>
                      <li>地址证明需在近 3 个月内开具</li>
                      <li>地址证明需为原件清晰照片或 PDF 文件</li>
                      <li>地址证明需与您身份验证时填写的居住信息一致</li>
                      <li>不同地区可接受的地址证明类型可能有所不同</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "身份验证证件及自拍照指南",
        date: "2025-07-14",
        postDate: { title: "发表于", date: "2025-07-13" },
        likes: 6105,
        link: "guide-to-id-and-selfie-photos-for-identity-verification",
        description:
          "在身份验证过程中，不确定如何选择合适的证件或自拍照？请参考以下指引。",
        subTopics: [
          {
            title: "哪些证件可以作为有效身份证明？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `根据不同地区的 KYC（了解您的客户）要求，您可以使用护照、身份证、驾照或其他政府颁发的证件。证件需满足以下要求：
                    <ul>
                      <li>所有信息（包括照片）清晰可见</li>
                      <li>在有效期内</li>
                      <li>包含出生日期</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何正确拍摄证件照片？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `证件照片需为彩色原件拍摄，不可为截图、翻拍或复印件。照片需完整显示证件四角。
                    <br/><br/>
                    通常需要上传证件正反面照片，具体如下图示例。
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/guide-to-id-and-selfie-photos-for-identity-verification/1.webp",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/guide-to-id-and-selfie-photos-for-identity-verification/2.webp",
                  },
                ],
              },
            ],
          },
          {
            title: "证件没有反面怎么办？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `部分证件如护照没有反面，验证时只需上传正面或信息页照片即可。如下图所示：
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/guide-to-id-and-selfie-photos-for-identity-verification/3.webp",
                  },
                ],
              },
            ],
          },
          {
            title: "如何正确拍摄手持证件自拍照？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如需上传手持证件自拍照，请注意以下事项：
                    <ul>
                      <li>所持证件需与前述上传证件一致</li>
                      <li>证件正面需朝向镜头</li>
                      <li>在光线充足环境下拍摄</li>
                      <li>证件信息清晰可见</li>
                      <li>面部无遮挡（如口罩、帽子、眼镜等）</li>
                      <li>证件不得遮挡面部或被手指遮挡</li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/guide-to-id-and-selfie-photos-for-identity-verification/4.webp",
                  },
                  {
                    type: "text",
                    content: `收集的信息仅用于完成身份验证。如有疑问，请联系客服。`,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    accountManagementSecurity: [
      {
        title: "如何查找我的用户ID（UID）？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 278,
        link: "how-do-i-find-my-user-id-uid",
        description:
          "OKX 的用户ID（UID）是分配给每个账户的唯一标识符。可以将其视为您账户的“指纹”——专属于您本人，并且在平台的各项操作中至关重要。您的用户ID有助于我们快速、准确地识别您的账户，是客服咨询、安全验证、推广活动及部分交易的重要参考。<br/><br/>无论您需要找回账户信息、参与推荐活动，还是与客服团队沟通解决问题，用户ID都能确保沟通顺畅高效。请妥善保存您的用户ID，这将简化许多流程，让您更便捷地获得帮助和使用平台功能。",
        subTopics: [
          {
            title: "在App上操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 点击页面角落的<b>菜单</b>，进入App的用户中心
                    `,
                  },
                  {
                    type: "image",
                    content: "/images/help/how-do-i-find-my-user-id-uid/1.webp",
                  },
                  {
                    type: "text",
                    content: `2. 在顶部选择<b>个人资料与设置</b>
                    `,
                  },
                  {
                    type: "image",
                    content: "/images/help/how-do-i-find-my-user-id-uid/2.webp",
                  },
                  {
                    type: "text",
                    content: `3. 在用户中心页面的<b>个人资料</b>区域即可看到UID信息，并可点击<b>复制</b>按钮复制UID
                    `,
                  },
                  {
                    type: "image",
                    content: "/images/help/how-do-i-find-my-user-id-uid/3.webp",
                  },
                ],
              },
            ],
          },
          {
            title: "在网页端操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登录您的账户，将鼠标悬停在下拉菜单中的个人资料选项上
                    <br/>
                    2. 当鼠标悬停在个人资料选项时，下拉菜单会保持展开状态，您可以查看用户ID信息
                    `,
                  },
                  {
                    type: "image",
                    content: "/images/help/how-do-i-find-my-user-id-uid/4.webp",
                  },
                  {
                    type: "text",
                    content: `3. 如需复制用户ID号码，请点击<b>个人资料</b>。在<b>个人资料 > 个人信息</b>下方可看到您的用户ID，旁边有复制按钮
                    `,
                  },
                  {
                    type: "image",
                    content: "/images/help/how-do-i-find-my-user-id-uid/5.webp",
                  },
                  {
                    type: "text",
                    content: `如需联系客服处理问题，您需要提供用户ID。了解更多账户信息，请访问我们的<b>OKX常见问题</b>页面。`,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何注册OKX账户？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 278,
        link: "how-do-i-register-an-account-on-okx",
        description:
          "在我们平台注册账户只需几分钟，即可畅享全球领先的加密货币交易工具。请参考下方步骤，了解如何开始使用。",
        subTopics: [
          {
            title: "开始注册",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 访问OKX官网，点击<b>注册</b><br/>
                      2. 在<b>国家/地区</b>栏选择您的居住地，阅读并同意服务条款，点击<b>下一步</b><br/>
                      3. 在<b>邮箱地址</b>栏输入您的邮箱，点击<b>注册</b>
                      <br/>
                      <b>提示：</b>如有推荐码可填写。<br/>
                      4. 系统会向您的邮箱发送6位数验证码，您有10分钟时间在<b>输入邮箱验证码</b>栏输入验证码，完成后点击<b>下一步</b>继续。
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-register-an-account-on-okx/1.webp",
                  },
                  {
                    type: "text",
                    content: `5. 在手机号栏输入您的手机号码，点击立即验证
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-register-an-account-on-okx/2.webp",
                  },
                  {
                    type: "text",
                    content: `6. 系统会向您的手机发送6位数验证码，您有10分钟时间在<b>输入手机验证码</b>栏输入验证码，完成后点击<b>下一步</b>继续<br/>
                    7. 在<b>密码</b>栏设置您的账户密码，确保密码复杂且妥善保管。完成后点击<b>下一步</b><br/>
                    <b>提示：</b>
                    <ul>
                      <li>密码建议包含数字、字母、符号及大小写组合。</li>
                      <li>请务必遵循<b>最佳加密安全实践</b>。</li>
                      <li>切勿向任何人泄露密码，包括自称为OKX工作人员的人。</li>
                    </ul>
                    8. 若要开启交易之旅，可进行账户实名认证。<br/>
                    9. 完成认证后，即可进入账户后台。您可以<b>充值</b>开始体验；如已有加密货币，可从其他平台或钱包转入账户
                    <ul>
                      <li>将鼠标悬停在导航栏的<b>交易</b>菜单，选择您感兴趣的交易类型。开始交易前，系统会询问您的交易经验。</li>
                      <li>无论您是初学者还是有经验的交易者，我们的模拟模式都允许您用测试资产进行交易。将鼠标悬停在交易菜单，选择<b>模拟交易</b>即可进入<b>模拟交易环境</b>。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "什么是子账户？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 278,
        link: "what-is-sub-account",
        description:
          "子账户是与您的OKX主账户关联的二级账户。您可以创建多个子账户以分散交易策略和降低风险。标准子账户可用于现货、杠杆、合约交易及充值，但不支持提现。",
        subTopics: [
          {
            title: "如何创建子账户？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 打开<b>OKX官网</b>并登录账户，进入<b>个人资料</b>，选择<b>子账户</b><br/>
                      2. 点击<b>创建子账户</b>，填写<b>登录名</b>并选择<b>账户类型</b><br/>
                      <ul>
                        <li>标准子账户：可通过充值和划转资金至子账户，分隔资金以执行不同交易策略，但不支持提现。</li>
                        <li>托管交易子账户：可将子账户委托给专业交易团队管理，保障资产安全，并在绑定期间享受更优VIP费率。</li>
                      </ul>
                      3. 确认信息后点击<b>全部提交</b><br/>
                      4. 输入并<b>确认</b>2FA验证码，完成子账户创建
                      <br/>
                      <b>注意：</b>
                      <ul>
                        <li>子账户创建时会继承主账户的等级，并每日根据主账户更新。</li>
                        <li>普通用户（Lv1-Lv5）最多可创建10个子账户；其他等级用户可查看<b>等级权限</b>。</li>
                        <li>子账户仅支持在网页端创建。</li>
                      </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何登录子账户？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登录主账户后，进入okx.com的<b>子账户</b>页面<br/>
                      2. 打开<b>可切换</b>选项，可在主账户和子账户间切换<br/>
                    `,
                  },
                  {
                    type: "image",
                    content: "/images/help/what-is-sub-account/1.webp",
                  },
                  {
                    type: "text",
                    content: `3. 在想要登录的子账户上点击<b>切换</b>。或者，您也可以进入<b>个人资料 > 切换账户</b>，选择要登录的子账户。<br/><br/>
                    如果您已创建子账户，想了解如何划转/充值至子账户，欢迎点击<b>这里</b>了解更多。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何关闭验证器App的云同步功能",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 278,
        link: "disabling-cloud-sync-on-your-authenticator-app",
        description:
          "云同步功能允许如Google或Microsoft验证器等App的验证码在您登录第三方账户后可在多台设备间同步。但如果您的账户被盗，这会带来风险。为提升安全性，我们建议关闭云同步。以下是主流验证器App的操作指引：",
        subTopics: [
          {
            title: "Google验证器",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `打开Google验证器，点击头像图标，检查是否已登录Google账号：
                    <ul>
                      <li><b>未登录：</b>云同步默认关闭，无需额外操作。</li>
                      <li><b>已登录：</b>云同步默认开启。请退出Google账号以关闭云同步。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "Microsoft验证器",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `云同步默认关闭。请在个人资料设置中确认，使用Microsoft验证器时不要在App设置中开启云同步。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "在独立设备上安装验证器App（可选）",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `为进一步提升安全性，建议将验证器App安装在未安装OKX App的设备上。这样即使某一设备丢失，您的OKX账户和验证码也不易同时被盗。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    institutionalOnboarding: [
      {
        title: "如何开始机构用户入驻？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 278,
        link: "how-do-i-start-onboarding-as-an-institutional-user",
        description:
          "要开始使用您的机构账户，您需要完成身份验证并通过我们的企业尽职调查（KYB）要求。这是为了保障您的账户和资产安全。<br/><br/>验证流程确保我们的交易平台安全，防止欺诈和其他非法活动。完成身份验证后，您即可进行交易、充值和提现。",
        subTopics: [
          {
            title: "入门指南",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登录您的账户，前往<b>验证页面</b>。点击<b>这里</b>了解如何注册账户<br/>
                    2. 鼠标悬停在个人菜单，选择<b>身份验证</b><br/>
                    3. 进入页面后，找到<b>机构验证</b>，选择<b>验证机构</b>选项<br/>
                    <b>注意：</b>机构验证流程仅支持网页版。
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-start-onboarding-as-an-institutional-user/1.webp",
                  },
                  {
                    type: "text",
                    content: `点击<b>这里</b>了解如何查看您的机构账户申请进度。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何查看我的机构验证进度？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 278,
        link: "how-do-i-check-the-status-of-my-institutional-verification",
        subTopics: [
          {
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `要查看您的机构验证进度，请按照以下步骤操作：<br/>
                    1. 请确保您已登录OKX企业账户，点击<b>这里</b><br/>
                    2. 鼠标悬停在个人中心，选择<b>身份验证</b>选项<br/>
                    3. 在填写申请过程中，您的进度会自动保存。完成后点击<b>继续</b>以完成申请
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-check-the-status-of-my-institutional-verification/1.webp",
                  },
                  {
                    type: "text",
                    content: `4. 提交申请后，状态会更新为<b>审核中</b>。请留意您的邮箱，我们的入驻团队可能会联系您补充资料
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-check-the-status-of-my-institutional-verification/2.webp",
                  },
                  {
                    type: "text",
                    content: `5. 申请通过后，状态会更新为已通过
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-check-the-status-of-my-institutional-verification/3.webp",
                  },
                  {
                    type: "text",
                    content: `<b>注意：</b>如申请被拒绝，状态会更新为<b>已拒绝</b>，您可选择<b>验证反馈</b>查看更多信息，并在邮箱收到详细的拒绝原因说明。
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-check-the-status-of-my-institutional-verification/4.webp",
                  },
                  {
                    type: "text",
                    content: `点击<b>这里</b>了解如何修正机构账户申请中的错误。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "企业尽职调查（KYB）常见问题",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 278,
        link: "know-your-business-kyb-faq",
        subTopics: [
          {
            title: "什么是KYB？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `KYB，即“了解您的企业”（Know Your Business），是指核实机构客户及其相关实际控制人或所有人的身份，并了解您的机构与OKX之间关系的性质和目的的过程。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "OKX为什么要进行KYB？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `OKX需根据金融犯罪相关法规进行KYB。KYB是OKX“了解您的客户”（KYC）措施的重要组成部分，有助于防范金融犯罪风险，如洗钱、欺诈和恐怖融资等。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "KYB流程是什么？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `KYB流程首先会要求您提供一系列基本身份信息，如机构全称、地址、组织结构，以及机构关键人员的身份信息（及其他相关且可验证的信息）。这些信息需提供相应证明材料，如成立证明、组织结构图及关键人员身份证明文件。<br/><br/>
                    KYB流程启动后，OKX会对您的机构信息和材料进行交叉核查，以了解合作关系的性质，并核实机构及关键人员的真实身份。<br/><br/>
                    点击<b>这里</b>了解更多关于机构实际受益人的信息。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "信托机构入驻需要哪些信息？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 278,
        link: "what-onboarding-information-is-required-for-a-trust",
        subTopics: [
          {
            title: "什么是信托？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `信托是一种法律安排，允许第三方（受托人）代表受益人持有资产。信托可有多种设立方式，并可明确规定资产如何及何时分配给受益人。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "信托的关键人员有哪些？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li><b>委托人：</b>设立信托、注入资产并决定信托运作方式的人。委托人也称为设立人、创始人等。</li>
                      <li><b>受托人：</b>为受益人管理信托资产的个人或机构。受托人对信托资产负有法律责任，并负责向受益人分配资产。</li>
                      <li><b>受益人：</b>接收信托资产的个人或机构。受益人可以是当前或未来的接收者。</li>
                      <li><b>授权用户：</b>有权访问并操作您机构OKX账户的人员。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "信托在入驻流程中需要注意哪些事项？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li><b>识别所有关键方</b></li>
                      <ul>
                        <li>识别信托涉及的所有方，包括受托人、受益人、委托人及任何授权用户。</li>
                      </ul>
                      <li><b>提供信托文件</b></li>
                      <ul>
                        <li>提供能够说明信托关键人员（如受托人、受益人等）的相关文件。</li>
                      </ul>
                      <li><b>提供身份信息</b></li>
                      <ul>
                        <li>提供信托的身份信息，如机构全称、注册地址等其他相关且可验证的数据。</li>
                      </ul>
                      <li><b>提供身份及地址证明</b></li>
                      <ul>
                        <li>提供有效的身份（PoI）和地址（PoA）证明文件，以核实信托的存在和设立，以及所有关键人员的身份。</li>
                      </ul>
                    </ul>
                    点击<b>这里</b>了解我们支持的机构类型。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    fraudPrevention: [
      {
        title: "如何防止木马病毒劫持我的账户？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 5,
        link: "how-do-i-protect-my-account-from-trojan-horse-takeovers",
        description: `木马病毒是一种恶意软件，旨在感染您的手机或电脑。一旦安装，它们可以在您不知情的情况下远程控制设备，并将包括登录凭证在内的敏感信息暴露给未经授权的第三方。
        <br/><br/>
        木马导致的账户被盗往往隐蔽且难以察觉——但只要采取正确的预防措施，是可以避免的。了解如何识别被盗迹象、保护您的账户并降低风险。`,
        subTopics: [
          {
            title: "黑客如何利用木马病毒劫持我的账户？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `木马病毒可以让黑客远程控制您的设备——通常这些设备已经登录了您的重要账户。一旦入侵，攻击者可能会执行未授权操作，如转账、更改账户设置或访问私人数据。
                    <br/><br/>
                    被感染的设备还会暴露已保存的登录凭证和个人信息，使黑客能够访问您原有账户之外的更多服务。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "木马病毒是如何感染您的设备的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `木马通常通过您与不安全来源或欺骗性内容的互动进入设备。常见的感染方式包括：
                    <ul>
                      <li><b>钓鱼网站</b> <br/>
                      黑客可能会创建与官方软件或服务页面极为相似的假网站。这些网站常出现在搜索结果或广告中，诱导您下载恶意安装包。</li>
                      <li><b>被篡改的软件安装包</b> <br/>
                      一些应用被重新打包，内含隐藏的恶意程序（如键盘记录器或远程控制工具）。这些通常通过非官方平台（如种子网站、论坛或社交媒体）传播。</li>
                      <li><b>钓鱼邮件及附件</b> <br/>
                      伪装成账单、快递通知或公司更新的邮件，可能包含危险链接或附件，诱导您下载木马。高风险文件类型包括 .exe、.zip、.docm、.xlsm 等。</li>
                      <li><b>破解软件和非法下载</b> <br/>
                      免费或未授权的软件激活工具、游戏外挂或盗版资源常常内嵌木马病毒。这些在文件分享平台广泛传播，极易危害您的设备安全。</li>
                      <li><b>恶意网站和弹窗</b> <br/>
                      仅仅访问被攻击的网站或点击欺骗性弹窗广告，就可能自动下载恶意软件（即“驱动下载”）。</li>
                      <li><b>社交媒体陷阱</b> <br/>
                      黑客可能冒充正规品牌或账号，通过公开帖子、评论或群组分发恶意链接。</li>
                      <li><b>伪装的系统或驱动更新</b> <br/>
                      模仿系统更新提示或驱动安装（如显卡驱动）的弹窗，诱导用户安装伪装成正规软件的恶意程序。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "木马感染或账户被盗有哪些预警信号？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    <h4><b>如果您的设备被木马感染，可能出现以下现象：</b></h4>
                    <ul>
                      <li>设备运行变慢、系统崩溃或出现异常弹窗。</li>
                      <li>出现未知应用或程序。</li>
                      <li>即使空闲时网络活动也很高。</li>
                      <li>杀毒软件被无故关闭。</li>
                      <li>设备随机重启或有其他可疑行为。</li>
                    </ul>
                    <h4><b>如果您的账户正在被盗，常见迹象包括：</b></h4>
                    <ul>
                      <li>有陌生设备或地点的登录记录。</li>
                      <li>无法登录自己的账户。</li>
                      <li>找回邮箱或手机号被更改。</li>
                      <li>收到未请求的密码重置邮件。</li>
                      <li>发送了异常消息或有可疑操作。</li>
                      <li>出现未授权的第三方访问或应用密码。</li>
                      <li>多重或双重验证（MFA/2FA）被意外关闭。</li>
                      <li>正在运行的应用或浏览器无故关闭。</li>
                    </ul>
                    保持警惕。这些信号往往很隐蔽——但及早识别有助于阻止账户被完全盗取。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "设备被感染后会发生什么？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `一旦设备被感染，木马能做的不止是让设备变慢。大多数现代恶意软件可以：
                    <ul>
                      <li><b>窃取您的登录凭证</b> <br/>
                      可从浏览器、邮箱、社交应用甚至加密钱包中提取已保存的用户名和密码。</li>
                      <li><b>监控您的剪贴板</b> <br/>
                      您复制的内容（如钱包地址、密码、验证码等）都可能被截获并发送给黑客。</li>
                      <li><b>记录您的键盘输入</b> <br/>
                      记录您输入的内容，包括登录信息和其他敏感数据。</li>
                      <li><b>截屏或录屏</b> <br/>
                      有些木马可在您不知情的情况下捕捉屏幕，监控您的实时操作。</li>
                      <li><b>扫描并上传您的文件</b> <br/>
                      个人文件、身份证照片、PDF、钱包备份等可能被悄悄访问并上传到远程服务器。</li>
                      <li><b>远程控制您的设备</b> <br/>
                      黑客可像坐在您电脑前一样操作您的设备，而您毫不知情。</li>
                      <li><b>关闭您的杀毒软件</b> <br/>
                      为了避免被发现，有些恶意软件会关闭安全工具或阻止软件更新。</li>
                      <li><b>显示伪造弹窗</b> <br/>
                      可能出现看似真实的弹窗，诱导您输入二次验证码或其他敏感信息。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "木马是如何劫持我们的OKX账户的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如果您的OKX账户在被感染的设备上已登录，或您在该设备上访问邮箱、短信或Google验证器，木马就能窃取您的登录凭证和验证码。<br/><br/>
                    这包括授权提现或更改安全设置所需的验证码。有了这些信息，黑客就能以您的名义进行未授权操作。<br/><br/>
                    如果您使用的是跨设备同步的通行密钥或双重验证（2FA），这些也可能被提取，从而让黑客完全控制您的账户。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如果怀疑账户被盗，我该怎么办？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如果您发现设备或账户有可疑活动，请立即采取行动：<br/>
                    1. 断开网络连接——关闭Wi-Fi或关闭设备和路由器电源<br/>
                    <ul>
                      <li>如果还能访问OKX账户，请在断网前<b>冻结</b>账户。</li>
                      <li>如果收到短信验证码（OTP），请勿输入。</li>
                    </ul>
                    2. 用干净、安全的设备修改所有重要账户的密码<br/>
                    3. 联系我们的客服，协助保护您的账户。<br/>
                    4. 仅在可信设备和网络下进行调查和恢复操作<br/><br/>
                    后续建议：
                    <ul>
                      <li>对所有设备进行全面杀毒扫描，删除不明应用或软件。</li>
                      <li>检查所有重要账户的找回方式（邮箱、手机、2FA），确保仍在您掌控之下。</li>
                    </ul>
                    <b>注意：</b>如丢失找回邮箱或设备，请准备好身份验证材料并立即联系客服。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "账户安全建议",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li>为所有重要账户开启MFA/2FA，尤其是邮箱、验证器应用和云端通行密钥。</li>
                      <li>定期检查登录历史、已连接设备和第三方访问权限。</li>
                      <li>为每个账户设置强且唯一的密码。切勿在其他地方重复使用邮箱密码。</li>
                      <li>关闭短信在多设备间的同步，防止验证码被拦截。</li>
                      <li>账户分离：验证器和通行密钥建议使用不同的邮箱。</li>
                      <li>设备分离：尽量将验证器和通行密钥应用安装在第二台安全设备上。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "设备安全建议",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li>避免对设备进行越狱或Root。</li>
                      <li>使用强PIN码、生物识别或安全锁保护设备。</li>
                      <li>不要访问不可信网站或安装未知软件。</li>
                      <li>仅使用正规渠道获取设备和软件。</li>
                    </ul>
                    <b>注意：</b>如果您的邮箱、验证器和通行密钥账户使用同一登录信息，黑客可能一次性攻破所有关键服务。建议为重要服务分开使用不同账户。<br/>
                    安全意识是您的第一道防线。保持警觉、养成良好的安全习惯，可以大大降低木马攻击和账户被盗的风险。<br/><br/>
                    如有疑问或需要帮助，请随时联系OKX客服。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    accountWalletSafeguard: [
      {
        title: "如何防范网络钓鱼攻击？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 5,
        link: "how-can-you-protect-yourself-from-a-phishing-attack",
        subTopics: [
          {
            title: "1. 什么是网络钓鱼攻击？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `网络钓鱼攻击是一种常见的网络诈骗方式，攻击者通过各种手段伪造正规网站的URL地址和网页内容，并通过短信、邮件及各类社交平台将这些虚假链接大规模分发，诱导用户点击。用户一旦点击这些链接，攻击者便可骗取其银行账户信息、信用卡资料、密码等个人数据，最终非法获取用户资产。
                    <br/><br/>
                    有时，网络钓鱼攻击很难分辨。投资者该如何防止被骗？本文将介绍几种常见的钓鱼攻击手法，并为用户提供安全建议。请务必保持警惕，保护好您的资产安全。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 网络钓鱼攻击常见手法有哪些？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `网络钓鱼攻击主要包括邮件钓鱼、流量劫持等方式。
                    <br/><br/>
                    <b>邮件钓鱼：</b>攻击者向目标用户发送诱导性或误导性的邮件，邮件中通常包含钓鱼网站链接或木马程序下载链接。如果用户未加辨别，点击后会进入钓鱼网站或下载木马程序。一旦木马运行，便可监控并窃取用户输入的敏感信息。
                    <br/><br/>
                    <b>流量劫持：</b>攻击者利用用户电脑系统的漏洞，通过恶意代码修改本地DNS信息，将用户本应访问的正规网站地址替换为钓鱼网站地址。用户在浏览器输入正规网址后会被自动重定向至钓鱼网站，若未察觉即中招。
                    <br/><br/>
                    简而言之，在加密领域常见的钓鱼骗局包括：攻击者冒充平台工作人员，搭建钓鱼网站并发布虚假信息，通过短信、邮件等渠道声称账户升级、迁移、退款、风控、资金风险、账户即将关闭等，诱导用户点击钓鱼链接或扫描钓鱼二维码。有时还会通过短信发送钓鱼链接，并要求用户升级身份验证，导致账户信息泄露。一旦密码等信息泄露，账户资产将被迅速转移。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "3. 如何防范网络钓鱼攻击？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    <ul>
                      <li>不要点击未知链接或登录不安全网站，避免账户密码泄露和资产损失。</li>
                      <li>账户安全信息和验证保护措施，例如账户登录名和密码不要与其他网站一致，私钥和助记词应妥善保管。如发现账户有异常操作，请及时联系OKX客服或<b>点此</b>。</li>
                      <li>OKX不会以任何方式索取您的短信/邮箱/谷歌验证码。收到OKX邮件时，请确认发件邮箱为<b>noreply@mailer1.okx.com</b>、<b>noreply@mailer2.okx.com</b>或<b>notifications@okx.com</b>，这些为OKX官方邮箱，邮箱后可能带有数字。</li>
                      <li>不要通过Google等搜索引擎搜索OKX官网并直接登录，建议手动输入OKX官网地址：<b>https://www.OKX.com</b>。</li>
                      <li>不要在不安全环境下输入敏感信息（如账户密码），也不要向他人泄露账户信息，尤其是密码、私钥等安全信息。</li>
                      <li>OKX已上线防钓鱼码功能。您可在<b>用户中心 > 安全中心 > 防钓鱼码</b>设置防钓鱼码。设置后，OKX发送的邮件会包含您设置的防钓鱼码，如邮件中无防钓鱼码，则为伪造或诈骗邮件。</li>
                      <li>如遇可疑短信或邮件，欢迎随时联系OKX 7x24小时客服，核实信息真伪。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: `如何防范以“OKX”名义发送的钓鱼短信？`,
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 5,
        link: "how-do-i-stay-safe-from-phishing-sms-using-the-name-okx",
        description: `随着数字诈骗手段不断升级，骗子正以越来越隐蔽的方式针对用户。近期出现了一种新型手法：<b>以“OKX”名义发送的钓鱼短信</b>。这些虚假短信不仅内容具有误导性，外观上也极具迷惑性，常常与我们官方短信混在同一对话中。<br/><br/>下文将为您解析这些骗局的运作方式、为何如此具有欺骗性，以及如何<b>保护您和您的数字资产</b>。
        `,
        subTopics: [
          {
            title: "发生了什么？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `近期我们收到用户反馈，称收到<b>以“OKX”为发件人名义的诈骗短信</b>。这些钓鱼短信伪装成官方通知，内容紧急，诱导用户快速操作。骗子利用紧迫感让用户来不及核实信息就上当受骗。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "为什么这些短信如此具有欺骗性？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `由于短信技术的局限，发件人名称很容易被伪造。因此，诈骗短信可能会<b>与您收到的OKX官方通知并列显示</b>，如登录、提现等提醒，使得<b>第一眼很难分辨真伪</b>。正是这种短信发件人ID的伪造，让钓鱼攻击更具迷惑性和危险性。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "钓鱼短信是如何运作的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `这些骗局的主要目的是<b>诱导您泄露敏感信息</b>，如账户登录信息、密钥或验证码，或诱使您<b>点击恶意链接</b>，跳转到伪造的OKX网站窃取数据。有时，短信还会<b>提供虚假的“客服”电话</b>，如果您拨打，将接通冒充OKX客服的骗子，对方会引导您进行虚假的账户验证，最终导致钱包被盗。
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-stay-safe-from-phishing-sms-using-the-name-okx/1.webp",
                  },
                  {
                    type: "text",
                    content:
                      "<i>钓鱼短信示例，这些<b>并非OKX官方消息</b>，回复可能导致<b>账户被盗或资产损失</b>。</i>",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-stay-safe-from-phishing-sms-using-the-name-okx/2.webp",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-stay-safe-from-phishing-sms-using-the-name-okx/3.webp",
                  },
                ],
              },
            ],
          },
          {
            title: "我该如何保护自己？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `保持警惕和信息透明至关重要。以下是一些简单但有效的安全建议：<br/><br/>
                    <h4><b>建议您这样做：</b></h4>
                    <ul>
                      <li><b>务必通过OKX App或官网直接核实信息</b>，不要仅凭短信判断。</li>
                      <li><b>开启双重验证（2FA）</b>，提升账户安全性。</li>
                      <li><b>定期在App内检查登录历史</b>，关注是否有异常设备或IP。</li>
                      <li><b>仅保存并使用OKX官网</b>，App请从官方应用商店下载。</li>
                      <li>如有疑问，<b>请通过App联系OKX官方客服</b>获取帮助。</li>
                    </ul>
                    <br/>
                    <h4><b>建议您不要这样做：</b></h4>
                    <ul>
                      <li>不要点击可疑或意外收到的短信链接。</li>
                      <li>不要拨打短信中的电话，除非已通过官方渠道核实其真实性。</li>
                      <li>不要向任何人泄露密码、2FA验证码或钱包密钥，即使对方自称OKX工作人员。</li>
                      <li>不要从未知或非官方渠道下载App、插件或钱包。</li>
                    </ul>
                    骗子手法日益升级，保持警觉和信息透明是最好的防线。即使是有经验的用户也可能在不经意间中招。
                    <br/><br/>
                    请牢记：
                    <br/><br/>
                    <b>OKX绝不会要求您通过短信中的电话或链接进行账户验证。</b>
                    <br/><br/>
                    如有疑问，请暂停操作，通过OKX App或官网核实。多一分谨慎，资产更安全。
                    <br/><br/>
                    祝您安全、安心。
                    <br/><br/>
                    您可<b>点此</b>核实官方渠道，或有任何疑问，<b>请联系OKX官方客服</b>，我们随时为您服务。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: `发现异常登录后如何保护我的账户？`,
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 5,
        link: "how-do-i-secure-my-account-after-detecting-unusual-activity",
        description: `如果您发现账户有异常操作，请<b>立即联系官方客服</b>，我们会协助您第一时间冻结账户，保障您的资产安全。如果在账户设置中发现异常，请务必检查并及时更新以下关键安全设置：`,
        subTopics: [
          {
            title: "账户密码",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `您可以按照以下步骤修改登录密码：<br/><br/>
                    1. 打开<b>OKX App</b><br/>
                    2. 点击<b>菜单</b>选项
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-secure-my-account-after-detecting-unusual-activity/1.webp",
                  },
                  {
                    type: "text",
                    content: `3. 进入<b>个人中心与设置</b><br/>
                    4. 选择<b>安全设置</b><br/>
                    5. 点击<b>登录密码</b>，根据提示完成修改<br/><br/>
                    温馨提示：建议设置包含<b>大小写字母、数字和特殊字符</b>的强密码，避免与邮箱密码重复。为提升安全性，建议在修改过程中<b>清除浏览器缓存和Cookie</b>。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "双重验证（2FA）",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `为进一步提升账户安全，强烈建议您开启<b>双重验证（2FA）</b>。
                    <br/><br/>
                    按照<b>此处</b>指引绑定您的验证器。
                    <br/><br/>
                    <b>注意：</b>请务必在绑定时妥善备份二维码，换设备时会用到。
                    <br/><br/>
                    您可随时关闭或更换验证器App，但<b>为安全起见，修改后24小时内将暂停提币功能</b>。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "API",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如需查看或删除API：
                    <br/>
                    在App点击<b>菜单</b>图标 > 下拉进入<b>工具栏</b> > 选择<b>API</b> > 删除非本人创建的API。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "受信任设备",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `请前往<b>安全中心</b>，检查<b>设备管理</b>。如发现未识别的设备，建议立即移除，保障账户安全。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "收付款方式",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `请确保您的收付款方式信息准确且及时更新。管理方法如下：<br/>
                    1. 打开<b>OKX App</b> > 在首页进入<b>交易</b>板块，点击<b>菜单</b>图标<br/>
                    2. 选择<b>法币交易</b><br/>
                    3. 在首页进入<b>个人中心</b>
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-secure-my-account-after-detecting-unusual-activity/2.webp",
                  },
                  {
                    type: "text",
                    content: `4. 选择<b>收付款</b><br/>
                    5. 在<b>收付款方式</b>下可查看所有已绑定方式<br/>
                    6. 如需修改，点击<b>编辑</b>，更新信息后保存<br/>
                    7. 如需删除，点击<b>删除</b>，再点击<b>确认</b>完成操作
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "已认证地址",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<h4><b>网页版操作</b></h4><br/>
                    1. 登录<b>www.okx.com</b><br/>
                    2. 顶部菜单选择<b>资产</b><br/>
                    3. 选择<b>提现</b><br/>
                    4. 选择提现币种<br/>
                    5. 打开<b>地址簿</b><br/>
                    6. 找到非本人添加的<b>已认证地址</b> > 选择<b>删除</b> > 连续确认两次<br/><br/>
                    <h4><b>App操作</b></h4><br/>
                    1. 登录 > 进入<b>资产</b> > 选择<b>提现</b><br/>
                    2. 选择提现币种 > 选择网络<br/>
                    3. 进入<b>地址簿</b> > 对非本人添加的<b>已认证地址</b>左滑<b>删除</b>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "Passkey 密钥",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如需查看或管理您的Passkey密钥：<br/><br/>
                    1. 打开<b>OKX App</b> > 点击<b>菜单</b><br/>
                    2. 进入<b>个人中心与设置</b> > 选择<b>安全设置</b> > 进入<b>安全中心</b>
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-secure-my-account-after-detecting-unusual-activity/3.webp",
                  },
                  {
                    type: "text",
                    content: `3. 选择<b>Passkey密钥</b><br/><br/>
                    检查是否有非本人创建的Passkey密钥，如有请及时重置，保障账户安全。如需后续使用Passkey，也可随时新增。了解更多Passkey信息请点击<b>此处</b>。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "第三方登录账户（Google、Apple ID、Telegram、OKX钱包）",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如需解绑第三方社交登录账户，请前往<b>菜单</b> > <b>个人中心</b> > 在<b>资料</b>页面找到<b>已绑定账户</b> > 解绑非本人绑定的社交账户。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "使用安全设备",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `强烈建议您<b>在可信且无恶意软件的设备上进行所有安全相关操作</b>。如怀疑原设备已被攻破，建议使用安全设备进行账户恢复或检查，以降低被盗风险。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    cryptoDeposit: [
      {
        title: "如何查找我的充值地址和标签/备注/评论？",
        date: "2025-05-07",
        postDate: { title: "发布时间", date: "2025-05-06" },
        likes: 4880,
        link: "how-do-i-find-my-deposit-address-and-tag-memo-comment",
        description: `当您从第三方交易所或去中心化钱包向我们的平台充值加密货币时，您需要一个充值地址，有些币种还需要标签/备注。以下是查找充值地址和标签/备注的方法。`,
        subTopics: [
          {
            title: "在App上操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 打开OKX App，选择<b>加密货币充值</b><br/>
                    2. 选择您要充值的<b>加密货币</b>，然后选择指定的充值网络<br/>
                    3. 如果需要，您将看到<b>充值地址</b>和<b>标签/备注/评论</b><br/>
                    <b>注意：</b>如果所选币种需要标签/备注/评论，您需要先阅读并确认<b>充值提醒</b>，才能查看充值详情。<br/>
                    4. 您可以点击<b>复制</b>，复制充值地址和标签/备注/评论，也可以点击<b>分享</b>，将其分享给您的朋友和家人。`,
                  },
                ],
              },
            ],
          },
          {
            title: "在网页端操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登录您的<b>okx.com</b>账户，进入<b>资产</b>，选择<b>充值</b><br/>
                    2. 选择您要充值的<b>加密货币</b>，然后选择指定的<b>充值网络</b><br/>
                    3. 如果需要，您将看到<b>充值地址</b>和<b>标签/备注/评论</b><br/>
                    <b>注意：</b>如果所选币种需要标签/备注/评论，您需要先阅读并确认<b>充值提醒</b>，才能查看充值详情。<br/>
                    4. 您可以点击<b>复制</b>，复制充值地址和标签/备注/评论，并分享给您的朋友和家人
                    <br/><br/>
                    <b>注意事项：</b>
                    <br/><br/>
                    <ul>
                      <li>复制充值地址和标签/备注/评论，粘贴到您选择的平台的提现页面，并按照指引完成充值。</li>
                      <li>请确保您选择的平台的提现网络与本平台的充值地址网络一致。</li>
                      <li>并非所有加密货币和网络都需要标签/备注/评论。如需填写，请务必同时填写充值地址和标签/备注/评论，以免资产丢失；如无需填写，仅填写充值地址即可。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何充值？（App）",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 1408,
        link: "how-do-i-make-a-deposit-app",
        subTopics: [
          {
            title: "在App上操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 您有两种方式为账户充值：
                    <ul>
                      <li>打开<b>OKX App</b>，选择<b>充值</b></li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/1.webp`,
                  },
                  {
                    type: "text",
                    content: `<ul>
                        <li>打开<b>OKX App</b>，进入<b>资产</b>，选择<b>充值</b></li>
                      </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/2.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 选择您要充值的<b>加密货币</b>，然后选择<b>充值网络</b>
                    <br/>
                    3. 充值详情会自动生成
                    <br/>
                    4. 在<b>充值到账户</b>栏选择您的OKX账户以接收资产
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/3.webp`,
                  },
                  {
                    type: "text",
                    content: `5. 您可以选择<b>复制</b>，将充值地址复制到您的提现平台App，或使用提现平台App扫描<b>二维码</b>进行充值
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/4.webp`,
                  },
                  {
                    type: "text",
                    content: `6. 您可以选择<b>分享充值信息</b>，与您的朋友和家人分享
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/5.webp`,
                  },
                  {
                    type: "text",
                    content: `<b>注意事项：</b>
                    <ul>
                      <li>请确保OKX和您的提现平台所选币种及网络一致，否则资产将无法到账。</li>
                      <li>您可在<b>充值</b>页面查看最小充值金额、所需确认数和合约地址。</li>
                      <li>如果充值金额低于最小金额，资产将无法到账。</li>
                      <li>部分加密货币（如XRP）会生成标签/备注，通常为一串数字。充值时需填写充值地址和标签/备注，否则资产将无法到账。点击了解如何充值带标签/备注的加密货币。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "充值到错误地址怎么办？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 1408,
        link: "what-should-i-do-if-i-deposit-to-the-wrong-address",
        subTopics: [
          {
            title: "原因",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    <ul>
                      <li>充值地址非OKX平台地址：</li>
                      <ul>
                        <li>因用户操作失误，暂时无法处理此类问题。</li>
                      </ul>
                      <li>充值到主钱包地址：</li>
                      <ul>
                        <li>需用户身份核实后方可处理。</li>
                      </ul>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "支持与找回",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    <ul>
                      <li>如发现加密货币充值到错误地址或网络，请立即<b>提交工单</b>联系客服。</li>
                    </ul>
                    <b>重要提示：</b>丢失的加密货币无法保证找回，请务必在转账前仔细核对信息。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "为什么我的充值被锁定？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 1408,
        link: "what-should-i-do-if-i-deposit-to-the-wrong-address",
        description: `以下是可能导致您的资产被锁定的一些原因：`,
        subTopics: [
          {
            title: "1. 触发了P2P T+N风控",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    当您通过P2P交易购买加密货币时，我们的风控系统会对您的交易风险进行综合评估，并对等额资产的提现和P2P出售实施N天限制。<br/><br/>
                    <b>建议您耐心等待N天，系统会自动解除限制。</b>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 触发了旅行规则补充验证",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    如果您处于受监管地区，您的加密货币交易将根据当地法律受到旅行规则的约束，可能需要补充信息才能解锁。<br/><br/>
                    <b>您应获取汇款人的真实姓名，并询问对方是从交易所还是私人钱包地址转账。</b> 还可能需要提供其他信息，如居住国家等。<br/><br/>
                    根据您当地的法律法规，在您提供汇款人所需信息前，您的交易可能会一直被锁定。更多详情可查阅<b>旅行规则FAQ</b>。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    cryptoWithdrawal: [
      {
        title: "如何提现？（App）",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 122217,
        link: "how-do-i-make-a-withdrawal-app",
        description: `在我们的平台上有两种提现方式：
        <ul>
          <li><b>链上提现</b>：通过区块链网络将加密货币转账到钱包或其他交易所。</li>
          <li><b>站内转账</b>：零手续费，极速转账至其他 OKX 用户。</li>
        </ul>
        `,
        subTopics: [
          {
            title: "快速开始",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `打开 <b>OKX App</b>，进入 <b>资产</b>，选择 <b>提现</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/1.webp`,
                  },
                ],
              },
            ],
          },
          {
            title: "链上提现",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 选择 <b>提币</b>，然后选择您要提取的 <b>币种</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/2.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 在 <b>选择收款方</b> 中选择 <b>交易所或钱包</b>，然后选择您想要的 <b>网络</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/3.webp`,
                  },
                  {
                    type: "text",
                    content: `3. 填写下方 <b>提现信息</b> 并点击 <b>提交</b>
                    <ul>
                      <li>填写 <b>地址</b><br/><b>提示：</b>您可以开启白名单模式保护您的资产。</li>
                      <li>输入 <b>提现数量</b><br/><b>提示：</b>提现金额需大于最小限额，且不能超过您当前认证等级的限额。</li>
                      <li>在 <b>选择账户</b> 中选择 <b>提现账户</b><br/><b>提示：</b>可选择资金账户或交易账户；如资金账户余额不足，剩余部分将从交易账户扣除。</li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/4.webp`,
                  },
                  {
                    type: "text",
                    content: `<ul>
                      <li><b>网络手续费</b><br/><b>提示：</b>不同网络手续费不同，由区块链决定。</li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/5.webp`,
                  },
                  {
                    type: "text",
                    content: `4. 完成双重验证（2FA）后点击 <b>确认</b>，您的提现订单将被提交
                    <br/><br/>
                    <b>提示：</b>部分币种（如 XRP）提现时需填写标签（Tag），通常为一串数字。请务必同时填写提现地址和标签，否则资产可能丢失。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "站内转账",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 选择 <b>提币</b>，然后选择您要提取的 <b>币种</b>
                    <br/>
                    2. 在 <b>选择收款方</b> 中选择 <b>OKX 用户</b>，然后选择您想要的 <b>网络</b>
                    <br/>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/6.webp`,
                  },
                  {
                    type: "text",
                    content: `3. 填写 <b>提现信息</b> 并点击 <b>提交</b>
                    <ul>
                      <li><b>选择收款人</b>并填写收款人信息 <b>（手机号 / 邮箱 / 子账户 / UID）</b><br/>
                      <b>提示：</b>收款人需为已完成实名认证的用户，了解如何完成实名认证</li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/7.webp`,
                  },
                  {
                    type: "text",
                    content: `<ul>
                      <li>输入 <b>提现数量</b></li>
                      <br/><b>提示：</b>提现金额需大于最小限额，且不能超过您当前认证等级的限额。
                      <li>在 <b>选择账户</b> 中选择 <b>提现账户</b><br/><b>提示：</b>可选择资金账户或交易账户；如资金账户余额不足，剩余部分将从交易账户扣除。</li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/8.webp`,
                  },
                  {
                    type: "text",
                    content: `4. 完成 2FA 验证后点击 <b>确认</b>，您的提现订单将被提交
                    <br/><br/>
                    <b>提示：</b>如您改变主意，可在 1 分钟内取消申请且不会收取手续费。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如果对方平台未收到我的提现怎么办？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 122217,
        link: "what-should-i-do-if-the-other-platform-didnt-receive-my-withdrawal",
        description: `当您从本平台提现到其他平台时，提现会经历三个阶段：<br/><br/>
        <b>本平台发出资金 > 区块矿工确认 > 资金到账对方平台。</b>
        `,
        subTopics: [
          {
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如果本平台显示提现已转出，但对方平台显示未到账，可能原因及处理方式如下：<br/>
                    <ul>
                      <li><b>区块未确认，请耐心等待：</b><br/>
                      数字资产提现上链后，建议您将哈希值提供给收款平台进行追踪。
                      </li>
                      <li><b>区块已确认，请联系对方平台：</b><br/>
                      区块链矿工确认交易并达到该币种所需确认数后，如区块已确认但资产仍未到账，请联系对方平台客服进行核实。您可提供您的账户信息（邮箱或手机号）、充值币种及交易哈希，协助对方查询。
                      </li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "我的提现未到账怎么办？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 122217,
        link: "what-should-i-do-if-my-withdrawal-isnt-successful",
        description: `当您在本平台发起提现但未到账时，可能有多种原因，如提现处理中、提现被取消、资金提到错误地址等。具体情况如下：
        `,
        subTopics: [
          {
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    <ul>
                      <li><b>待提现</b></li>
                      <ul>
                        <li>您在平台发起提现后，会经历四个阶段：提现申请 > 待处理 > 处理中 > 已转出。</li>
                        <li>如您的提现仍处于“提现申请”、“待处理”或“处理中”阶段，说明提现尚未完成，请耐心等待。</li>
                      </ul>
                      <li><b>提现已取消</b><br/>
                      如果提现状态为“提现申请”或“待处理”，您可在 1 分钟内主动取消提现，平台会撤销提现操作，资金将退回您的账户。
                      </li>
                      <li><b>区块已确认但提到错误地址</b></li>
                      <ul>
                        <li>如提现时填写了错误的收款地址且区块已确认，说明您的提现已成功发出。</li>
                        <li>由于区块链交易不可逆且地址匿名，我们无法追回，也无法判断地址来源。您需联系提供该地址的平台或个人协助处理。<br/>
                        <b>提示：</b>提现时请务必核对提现地址、网络及金额，避免类似问题再次发生。
                        </li>
                      </ul>
                      <li><b>已转出且区块已确认</b></li>
                      <ul>
                        <li>如提现状态显示“已转出”且有区块确认记录，说明平台已完成提现，资产已发出。上链交易不可逆，无法撤回。</li><br/>
                        请及时联系收款方确认资产状态：
                        <ul>
                          <li>如收款方为钱包，请联系相关钱包客服协助处理。</li>
                          <li>如收款方为其他交易平台，请联系对方平台客服协助处理。</li>
                        </ul>
                        </li>
                      </ul>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "可提现加密货币常见问题",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 122217,
        link: "crypto-available-for-withdrawal-faq",
        subTopics: [
          {
            title: "什么是可提现额度？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `可提现额度指的是不包含被锁定和受保护的加密货币部分，代表您在充值到账后可立即提现的加密货币数量。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "什么是锁定额度？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `锁定额度是指您最近充值的加密货币中暂时无法提现的部分。锁定期会根据多种风险因素（如账户和交易行为的异常）而定。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "什么是受保护额度？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `受保护额度是指超出您账户现金充值提现限额的资产部分，以及对现金充值的持有限制。这部分资产暂时无法提现。限额会根据您的账户使用时长和风险等级等多种因素综合评估。通过长期活跃使用平台并保持正常的支付和交易行为，您有机会提升提现限额。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何查看可用余额、锁定额度和受保护额度？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `您可以在<b>可提现额度明细</b>页面查看所选加密货币的可用余额、锁定额度和受保护额度。操作步骤如下：<br/><br/>
                    <b>步骤 1：</b>进入您所选加密货币的提现页面<br/>
                    <br/>
                    <b>步骤 2：</b>在提现金额输入框下方点击<b>查看详情</b><br/>
                    <br/>
                    <b>步骤 3：</b>在<b>不可提现</b>页面，点击<b>可提现额度明细</b><br/>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "我想立即取出资金，怎么办？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `您的受保护额度仍可用于提现至银行账户。您可以将受保护额度兑换为现金，并将最近充值的等值本地货币提现至您绑定的银行账户。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "不可提现的加密货币还能在 OKX 买卖或交易吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `可以，您仍可随时在平台买入、卖出和交易。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "为什么我的提现比平时慢？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 122217,
        link: "why-is-my-withdrawal-taking-longer-than-usual",
        subTopics: [
          {
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `为保障用户资产安全，部分资产会存储在冷钱包中。我们会不定期进行冷钱包到热钱包的资产划转以管理库存。如果热钱包资产不足以满足用户提现需求，则需额外从冷钱包转入热钱包，这可能导致提现到账时间延长，最长可达 24 小时。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    cashDeposit: [
      {
        title: "如何使用 TRY 在 OKX 交易加密货币？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 122217,
        link: "how-do-i-trade-crypto-with-try-on-okx",
        subTopics: [
          {
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `想了解如何将土耳其里拉（TRY）充值到 OKX？以下是详细的操作步骤，帮助您顺利充值并在 OKX 进行交易。
                    <ul>
                      <li>在 OKX TR 注册并领取 <b>新用户奖励</b></li>
                      <li>免费充值 TRY，一键极速转入 OKX</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何注册 OKX TR？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `您可以通过 <b>OKX TR 官网</b>注册，或扫描二维码<b>下载 OKX TR</b>。也可在 App Store 或 Google Play 搜索应用。
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-trade-crypto-with-try-on-okx/1.webp",
                  },
                  {
                    type: "text",
                    content: `登录 OKX TR 账户后，您可完成身份验证，24 小时随时充值或购买 TRY。欢迎探索 <b>OKX TR</b> 更多功能。如需进一步帮助，请点击 <b>此处</b>获取更多指引。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何将资金从 OKX TR 转入 OKX？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 打开您的 OKX 账户 > <b>个人中心 > 总览</b>，复制您的 OKX UID
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-trade-crypto-with-try-on-okx/2.webp",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-trade-crypto-with-try-on-okx/3.webp",
                  },
                  {
                    type: "text",
                    content: `2. 登录 OKX TR 账户，发起内部转账：提现 > 提现加密货币 > 选择可用币种 > 选择 <b>UID</b> 作为收款人 > 粘贴 OKX UID 并填写金额 > 提交<br/>
                    <b>注意：</b>内部转账仅支持使用您的用户 ID。
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-trade-crypto-with-try-on-okx/4.webp",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-trade-crypto-with-try-on-okx/5.webp",
                  },
                  {
                    type: "text",
                    content: `3. 您将在 5 分钟内收到转入的资金
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-trade-crypto-with-try-on-okx/6.webp",
                  },
                  {
                    type: "text",
                    content: `如在充值过程中遇到任何问题或有疑问，欢迎随时通过支持门户联系我们的客服团队。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何申请提升 BRL 充值和提现限额？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 44,
        link: "how-do-i-request-an-increase-in-brl-deposit-and-withdrawal-limits",
        subTopics: [
          {
            title: "如何申请提升我的充值和提现限额？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如需申请提升充值和提现限额，请按照以下步骤操作：<br/><br/>
                    1. 在手机 App 或网站登录您的 OKX 账户<br/>
                    2. 通过网页端 <b>客服聊天</b> 进入限额提升流程（选择 <b>申请提升限额</b>）<br/>
                    3. 回答系统提示的问题<br/>
                    4. 完成后请耐心等待，我们将在 2 个工作日内完成审核
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "申请提升限额需要提交哪些材料？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `目前，OKX 巴西仅接受年度纳税申报表作为客户资金来源证明的支持材料。还需提交一份额外且必须的文件，即年度纳税申报表的提交回执。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "限额提升申请需要多长时间处理？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `我们的团队将在 2 个工作日内审核您提交的材料并回复。我们会尽快处理您的申请，确保为您带来顺畅的体验。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "我申请的限额提升一定会获批吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `我们会尽力满足您的需求，但限额提升的审批需基于对您提交材料的全面审核，无法保证所有申请都能获批。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "申请提升限额需要支付费用吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `不需要，申请提升限额不收取任何费用。该服务完全免费，旨在提升您的使用体验。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如果首次申请被拒绝，还能再次申请提升限额吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `可以，如果您的首次申请被拒绝，您可以补充或更新材料后再次提交申请，审核结果并非最终决定。但我们无法保证后续申请一定会获批。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何提高限额提升申请的通过率？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li>请提供清晰、易读的材料。</li>
                      <li>确保所有提交的文件均为最新且相关。</li>
                      <li>如收到我们团队的补充材料请求，请及时回复。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "我已完成身份验证，为什么还需要额外验证才能提升限额？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `根据巴西有关金融犯罪、反洗钱和反恐怖融资的相关法规，OKX 巴西有义务对客户的资金实力和资金来源进行增强尽职调查。<br/><br/>
                    如需进一步帮助或有疑问，欢迎通过 <b>支持中心</b> 聊天机器人联系我们。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    debitCreditCards: [
      {
        title: "如何使用我的现金余额购买加密货币？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 44,
        link: "how-do-i-buy-crypto-with-my-cash-balance",
        description: `您现在可以使用现金余额即时购买加密货币，且无需支付手续费。要为您的余额充值，您需要通过银行转账或其他可用的支付方式向您的 OKX 账户充值现金。您可以了解更多关于<b>现金充值与提现</b>的信息。`,
        subTopics: [
          {
            title: "新手入门",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登录您的账户。首次完成现金充值后，您即可开始购买加密货币：
                    <ul>
                      <li>打开 <b>OKX App</b> > <b>买币</b></li>
                      <li>登录 <b>okx.com</b>，进入 <b>买币 > 快速买币</b></li>
                    </ul>
                    2. 选择您想用现金购买的<b>加密货币</b><br/>
                    3. 输入您要支付的现金金额或想要购买的加密货币数量，然后点击<b>下一步</b><br/>
                    4. 预览您的订单并点击<b>买入</b><br/>
                    5. 完成买入后，您的现金余额将被扣除，所购加密货币会存入<b>我的资产</b>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "常见问题",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<h4><b>1. 使用现金余额买币有手续费吗？</b></h4><br/>
                    没有，使用现金余额买币不收取任何手续费。<br/><br/>
                    <h4><b>2. 为什么我的购买失败了？</b></h4><br/>
                    购买失败可能由于余额不足、市场波动较大或系统错误等原因导致。如遇问题，请重试，可能是临时性问题。如问题仍未解决，欢迎联系客服获得进一步帮助。<br/><br/>
                    <h4><b>3. 为什么买/卖币列表中只显示部分加密货币？</b></h4><br/>
                    平台上显示的加密货币仅为当前支持的币种。如需更多币对及交易功能，可前往现货交易或 DEX。<br/><br/>
                    <h4><b>4. 我在哪里可以查看已购买的加密货币？</b></h4><br/>
                    购买完成后，您可以在资产中查看：
                    <ul>
                      <li><b>App：</b> 资产 > 总览</li>
                      <li><b>网页：</b> 资产 > 总览</li>
                    </ul>
                    <h4><b>5. 我在哪里可以查看历史购买记录？</b></h4><br/>
                    您可以在以下位置找到您的订单记录：<br/>
                    <ul>
                      <li><b>网页版：</b> 买币 > 快速买币 > 订单历史</li>
                      <li><b>App：</b> 资产 > 交易记录 > 筛选买入类型</li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-buy-crypto-with-my-cash-balance/1.webp",
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-buy-crypto-with-my-cash-balance/2.webp",
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    thirdPartyPayment: [
      {
        title: "如何通过台湾的第三方渠道购买加密货币？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 6,
        link: "how-do-i-buy-crypto-with-a-third-party-channel-in-taiwan",
        subTopics: [
          {
            title: "在App上操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登录您的 <b>OKX App</b> 账户，选择 <b>买币 > 买加密货币</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-buy-crypto-with-a-third-party-channel-in-taiwan/1.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 选择 <b>买入</b> 以及您想要购买的 <b>加密货币</b><br/>
                    3. 选择您偏好的 <b>法币</b>，输入您想要支付的金额或想要购买的 <b>加密货币数量</b>，然后点击 <b>选择支付方式</b>。<br/>
                    4. 在 <b>支付方式</b> 中选择您偏好的第三方渠道，然后点击 <b>下一步</b><br/>
                    5. 如果您选择的加密货币不被该第三方渠道支持，您需要先通过所选第三方渠道购买 USDT，平台会自动将 USDT 兑换为您想要的加密货币。<br/>
                    <b>注意：</b>系统会弹出 <b>保证金余额提醒</b>，提示如订单保证金不足，将使用您交易账户的资金补足。请阅读提醒后点击 <b>下一步</b>。`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-buy-crypto-with-a-third-party-channel-in-taiwan/2.webp`,
                  },
                  {
                    type: "text",
                    content: `6. 预览您的购买信息并点击 <b>买入{crypto}</b><br/>
                    7. 订单完成后，您将在 <b>我的资产</b> 中收到加密货币<br/>
                    <b>注意：</b>该功能仅在您将 OKX App 升级至 6.90.0 或更高版本后可用。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "在网页端操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登录您的 <b>OKX 官网</b> 账户，选择 <b>买币 > 快速买币</b><br/>
                    2. 选择 <b>买入</b> 以及您想要购买的 <b>加密货币</b><br/>
                    3. 选择您偏好的 <b>法币</b>，输入您想要支付的金额或想要购买的 <b>加密货币数量</b>，然后点击 <b>买入{crypto}</b>。<br/>
                    4. 在 <b>支付方式</b> 中选择您偏好的第三方渠道购买加密货币，并点击 <b>下一步</b><br/>
                    5. 如果您选择的加密货币不被该第三方渠道支持，平台会自动先通过所选第三方渠道购买 USDT，然后再兑换为您想要的加密货币。<br/>
                    <b>注意：</b>系统会弹出 <b>保证金余额提醒</b>，提示如订单保证金不足，将使用您交易账户的资金补足。请阅读提醒后点击 <b>下一步</b>。
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-buy-crypto-with-a-third-party-channel-in-taiwan/3.webp`,
                  },
                  {
                    type: "text",
                    content: `6. 预览您的购买信息并点击 <b>买入{crypto}</b><br/>
                    7. 订单完成后，您将在 <b>我的资产</b> 中收到加密货币
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何通过第三方买卖加密货币？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 6,
        link: "how-do-i-buy-sell-crypto-with-a-third-party",
        subTopics: [
          {
            title: "谁可以通过法币通道买卖加密货币？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `任何注册了 OKX 账户、完成邮箱或手机号验证、在安全设置中设置了双重验证和资金密码，并完成身份认证的用户均可使用法币通道买卖加密货币。<br/><br/>
                    <b>注意：</b>您的第三方账户姓名需与 OKX 账户姓名一致。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "卖出加密货币后多久能收到法币？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `到账时间取决于法币商户的处理速度。如果选择通过银行账户收款，通常需要 1-3 个工作日；如通过数字钱包收款，通常几分钟内即可到账。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "什么是法币通道？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `法币通道是与 OKX 合作的第三方服务商，为用户提供买卖加密货币的选项。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "为什么我选择法币、加密货币和支付方式后没有可用的通道？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `可用通道会根据您的支付方式和地区而定。部分地区可能没有支持的服务商。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "为什么需要对法币服务商进行身份验证？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `法币服务商负责处理您的法币与加密货币交易。您需要在交易前完成其开户和身份验证流程。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "通过第三方买卖加密货币有交易限额吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `每个服务商会设定买卖限额。完成上述步骤后，您可在页面上查看各服务商的限额信息。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "多久可以收到加密货币？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `法币服务商会在您完成付款后发放加密货币。大部分结算通过链上完成，通常需要 1-30 分钟，具体取决于网络状况。<br/><br/>
                    部分服务商通过 OKX 直接进行链下结算，您在付款完成后即可收到加密货币。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何查看我的订单状态？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `您可在订单页面查看订单状态。大部分结算通过链上完成，通常 30 分钟内到账，具体取决于网络状况。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    spotTrading: [
      {
        title: "什么是限价单？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 158,
        link: "whats-a-limit-order",
        subTopics: [
          {
            title: "什么是限价单？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `限价单允许您以自己设定的价格或更优价格买入或卖出加密货币，具体取决于市场行情。<br/><br/>
                    主要优势在于，限价单可以确保您的订单不会以低于您设定价格的价格成交。这样，您可以等待市场达到目标价位，而不是接受当前市价。<br/><br/>
                    需要注意的是，限价单虽然有策略优势，但也存在订单可能只成交部分，甚至完全无法成交的风险。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "限价单如何运作？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `下达限价单时，您需要指定愿意成交的价格。设置后，您的订单会进入订单簿，等待市场价格达到您设定的限价。与市价单即时按当前市场价格成交不同，限价单只有在市场价格达到您的限价时才会成交。<br/><br/>
                    一旦市场价格达到您的限价，您的订单将以该限价或更优价格成交。<br/><br/>
                    由于限价单为订单簿提供了流动性，通常会享受更低的挂单手续费。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何设置限价？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `买入限价单只会在限价或更低价格成交，卖出限价单只会在限价或更高价格成交。<br/><br/>
                    例如，若当前 BTC/USDT 市价为 50,000，买入限价单的价格应低于 50,000，卖出限价单的价格应高于 50,000。<br/><br/>
                    如果您的限价设置在订单簿的错误一侧，订单会立即以市价成交，并产生更高的吃单手续费。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "加密货币盈亏分析（PnL）常见问题",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 158,
        link: "crypto-profit-loss-analysis-pnl-faq",
        subTopics: [
          {
            title: "1. 加密货币盈亏分析功能的作用是什么？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `加密货币盈亏分析功能帮助用户查看其加密资产的盈亏情况，并支持盈亏分享。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 是否会显示我持有的所有加密货币？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `不会。净值低于 10 美元的加密货币不会显示。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "3. 加密货币盈亏分析中的资产变动是实时的吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `资产数量是实时变动的，但盈亏数据有 5-10 分钟的延迟。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "4. 所有加密货币都支持盈亏分享吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `不是，目前稳定币暂不支持盈亏分享。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "5. 累计盈亏是如何计算的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `当加密资产总价值大于 10 美元时，系统会开始计算累计盈亏。如果发生了加密货币借贷，且借入币种的绝对价值大于 10 美元，该币种也会显示。<br/><br/>
                    此时累计盈亏 = 卖出/提现总价值的绝对值 - 买入/充值总价值的绝对值 - 当前持仓负债的绝对值
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "6. 平均成本是如何计算的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `平均成本 =（上一次买入或充值前的平均成本 × 数量 + 上一次买入或充值价格 × 数量）/ 上一次买入或充值后的余额
                    <br/><br/>
                    <b>注：</b>上一次充值价格为充值时的价格
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "7. 盈亏（PnL）是如何计算的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `盈亏 =（最新价格 - 平均成本）× 当前持仓数量
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "8. 盈亏百分比（PnL%）是如何计算的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `盈亏百分比 =（最新价格 - 平均成本）/ 平均成本
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "9. 加密货币盈亏分析的历史记录可以追溯到多久？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `历史数据自 2020 年 11 月 6 日起记录。该日期前持有且未卖出的加密货币，将以 2020 年 11 月 6 日 00:00 的价格计算。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "10. 永续/期货和保证金的盈亏会影响盈亏分析吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `会。基于加密货币的永续/期货未实现盈亏及保证金会影响当前持仓数量，并计入盈亏分析的计算中。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何使用订单线设置止盈/止损（TP/SL）？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 158,
        link: "how-do-i-set-up-tp-sl-with-the-order-line",
        description: `管理风险和锁定利润是成功交易的关键。通过订单线设置止盈（TP）和止损（SL）订单，可以让您在图表上直观地管理订单，并直接调整 TP/SL 水平，从而提升操作的精准度和效率。`,
        subTopics: [
          {
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `订单线功能是我们平台上的强大工具，帮助您做出明智调整，更好地管理交易。请按照以下步骤使用订单线设置 TP/SL：<br/><br/>
                    1. 打开所选交易对的图表，将鼠标悬停在图表上。订单线（虚线白色线）会显示在图表上。点击图表右侧的（+）按钮下单。
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-set-up-tp-sl-with-the-order-line/1.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 根据您的策略，选择下达限价单或添加提醒。`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-set-up-tp-sl-with-the-order-line/2.webp`,
                  },
                  {
                    type: "text",
                    content: `3. 输入您想要交易的订单数量，或根据百分比输入数量。`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-set-up-tp-sl-with-the-order-line/3.webp`,
                  },
                  {
                    type: "text",
                    content: `4. 下单后，您的挂单会显示在图表上。`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-set-up-tp-sl-with-the-order-line/4.webp`,
                  },
                  {
                    type: "text",
                    content: `5. 可直接在图表上通过<b>拖动 TP</b>（止盈）沿 y 轴调整挂单的 TP/SL。为帮助您更好地交易，我们还提供了预估盈亏。`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-set-up-tp-sl-with-the-order-line/5.webp`,
                  },
                  {
                    type: "text",
                    content: `6. 同样，您可以沿 y 轴移动 SL（止损）位置来调整止损。`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-set-up-tp-sl-with-the-order-line/6.webp`,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    tradingGeneralInfo: [
      {
        title: "如何一键反向持仓？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 158,
        link: "how-do-i-reverse-my-trading-position-with-one-tap",
        description: `在瞬息万变的市场中，快速响应价格变化至关重要。我们的<b>一键反向</b>功能可让您无需手动平仓和重新开仓，即刻将持仓方向反转（多头变空头或反之亦然）。这不仅节省时间，还能帮助您在行情突变时更灵活地应对。`,
        subTopics: [
          {
            title: "为什么要使用一键反向？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li><b>快速应对行情反转：</b>当市场趋势快速变化时，手动平仓再开仓会浪费宝贵时间。一键反向功能可让您通过一次操作立即切换持仓方向。</li>
                      <li><b>自动保持仓位规模：</b>反向功能会自动以与原持仓相同的数量和杠杆开新仓，无需重新计算或设置参数。</li>
                      <li><b>减少操作失误：</b>手动反向可能因输入数量或价格出错而导致失误，一键反向可自动完成操作，降低风险。</li>
                      <li><b>适合高频策略：</b>非常适合依赖快速决策和最小持仓间隔的剥头皮或突破交易者。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何使用一键反向？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 进入<b>交易</b> > <b>持仓</b><br/>
                      2. 选择您想要反向的持仓<br/>
                      3. 点击<b>反向</b>按钮（App 上为双箭头图标）
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-reverse-my-trading-position-with-one-tap/1.webp`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-reverse-my-trading-position-with-one-tap/2.webp`,
                  },
                  {
                    type: "text",
                    content: `4. 核对订单详情`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-reverse-my-trading-position-with-one-tap/3.webp`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-reverse-my-trading-position-with-one-tap/4.webp`,
                  },
                  {
                    type: "text",
                    content: `5. 确认后即可立即反向持仓<br/><br/>
                    系统会自动平掉您当前的持仓，并以相同数量在相反方向开新仓。
                    <br/><br/>
                    <b>注意：</b><br/><br/>
                    <ul>
                      <li>当您预判行情反转或需快速切换交易方向时可使用该功能。</li>
                      <li>建议在高流动性交易对中使用，以获得更顺畅的成交体验。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何查看我的交易历史？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 5,
        link: "how-do-i-review-my-trading-history",
        description: `回顾您的历史交易对于提升交易策略至关重要。通过我们的交易历史功能，您可以快速访问并筛选已成交订单，分析交易表现，从过往决策中学习——所有操作都集中在一个便捷的界面中。<br/><br/>
        无论您是日内交易者还是长期持有者，了解您的交易历史都能帮助您做出更明智的决策。`,
        subTopics: [
          {
            title: "为什么要使用该功能？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li><b>回顾过往订单：</b> 发现异常交易或手续费差异，随时掌握您的交易动态。</li>
                      <li><b>追踪盈利能力与风险敞口：</b> 通过分析进出场点位、数量和时机，评估哪些交易表现最佳及原因，有助于风险管理和优化未来表现。</li>
                      <li><b>简化记录与报税：</b> 保持准确的交易记录有助于报税或制作报表，网页版还支持导出功能，操作更便捷。</li>
                      <li><b>识别技术或行为模式：</b> 您可能会发现自己经常过早进场或在小幅回调时卖出，历史记录有助于识别并纠正这些习惯。</li>
                      <li><b>支持辅导与交流：</b> 如果您有导师或加入了交易小组，分享历史交易可以促进有意义的讨论和更快的提升。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何查看我的交易历史？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 进入 <b>资产</b> > <b>订单中心</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-review-my-trading-history/1.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 选择 <b>订单历史</b> 或 <b>成交历史</b>`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-review-my-trading-history/2.webp`,
                  },
                  {
                    type: "text",
                    content: `3. 可按日期、币种或合约筛选<br/>
                    4. 点击任意交易可查看完整成交详情<br/><br/>
                    <b>注意：</b><br/>
                    <ul>
                      <li>将最佳和最差的交易并列查看，便于发现规律。</li>
                      <li>使用日期筛选，比较不同市场行情下的表现。</li>
                      <li>（仅网页版）可导出数据，便于用外部工具深度分析。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何用风险回报工具评估我的盈利能力？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 5,
        link: "how-do-i-assess-my-profitability-with-the-risk-reward-tool",
        description: `风险回报工具是一项图表功能，旨在帮助交易者评估一笔交易的潜在盈利能力与其风险的关系。通过可视化潜在收益（回报）与潜在亏损（风险）之间的比例，交易者可以更明智地决定是否进出场。`,
        subTopics: [
          {
            title: "风险回报工具如何工作？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `在交易图表上应用风险回报工具后，您可以设置期望的入场点、止损位和止盈目标。该工具会自动计算并显示风险回报比，告诉您每承担一单位风险可获得多少潜在收益。这种可视化有助于判断交易是否符合您的风险承受能力和交易策略。`,
                  },
                ],
              },
            ],
          },
          {
            title: "为什么风险回报比在交易中很重要？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `理解风险回报比对于有效的风险管理至关重要。理想的风险回报比意味着潜在收益大于潜在风险，这对于长期交易成功非常关键。持续选择风险回报比理想的交易，即使不是每一笔都盈利，也能提升整体盈利能力。`,
                  },
                ],
              },
            ],
          },
          {
            title: "如何在平台上使用风险回报工具？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `在我们平台上使用风险回报工具的方法：<br/><br/>
                      1. 进入交易界面<br/>
                      2. 选择您感兴趣的交易对<br/>
                      3. 打开该交易对的图表工具<br/>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-assess-my-profitability-with-the-risk-reward-tool/1.webp`,
                  },
                  {
                    type: "text",
                    content: "4. 在图表工具栏中找到并选择 <b>风险回报</b> 工具",
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-assess-my-profitability-with-the-risk-reward-tool/2.webp`,
                  },
                  {
                    type: "text",
                    content: `5. 在图表上点击设置入场点，然后拖动设置止损和止盈位置<br/>
                      6. 工具会根据您的设置自动显示计算出的风险回报比。
                      `,
                  },
                ],
              },
            ],
          },
          {
            title: "常见问题",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<h4><b>风险回报工具可以自定义设置吗？</b></h4><br/>
                    可以，风险回报工具支持多种自定义选项。您可以调整颜色、标签等视觉效果，也可以直接在工具中精确设置入场、止损和止盈的具体价格，方便个性化规划。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "风险回报工具支持桌面端和移动端吗？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `风险回报工具目前主要在桌面端交易平台提供。移动端用户虽然功能有限，但仍可通过手动计算价格区间和使用其他图表工具来分析风险与回报。`,
                  },
                ],
              },
            ],
          },
          {
            title: "风险回报工具在波动市场中有何帮助？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `在波动较大的市场中，价格变动迅速且不可预测。风险回报工具帮助交易者设定明确的风险和目标利润界限，促进纪律性交易。通过可视化潜在结果，交易者能避免冲动决策，坚持既定交易计划，尤其适用于高波动行情。`,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何分享订单参数？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 3,
        link: "how-do-i-share-order-parameters",
        description: `分享您的订单参数是一项有助于提升交易者之间协作的实用功能。无论您是想交流交易策略、讨论市场趋势，还是寻求他人反馈，我们都为您提供了安全高效的订单详情分享方式。这样无需手动解释，确保交易讨论的准确性和清晰度。<br/><br/>
        通过该功能，您可以快速生成可分享的链接或订单详情截图，便于展示您的交易设置、提供交易见解，或与他人共同分析市场走势。无论您是向有经验的交易者学习的新手，还是指导他人的专家，这一工具都能帮助您高效交流、优化交易策略。
        `,
        subTopics: [
          {
            title: "为什么要使用订单分享功能？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li><b>高效沟通：</b>无需手动输入订单详情，只需几秒即可生成并分享。</li>
                      <li><b>提升协作：</b>轻松与其他交易者讨论交易设置、市场情况和执行策略。</li>
                      <li><b>准确透明：</b>清晰说明交易参数，减少误解。</li>
                      <li><b>节省时间：</b>通过分享一个链接或图片，避免反复复制粘贴多项信息。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何使用订单参数进行分享？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `请按照以下步骤快速高效地分享您的订单详情：<br/>
                      1. <b>进入交易页面：</b>前往<b>交易</b>板块，在这里可以查看您的当前和挂单订单。<br/>
                      2. <b>选择要分享的订单：</b>找到您想要分享的具体订单，可以是当前、已完成或挂单，包含您想讨论的交易详情。<br/>
                      3. <b>点击分享选项：</b>在订单详情面板中，找到<b>分享订单</b>选项。该功能可生成可分享的链接或订单详情的图片。<br/>
                      4. <b>选择分享方式：</b>您可以选择：<br/>
                      <ul>
                        <li><b>复制分享链接：</b>适合通过聊天、邮件或社交媒体发送订单详情。</li>
                        <li><b>下载订单详情图片：</b>适合在讨论、论坛或演示中分享。</li>
                      </ul>
                      5. <b>与他人分享：</b>生成订单详情后，将链接或图片发送给您的交易群组、导师或朋友，便于清晰有序地讨论您的交易思路。<br/><br/>
                      使用我们的订单分享功能，您可以更高效地参与交易讨论，获取专家建议，优化您的交易策略，无需繁琐操作。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    convert: [
      {
        title: "什么是 OKX 快捷兑换？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 1792,
        link: "whats-okx-convert",
        subTopics: [
          {
            title: "1. 什么是快捷兑换？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `快捷兑换简化了加密货币兑换流程，无需多次交易或频繁在账户间转账，为您带来流畅的体验。同时，兑换门槛低于现货市场，支持小额兑换。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 快捷兑换与现货交易有何不同？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `快捷兑换采用报价模式，与现货交易的撮合成交模式不同，因此无交易手续费和滑点。因此，报价价格与现货市场价格可能存在差异。您只需确认价格即可一键完成兑换，无需了解现货市场运作，实际到账金额与预览一致。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "3. OKX 支持兑换哪些加密货币？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `通过快捷兑换，您可以兑换平台上大多数加密货币。操作灵活便捷，例如可将泰达币（USDT）兑换为比特币（BTC）、以太坊（ETH）等，或将任意余额兑换为您偏好的币种。只需在下拉菜单中选择币对，即可获取实时汇率。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "4. 单笔兑换的最小和最大额度是多少？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `最小额度接近 0，支持低门槛小额兑换。<br/><br/>
                    最大额度取决于具体币种。您可输入金额并点击<b>兑换</b>预览结果。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "快捷兑换常见问题",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 1225,
        link: "convert-faq",
        subTopics: [
          {
            title: "1. 为什么提示余额不足？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `使用快捷兑换时，您的资金账户需有足够的加密货币余额。但无需将资产从交易账户转入资金账户。如提示资金账户余额不足，请确保已选择资金账户和交易账户。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 如何充值加密货币？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `快捷兑换支持资金账户和交易账户余额。如您的交易账户余额充足，可直接选择<b>可用加密货币</b>，并同时选择<b>资金账户和交易账户</b>完成操作。
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/convert-faq/1.webp`,
                  },
                  {
                    type: "text",
                    content: `
                    若资金账户和交易账户余额均不足，可选择<b>可用加密货币</b>，点击<b>充值</b>，先向账户充值后再进行兑换操作。
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/convert-faq/2.webp`,
                  },
                ],
              },
            ],
          },
          {
            title: "3. 兑换后的加密货币在哪里查看？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `兑换所得币种将存入您的资金账户，可在交易记录中查看。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "4. 如何查看我的兑换记录？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `您可在快捷兑换页面点击<b>记录</b>查看交易记录。也可前往<b>资产 > 历史 > 资产</b>，筛选<b>兑换类型</b>进行查看。
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/convert-faq/3.webp`,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何进行快捷兑换？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 1044,
        link: "how-do-i-convert-my-crypto",
        subTopics: [
          {
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 打开<b>OKX App</b>，选择<b>交易 > 快捷兑换</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-convert-my-crypto/1.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 在<b>兑换自/兑换至</b>区域选择可用加密货币<br/>
                    3. 输入兑换数量，点击<b>预览</b>查看订单详情<br/>
                    4. 点击<b>兑换</b>完成订单
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-convert-my-crypto/2.webp`,
                  },
                  {
                    type: "text",
                    content: `<b>注意：</b>
                    <ul>
                      <li>仅显示支持快捷兑换的加密货币。</li>
                      <li>汇率每 10 秒更新一次，确保您获得最新价格。如未在 10 秒内点击<b>兑换</b>，需点击<b>刷新</b>获取最新汇率后完成订单。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    liquidMarketplace: [
      {
        title: "大宗交易基础知识",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 1044,
        link: "block-trading-basics",
        subTopics: [
          {
            title: `什么是大宗交易？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `大宗交易是指大额、私下协商的证券交易。这类交易在机构投资者、对冲基金和高净值个人中较为常见，他们通常会投入大量资金。当在交易所执行大额订单时，交易者可能会影响市场并导致价格滑点。作为替代，通过私下协商，交易者可以向做市商发出报价请求（RFQ），提前确定结算价格。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: `什么是 RFQ？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `RFQ（报价请求）是一种电子通知，发送给做市商，表达交易特定标的或策略的意向。RFQ 发送后，做市商会收到提醒，并被要求对所请求的策略进行报价（买价和卖价）。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: `大宗交易的最小规模是多少？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `大宗交易的最小名义金额为 50,000 美元或等值金额。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: `为什么 RFQ 生成器上的组合价格与做市商期望我支付的价格不同？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `生成器上显示的组合价格基于订单簿最新买卖价的中间价。然而，大宗交易是在订单簿之外，由买方和做市商私下协商完成的。因此，做市商给您的报价不一定与订单簿上的价格一致。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "如何注册并开通大宗交易？",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 63,
        link: "how-do-i-sign-up-and-onboard-for-block-trading",
        subTopics: [
          {
            title: `如何注册 OKX 大宗交易？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `首先，您需要一个 OKX 账户。关于如何在我们平台申请账户，请点击此处了解详情。拥有账户后，开通大宗交易非常简单！首先，充值法币或加密货币，确保您的资产达到 20 万美元的最低要求。您可以在这里查看详细说明。然后，在顶部导航栏的<b>交易</b>菜单中选择<b>Liquid marketplace</b>，进入欢迎页面，点击“开始交易”即可。只要满足最低要求，点击后系统会自动将您注册为 Taker，您就可以开始提交 RFQ 并完成您的首笔大宗交易！
                    <br/><br/>
                    我们期望做市商具备充足的资产和专业能力，能够提供合法、及时且有竞争力的报价，因此我们会对潜在做市商进行严格审核。若您已拥有账户，请联系您的客户经理申请做市商；如为新用户且有意成为做市商，请填写此表单。若我们认为您符合条件，团队会与您联系并协助后续流程。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: `使用 OKX 大宗交易前需要对账户做哪些调整？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `除满足最低资产要求外，您无需对现有账户做任何更改！我们支持所有账户模式、本地货币和保证金模式。请注意，通过我们大宗交易提交的订单默认采用净额模式（Net mode），无论您在平台其他场景选择了何种模式。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "发生交易错误时该怎么办",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 90,
        link: "what-to-do-in-the-event-of-a-trade-error",
        subTopics: [
          {
            title: `“交易错误”是什么意思？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `交易错误是指在诚信前提下发生的错误交易，例如在同时与多个对手方交易时，将某一用户的交易误认为另一用户的交易。如果交易后价格短时间内反向波动，或在执行前未做充分检查，则不视为交易错误。我们期望 OKX 大宗交易用户具备经验和专业能力，因此会花时间了解如何正确使用平台和产品，在提交和接受报价时保持谨慎并做好检查。<br/><br/>
                    OKX 对交易错误不承担任何责任或经济赔偿。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: `发生交易错误后我该如何处理？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `最好的做法是尽快联系您的对手方，协商解决方案。OKX 无法作废您与其他用户场外（OTC）达成的交易，解决交易错误的唯一方式是与对手方协商如何处理。我们鼓励用户在沟通和解决此类问题时展现专业素养，以促进平台各方之间的信任和尊重。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: `如果对手方是匿名用户，发生交易错误怎么办？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如遇此情况，请联系您的客户经理或通过您常用的平台联系客服。我们会在尊重对方匿名意愿的前提下，代您向对手方说明情况并协助推动解决方案。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
      {
        title: "报价排序",
        date: "2025-07-14",
        postDate: { title: "发布时间", date: "2025-07-13" },
        likes: 8,
        link: "quote-sorting",
        subTopics: [
          {
            title: `OKX 大宗交易如何确定 RFQ 看板上首行显示的“最佳报价”？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `最佳买价和卖价会被独立于做市商排序至顶部。这意味着最佳买价和最佳卖价可能分别来自不同的做市商。<br/><br/>对于所有报价币种相同的 RFQ，最佳买价即为最高值，最佳卖价为最低值。若有两个相同报价，提交时间更早的优先排序。对于包含多种报价币种的 RFQ，我们会先将每腿价格换算为美元，再按上述逻辑排序：最佳买价为最高值，最佳卖价为最低值。我们理解并认可该方法可能无法为所有 Taker 提供最优排序，因此建议用户在处理复杂 RFQ 时，结合自身情况评估所有报价，选择最适合自己的。<br/><br/>网站仅显示前三条买卖报价。如需查看更多报价，请通过 API 查询所有做市商报价。<br/><br/>若您的 RFQ 活跃报价不足三条，已过期和已取消的报价也会显示在 RFQ 看板上。活跃报价始终优先于已过期和已取消报价。对于相同的已过期或已取消报价，提交时间更早的优先排序。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: `我看到多个匿名做市商为我的 RFQ 报价，但过期后只显示一个“ANON”台头的过期报价，为什么没有显示所有匿名做市商的过期报价？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `为保护希望保持匿名的做市商，我们不会在 RFQ 看板上显示超过一条匿名已过期或已取消报价。如果有多个做市商匿名报价，过期或取消后会被视为同一做市商的报价，统一排序在所有活跃报价之后。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免责声明",
          description: `本内容仅供参考，部分产品可能在您所在地区无法使用。内容不构成（i）投资建议或推荐；（ii）购买、出售或持有加密/数字资产的要约或招揽；（iii）财务、会计、法律或税务建议。加密/数字资产（包括稳定币和 NFT）风险较高，价格波动大。请根据自身财务状况谨慎考虑是否适合交易或持有。如有疑问，请咨询您的法律/税务/投资专业人士。文中信息（包括市场数据和统计信息，如有）仅供一般参考。我们已尽合理努力准备数据和图表，但不对其中的事实错误或遗漏承担责任。OKX Web3 钱包和 OKX NFT 市场受 www.okx.com 上的独立服务条款约束。
            <br/><br/>
            © 2025 OKX。本文可全文转载或分发，或摘录 100 字以内用于非商业用途。转载全文须注明：“本文版权归 OKX 所有，已获授权使用。” 摘录须注明文章名称及出处，例如“文章名称，[作者名，如适用]，© 2025 OKX。” 禁止改编或其他用途。`,
        },
      },
    ],
    faqGroups: [
      {
        title: "Pay",
        slug: "pay",
        icon: "el-icon-wallet",
        description: "Pay 的激活、使用和奖励活动",
        items: [
          {
            itemTitle: "Pay 常见问题",
            description: "Pay 的激活、使用和奖励活动",
          },
        ],
      },
      {
        title: "账号及安全设置",
        slug: "account-security",
        icon: "el-icon-lock",
        description: "账号及安全设置",
        items: [
          {
            itemTitle: "App下载/更新",
            description: "欧易App下载及更新指南",
          },
          {
            itemTitle: "个人身份认证",
            description: "个人身份验证指南",
          },
          {
            itemTitle: "账号管理",
            description: "账号迁移、冻结，安全设置修改等问题",
          },
          {
            itemTitle: "企业机构认证",
            description: "企业认证指南",
          },
        ],
      },
      {
        title: "防骗专栏",
        slug: "anti-fraud",
        icon: "el-icon-warning",
        description: "防范投资交易等诈骗",
        items: [
          {
            itemTitle: "防范投资交易等诈骗",
            description: "了解各类诈骗手法和防范措施， 如线下交易诈骗、假冒官方、诱导投资等",
          },
          {
            itemTitle: "防范账户、钱包被盗",
            description: "了解盗窃钱包、账户的手法和防范措施，如木马攻击、钓鱼链接等",
          },
        ],
      },
      {
        title: "充/提币",
        slug: "deposit-withdraw",
        icon: "el-icon-sort",
        description: "充/提币",
        items: [
          {
            itemTitle: "充币",
            description: "把数字资产从钱包或其他平台转入欧易",
          },
          {
            itemTitle: "提币",
            description: "把数字资产从欧易转出至钱包或其他平台",
          },
          {
            itemTitle: "储备金证明",
            description: "确认您在欧易资产的安全",
          },
        ],
      },
      {
        title: "买/卖数字资产",
        slug: "buy-sell-crypto",
        icon: "el-icon-shopping-cart-2",
        description: "买/卖数字资产",
        items: [
          {
            itemTitle: "买卖币基础教程",
            description: "通过 C2C 市场直接购买/出售数字资产",
          },
          {
            itemTitle: "买卖币商家规则",
            description: "C2C 商家发布委托单及相关管理规则",
          },
          {
            itemTitle: "买卖币订单问题",
            description: "无法付款等买卖币遇到的问题及如何申诉",
          },
          {
            itemTitle: "买卖币风控问题",
            description: "了解买卖币被风控原因及如何处理",
          },
        ],
      },
      {
        title: "交易",
        slug: "trading",
        icon: "el-icon-data-line",
        description: "交易",
        items: [
          {
            itemTitle: "现货交易",
            description: "了解如何在欧易进行现货、杠杆交易",
          },
          {
            itemTitle: "合约交易",
            description: "了解如何在欧易进行永续、交割、期权交易",
          },
          {
            itemTitle: "跟单交易",
            description: "复制 交易员们的交易模式，一键开始赚钱",
          },
          {
            itemTitle: "策略交易",
            description: "了解多种智能策略，助您轻松获利",
          },
        ],
      },
      {
        title: "金融业务",
        slug: "financial-services",
        icon: "el-icon-coin",
        description: "金融业务",
        items: [
          {
            itemTitle: "结构化产品",
            description: "通过创新型金融工具赚取收益",
          },
          {
            itemTitle: "链上赚币",
            description: "去中心化协议的收益工具，通过质押或流动性操作，获得链上收益",
          },
          {
            itemTitle: "赚币",
            description: "参与多种理财产品，闲置资金赚取收益",
          },
          {
            itemTitle: "Jumpstart",
            description: "了解并投资新的数字资产项目",
          },
        ],
      },
      {
        title: "Web3 钱包",
        slug: "web3-wallet",
        icon: "el-icon-wallet",
        description: "Web3 钱包",
        items: [
          {
            itemTitle: "钱包",
            description: "探索元宇宙、DeFi 等丰富多彩的去中心化世界",
          },
          {
            itemTitle: "发现更多",
            description: "探索流行的 DeFi、DEX、GameFi、NFT，以及查看行业资讯并使用常用工具",
          },
          {
            itemTitle: "去中心化金融",
            description: "发现优质的 DeFi 项目和最优的投资组合",
          },
          {
            itemTitle: "NFT 市场",
            description: "探索/玩转 NFT 交易、创作、发行与跨平台交易",
          },
        ],
      },
      {
        title: "邀请好友与节点计划",
        slug: "referral-rewards",
        icon: "el-icon-present",
        description: "邀请好友与节点计划",
        items: [
          {
            itemTitle: "欧易节点",
            description: "了解欧易节点计划，赚取更多佣金",
          },
          {
            itemTitle: "邀请好友",
            description: "邀请好友，赚取更多奖励",
          },
          {
            itemTitle: "奖励中心",
            description: "参与活动，赢更多惊喜奖励",
          },
        ],
      },
      {
        title: "其他",
        slug: "others",
        icon: "el-icon-more",
        description: "其他",
        items: [
          {
            itemTitle: "其他问题",
            description: "其他常见问题",
          },
        ],
      },
    ],
    notices: [
      "新币种上线",
      "币对下线",
      "交易规则更新",
      "充提暂停/恢复公告",
      "C2C 公告",
      "Web3"
    ],
    docs: [
      "基础交易规则介绍",
      "风控规则",
      "现货杠杆交易",
      "永续合约产品文档",
      "交割合约产品文档",
      "期权合约产品文档"
    ],
    moreHelps: [
      {
        title: "在线沟通",
        icon: "el-icon-chat-dot-round",
        desc: "与欧易客服在线沟通，我们为您提供全天候的帮助与支持。",
        link: "/support/chat"
      },
      {
        title: "安全漏洞反馈",
        icon: "el-icon-document",
        desc: "如果您发现安全问题或漏洞，请向我们报告。",
        link: "/support/security"
      },
      {
        title: "协议条款",
        icon: "el-icon-document-copy",
        desc: "在这里，可查阅我们平台的使用条款、规则和指南。",
        link: "/terms"
      },
    ],
  },
};
