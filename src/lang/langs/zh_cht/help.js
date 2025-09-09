export default {
  helpCenter: {
    title: "幫助中心",
    support24h: "24小時客服支持",
    searchPlaceholder: "搜尋幫助內容...",
    selfService: "自助服務",
    hotQuestion: "熱門問題",
    newUserGuide: "新手必讀",
    commonQuestions: "常見問題",
    announcement: "公告",
    docss: "產品文檔",
    moreHelp: "還需更多幫助？",
    updatedAt: "更新於",
    seeMore: "查看更多",
    section: {
      breadcrumb: {
        supportCenter: "支援中心",
        faq: "常見問題",
      },
      search: {
        placeholder: "搜尋常見問題文章",
      },
      categories: {
        gettingStarted: "新手指南",
        topQuestions: "熱門問題",
        pay: {
          title: "支付",
          children: {
            payGeneralInfo: "支付基本信息",
          },
        },
        accountSecurity: {
          title: "賬戶、安全和驗證",
          children: {
            individualVerification: "個人驗證",
            accountManagementSecurity: "賬戶管理和安全",
            institutionalOnboarding: "機構入駐",
          },
        },
        riskFraud: {
          title: "風險和欺詐",
          children: {
            fraudPrevention: "欺詐預防",
            accountWalletSafeguard: "賬戶和錢包保護措施",
          },
        },
        depositWithdrawal: {
          title: "充值和提現",
          children: {
            cryptoDeposit: "加密貨幣充值",
            cryptoWithdrawal: "加密貨幣提現",
            cashDeposit: "現金充值",
          },
        },
        buySell: {
          title: "買賣加密貨幣",
          children: {
            debitCreditCards: "借記卡和信用卡",
            thirdPartyPayment: "第三方支付渠道",
          },
        },
        trading: {
          title: "交易",
          children: {
            spotTrading: "現貨交易",
            tradingGeneralInfo: "交易基本信息",
            convert: "兌換",
            liquidMarketplace: "流動性市場",
          },
        },
        web3Wallet: {
          title: "Web3錢包",
          children: {
            wallet: "錢包",
            discover: "發現",
            defi: "DeFi",
            marketplace: "市場",
            trade: "交易",
          },
        },
        programsPromotions: {
          title: "項目和促銷",
          children: {
            referrals: "推薦",
            rewards: "獎勵",
          },
        },
        others: {
          title: "其他",
          children: {
            miscellaneous: "雜項",
          },
        },
      },
      pagination: {
        showing: "顯示",
        of: "共",
        articles: "篇文章",
      },
      noArticles: "此部分未找到文章。",
    },
    // 自助服務
    selfServices: [
      { title: "充幣未到賬", icon: "pi pi-download" },
      { title: "提幣未到賬", icon: "pi pi-upload" },
      { title: "修改身份驗證應用", icon: "pi pi-shield" },
      { title: "官方渠道驗證", icon: "pi pi-link" },
      { title: "營運狀況", icon: "pi pi-cog" },
      { title: "修改手機號", icon: "pi pi-mobile" },
      { title: "修改郵箱地址", icon: "pi pi-envelope" },
      { title: "修改登錄密碼", icon: "pi pi-lock" },
      { title: "凍結賬號", icon: "pi pi-pause" },
      { title: "關閉賬號", icon: "pi pi-times-circle" },
      { title: "加入已預約的視頻通話", icon: "pi pi-calendar" },
      { title: "我的客服工單", icon: "pi pi-ticket", link: "/my/workOrder" },
    ],
    // 熱門問題
    hotQuestions: [
      {
        title: "如何在 iPhone 上下載應用？",
        date: "2025-06-04",
        postDate: { title: "發佈於", date: "2025-06-03" },
        likes: 1982,
        link: "how-to-download-the-app-on-iphone",
        descriptions:
          "您可以通過兩種方式在 iPhone 上下載本平台應用。掃描官網二維碼下載，或參考下方圖文在 App Store 下載歐易 App：",
        subTopics: [
          {
            title: "1. 官方蘋果 App 下載步驟",
            description: [
              {
                items: [
                  { type: "text", content: "<b>1. 進入 App Store</b>" },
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
                    content: "<b>2. 點擊個人頭像進入 Apple ID 帳戶頁面</b>",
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
                    content: "<b>3. 點擊頭像，找到國家/地區設置</b>",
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
                  { type: "text", content: "<b>4. 選擇您的國家/地區</b>" },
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
                      "<b><i>如果您還沒有 Apple ID，可按照下方步驟註冊（註冊需遵守蘋果服務條款）。</i></b>",
                  },
                ],
              },
            ],
          },
          {
            title: "2. 註冊新的 Apple ID",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content:
                      "<b>1. 訪問蘋果官網：https://appleid.apple.com/account</b>",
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
                      "<b>2. 點擊個人帳戶圖標，進入 Apple ID 帳戶頁面</b>",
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
                  { type: "text", content: "<b>3. 選擇您的國家/地區</b>" },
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
                    content: "<b>4. 填寫可接收驗證碼的郵箱和手機號</b>",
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
                      "<b>5. 輸入郵箱和手機收到的驗證碼後，即可成功註冊 Apple ID</b>",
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
            title: "3. 在 App Store 搜尋並下載 OKX",
            description: [
              {
                items: [
                  { type: "text", content: "<b>1. 打開 App Store</b>" },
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
                    content: "<b>2. 點擊頭像進入 Apple ID 帳戶頁面</b>",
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
                    content: "<b>3. 進入帳戶設置，找到「國家/地區」選項</b>",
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
                    content: "<b>4. 確認您的國家或地區</b>",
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
                    content: "<b>5. 搜尋「歐易」並完成下載</b>",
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
                      "<b>iOS 官方 App 開發者為「OKX MALTA LTD」，其他開發者均為假冒。請務必認準，避免下載假冒應用導致資產損失。</b>",
                  },
                ],
              },
            ],
            tips: [
              {
                title: "<b>溫馨提示：</b>",
                description: [
                  {
                    text: "如已創建錢包，請務必在更新或卸載應用前妥善備份。如未妥善備份，錢包遺失後將無法找回資產。",
                  },
                  {
                    text: "如已創建無密鑰錢包，請在更新或卸載 App 前確認：① 綁定無密鑰錢包的交易所帳戶可正常登入；② 雲備份密碼可記住。如忘記雲密碼，將無法通過雲端恢復無密鑰錢包，建議妥善保存雲備份密碼。",
                  },
                ],
              },
            ],
          },
          {
            title: "4. 掃描官網二維碼下載安裝",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content:
                      "打開官網，點擊下載圖標，用手機掃描二維碼。建議使用 Google 瀏覽器或手機自帶瀏覽器掃碼，微信掃碼可能導致網頁無法訪問。",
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
                title: "<b>溫馨提示：</b>",
                description: [
                  {
                    text: "如在下載過程中遇到問題，可聯繫我們尋求幫助。",
                  },
                  {
                    text: "如為安卓用戶，請查看：安卓 App 下載常見問題（含連結）",
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description:
            "本文僅供參考，不構成（i）投資建議或投資推薦；（ii）購買、出售或持有數字資產的要約或招攬；（iii）財務、會計、法律或稅務建議。持有數字資產（包括穩定幣和 NFT）風險較高，價格可能大幅波動。請根據自身財務狀況謹慎考慮是否適合交易或持有數字資產。如有具體情況，請諮詢您的法律/稅務/投資專業人士。請您自行了解並遵守當地適用法律法規。",
        },
      },
      {
        title: "如何防範以「OKX」名義發送的釣魚簡訊？",
        date: "2025-06-18",
        postDate: { title: "發佈於", date: "2025-06-17" },
        likes: 54841,
        link: "how-do-i-stay-safe-from-phishing-sms-using-the-name-okx",
        description: `隨著數字詐騙手法不斷升級，騙子正以越來越隱蔽的方式針對用戶。近期出現了一種新型手法：<b>以「OKX」名義發送的釣魚簡訊</b>。這些假簡訊不僅內容具有誤導性，外觀上也極具迷惑性，常常與我們真實的簡訊通知混在同一對話框中。<br /><br />下文將為您詳細解析這些騙局的運作方式、為何如此具有欺騙性，以及您可以採取哪些措施來<b>保護自己和您的數字資產</b>。`,
        subTopics: [
          {
            title: "發生了什麼？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `近期我們收到用戶反饋，<b>收到以「OKX」為發件人名義的詐騙簡訊</b>。這些釣魚簡訊偽裝成官方通知，內容緊急，誘導用戶快速操作而不加核實，製造緊張和恐慌感。`,
                  },
                ],
              },
            ],
          },
          {
            title: "為什麼這些簡訊如此具有欺騙性？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `由於簡訊技術限制，發件人名稱很容易被偽造。這樣，詐騙簡訊就能<b>與您真實的 OKX 通知並列顯示</b>，如登入、提幣等提醒，<b>讓人難以一眼分辨真偽</b>。這種簡訊發件人偽造手法使釣魚攻擊更具危險性和迷惑性。`,
                  },
                ],
              },
            ],
          },
          {
            title: "釣魚簡訊是如何運作的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `這些騙局的主要目的是<b>誘騙您洩露敏感資訊</b>，如帳戶登入資訊、密鑰或驗證碼，或<b>誘導您點擊惡意連結</b>，跳轉到偽造的釣魚網站竊取資料。有時簡訊還會<b>提供虛假的「客服」電話</b>，如您撥打，將接通冒充客服的騙子，對方會引導您進行虛假驗證，最終導致錢包被盜。`,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-stay-safe-from-phishing-sms-using-the-name-okx/1.webp",
                  },
                  {
                    type: "text",
                    content: `<i>釣魚簡訊示例：這些<b>並非 OKX 官方簡訊</b>，回覆可能導致<b>帳戶被盜或資產損失</b>。</i>`,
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
            title: "我該如何保護自己？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `保持警覺和資訊透明非常重要。以下是一些簡單但有效的防騙建議：`,
                  },
                ],
              },
            ],
          },
          {
            title: "建議您這樣做：",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                    <li><b>務必通過 OKX App 或官網核實資訊</b>，不要僅憑簡訊判斷。</li>
                    <li><b>開啟雙重驗證（2FA）</b>，提升帳戶安全性。</li>
                    <li><b>定期在 App 內檢查登入裝置和 IP</b>，發現異常及時處理。</li>
                    <li><b>僅保存並使用 OKX 官網（https://www.okx.com/）</b>，並從正規應用商店下載 App。</li>
                    <li>如有疑問，<b>通過 App 聯繫 OKX 官方客服</b>獲取幫助。</li>
                  </ul>`,
                  },
                ],
              },
            ],
          },
          {
            title: "請勿這樣做：",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li>不要點擊可疑或陌生簡訊中的連結。</li>
                      <li>不要撥打簡訊中的電話，除非已通過官方渠道核實。</li>
                      <li>不要向任何人洩露密碼、2FA 驗證碼或錢包密鑰，即使對方自稱 OKX 官方。</li>
                      <li>不要從未知或非官方渠道下載 App、插件或錢包。</li>
                    </ul>
                    <br/>
                    隨著騙子手法升級，保持警覺和資訊透明是最好的防線。即使是有經驗的用戶也可能因疏忽而中招。
                    <br/><br/>
                    請牢記：
                    <br/><br/>
                    <b>OKX 永遠不會要求您通過簡訊中的電話或連結驗證帳戶。</b>
                    <br/><br/>
                    如有疑問，請暫停操作，通過 OKX App 或官網核實。多一分謹慎，守護您的全部資產。
                    <br/><br/>
                    祝您安全無憂。
                    <br/><br/>
                    您可在此處核查官方渠道真實性，如有疑問，<b>請聯繫 OKX 官方客服</b>，我們隨時為您服務。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能在您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密/數字資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密/數字資產（包括穩定幣和 NFT）風險較高，價格波動大。請根據自身財務狀況謹慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律/稅務/投資專業人士。文中資訊（包括市場數據和統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據和圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包和 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」 摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」 禁止改編或其他用途。`,
        },
      },
      {
        title: "如何查找我的充值地址和標籤/備註？",
        date: "2025-05-07",
        postDate: { title: "發佈於", date: "2025-05-06" },
        likes: 4880,
        link: "how-do-i-find-my-deposit-address-and-tag-memo-comment",
        description: `當您從第三方交易所或非託管錢包向本平台充值時，您需要充值地址，有些幣種還需填寫標籤/備註。以下是查找充值地址和標籤/備註的方法。`,
        subTopics: [
          {
            title: "在 App 上操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 打開 OKX App，選擇<b>充值加密貨幣</b><br/>
                    2. 選擇您要充值的<b>幣種</b>，並選擇指定的充值網絡<br/>
                    3. 如需填寫標籤/備註，頁面會顯示<b>充值地址</b>和<b>標籤/備註</b><br/>
                    <b>注意：</b>如所選幣種需填寫標籤/備註，需先閱讀並確認<b>充值提醒</b>後才能查看充值詳情。<br/>
                    4. 可點擊<b>複製</b>，複製充值地址和標籤/備註，或點擊<b>分享</b>發送給親友`,
                  },
                ],
              },
            ],
          },
          {
            title: "在網頁端操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登入 <b>okx.com</b>，進入<b>資產</b>，選擇<b>充值</b><br/>
                    2. 選擇您要充值的<b>幣種</b>，並選擇指定的<b>充值網絡</b><br/>
                    3. 如需填寫標籤/備註，頁面會顯示<b>充值地址</b>和<b>標籤/備註</b><br/>
                    <b>注意：</b>如所選幣種需填寫標籤/備註，需先閱讀並確認<b>充值提醒</b>後才能查看充值詳情。<br/>
                    4. 可點擊<b>複製</b>，複製充值地址和標籤/備註，或點擊<b>分享</b>發送給親友
                    <br/><br/>
                    <b>注意：</b>
                    <br/><br/>
                    <ul>
                      <li>複製充值地址和標籤/備註，貼到您選擇的平台提幣頁面，按提示完成充值。</li>
                      <li>確保所選平台的提幣網絡與本平台充值地址一致。</li>
                      <li>並非所有幣種和網絡都需要標籤/備註。如需填寫，請務必填寫完整，否則可能導致資產損失；如無需填寫，僅填寫充值地址即可。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能在您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密/數字資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密/數字資產（包括穩定幣和 NFT）風險較高，價格波動大。請根據自身財務狀況謹慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律/稅務/投資專業人士。文中資訊（包括市場數據和統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據和圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包和 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」 摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」 禁止改編或其他用途。`,
        },
      },
      {
        title: "邀請返傭計劃常見問題",
        date: "2025-07-14",
        postDate: { title: "發佈於", date: "2025-07-13" },
        likes: 8474,
        link: "referral-program-faq",
        description: `<b>注意：</b>本活動不適用於 OKX 新加坡用戶。`,
        subTopics: [
          {
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `專屬邀請獎勵
                    <br/><br/>
                    邀請好友加入 OKX，即可獲得專屬獎勵。
                    <br/><br/>
                    <ul>
                      <li>每期邀請活動獎勵可能不同。例如，我們可能提供最高價值隨機獎勵，或每個合格邀請固定獎勵。登入帳戶並訪問邀請頁面可查看您可獲得的獎勵。</li>
                      <li>隨機獎勵可能包括等值加密貨幣、返傭卡、交易贈金或合約券等。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "邀請獎勵資格",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `邀請好友通過您的邀請碼註冊 OKX 帳戶，完成以下簡單任務即可獲得獎勵：
                    <ul>
                      <li>通過您的專屬邀請連結註冊。</li>
                      <li>完成身份認證。</li>
                      <li>完成充值任務：好友需在活動期間完成指定金額的交易。</li>
                    </ul>
                    <br/>
                    <b>注意：</b>該邀請功能並非對所有用戶開放，具體以頁面顯示為準。參與者需使用 6.66.0 及以上版本 App 才可參與本活動。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "常見問題",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<h4><b>如何邀請好友？</b></h4>
                    <br/>
                    <b>網頁版</b><br/>
                    <ul>
                      <li>登入 <b>okx.com</b>，進入<b>邀請返傭</b>頁面（可在<b>更多</b> > <b>邀請返傭</b>中找到）。</li>
                      <li>複製您的邀請碼或邀請連結，分享給好友。</li>
                    </ul>
                    <b>App 端</b><br/>
                    <ul>
                      <li>登入<b>OKX App</b>，進入<b>個人中心 > 邀請返傭</b>。</li>
                      <li>複製您的邀請碼或邀請連結，分享給好友。</li>
                    </ul>
                    <br/><br/>
                    <b>注意：</b>
                    <ul>
                      <li>您可在邀請記錄頁面領取返傭獎勵。好友獎勵需在當前活動期內領取。</li>
                      <li>邀請好友數量不限，但每期最多可領取 3 次返傭獎勵。</li>
                      <li>獎勵有<b>14 天鎖定期</b>，期間不可提取或交易，鎖定期結束後自動解鎖。</li>
                      <li>好友將自動加入平台新用戶獎勵計劃。</li>
                    </ul>
                    <br/>

                    <h4><b>好友如何完成充值任務？</b></h4>
                    <br/>
                    活動期間，受邀好友需完成以下充值任務：
                    <ul>
                      <li>充值任務：通過鏈上充值或 P2P 交易完成單筆指定金額（內部轉帳、紅包、獎勵、空投等方式不計入）。</li>
                    </ul>
                    <br/>

                    <h4><b>好友已完成任務，為何我未收到獎勵？</b></h4>
                    <br/>
                    <ul>
                      <li><b>本期獎勵已達上限</b>：請查看邀請記錄。如本期已領取 3 次獎勵，仍可繼續邀請，但無法再獲得獎勵，未領取獎勵不會順延至下期。獎勵上限每期首日 00:00（UTC+8）重置。</li>
                      <li><b>未滿足獎勵資格</b>：OKX 將嚴格審核受邀好友資格。如發現好友存在違規行為，OKX 有權取消相關用戶參與及獲獎資格。詳情請參閱<b>條款與細則</b>。</li>
                    </ul>
                    <br/>

                    <h4><b>14 天鎖定期後為何無法提取獎勵？</b></h4>
                    <br/>
                    獎勵受嚴格風控系統和即時監控，若無異常，鎖定期結束後自動解鎖，可提取或交易。
                    </br></br>
                    如發現受邀好友存在違規行為，平台有權收回獎勵資格。詳情請參閱<b>OKX 服務條款</b>。
                    <br/><br/>
                    
                    <h4><b>升級為代理或子代理後還能獲得邀請獎勵嗎？</b></h4>
                    <br/>
                    不能，代理及子代理僅可參與代理計劃獎勵，無法參與邀請返傭計劃。
                    <br/><br/>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "條款與細則",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    <ul>
                      <li>每項獎勵可能包含加密貨幣或返傭卡，獎勵需在活動期內通過 OKX App 領取，逾期作廢，僅可在 App 內領取。</li>
                      <li>您可在 OKX App 的<b>邀請 > 邀請記錄</b>頁面查看已獲得的返傭獎勵，領取後可在<b>邀請 > 邀請記錄</b>頁面查看獎勵。</li>
                      <li>充值相關任務不計入內部轉帳、紅包、獎勵、P2P 分享訂單等方式。</li>
                      <li>代理用戶僅可獲得代理計劃獎勵，邀請好友不再獲得返傭獎勵。</li>
                      <li>子帳戶不可參與本活動、領取獎勵或作為被邀請人。</li>
                      <li>獎勵價值可能波動，實際可提取時價值可能與領取時不同。數字資產（包括穩定幣）價格隨時波動，可能增值或虧損。</li>
                      <li>如發現有虛假註冊、買賣、偽造身份認證等違規行為，OKX 將嚴格審核並有權取消相關用戶參與及獲獎資格。</li>
                      <li>因系統或特殊情況導致獎勵發放延遲，若好友完成任務 48 小時後仍未收到獎勵，請聯繫客服，我們將積極跟進。</li>
                      <li>OKX 有權根據適用法律或服務條款暫停、凍結、封禁用戶帳戶及資產。</li>
                      <li>如發現任何參與者存在作弊、濫用等不誠信行為，包括但不限於刷號、註冊多個帳戶、冒用他人帳戶或 KYC 資訊、偽造 KYC、使用設備農場等惡意工具、洗錢交易、違反 OKX 或活動規則、違反當地監管規定等，OKX 有權取消其參與及獎勵資格。</li>
                      <li>詳情請參閱<b>OKX 服務條款</b>。</li>
                    </ul>
                    <b>注意：</b>為遵守當地法規，部分功能可能在您所在地區無法使用。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能在您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密/數字資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密/數字資產（包括穩定幣和 NFT）風險較高，價格波動大。請根據自身財務狀況謹慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律/稅務/投資專業人士。文中資訊（包括市場數據和統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據和圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包和 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」 摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」 禁止改編或其他用途。`,
        },
      },
      {
        title: "新用戶獎勵計劃 - 條款與細則",
        date: "2025-06-18",
        postDate: { title: "發佈於", date: "2025-06-17" },
        likes: 97194,
        link: "new-user-bonus-program-terms",
        description: `通過好友邀請或指定活動渠道註冊後，您將自動加入<b>新用戶獎勵</b>計劃並有機會獲得豐富的新手獎勵：
        <br/>
        <ul>
          <li>註冊 OKX 帳戶後，可在<b>活動中心</b>查看需完成的簡單任務及可獲得的獎勵</li>
          <li>在任務有效期內完成指定任務即可獲得獎勵</li>
          <li>在 OKX 官網或 App 的<b>活動中心</b>領取獎勵</li>
        </ul>
        <b>注意：</b>新用戶獎勵及任務內容會根據註冊國家/地區有所不同。
        `,
        subTopics: [
          {
            title: "條款與細則：",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    <ul>
                      <li>每項獎勵可能包含加密貨幣或返傭卡，獎勵需在 30 天內通過 OKX App 領取，逾期作廢。</li>
                      <li>您可在<b>活動中心 > 任務</b>查看新用戶獎勵計劃獲得的獎勵，領取後可在<b>獎勵中心</b>查看。註冊 180 天後將無法再查看新用戶獎勵計劃任務及獎勵。</li>
                      <li>充值相關任務不計入內部轉帳、紅包、獎勵、P2P 分享訂單等方式。</li>
                      <li>子帳戶不可參與本活動或領取獎勵。</li>
                      <li>獎勵價值可能波動，實際可提取時價值可能與領取時不同。數字資產（包括穩定幣）價格隨時波動，可能增值或虧損。</li>
                      <li>如發現有虛假註冊、買賣、偽造身份認證等違規行為，OKX 將嚴格審核並有權取消相關用戶參與及獲獎資格。</li>
                      <li>因系統或特殊情況導致獎勵發放延遲，若完成任務 48 小時後仍未收到獎勵，請聯繫客服，我們將積極跟進。</li>
                      <li>OKX 有權根據適用法律或服務條款暫停、凍結、封禁用戶帳戶及資產。</li>
                      <li>OKX 有權隨時終止本計劃，並有權隨時解釋或修改本計劃條款，無需另行通知。</li>
                      <li>詳情請參閱<b>OKX 服務條款</b>。</li>
                    </ul>
                    <br/>
                    <i>注意：為遵守當地法規，部分功能可能在您所在地區無法使用。</i>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能在您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密/數字資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密/數字資產（包括穩定幣和 NFT）風險較高，價格波動大。請根據自身財務狀況謹慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律/稅務/投資專業人士。文中資訊（包括市場數據和統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據和圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包和 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」 摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」 禁止改編或其他用途。`,
        },
      },
    ],
    newUserGuides: [
      {
        title: "新手身份驗證指南",
        date: "2025-07-14",
        postDate: { title: "發佈於", date: "2025-07-13" },
        likes: 6050,
        link: "a-beginner-s-guide-to-identity-verification",
        subTopics: [
          {
            title: "1. 如何提升我的交易和提幣額度？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `完成身份驗證（KYC）後，您的充值和提幣額度將會提升。`,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 我有多個國籍，應該用哪個國籍進行身份驗證？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `建議您選擇與自身身份最相關的國籍進行驗證，以獲得最佳體驗。`,
                  },
                ],
              },
            ],
          },
          {
            title: "3. 為什麼我無法選擇選民卡作為身份證件？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `該類型證件在您所在國家/地區可能暫不支持。如有疑問，請聯繫客服。`,
                  },
                ],
              },
            ],
          },
          {
            title: "4. 哪些政府頒發的證件可以用於身份驗證？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `政府頒發的身份證件是指由政府正式頒發、具有法律效力的身份證明。具體可用證件類型會因國家/地區而異，請確保您提交的證件符合當地要求。`,
                  },
                ],
              },
            ],
          },
          {
            title: "5. 我的證件地址已不再居住，可以驗證身份嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `可以，您可以將帳戶綁定的地址更改為新地址。可能需要額外提供地址證明材料以完成驗證。`,
                  },
                ],
              },
            ],
          },
          {
            title: "6. 為什麼需要我的居住地址？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `為滿足合規要求，我們需要收集您的居住地址以完成身份驗證，同時也有助於保障您的帳戶安全。`,
                  },
                ],
              },
            ],
          },
          {
            title: "7. 未滿18歲為什麼無法註冊？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `根據當地法律法規，您必須年滿18歲才能使用我們的服務。`,
                  },
                ],
              },
            ],
          },
          {
            title: "8. 為什麼身份驗證需要上傳自拍照？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `我們需要您的自拍照與證件照片進行比對，以確保帳戶安全。您的照片會被安全存儲，不會與第三方共享。`,
                  },
                ],
              },
            ],
          },
          {
            title: "9. 哪些文件可以用於驗證居住地址？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `以下文件可用於地址驗證：
                    <ul>
                      <li>駕照（需顯示並與所填地址一致）</li>
                      <li>帶有現居住地址的政府頒發證件</li>
                      <li>近3個月內的水電燃氣帳單、銀行帳單、物業管理發票，需顯示現居住地址和法定姓名</li>
                      <li>近3個月內由政府、僱主人力資源/財務部門、大學等機構出具的包含完整地址和法定姓名的證明或選民證</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "10. 可以用收到的信件或包裹驗證地址嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `不可以。請使用上述支持的文件進行地址驗證。`,
                  },
                ],
              },
            ],
          },
          {
            title: "11. 我不確定充值金額，後續可以修改嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `不可以。我們收集您的預計金額僅作參考，實際使用平台時金額可根據需要變化。`,
                  },
                ],
              },
            ],
          },
          {
            title: "12. 如何查看我的身份驗證資訊？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                    <li><b>App：</b>進入<b>個人中心</b>，找到<b>個人資料</b>並選擇<b>身份認證</b>。</li>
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
                      <li><b>網頁版：</b>進入<b>個人資料</b>，選擇<b>認證</b>。</li>
                    </ul>
                    `,
                  },
                  {
                    type: "text",
                    content: `
                    <b>注意：</b>
                    <ul>
                      <li>每個帳戶僅能綁定一個身份證件。</li>
                      <li>如不確定身份證件綁定了哪個帳戶，請聯繫客服並提供您的證件號碼。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能在您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密/數字資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密/數字資產（包括穩定幣和NFT）風險較高，價格波動大。請根據自身財務狀況謹慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律/稅務/投資專業人士。文中資訊（包括市場數據和統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據和圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包和 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」 摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」 禁止改編或其他用途。`,
        },
      },
      {
        title: "OKX新手指南",
        date: "2025-07-14",
        postDate: { title: "發佈於", date: "2025-07-13" },
        likes: 304,
        link: "okx-beginner-s-guide",
        description: `
        歡迎來到OKX！
        <br/><br/>
        4步開啟您的加密之旅：
        `,
        subTopics: [
          {
            title: "第一步：註冊帳戶",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `您可以通過郵箱、Telegram、Apple、Google帳號或手機號註冊OKX帳戶。
                    <br/><br/>
                    了解如何註冊OKX帳戶。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "第二步：完成身份認證（KYC）",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `為遵守監管要求，OKX會對您的身份進行驗證。這有助於保障您的帳戶安全並解鎖OKX服務。提交審核通常只需幾分鐘，審核將在24小時內完成。
                    <br/>
                    如需補充材料，我們會通過郵箱聯繫您，請按要求回覆郵件以協助完成認證。
                    <br/>
                    了解更多身份認證資訊，請參考幫助中心相關指南：
                    <ul>
                      <li><b>如何進行個人帳戶認證？</b></li>
                      <li><b>身份認證需要多長時間？</b></li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "第三步：充值資金",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `新用戶專屬活動，完成充值和交易任務可獲得額外獎勵，快來參與吧！
                    <br/><br/>
                    開始前，您需要先向帳戶充值加密貨幣。部分地區的加密交易需遵守Travel Rule，可能需要補充資訊後才能解鎖充值。
                    <br/><br/>
                    <b>注意：</b>請先報名活動再充值，報名前的充值不計入任務。
                    <br/><br/>
                    充值操作指引：
                    <ul>
                      <li><b>如何充值？（App）</b></li>
                      <li><b>如何充值？（網頁版）</b></li>
                    </ul>
                    <br/><br/>
                    了解Travel Rule：
                    <ul>
                      <li><b>遇到Travel Rule驗證如何解鎖充值？</b></li>
                      <li><b>Travel Rule常見問題</b></li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "第四步：開始交易",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `您的所有資產（如USDT）將存放在<b>資金帳戶</b>。如需交易，請先<b>劃轉資金</b>至<b>交易帳戶</b>。
                    <br/><br/>
                    <b>如何劃轉資金？</b>
                    <br/><br/>
                    1. 進入首頁 > <b>資產 > 劃轉</b>
                    <br/><br/>
                    2. 輸入金額 > 選擇<b>確認</b>，即可將資產從<b>資金帳戶</b>劃轉至<b>交易帳戶</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/okx-beginner-s-guide/1.gif`,
                  },
                  {
                    type: "text",
                    content: `
                    您可以先體驗<b>現貨交易</b>，輕鬆買賣加密貨幣。
                    <br/><br/>
                    1. 打開<b>OKX App</b>，選擇<b>交易 > 現貨</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/okx-beginner-s-guide/2.gif`,
                  },
                  {
                    type: "text",
                    content: `
                    2. 選擇<b>菜單 > 學習中心</b>，了解現貨交易操作
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/okx-beginner-s-guide/3.gif`,
                  },
                  {
                    type: "text",
                    content: `
                    <b>了解更多現貨交易知識。</b>
                    <br/><br/>
                    準備好後，點擊<b>交易</b>按鈕，探索更多交易方式。
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/okx-beginner-s-guide/4.png`,
                  },
                  {
                    type: "text",
                    content: `
                    了解更多交易知識。
                    <br/><br/>
                    如有疑問，歡迎前往<b>幫助中心</b>或聯繫客服。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能在您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密/數字資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密/數字資產（包括穩定幣和NFT）風險較高，價格波動大。請根據自身財務狀況謹慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律/稅務/投資專業人士。文中資訊（包括市場數據和統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據和圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包和 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」 摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」 禁止改編或其他用途。`,
        },
      },
      {
        title: "如何綁定身份驗證器應用？",
        date: "2025-07-14",
        postDate: { title: "發佈於", date: "2025-07-13" },
        likes: 13764,
        link: "how-do-i-link-an-authenticator-app",
        description: `綁定身份驗證器應用可提升帳戶安全。您可選擇任意身份驗證器應用，如Google Authenticator或Microsoft Authenticator。
        <br/><br/>
        <b>注意：</b>您可隨時關閉或更換身份驗證器應用。但為保障資產安全，更換後24小時內無法提幣或使用P2P交易。
        `,
        subTopics: [
          {
            title: "在App上操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 打開OKX App，進入<b>主選單</b>，選擇<b>個人資料與設置</b>，點擊<b>安全</b>，在<b>認證方式</b>下選擇<b>身份驗證器應用</b>開始設置
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-link-an-authenticator-app/1.png`,
                  },
                  {
                    type: "text",
                    content: `2. 按提示<b>驗證手機號或郵箱</b>
                    <br/>
                    3. 如未安裝身份驗證器應用（如Google Authenticator或Microsoft Authenticator），請先下載。後續需同時使用OKX App和身份驗證器App完成設置
                    <br/>
                    4. <b>複製OKX App中的密鑰</b>，打開身份驗證器App並<b>貼上密鑰</b>，或直接掃描OKX App顯示的二維碼
                    <ul>
                      <li><b>提示：</b>不同應用介面和設置可能不同，請以實際操作為準。</li>
                    </ul>
                    5. 添加OKX帳戶後，<b>返回OKX App</b>並點擊<b>繼續</b>
                    <br/>
                    6. <b>前往身份驗證器App</b>，獲取<b>6位驗證碼</b>，輸入至OKX App
                    <br/>
                    7. 完成上述步驟後，身份驗證器應用綁定成功
                    <br/>
                    8. （可選）為提升安全性，建議<b>關閉身份驗證器App的雲同步</b>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "在網頁版操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登錄<b>okx.com</b>，進入<b>安全中心</b>（<b>頭像 > 安全</b>）
                    <br/>
                    2. 在<b>安全中心</b>找到<b>身份驗證器應用</b>，點擊<b>設置</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-link-an-authenticator-app/2.png`,
                  },
                  {
                    type: "text",
                    content: `3. 打開已安裝的身份驗證器應用，或如未安裝請先下載。打開後點擊<b>下一步</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-link-an-authenticator-app/3.png`,
                  },
                  {
                    type: "text",
                    content: `4. 用身份驗證器App掃描<b>二維碼</b>或手動輸入<b>密鑰</b>
                    <ul>
                      <li><b>提示：</b>不同應用介面和設置可能不同，請以實際操作為準。</li>
                    </ul>
                    5. 添加OKX帳戶後，在網頁點擊下一步
                    <br/>
                    6. 在身份驗證器App獲取6位驗證碼，輸入至網頁
                    <br/>
                    7. 完成上述步驟後，身份驗證器應用綁定成功
                    <br/>
                    8. （可選）為提升安全性，建議<b>關閉身份驗證器App的雲同步</b>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能在您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密/數字資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密/數字資產（包括穩定幣和NFT）風險較高，價格波動大。請根據自身財務狀況謹慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律/稅務/投資專業人士。文中資訊（包括市場數據和統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據和圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包和 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」 摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」 禁止改編或其他用途。`,
        },
      },
      {
        title: "如何充值？（App）",
        date: "2025-07-14",
        postDate: { title: "發佈於", date: "2025-07-13" },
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
                    content: `1. 充值有兩種方式：
                    <ul>
                      <li>打開<b>OKX App</b>，選擇<b>充值</b></li>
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
                        <li>打開<b>OKX App</b>，進入<b>資產</b>，選擇<b>充值</b></li>
                      </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/2.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 選擇您要充值的<b>幣種</b>，再選擇<b>充值網絡</b>
                    <br/>
                    3. 充值資訊會自動生成
                    <br/>
                    4. 在<b>充值到賬</b>欄選擇您的OKX帳戶以接收資產
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/3.webp`,
                  },
                  {
                    type: "text",
                    content: `5. 可選擇<b>複製</b>充值地址到提幣平台，或用提幣平台掃描<b>二維碼</b>進行充值
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/4.webp`,
                  },
                  {
                    type: "text",
                    content: `6. 可選擇<b>分享充值資訊</b>給親友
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
                      <li>請確保OKX和提幣平台選擇的幣種及網絡一致，否則資產將丟失。</li>
                      <li>在<b>充值</b>頁面可查看最小充值額、所需確認數、合約地址等資訊。</li>
                      <li>充值金額低於最小額度將無法到賬。</li>
                      <li>部分幣種（如XRP）需填寫標籤/備註，否則資產將丟失。點擊了解帶標籤/備註的充值方法。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能在您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密/數字資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密/數字資產（包括穩定幣和NFT）風險較高，價格波動大。請根據自身財務狀況謹慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律/稅務/投資專業人士。文中資訊（包括市場數據和統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據和圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包和 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」 摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」 禁止改編或其他用途。`,
        },
      },
      {
        title: "如何提幣？（App）",
        date: "2025-07-14",
        postDate: { title: "發佈於", date: "2025-07-13" },
        likes: 122217,
        link: "how-do-i-make-a-withdrawal-app",
        description: `平台支持兩種提幣方式：
        <ul>
          <li><b>鏈上提幣</b>：通過區塊鏈網絡轉帳至錢包或其他平台。</li>
          <li><b>站內轉帳</b>：零手續費極速轉帳至OKX用戶。</li>
        </ul>
        `,
        subTopics: [
          {
            title: "快速開始",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `打開<b>OKX App</b>，進入<b>資產</b>，選擇<b>提幣</b>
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
            title: "鏈上提幣",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 選擇<b>提幣到區塊鏈</b>，選擇要提幣的<b>幣種</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/2.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 在<b>選擇收款方</b>選擇<b>交易所或錢包</b>，再選擇<b>網絡</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/3.webp`,
                  },
                  {
                    type: "text",
                    content: `3. 填寫<b>提幣資訊</b>並點擊<b>提交</b>
                    <ul>
                      <li>填寫<b>地址</b><br/><b>注意：</b>可開啟白名單保護資產安全。</li>
                      <li>填寫<b>提幣金額</b><br/><b>注意：</b>金額需大於最小額度且不超過認證等級上限。</li>
                      <li>在<b>選擇帳戶</b>選擇<b>提幣帳戶</b><br/><b>注意：</b>可選資金帳戶或交易帳戶，若資金帳戶餘額不足，剩餘部分將自動從交易帳戶扣除。</li>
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
                      <li><b>網絡手續費</b><br/><b>注意：</b>手續費由區塊鏈決定，不同網絡費用不同。</li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/5.webp`,
                  },
                  {
                    type: "text",
                    content: `4. 完成二次驗證（2FA）後點擊<b>確認</b>，提幣申請提交
                    <br/><br/>
                    <b>注意：</b>部分幣種（如XRP）需填寫標籤，否則資產將丟失。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "站內轉帳",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 選擇<b>提幣到區塊鏈</b>，選擇要提幣的<b>幣種</b>
                    <br/>
                    2. 在<b>選擇收款方</b>選擇<b>OKX用戶</b>，再選擇<b>網絡</b>
                    <br/>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/6.webp`,
                  },
                  {
                    type: "text",
                    content: `3. 填寫<b>提幣資訊</b>並點擊<b>提交</b>
                    <ul>
                      <li><b>選擇收款人</b>並填寫收款資訊<b>（手機號/郵箱/子帳戶/UID）</b><br/>
                      <b>注意：</b>收款人需完成實名認證，了解如何認證</li>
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
                      <li>填寫<b>提幣金額</b></li>
                      <br/><b>注意：</b>金額需大於最小額度且不超過認證等級上限。
                      <li>在<b>選擇帳戶</b>選擇<b>提幣帳戶</b><br/><b>注意：</b>可選資金帳戶或交易帳戶，若資金帳戶餘額不足，剩餘部分將自動從交易帳戶扣除。</li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/8.webp`,
                  },
                  {
                    type: "text",
                    content: `4. 完成二次驗證（2FA）後點擊<b>確認</b>，提幣申請提交
                    <br/><br/>
                    <b>注意：</b>如操作有誤，可在1分鐘內取消申請且不收取手續費。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能在您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密/數字資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密/數字資產（包括穩定幣和NFT）風險較高，價格波動大。請根據自身財務狀況謹慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律/稅務/投資專業人士。文中資訊（包括市場數據和統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據和圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包和 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」 摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」 禁止改編或其他用途。`,
        },
      },
    ],
    payGeneralInfo: [
      {
        title: "Pay 賬戶常見問題",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 278,
        link: "pay-account-faq",
        subTopics: [
          {
            title: "什麼是 Pay 賬戶？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                    <li>Pay 賬戶是一款整合的 Web3 智能錢包，無需密碼即可存取，支援於多個以太坊兼容網絡上快速便捷地收發加密貨幣。為提升安全性，還配備找回功能，確保您不會因遺失密鑰而無法存取資產。</li>
                    <li>Pay 賬戶結合頂級安全性、跨鏈兼容性，以及如 X Layer 免手續費等便捷功能，讓您更輕鬆管理加密資產。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "開通 Pay 賬戶需要有 OKX 交易所賬戶嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `是的，您需要擁有 OKX 交易所賬戶並完成身份認證，才能建立 Pay 賬戶。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "Pay 賬戶可以做什麼？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                    <li>透過 Pay 向您的聯絡人（朋友和家人）支付 USDC 或 USDT。</li>
                    <li>接收轉入您智能錢包的 USDC 或 USDT，並用於支付他人。</li>
                    <li>輕鬆於 Pay 餘額與交易所餘額間轉帳 USDC 或 USDT。</li>
                    <li>透過 X Layer、以太坊、TRON 及其他網絡鏈上收發 USDC 或 USDT。<br/>
                    <b>注意：</b>鏈上轉帳需支付網絡原生幣的手續費。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何找回我的 Pay 賬戶？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                    <li>您可以透過 iCloud（iOS）或 Google 密碼管理器（Android）進行雲端備份，同步您的密鑰。</li>
                    <li>如無法使用雲端備份，可聯絡客戶支援團隊協助找回您的密鑰（Pay 賬戶）。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何設定我的 Pay 賬戶？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `設定 Pay 賬戶非常簡單。Pay 內有快速引導流程，您只需於裝置上生成密鑰即可完成設定，安全又快捷。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密/數字資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密/數字資產（包括穩定幣和NFT）風險較高，價格波動大。請根據自身財務狀況謹慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律/稅務/投資專業人士。文中資訊（包括市場數據和統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據和圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包和 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」 摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」 禁止改編或其他用途。`,
        },
      },
      {
        title: "Pay 常見問題",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 278,
        link: "pay-faq",
        subTopics: [
          {
            title: "1. 什麼是 Pay？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `Pay 是一款無縫支付解決方案，讓您可於 X Layer 網絡上即時收發 USDC 和 USDT，且無需額外手續費。它採用多簽名智能錢包，保障資產安全。除了金融交易，Pay 還整合社交功能，如內建訊息溝通和加密貨幣紅包，讓數字支付更有趣、更易用。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 我可以使用 Pay 嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `是否可使用 Pay 取決於您的所在地區。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "3. 如何啟用 Pay？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `啟用 Pay 非常簡單，具體步驟取決於您是否已完成身份認證。<br/><br/>
                    若尚未完成身份認證：<br/><br/>
                    於 Pay 首頁選擇 <b>去認證</b> 開始認證。完成後返回首頁，點擊 <b>立即開通</b>，生成密鑰並啟用 Pay。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "4. 如何於 Pay 上付款？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `以下是在 OKX App 上付款的簡單指南：
                    <br/><br/>
                    1. 於 OKX App 頂部切換至 <b>Pay</b> 模式<br/>
                    2. 於主選單選擇 <b>Pay</b><br/>
                    3. 輸入您要支付的金額<br/>
                    4. 透過姓名、手機號或電郵選擇收款人<br/>
                    5. 核對交易資訊後點擊 <b>支付</b><br/>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "5. 如何將資金轉到交易所、鏈上轉帳或支付錢包？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 於 OKX App 頂部切換至 <b>Pay</b> 模式<br/>
                    2. 於主選單點擊 <b>Pay</b><br/>
                    3. 再次點擊 <b>Pay</b>，進入交易選項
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
            title: "6. 如何於 Pay 上收款？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 當有人向您發送 <b>USDC 或 USDT</b> 時，OKX App 會即時推送通知，告知您資金已到賬。
                    <ul>
                      <li>若對方透過短信或電郵分享<b>收款連結</b>，點擊後會跳轉至我們的<b>App 下載頁</b>（如未安裝），即可領取資金。<br/>
                      <b>注意：</b>在領取或使用資金前，您<b>必須完成身份認證</b>，以符合法規要求並保障資產安全。<br/>
                      未完成認證將無法接收或管理轉入資產。</li>
                    </ul>
                    2. 開啟 OKX App 查看金額及發送人資訊。
                    <ul>
                      <li>如已開通 Pay 賬戶，資金會自動進入 Pay 餘額。</li>
                      <li>如為 OKX 舊用戶但未開通 Pay，需先完成 Pay 開通流程，資金才會自動到賬。</li>
                      <li>如非 OKX 用戶，需先註冊 OKX 賬戶並開通 Pay，資金才會自動到賬。</li>
                    </ul>
                    3. 收到款項後，您可以：
                    <ul>
                      <li>轉帳給他人</li>
                      <li>轉入交易所賬戶並兌換為本地貨幣</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "7. 可以向沒有 OKX 賬戶的人付款嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `可以，您只需輸入對方手機號或電郵。如已導入聯絡人，也可直接搜尋對方姓名、手機號或電郵。若對方沒有 OKX 賬戶，需註冊後才能收款。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "8. 使用 Pay 是否必須有 OKX 賬戶？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `是的，您需要註冊 OKX 賬戶並完成身份認證及 Pay 賬戶開通，才能透過 Pay 收付款。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "9. Pay 裡的「兌換」是什麼？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `Pay 目前僅支援於 X Layer 網絡上收發穩定幣。兌換功能可將您於其他網絡收到的加密貨幣兌換並轉入 X Layer，以便於 Pay 中使用。<br/><br/>
                    目前支援從以太坊、TRON、Arbitrum、Base、Avalanche 和 Optimism 兌換資產到 Pay。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "10. 付款發錯人怎麼辦？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如對方未領取，48 小時後資金會自動退回。如已領取，無法撤回。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "11. Pay 可以在網頁端使用嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `目前僅支援於 OKX App 內使用 Pay。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "12. 如何查看可用餘額？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `進入 Pay 流程後，USDT 和 USDC 的可用餘額會顯示於支付金額下方。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "13. 我付款給別人但對方未領取，會怎樣？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如收款人未開通 Pay 賬戶，將有 48 小時時間開通並領取，逾期未領取資金將退回。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "14. 哪裡可以查看我的支付記錄？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `您可於 Pay 首頁的 <b>最近活動</b> 查看支付記錄，點擊某條記錄可查看詳情，也可點擊 <b>查看全部</b> 取得完整列表。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密/數字資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密/數字資產（包括穩定幣和NFT）風險較高，價格波動大。請根據自身財務狀況謹慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律/稅務/投資專業人士。文中資訊（包括市場數據和統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據和圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包和 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」 摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」 禁止改編或其他用途。`,
        },
      },
      {
        title: "如何為 Pay 餘額充值？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 278,
        link: "how-to-add-funds-into-my-pay-balance",
        description:
          "Pay 支援從交易所賬戶充值，是用戶將資產從交易所賬戶轉入 Pay 餘額的便捷方式。需先開通 Pay，才能使用從交易所賬戶充值功能。",
        subTopics: [
          {
            title: "如何充值？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `Pay 模式下有多個充值入口。每個入口都可選擇透過交易所賬戶充值或鏈上收款，以下為透過交易所賬戶充值的方式：
                    <br/><br/>
                    充值有四個入口：
                    <ul>
                      <li>首頁選擇 <b>Pay</b> > 輸入支付金額 > 若金額超出可用餘額 > 選擇 <b>充值</b></li>
                      <li>首頁選擇 <b>查看餘額明細</b> > 選擇 <b>充值</b></li>
                      <li>進入 <b>餘額明細</b> 頁面 > 選擇某個幣種 > 選擇 <b>充值</b></li>
                      <li>進入 <b>獎勵</b> 標籤頁 > 選擇 <b>充值</b></li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何使用交易所賬戶充值？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 選擇 <b>充值 > 交易所</b> 後，選擇 <b>USDC 或 USDT</b>，輸入要充值的金額，點擊 <b>下一步</b><br/>
                    2. 於預覽頁確認資訊後點擊 <b>充值</b><br/>
                    <b>注意：</b>如充值金額超出每日限額，可能需進行二次驗證以保障安全。<br/>
                    3. 頁面會顯示已收到您的請求並正在處理<br/><br/>
                    <b>注意：</b>如交易所資金賬戶餘額不足，可於轉帳頁將資金從交易賬戶轉入資金賬戶。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "支援哪些鏈？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `目前僅支援 X Layer。如需從 TRON、ETH 或其他鏈充值，建議使用鏈上收款功能。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "常見問題",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<h4><b>1. 為什麼無法進入「從交易所賬戶充值」？</b></h4>
                    <br>
                    只有當您的交易所賬戶有足夠的 USDC/USDT 可轉入 Pay 餘額時，才能進入充值流程。如餘額不足，將自動跳轉至鏈上收款。
                    <br/><br/>
                    <h4><b>2. 交易所賬戶餘額充足但充值頁面未顯示？</b></h4>
                    <br>
                    <ul>
                      <li>請檢查資金是否在資金賬戶。頁面僅顯示資金賬戶餘額，若資金在交易賬戶則不會顯示。</li>
                      <li>充值流程會將交易所資產鏈上轉入 Pay 餘額，因此僅顯示可提取的 USDC 或 USDT 餘額。如果資金賬戶餘額高於顯示值，可能部分資產不可提取（如被鎖定或保護）。</li>
                    </ul>
                    <br/>
                    <h4><b>3. 充值到 Pay 餘額一般多久到賬？</b></h4>
                    <br>
                    通常數秒內到賬，到賬後會有郵件和推送通知。
                    <br/><br/>
                    <h4><b>4. 提交後可以取消充值嗎？</b></h4>
                    <br>
                    不支援取消。若需將餘額轉回交易所，可於 Pay 餘額轉帳至交易所賬戶。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密/數字資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密/數字資產（包括穩定幣和NFT）風險較高，價格波動大。請根據自身財務狀況謹慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律/稅務/投資專業人士。文中資訊（包括市場數據和統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據和圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包和 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」 摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」 禁止改編或其他用途。`,
        },
      },
      {
        title: "如何於 Pay 聊天中轉帳？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 278,
        link: "how-to-send-payments-in-im-on-pay",
        description:
          "Pay 支援透過 X Layer 網絡向好友快速、安全、<b>零手續費</b>轉帳。配合即時通訊（IM）功能，支付更便捷。<br/><br/>群聊中可透過紅包功能發幣。",
        subTopics: [
          {
            title: "步驟 1：與好友發起聊天",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    <ul>
                      <li>於 Pay 內開啟 <b>聊天</b> 頁面</li>
                      <li>點擊右上角 <b>加號（+）</b></li>
                      <li>選擇 <b>新聊天</b></li>
                      <li>選擇好友發起聊天——可透過手機號添加，或同步手機通訊錄查看誰已在 OKX</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "步驟 2：透過 Pay 轉帳",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `聊天建立後，轉帳操作如下：<br/>
                    <ul>
                      <li>於聊天頁面右下角點擊 <b>加號（+）</b></li>
                      <li>選擇 <b>Pay</b></li>
                      <li>設定支付金額和幣種</li>
                      <li>點擊 <b>支付</b> 完成轉帳</li>
                    </ul>
                    好友需於有效期內領取，否則資金將退回您賬戶。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密/數字資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密/數字資產（包括穩定幣和NFT）風險較高，價格波動大。請根據自身財務狀況謹慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律/稅務/投資專業人士。文中資訊（包括市場數據和統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據和圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包和 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」 摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」 禁止改編或其他用途。`,
        },
      },
      {
        title: "如何於 Pay 聊天中發紅包？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 278,
        link: "how-to-send-crypto-gifts-in-im-on-pay",
        description:
          "Pay 的即時通訊（IM）功能支援於群聊中向好友發放加密貨幣紅包，快速、安全，全部於平台內完成。",
        subTopics: [
          {
            title: "步驟 1：建立群聊",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `紅包僅支援於群聊中發放，需先建立群聊，操作如下：
                    <ul>
                      <li>於 Pay 內開啟 <b>聊天</b> 頁面</li>
                      <li>點擊右上角 <b>加號（+）</b></li>
                      <li>選擇 <b>新聊天</b>，再點擊 <b>新建群聊</b></li>
                      <li>添加至少 <b>兩位好友</b> 建立群聊</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "步驟 2：於群聊中發紅包",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `群聊建立後即可發紅包：<br/>
                    <ul>
                      <li>於群聊頁面右下角點擊 <b>加號（+）</b></li>
                      <li>選擇 <b>紅包</b></li>
                      <li>設定紅包詳情：</li>
                      <ul>
                        <li>選擇紅包個數</li>
                        <li>設定總金額</li>
                        <li>選擇平均分配或隨機分配</li>
                      </ul>
                      <li>（可選）添加自訂祝福語</li>
                      <li>點擊 <b>發送</b>，紅包即發到群聊</li>
                    </ul>
                    好友需於有效期內 <b>領取</b> 紅包，且紅包未被領完前可領取！
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密/數字資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密/數字資產（包括穩定幣和NFT）風險較高，價格波動大。請根據自身財務狀況謹慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律/稅務/投資專業人士。文中資訊（包括市場數據和統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據和圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包和 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」 摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」 禁止改編或其他用途。`,
        },
      },
    ],
    individualVerification: [
      {
        title: "如何完成應用程式中顯示的必要任務？",
        date: "2025-07-14",
        postDate: { title: "發佈於", date: "2025-07-13" },
        likes: 278,
        link: "how-do-i-complete-the-required-tasks-shown-in-the-app",
        description:
          "為保障您的帳戶安全並遵守相關法規，我們可能會不定期向您發送<b>資料補充請求（RFI）</b>。這表示您可能需要在應用程式內完成一些任務，例如提交額外資料或文件。",
        subTopics: [
          {
            title: "開始操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<h4><b>步驟 1：留意通知</b></h4><br/>
                    若需要您操作，應用程式頂部會顯示提示橫幅。請點擊該橫幅繼續操作。
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-complete-the-required-tasks-shown-in-the-app/1.webp",
                  },
                  {
                    type: "text",
                    content: `<b>注意：</b>請務必核實發件人身份，並確認您的<b>防釣魚碼</b>，以防詐騙。請僅透過<b>官方應用程式</b>完成相關任務。
                    <br/><br/><br/>
                    <h4><b>步驟 2：選擇待辦任務</b></h4><br/>
                    點擊橫幅後，您將進入安全任務中心頁面，查看需要完成的操作。
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-complete-the-required-tasks-shown-in-the-app/2.webp",
                  },
                  {
                    type: "text",
                    content: `<h4><b>步驟 3：依指引完成</b></h4><br/>
                    <ul>
                      <li>接下來，您可能需要根據要求填寫具體資料或上傳相關文件。</li>
                      <li>如有需要，您可上傳多份文件，但需確保清晰可讀且不超過大小限制。</li>
                      <li>如有額外備註欄，您可補充有助於審核的說明。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "提交後",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li>完成所有資料填寫及文件上傳後，我們的團隊會審核您的提交內容。</li>
                    </ul>
                    如有其他疑問或上傳文件遇到問題，歡迎透過<b>幫助中心</b>的智能客服聯絡我們。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "新手身份驗證指南",
        date: "2025-07-14",
        postDate: { title: "發佈於", date: "2025-07-13" },
        likes: 6105,
        link: "a-beginners-guide-to-identity-verification",
        subTopics: [
          {
            title: "1. 如何提升我的交易和提現限額？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `完成身份驗證並符合 KYC（認識您的客戶）要求後，您可提升您的充值及提現限額。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 我有多重國籍，應該用哪個國籍進行身份驗證？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `建議您選擇與自身身份最相關的國籍進行驗證，以獲得最佳體驗。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "3. 為什麼我無法選擇選民證作為身份證明？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `在您的國家／地區，選民證可能不被支持作為身份驗證文件。如有疑問或認為應被支持，請聯絡客服。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "4. 哪些政府頒發的證件可作為有效身份證明？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `政府頒發的身份證件是指由政府正式簽發、具法律效力的證明。具體類型因國家／地區而異，請確保您提交的證件符合當地要求。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "5. 我的證件地址已不再居住，能否通過身份驗證？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `可以，您可將帳戶關聯地址更改為新地址。可能需要額外提供地址證明文件以驗證新地址。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "6. 為什麼需要我的居住地址？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `為符合法規要求並保障帳戶安全，我們需要收集您的居住地址資料。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "7. 未滿 18 歲為何無法註冊？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `根據當地法律法規，您必須年滿 18 歲才能使用我們的服務。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "8. 為什麼身份驗證需要上傳自拍照？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `我們需要您的自拍照與證件照片進行比對，以確保是您本人操作。您的照片會被安全儲存，絕不會與第三方共享。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "9. 哪些文件可作為帳戶身份驗證的地址證明？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `以下文件可用於地址驗證：
                    <ul>
                      <li>駕照（需顯示地址且與您提供的地址一致）</li>
                      <li>載有現居地址的政府頒發證件</li>
                      <li>近 3 個月內出具的水／電／燃氣帳單、銀行對帳單、物業管理發票，需清楚顯示您的現居地址及法定姓名</li>
                      <li>由州／地方政府、僱主人力資源或財務部門、大學／學院於近 3 個月內出具的載有完整地址及法定姓名的證明或選民證</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "10. 可以用寄給我的信件或包裹作為地址驗證嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `不可以。請使用上述支持的文件進行地址驗證。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "11. 我不確定充值金額，日後可以修改嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `不可以。我們收集您的預計金額僅作參考，理解您日後的使用情況可能會有所變化。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "12. 如何查看我的身份驗證資料？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li><b>App：</b>進入<b>用戶中心</b>，找到<b>個人資料</b>並選擇<b>身份驗證</b></li>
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
                      <li><b>網頁版：</b>進入<b>個人資料</b>並選擇<b>驗證</b></li>
                    </ul>
                    <b>注意：</b>
                    <ul>
                      <li>每個帳戶僅能綁定一個身份證件。</li>
                      <li>如不確定哪個帳戶已綁定您的證件號，請聯絡客服並提供您的證件號碼。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "如何提交地址證明（POA）？",
        date: "2025-07-14",
        postDate: { title: "發佈於", date: "2025-07-13" },
        likes: 6105,
        link: "how-do-i-submit-my-proof-of-address-poa",
        description:
          "請前往<b>個人資料</b>並選擇<b>驗證</b>，完成 KYC（認識您的客戶）身份驗證。",
        subTopics: [
          {
            title: "支援哪些地址證明？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li>有效的銀行對帳單</li>
                      <li>稅務表格、稅單或報稅單</li>
                      <li>載有居住地址的薪資單</li>
                      <li>有效的租賃合約（剩餘租期不少於 2 個月）</li>
                      <li>有效的水／電／燃氣／有線電視或寬頻帳單、固定電話帳單（不接受手機帳單）</li>
                    </ul>
                    <b>注意：</b>
                    <ul>
                      <li>地址證明必須為您的居住地址</li>
                      <li>地址證明上的全名需與您的法定姓名一致</li>
                      <li>地址證明需於近 3 個月內開立</li>
                      <li>地址證明需為原件清晰照片或 PDF 檔案</li>
                      <li>地址證明需與您身份驗證時填寫的居住資料一致</li>
                      <li>不同地區可接受的地址證明類型可能有所不同</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "身份驗證證件及自拍照指南",
        date: "2025-07-14",
        postDate: { title: "發佈於", date: "2025-07-13" },
        likes: 6105,
        link: "guide-to-id-and-selfie-photos-for-identity-verification",
        description:
          "在身份驗證過程中，不確定如何選擇合適的證件或自拍照？請參考以下指引。",
        subTopics: [
          {
            title: "哪些證件可作為有效身份證明？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `根據不同地區的 KYC（認識您的客戶）要求，您可使用護照、身份證、駕照或其他政府頒發的證件。證件需符合以下要求：
                    <ul>
                      <li>所有資料（包括照片）清晰可見</li>
                      <li>於有效期內</li>
                      <li>包含出生日期</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何正確拍攝證件照片？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `證件照片需為彩色原件拍攝，不可為截圖、翻拍或影印件。照片需完整顯示證件四角。
                    <br/><br/>
                    通常需上傳證件正反面照片，詳見下圖示例。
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
            title: "證件沒有反面怎麼辦？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `部分證件如護照沒有反面，驗證時只需上傳正面或資料頁照片即可。如下圖所示：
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
            title: "如何正確拍攝手持證件自拍照？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如需上傳手持證件自拍照，請注意以下事項：
                    <ul>
                      <li>所持證件需與前述上傳證件一致</li>
                      <li>證件正面需朝向鏡頭</li>
                      <li>於光線充足環境下拍攝</li>
                      <li>證件資料清晰可見</li>
                      <li>面部無遮擋（如口罩、帽、眼鏡等）</li>
                      <li>證件不得遮擋面部或被手指遮擋</li>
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
                    content: `收集的資料僅用於完成身份驗證。如有疑問，請聯絡客服。`,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
    ],
    accountManagementSecurity: [
      {
        title: "如何查找我的用戶ID（UID）？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 278,
        link: "how-do-i-find-my-user-id-uid",
        description:
          "OKX 的用戶ID（UID）是分配給每個賬戶的唯一識別碼。您可以將其視為您賬戶的「指紋」——專屬於您本人，並且在平台各項操作中極為重要。您的用戶ID有助於我們快速、準確地識別您的賬戶，是客服查詢、安全驗證、推廣活動及部分交易的重要依據。<br/><br/>無論您需要找回賬戶資料、參與推薦活動，還是與客服團隊溝通解決問題，用戶ID都能確保溝通順暢高效。請妥善保存您的用戶ID，這將簡化許多流程，讓您更便捷地獲得協助及使用平台功能。",
        subTopics: [
          {
            title: "於App上操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 點擊頁面角落的<b>選單</b>，進入App的用戶中心
                    `,
                  },
                  {
                    type: "image",
                    content: "/images/help/how-do-i-find-my-user-id-uid/1.webp",
                  },
                  {
                    type: "text",
                    content: `2. 於頂部選擇<b>個人資料與設定</b>
                    `,
                  },
                  {
                    type: "image",
                    content: "/images/help/how-do-i-find-my-user-id-uid/2.webp",
                  },
                  {
                    type: "text",
                    content: `3. 於用戶中心頁面的<b>個人資料</b>區域即可看到UID資訊，並可點擊<b>複製</b>按鈕複製UID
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
            title: "於網頁端操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登入您的賬戶，將滑鼠懸停於下拉選單中的個人資料選項上
                    <br/>
                    2. 當滑鼠懸停於個人資料選項時，下拉選單會保持展開狀態，您可以查看用戶ID資訊
                    `,
                  },
                  {
                    type: "image",
                    content: "/images/help/how-do-i-find-my-user-id-uid/4.webp",
                  },
                  {
                    type: "text",
                    content: `3. 如需複製用戶ID號碼，請點擊<b>個人資料</b>。於<b>個人資料 > 個人資訊</b>下方可看到您的用戶ID，旁邊有複製按鈕
                    `,
                  },
                  {
                    type: "image",
                    content: "/images/help/how-do-i-find-my-user-id-uid/5.webp",
                  },
                  {
                    type: "text",
                    content: `如需聯絡客服處理問題，您需要提供用戶ID。了解更多賬戶資訊，請瀏覽我們的<b>OKX常見問題</b>頁面。`,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "如何註冊OKX賬戶？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 278,
        link: "how-do-i-register-an-account-on-okx",
        description:
          "於我們平台註冊賬戶只需數分鐘，即可暢享全球領先的加密貨幣交易工具。請參考下方步驟，了解如何開始使用。",
        subTopics: [
          {
            title: "開始註冊",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 訪問OKX官網，點擊<b>註冊</b><br/>
                      2. 於<b>國家／地區</b>欄選擇您的居住地，閱讀並同意服務條款，點擊<b>下一步</b><br/>
                      3. 於<b>電郵地址</b>欄輸入您的電郵，點擊<b>註冊</b>
                      <br/>
                      <b>提示：</b>如有推薦碼可填寫。<br/>
                      4. 系統會向您的電郵發送6位數驗證碼，您有10分鐘時間於<b>輸入電郵驗證碼</b>欄輸入驗證碼，完成後點擊<b>下一步</b>繼續。
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-register-an-account-on-okx/1.webp",
                  },
                  {
                    type: "text",
                    content: `5. 於手機號碼欄輸入您的手機號碼，點擊立即驗證
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-register-an-account-on-okx/2.webp",
                  },
                  {
                    type: "text",
                    content: `6. 系統會向您的手機發送6位數驗證碼，您有10分鐘時間於<b>輸入手機驗證碼</b>欄輸入驗證碼，完成後點擊<b>下一步</b>繼續<br/>
                    7. 於<b>密碼</b>欄設置您的賬戶密碼，確保密碼複雜且妥善保管。完成後點擊<b>下一步</b><br/>
                    <b>提示：</b>
                    <ul>
                      <li>建議密碼包含數字、字母、符號及大小寫組合。</li>
                      <li>請務必遵循<b>最佳加密安全實踐</b>。</li>
                      <li>切勿向任何人洩露密碼，包括自稱為OKX工作人員的人。</li>
                    </ul>
                    8. 若要開啟交易之旅，可進行賬戶實名認證。<br/>
                    9. 完成認證後，即可進入賬戶後台。您可以<b>充值</b>開始體驗；如已有加密貨幣，可從其他平台或錢包轉入賬戶
                    <ul>
                      <li>將滑鼠懸停於導航欄的<b>交易</b>選單，選擇您感興趣的交易類型。開始交易前，系統會詢問您的交易經驗。</li>
                      <li>無論您是初學者還是有經驗的交易者，我們的模擬模式都允許您用測試資產進行交易。將滑鼠懸停於交易選單，選擇<b>模擬交易</b>即可進入<b>模擬交易環境</b>。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "什麼是子賬戶？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 278,
        link: "what-is-sub-account",
        description:
          "子賬戶是與您的OKX主賬戶關聯的二級賬戶。您可以建立多個子賬戶以分散交易策略及降低風險。標準子賬戶可用於現貨、槓桿、合約交易及充值，但不支援提現。",
        subTopics: [
          {
            title: "如何建立子賬戶？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 打開<b>OKX官網</b>並登入賬戶，進入<b>個人資料</b>，選擇<b>子賬戶</b><br/>
                      2. 點擊<b>建立子賬戶</b>，填寫<b>登入名稱</b>並選擇<b>賬戶類型</b><br/>
                      <ul>
                        <li>標準子賬戶：可通過充值及劃轉資金至子賬戶，分隔資金以執行不同交易策略，但不支援提現。</li>
                        <li>託管交易子賬戶：可將子賬戶委託給專業交易團隊管理，保障資產安全，並於綁定期間享有更優VIP費率。</li>
                      </ul>
                      3. 確認資料後點擊<b>全部提交</b><br/>
                      4. 輸入並<b>確認</b>2FA驗證碼，完成子賬戶建立
                      <br/>
                      <b>注意：</b>
                      <ul>
                        <li>子賬戶建立時會繼承主賬戶的等級，並每日根據主賬戶更新。</li>
                        <li>一般用戶（Lv1-Lv5）最多可建立10個子賬戶；其他等級用戶可查看<b>等級權限</b>。</li>
                        <li>子賬戶僅支援於網頁端建立。</li>
                      </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何登入子賬戶？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登入主賬戶後，進入okx.com的<b>子賬戶</b>頁面<br/>
                      2. 開啟<b>可切換</b>選項，可於主賬戶及子賬戶間切換<br/>
                    `,
                  },
                  {
                    type: "image",
                    content: "/images/help/what-is-sub-account/1.webp",
                  },
                  {
                    type: "text",
                    content: `3. 於想要登入的子賬戶上點擊<b>切換</b>。或者，您亦可進入<b>個人資料 > 切換賬戶</b>，選擇要登入的子賬戶。<br/><br/>
                    若您已建立子賬戶，想了解如何劃轉／充值至子賬戶，歡迎點擊<b>這裡</b>了解更多。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "如何關閉驗證器App的雲端同步功能",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 278,
        link: "disabling-cloud-sync-on-your-authenticator-app",
        description:
          "雲端同步功能允許如Google或Microsoft驗證器等App的驗證碼於您登入第三方賬戶後可於多台裝置間同步。但若您的賬戶被盜，這會帶來風險。為提升安全性，我們建議關閉雲端同步。以下為主流驗證器App的操作指引：",
        subTopics: [
          {
            title: "Google驗證器",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `打開Google驗證器，點擊頭像圖示，檢查是否已登入Google賬戶：
                    <ul>
                      <li><b>未登入：</b>雲端同步預設關閉，無需額外操作。</li>
                      <li><b>已登入：</b>雲端同步預設開啟。請登出Google賬戶以關閉雲端同步。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "Microsoft驗證器",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `雲端同步預設關閉。請於個人資料設定中確認，使用Microsoft驗證器時不要於App設定中開啟雲端同步。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "於獨立裝置安裝驗證器App（可選）",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `為進一步提升安全性，建議將驗證器App安裝於未安裝OKX App的裝置上。如此即使某一裝置遺失，您的OKX賬戶及驗證碼亦不易同時被盜。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
    ],
    institutionalOnboarding: [
      {
        title: "如何開始機構用戶入駐？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 278,
        link: "how-do-i-start-onboarding-as-an-institutional-user",
        description:
          "要開始使用您的機構賬戶，您需要完成身份驗證並通過我們的企業盡職調查（KYB）要求。這是為了保障您的賬戶和資產安全。<br/><br/>驗證流程可確保我們的交易平台安全，防止詐騙及其他非法活動。完成身份驗證後，您即可進行交易、充值和提現。",
        subTopics: [
          {
            title: "入門指南",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登入您的賬戶，前往<b>驗證頁面</b>。點擊<b>這裡</b>了解如何註冊賬戶<br/>
                    2. 滑鼠懸停於個人選單，選擇<b>身份驗證</b><br/>
                    3. 進入頁面後，找到<b>機構驗證</b>，選擇<b>驗證機構</b>選項<br/>
                    <b>注意：</b>機構驗證流程僅支援網頁版。
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-start-onboarding-as-an-institutional-user/1.webp",
                  },
                  {
                    type: "text",
                    content: `點擊<b>這裡</b>了解如何查看您的機構賬戶申請進度。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "如何查看我的機構驗證進度？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 278,
        link: "how-do-i-check-the-status-of-my-institutional-verification",
        subTopics: [
          {
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `要查看您的機構驗證進度，請按照以下步驟操作：<br/>
                    1. 請確保您已登入OKX企業賬戶，點擊<b>這裡</b><br/>
                    2. 滑鼠懸停於個人中心，選擇<b>身份驗證</b>選項<br/>
                    3. 在填寫申請過程中，您的進度會自動保存。完成後點擊<b>繼續</b>以完成申請
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-check-the-status-of-my-institutional-verification/1.webp",
                  },
                  {
                    type: "text",
                    content: `4. 提交申請後，狀態會更新為<b>審核中</b>。請留意您的電郵，我們的入駐團隊可能會聯絡您補充資料
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-check-the-status-of-my-institutional-verification/2.webp",
                  },
                  {
                    type: "text",
                    content: `5. 申請通過後，狀態會更新為已通過
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-check-the-status-of-my-institutional-verification/3.webp",
                  },
                  {
                    type: "text",
                    content: `<b>注意：</b>如申請被拒絕，狀態會更新為<b>已拒絕</b>，您可選擇<b>驗證反饋</b>查看更多資訊，並於電郵收到詳細的拒絕原因說明。
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-check-the-status-of-my-institutional-verification/4.webp",
                  },
                  {
                    type: "text",
                    content: `點擊<b>這裡</b>了解如何修正機構賬戶申請中的錯誤。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "企業盡職調查（KYB）常見問題",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 278,
        link: "know-your-business-kyb-faq",
        subTopics: [
          {
            title: "什麼是KYB？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `KYB，即「了解您的企業」（Know Your Business），是指核實機構客戶及其相關實際控制人或所有人的身份，並了解您的機構與OKX之間關係的性質和目的的過程。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "OKX為什麼要進行KYB？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `OKX需根據金融犯罪相關法規進行KYB。KYB是OKX「了解您的客戶」（KYC）措施的重要組成部分，有助於防範金融犯罪風險，如洗錢、詐騙和恐怖融資等。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "KYB流程是什麼？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `KYB流程首先會要求您提供一系列基本身份資訊，如機構全稱、地址、組織結構，以及機構關鍵人員的身份資訊（及其他相關且可驗證的資訊）。這些資訊需提供相應證明文件，如成立證明、組織結構圖及關鍵人員身份證明文件。<br/><br/>
                    KYB流程啟動後，OKX會對您的機構資訊和文件進行交叉核查，以了解合作關係的性質，並核實機構及關鍵人員的真實身份。<br/><br/>
                    點擊<b>這裡</b>了解更多關於機構實際受益人的資訊。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "信託機構入駐需要哪些資訊？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 278,
        link: "what-onboarding-information-is-required-for-a-trust",
        subTopics: [
          {
            title: "什麼是信託？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `信託是一種法律安排，允許第三方（受託人）代表受益人持有資產。信託可有多種設立方式，並可明確規定資產如何及何時分配給受益人。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "信託的關鍵人員有哪些？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li><b>委託人：</b>設立信託、注入資產並決定信託運作方式的人。委託人亦稱為設立人、創始人等。</li>
                      <li><b>受託人：</b>為受益人管理信託資產的個人或機構。受託人對信託資產負有法律責任，並負責向受益人分配資產。</li>
                      <li><b>受益人：</b>接收信託資產的個人或機構。受益人可以是當前或未來的接收者。</li>
                      <li><b>授權用戶：</b>有權訪問並操作您機構OKX賬戶的人員。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "信託在入駐流程中需要注意哪些事項？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li><b>識別所有關鍵方</b></li>
                      <ul>
                        <li>識別信託涉及的所有方，包括受託人、受益人、委託人及任何授權用戶。</li>
                      </ul>
                      <li><b>提供信託文件</b></li>
                      <ul>
                        <li>提供能夠說明信託關鍵人員（如受託人、受益人等）的相關文件。</li>
                      </ul>
                      <li><b>提供身份資訊</b></li>
                      <ul>
                        <li>提供信託的身份資訊，如機構全稱、註冊地址等其他相關且可驗證的數據。</li>
                      </ul>
                      <li><b>提供身份及地址證明</b></li>
                      <ul>
                        <li>提供有效的身份（PoI）和地址（PoA）證明文件，以核實信託的存在和設立，以及所有關鍵人員的身份。</li>
                      </ul>
                    </ul>
                    點擊<b>這裡</b>了解我們支援的機構類型。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
    ],
    fraudPrevention: [
      {
        title: "如何防止木馬病毒劫持我的賬戶？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 5,
        link: "how-do-i-protect-my-account-from-trojan-horse-takeovers",
        description: `木馬病毒是一種惡意軟件，旨在感染您的手機或電腦。一旦安裝，黑客可在您不知情下遠端操控裝置，並將包括登入憑證在內的敏感資訊暴露予未經授權的第三方。
        <br/><br/>
        木馬導致的賬戶被盜往往隱蔽且難以察覺——但只要採取正確的預防措施，是可以避免的。了解如何識別被盜徵兆、保護您的賬戶並降低風險。`,
        subTopics: [
          {
            title: "黑客如何利用木馬病毒劫持我的賬戶？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `木馬病毒可讓黑客遠端控制您的裝置——通常這些裝置已登入您的重要賬戶。一旦入侵，攻擊者可能執行未經授權的操作，如轉賬、更改賬戶設定或存取私人資料。
                    <br/><br/>
                    被感染的裝置還會暴露已儲存的登入憑證和個人資訊，使黑客能夠存取您原有賬戶以外的更多服務。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "木馬病毒是如何感染您的裝置的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `木馬通常透過您與不安全來源或詐騙內容的互動進入裝置。常見感染方式包括：
                    <ul>
                      <li><b>釣魚網站</b> <br/>
                      黑客可能建立與官方軟件或服務頁面極為相似的假網站。這些網站常出現在搜尋結果或廣告中，誘使您下載惡意安裝包。</li>
                      <li><b>被竄改的軟件安裝包</b> <br/>
                      一些應用被重新打包，內含隱藏的惡意程式（如鍵盤記錄器或遠端控制工具）。這些通常透過非官方平台（如種子網站、論壇或社交媒體）傳播。</li>
                      <li><b>釣魚電郵及附件</b> <br/>
                      偽裝成賬單、快遞通知或公司更新的電郵，可能包含危險連結或附件，誘使您下載木馬。高風險檔案類型包括 .exe、.zip、.docm、.xlsm 等。</li>
                      <li><b>破解軟件及非法下載</b> <br/>
                      免費或未授權的軟件啟動工具、遊戲外掛或盜版資源常常內嵌木馬病毒。這些在檔案分享平台廣泛傳播，極易危害您的裝置安全。</li>
                      <li><b>惡意網站及彈窗</b> <br/>
                      僅僅瀏覽被攻擊的網站或點擊詐騙彈窗廣告，就可能自動下載惡意軟件（即「驅動下載」）。</li>
                      <li><b>社交媒體陷阱</b> <br/>
                      黑客可能冒充正規品牌或賬號，透過公開貼文、留言或群組分發惡意連結。</li>
                      <li><b>偽裝的系統或驅動更新</b> <br/>
                      模仿系統更新提示或驅動安裝（如顯示卡驅動）的彈窗，誘使用戶安裝偽裝成正規軟件的惡意程式。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "木馬感染或賬戶被盜有哪些預警信號？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    <h4><b>如果您的裝置被木馬感染，可能出現以下現象：</b></h4>
                    <ul>
                      <li>裝置運行變慢、系統崩潰或出現異常彈窗。</li>
                      <li>出現未知應用或程式。</li>
                      <li>即使閒置時網絡活動也很高。</li>
                      <li>防毒軟件被無故關閉。</li>
                      <li>裝置隨機重啟或有其他可疑行為。</li>
                    </ul>
                    <h4><b>如果您的賬戶正在被盜，常見徵兆包括：</b></h4>
                    <ul>
                      <li>有陌生裝置或地點的登入記錄。</li>
                      <li>無法登入自己的賬戶。</li>
                      <li>找回電郵或手機號被更改。</li>
                      <li>收到未請求的密碼重設電郵。</li>
                      <li>發送了異常訊息或有可疑操作。</li>
                      <li>出現未授權的第三方存取或應用密碼。</li>
                      <li>多重或雙重驗證（MFA/2FA）被意外關閉。</li>
                      <li>正在運行的應用或瀏覽器無故關閉。</li>
                    </ul>
                    保持警覺。這些信號往往很隱蔽——但及早識別有助於阻止賬戶被完全盜取。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "裝置被感染後會發生什麼？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `一旦裝置被感染，木馬能做的不止是令裝置變慢。大多數現代惡意軟件可以：
                    <ul>
                      <li><b>竊取您的登入憑證</b> <br/>
                      可從瀏覽器、電郵、社交應用甚至加密錢包中提取已儲存的用戶名和密碼。</li>
                      <li><b>監控您的剪貼簿</b> <br/>
                      您複製的內容（如錢包地址、密碼、驗證碼等）都可能被截獲並發送給黑客。</li>
                      <li><b>記錄您的鍵盤輸入</b> <br/>
                      記錄您輸入的內容，包括登入資訊和其他敏感資料。</li>
                      <li><b>截圖或錄屏</b> <br/>
                      有些木馬可在您不知情下捕捉螢幕，監控您的即時操作。</li>
                      <li><b>掃描並上傳您的檔案</b> <br/>
                      個人檔案、身份證照片、PDF、錢包備份等可能被悄悄存取並上傳到遠端伺服器。</li>
                      <li><b>遠端控制您的裝置</b> <br/>
                      黑客可像坐在您電腦前一樣操作您的裝置，而您毫不知情。</li>
                      <li><b>關閉您的防毒軟件</b> <br/>
                      為避免被發現，有些惡意軟件會關閉安全工具或阻止軟件更新。</li>
                      <li><b>顯示偽造彈窗</b> <br/>
                      可能出現看似真實的彈窗，誘使您輸入二次驗證碼或其他敏感資訊。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "木馬是如何劫持我們的OKX賬戶的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如果您的OKX賬戶在被感染的裝置上已登入，或您在該裝置上存取電郵、短信或Google驗證器，木馬就能竊取您的登入憑證和驗證碼。<br/><br/>
                    這包括授權提現或更改安全設定所需的驗證碼。有了這些資訊，黑客就能以您的名義進行未授權操作。<br/><br/>
                    如果您使用的是跨裝置同步的通行密鑰或雙重驗證（2FA），這些也可能被提取，讓黑客完全控制您的賬戶。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如果懷疑賬戶被盜，我該怎麼辦？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如果您發現裝置或賬戶有可疑活動，請立即採取行動：<br/>
                    1. 斷開網絡連接——關閉Wi-Fi或關閉裝置及路由器電源<br/>
                    <ul>
                      <li>如仍能存取OKX賬戶，請於斷網前<b>凍結</b>賬戶。</li>
                      <li>如收到短信驗證碼（OTP），請勿輸入。</li>
                    </ul>
                    2. 用乾淨、安全的裝置修改所有重要賬戶的密碼<br/>
                    3. 聯絡我們的客服，協助保護您的賬戶。<br/>
                    4. 僅於可信裝置及網絡下進行調查及恢復操作<br/><br/>
                    後續建議：
                    <ul>
                      <li>對所有裝置進行全面防毒掃描，刪除不明應用或軟件。</li>
                      <li>檢查所有重要賬戶的找回方式（電郵、手機、2FA），確保仍在您掌控之下。</li>
                    </ul>
                    <b>注意：</b>如遺失找回電郵或裝置，請準備好身份驗證資料並立即聯絡客服。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "賬戶安全建議",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li>為所有重要賬戶啟用MFA/2FA，尤其是電郵、驗證器應用及雲端通行密鑰。</li>
                      <li>定期檢查登入歷史、已連接裝置及第三方存取權限。</li>
                      <li>為每個賬戶設置強且唯一的密碼。切勿在其他地方重複使用電郵密碼。</li>
                      <li>關閉短信於多裝置間的同步，防止驗證碼被攔截。</li>
                      <li>賬戶分離：驗證器及通行密鑰建議使用不同電郵。</li>
                      <li>裝置分離：盡量將驗證器及通行密鑰應用安裝於第二台安全裝置。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "裝置安全建議",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li>避免對裝置進行越獄或Root。</li>
                      <li>使用強PIN碼、生物識別或安全鎖保護裝置。</li>
                      <li>不要瀏覽不可信網站或安裝未知軟件。</li>
                      <li>僅使用正規渠道獲取裝置及軟件。</li>
                    </ul>
                    <b>注意：</b>如您的電郵、驗證器及通行密鑰賬戶使用同一登入資訊，黑客可能一次性攻破所有關鍵服務。建議為重要服務分開使用不同賬戶。<br/>
                    安全意識是您的第一道防線。保持警覺、養成良好安全習慣，可大大降低木馬攻擊及賬戶被盜風險。<br/><br/>
                    如有疑問或需要協助，請隨時聯絡OKX客服。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
    ],
    accountWalletSafeguard: [
      {
        title: "如何防範網絡釣魚攻擊？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 5,
        link: "how-can-you-protect-yourself-from-a-phishing-attack",
        subTopics: [
          {
            title: "1. 甚麼是網絡釣魚攻擊？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `網絡釣魚攻擊是一種常見的網絡詐騙手法，攻擊者會偽造正規網站的網址（URL）及網頁內容，並透過短信、電郵及各類社交平台大規模發送這些虛假連結，誘使用戶點擊。一旦用戶點擊這些連結，攻擊者便可騙取其銀行賬戶資料、信用卡資料、密碼等個人資訊，最終非法獲取用戶資產。
                    <br/><br/>
                    有時候，網絡釣魚攻擊難以分辨。投資者應如何防止受騙？本文將介紹幾種常見的釣魚攻擊手法，並為用戶提供安全建議。請務必保持警覺，保障您的資產安全。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 網絡釣魚攻擊常見手法有哪些？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `網絡釣魚攻擊主要包括電郵釣魚、流量劫持等方式。
                    <br/><br/>
                    <b>電郵釣魚：</b>攻擊者向目標用戶發送誘導性或誤導性的電郵，郵件中通常包含釣魚網站連結或木馬程式下載連結。若用戶未加辨識，點擊後會進入釣魚網站或下載木馬程式。一旦木馬運行，便可監控並竊取用戶輸入的敏感資訊。
                    <br/><br/>
                    <b>流量劫持：</b>攻擊者利用用戶電腦系統漏洞，透過惡意程式碼修改本地DNS資訊，將用戶本應訪問的正規網站地址替換為釣魚網站地址。用戶在瀏覽器輸入正確網址後會被自動重定向至釣魚網站，若未察覺即中招。
                    <br/><br/>
                    簡而言之，加密領域常見的釣魚騙局包括：攻擊者冒充平台工作人員，搭建釣魚網站並發佈虛假資訊，透過短信、電郵等渠道聲稱賬戶升級、遷移、退款、風控、資金風險、賬戶即將關閉等，誘導用戶點擊釣魚連結或掃描釣魚二維碼。有時還會透過短信發送釣魚連結，並要求用戶升級身份驗證，導致賬戶資訊洩露。一旦密碼等資訊洩露，賬戶資產將被迅速轉移。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "3. 如何防範網絡釣魚攻擊？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    <ul>
                      <li>切勿點擊未知連結或登入不安全網站，以免賬戶密碼洩露及資產損失。</li>
                      <li>妥善保管賬戶安全資訊及驗證措施，例如賬戶登入名及密碼不要與其他網站相同，私鑰及助記詞應安全保存。如發現賬戶有異常操作，請即時聯絡OKX客服或<b>點此</b>。</li>
                      <li>OKX不會以任何方式索取您的短信／電郵／Google驗證碼。收到OKX電郵時，請確認發件電郵為<b>noreply@mailer1.okx.com</b>、<b>noreply@mailer2.okx.com</b>或<b>notifications@okx.com</b>，這些為OKX官方電郵，電郵後可能帶有數字。</li>
                      <li>切勿透過Google等搜尋引擎搜尋OKX官網並直接登入，建議手動輸入OKX官網地址：<b>https://www.OKX.com</b>。</li>
                      <li>切勿在不安全環境下輸入敏感資訊（如賬戶密碼），亦不要向他人洩露賬戶資訊，尤其是密碼、私鑰等安全資訊。</li>
                      <li>OKX已推出防釣魚碼功能。您可於<b>用戶中心 > 安全中心 > 防釣魚碼</b>設置防釣魚碼。設置後，OKX發送的電郵會包含您設置的防釣魚碼，如電郵中無防釣魚碼，則為偽造或詐騙電郵。</li>
                      <li>如遇可疑短信或電郵，歡迎隨時聯絡OKX 7x24小時客服，核實資訊真偽。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: `如何防範以「OKX」名義發送的釣魚短信？`,
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 5,
        link: "how-do-i-stay-safe-from-phishing-sms-using-the-name-okx",
        description: `隨著數碼詐騙手法不斷升級，騙徒正以越來越隱蔽的方式針對用戶。近期出現了一種新型手法：<b>以「OKX」名義發送的釣魚短信</b>。這些虛假短信不僅內容具誤導性，外觀上亦極具迷惑性，經常與我們官方短信混在同一對話中。<br/><br/>下文將為您解析這些騙局的運作方式、為何如此具欺騙性，以及如何<b>保障您和您的數碼資產</b>。
        `,
        subTopics: [
          {
            title: "發生了甚麼事？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `近期我們收到用戶反饋，指收到<b>以「OKX」為發件人名義的詐騙短信</b>。這些釣魚短信偽裝成官方通知，內容緊急，誘導用戶快速操作。騙徒利用緊迫感令用戶來不及核實資訊便上當受騙。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "為何這些短信如此具欺騙性？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `由於短信技術的限制，發件人名稱很容易被偽造。因此，詐騙短信可能會<b>與您收到的OKX官方通知並列顯示</b>，如登入、提現等提示，令<b>第一眼難以分辨真偽</b>。正是這種短信發件人ID的偽造，令釣魚攻擊更具迷惑性和危險性。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "釣魚短信是如何運作的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `這些騙局的主要目的是<b>誘使您洩露敏感資訊</b>，如賬戶登入資料、密鑰或驗證碼，或誘使您<b>點擊惡意連結</b>，跳轉至偽造的OKX網站竊取資料。有時，短信還會<b>提供虛假的「客服」電話</b>，如您致電，將接通冒充OKX客服的騙徒，對方會引導您進行虛假的賬戶驗證，最終導致錢包被盜。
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
                      "<i>釣魚短信示例，這些<b>並非OKX官方訊息</b>，回覆可能導致<b>賬戶被盜或資產損失</b>。</i>",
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
            title: "我該如何保障自己？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `保持警覺及資訊透明至為重要。以下是一些簡單但有效的安全建議：<br/><br/>
                    <h4><b>建議您這樣做：</b></h4>
                    <ul>
                      <li><b>務必透過OKX App或官網直接核實資訊</b>，切勿僅憑短信判斷。</li>
                      <li><b>啟用雙重驗證（2FA）</b>，提升賬戶安全性。</li>
                      <li><b>定期於App內檢查登入歷史</b>，留意是否有異常裝置或IP。</li>
                      <li><b>僅保存及使用OKX官網</b>，App請從官方應用商店下載。</li>
                      <li>如有疑問，<b>請透過App聯絡OKX官方客服</b>獲取協助。</li>
                    </ul>
                    <br/>
                    <h4><b>建議您不要這樣做：</b></h4>
                    <ul>
                      <li>切勿點擊可疑或意外收到的短信連結。</li>
                      <li>切勿撥打短信中的電話，除非已透過官方渠道核實其真偽。</li>
                      <li>切勿向任何人洩露密碼、2FA驗證碼或錢包密鑰，即使對方自稱OKX工作人員。</li>
                      <li>切勿從未知或非官方渠道下載App、插件或錢包。</li>
                    </ul>
                    騙徒手法日益升級，保持警覺及資訊透明是最佳防線。即使是有經驗的用戶亦可能在不經意間中招。
                    <br/><br/>
                    請謹記：
                    <br/><br/>
                    <b>OKX絕不會要求您透過短信中的電話或連結進行賬戶驗證。</b>
                    <br/><br/>
                    如有疑問，請暫停操作，透過OKX App或官網核實。多一分謹慎，資產更安全。
                    <br/><br/>
                    祝您安全、安心。
                    <br/><br/>
                    您可<b>點此</b>核實官方渠道，或有任何疑問，<b>請聯絡OKX官方客服</b>，我們隨時為您服務。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: `發現異常登入後如何保障我的賬戶？`,
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 5,
        link: "how-do-i-secure-my-account-after-detecting-unusual-activity",
        description: `如您發現賬戶有異常操作，請<b>立即聯絡官方客服</b>，我們會協助您第一時間凍結賬戶，保障您的資產安全。如於賬戶設定中發現異常，請務必檢查並及時更新以下重要安全設置：`,
        subTopics: [
          {
            title: "賬戶密碼",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `您可依照以下步驟修改登入密碼：<br/><br/>
                    1. 開啟<b>OKX App</b><br/>
                    2. 點擊<b>選單</b>選項
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-secure-my-account-after-detecting-unusual-activity/1.webp",
                  },
                  {
                    type: "text",
                    content: `3. 進入<b>個人中心與設定</b><br/>
                    4. 選擇<b>安全設定</b><br/>
                    5. 點擊<b>登入密碼</b>，依指示完成修改<br/><br/>
                    溫馨提示：建議設置包含<b>大細楷字母、數字及特殊符號</b>的強密碼，避免與電郵密碼重複。為提升安全性，建議修改過程中<b>清除瀏覽器快取及Cookie</b>。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "雙重驗證（2FA）",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `為進一步提升賬戶安全，強烈建議您啟用<b>雙重驗證（2FA）</b>。
                    <br/><br/>
                    按照<b>此處</b>指引綁定您的驗證器。
                    <br/><br/>
                    <b>注意：</b>請務必於綁定時妥善備份二維碼，更換裝置時會用到。
                    <br/><br/>
                    您可隨時關閉或更換驗證器App，但<b>為安全起見，修改後24小時內將暫停提幣功能</b>。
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
                    content: `如需查看或刪除API：
                    <br/>
                    於App點擊<b>選單</b>圖示 > 下拉進入<b>工具欄</b> > 選擇<b>API</b> > 刪除非本人建立的API。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "受信任裝置",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `請前往<b>安全中心</b>，檢查<b>裝置管理</b>。如發現未識別的裝置，建議立即移除，以保障賬戶安全。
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
                    content: `請確保您的收付款方式資料準確並及時更新。管理方法如下：<br/>
                    1. 開啟<b>OKX App</b> > 於主頁進入<b>交易</b>板塊，點擊<b>選單</b>圖示<br/>
                    2. 選擇<b>法幣交易</b><br/>
                    3. 於主頁進入<b>個人中心</b>
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-secure-my-account-after-detecting-unusual-activity/2.webp",
                  },
                  {
                    type: "text",
                    content: `4. 選擇<b>收付款</b><br/>
                    5. 於<b>收付款方式</b>下可查看所有已綁定方式<br/>
                    6. 如需修改，點擊<b>編輯</b>，更新資料後儲存<br/>
                    7. 如需刪除，點擊<b>刪除</b>，再點擊<b>確認</b>完成操作
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "已認證地址",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<h4><b>網頁版操作</b></h4><br/>
                    1. 登入<b>www.okx.com</b><br/>
                    2. 頂部選單選擇<b>資產</b><br/>
                    3. 選擇<b>提現</b><br/>
                    4. 選擇提現幣種<br/>
                    5. 開啟<b>地址簿</b><br/>
                    6. 找到非本人添加的<b>已認證地址</b> > 選擇<b>刪除</b> > 連續確認兩次<br/><br/>
                    <h4><b>App操作</b></h4><br/>
                    1. 登入 > 進入<b>資產</b> > 選擇<b>提現</b><br/>
                    2. 選擇提現幣種 > 選擇網絡<br/>
                    3. 進入<b>地址簿</b> > 對非本人添加的<b>已認證地址</b>左滑<b>刪除</b>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "Passkey 密鑰",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如需查看或管理您的Passkey密鑰：<br/><br/>
                    1. 開啟<b>OKX App</b> > 點擊<b>選單</b><br/>
                    2. 進入<b>個人中心與設定</b> > 選擇<b>安全設定</b> > 進入<b>安全中心</b>
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-secure-my-account-after-detecting-unusual-activity/3.webp",
                  },
                  {
                    type: "text",
                    content: `3. 選擇<b>Passkey密鑰</b><br/><br/>
                    檢查是否有非本人建立的Passkey密鑰，如有請及時重設，以保障賬戶安全。如需後續使用Passkey，亦可隨時新增。了解更多Passkey資訊請點擊<b>此處</b>。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "第三方登入賬戶（Google、Apple ID、Telegram、OKX錢包）",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如需解除綁定第三方社交登入賬戶，請前往<b>選單</b> > <b>個人中心</b> > 於<b>資料</b>頁面找到<b>已綁定賬戶</b> > 解除非本人綁定的社交賬戶。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "使用安全裝置",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `強烈建議您<b>於可信且無惡意軟件的裝置上進行所有安全相關操作</b>。如懷疑原裝置已被入侵，建議使用安全裝置進行賬戶恢復或檢查，以降低被盜風險。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
    ],
    cryptoDeposit: [
      {
        title: "如何查找我的充值地址及標籤／備註／評論？",
        date: "2025-05-07",
        postDate: { title: "發佈時間", date: "2025-05-06" },
        likes: 4880,
        link: "how-do-i-find-my-deposit-address-and-tag-memo-comment",
        description: `當您從第三方交易所或去中心化錢包充值加密貨幣到我們平台時，您需要一個充值地址，部分幣種還需標籤／備註。以下為查找充值地址及標籤／備註的方法。`,
        subTopics: [
          {
            title: "於App操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 開啟OKX App，選擇<b>加密貨幣充值</b><br/>
                    2. 選擇您要充值的<b>加密貨幣</b>，然後選擇指定的充值網絡<br/>
                    3. 如有需要，您將看到<b>充值地址</b>及<b>標籤／備註／評論</b><br/>
                    <b>注意：</b>如所選幣種需標籤／備註／評論，您需先閱讀並確認<b>充值提示</b>，方可查看充值詳情。<br/>
                    4. 您可點擊<b>複製</b>，複製充值地址及標籤／備註／評論，或點擊<b>分享</b>，將其分享給親友。`,
                  },
                ],
              },
            ],
          },
          {
            title: "於網頁端操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登入您的<b>okx.com</b>帳戶，進入<b>資產</b>，選擇<b>充值</b><br/>
                    2. 選擇您要充值的<b>加密貨幣</b>，然後選擇指定的<b>充值網絡</b><br/>
                    3. 如有需要，您將看到<b>充值地址</b>及<b>標籤／備註／評論</b><br/>
                    <b>注意：</b>如所選幣種需標籤／備註／評論，您需先閱讀並確認<b>充值提示</b>，方可查看充值詳情。<br/>
                    4. 您可點擊<b>複製</b>，複製充值地址及標籤／備註／評論，並分享給親友
                    <br/><br/>
                    <b>注意事項：</b>
                    <br/><br/>
                    <ul>
                      <li>複製充值地址及標籤／備註／評論，貼到您選擇的平台提現頁面，並依指引完成充值。</li>
                      <li>請確保您選擇的平台提現網絡與本平台充值地址網絡一致。</li>
                      <li>並非所有加密貨幣及網絡都需標籤／備註／評論。如需填寫，請務必同時填寫充值地址及標籤／備註／評論，以免資產遺失；如無需填寫，僅填充值地址即可。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "如何充值？（App）",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 1408,
        link: "how-do-i-make-a-deposit-app",
        subTopics: [
          {
            title: "於App操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 您有兩種方式為帳戶充值：
                    <ul>
                      <li>開啟<b>OKX App</b>，選擇<b>充值</b></li>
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
                        <li>開啟<b>OKX App</b>，進入<b>資產</b>，選擇<b>充值</b></li>
                      </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/2.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 選擇您要充值的<b>加密貨幣</b>，然後選擇<b>充值網絡</b>
                    <br/>
                    3. 充值詳情會自動生成
                    <br/>
                    4. 於<b>充值到帳戶</b>欄選擇您的OKX帳戶以接收資產
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/3.webp`,
                  },
                  {
                    type: "text",
                    content: `5. 您可選擇<b>複製</b>，將充值地址複製到您的提現平台App，或使用提現平台App掃描<b>二維碼</b>進行充值
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/4.webp`,
                  },
                  {
                    type: "text",
                    content: `6. 您可選擇<b>分享充值資訊</b>，與您的親友分享
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-deposit-app/5.webp`,
                  },
                  {
                    type: "text",
                    content: `<b>注意事項：</b>
                    <ul>
                      <li>請確保OKX及您的提現平台所選幣種及網絡一致，否則資產將無法到帳。</li>
                      <li>您可於<b>充值</b>頁面查看最小充值金額、所需確認數及合約地址。</li>
                      <li>如充值金額低於最小金額，資產將無法到帳。</li>
                      <li>部分加密貨幣（如XRP）會生成標籤／備註，通常為一串數字。充值時需填寫充值地址及標籤／備註，否則資產將無法到帳。點擊了解如何充值帶標籤／備註的加密貨幣。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "充值到錯誤地址怎麼辦？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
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
                        <li>因用戶操作失誤，暫時無法處理此類問題。</li>
                      </ul>
                      <li>充值到主錢包地址：</li>
                      <ul>
                        <li>需用戶身份核實後方可處理。</li>
                      </ul>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "支援及找回",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    <ul>
                      <li>如發現加密貨幣充值到錯誤地址或網絡，請立即<b>提交工單</b>聯絡客服。</li>
                    </ul>
                    <b>重要提示：</b>遺失的加密貨幣無法保證找回，請務必於轉帳前仔細核對資訊。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "為什麼我的充值被鎖定？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 1408,
        link: "what-should-i-do-if-i-deposit-to-the-wrong-address",
        description: `以下是可能導致您的資產被鎖定的一些原因：`,
        subTopics: [
          {
            title: "1. 觸發了P2P T+N風控",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    當您透過P2P交易購買加密貨幣時，我們的風控系統會對您的交易風險進行綜合評估，並對等值資產的提現及P2P出售實施N天限制。<br/><br/>
                    <b>建議您耐心等候N天，系統會自動解除限制。</b>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 觸發了旅行規則補充驗證",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `
                    若您位於受監管地區，您的加密貨幣交易將根據當地法律受到旅行規則約束，可能需要補充資料才能解鎖。<br/><br/>
                    <b>您應取得匯款人的真實姓名，並詢問對方是從交易所還是私人錢包地址轉帳。</b> 亦可能需要提供其他資料，如居住國家等。<br/><br/>
                    根據您當地的法律法規，在您提供匯款人所需資料前，您的交易可能會一直被鎖定。更多詳情可查閱<b>旅行規則FAQ</b>。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
    ],
    cryptoWithdrawal: [
      {
        title: "如何提現？（App）",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 122217,
        link: "how-do-i-make-a-withdrawal-app",
        description: `於本平台有兩種提現方式：
        <ul>
          <li><b>鏈上提現</b>：透過區塊鏈網絡將加密貨幣轉帳至錢包或其他交易所。</li>
          <li><b>站內轉帳</b>：零手續費，極速轉帳至其他 OKX 用戶。</li>
        </ul>
        `,
        subTopics: [
          {
            title: "快速開始",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `打開 <b>OKX App</b>，進入 <b>資產</b>，選擇 <b>提現</b>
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
            title: "鏈上提現",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 選擇 <b>提幣</b>，然後選擇您要提取的 <b>幣種</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/2.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 於 <b>選擇收款方</b> 中選擇 <b>交易所或錢包</b>，然後選擇您想要的 <b>網絡</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/3.webp`,
                  },
                  {
                    type: "text",
                    content: `3. 填寫下方 <b>提現資訊</b> 並點擊 <b>提交</b>
                    <ul>
                      <li>填寫 <b>地址</b><br/><b>提示：</b>您可啟用白名單模式保障您的資產。</li>
                      <li>輸入 <b>提現數量</b><br/><b>提示：</b>提現金額需大於最小限額，且不能超過您當前認證等級的限額。</li>
                      <li>於 <b>選擇賬戶</b> 中選擇 <b>提現賬戶</b><br/><b>提示：</b>可選擇資金賬戶或交易賬戶；如資金賬戶餘額不足，剩餘部分將從交易賬戶扣除。</li>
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
                      <li><b>網絡手續費</b><br/><b>提示：</b>不同網絡手續費不同，由區塊鏈決定。</li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/5.webp`,
                  },
                  {
                    type: "text",
                    content: `4. 完成雙重驗證（2FA）後點擊 <b>確認</b>，您的提現訂單將被提交
                    <br/><br/>
                    <b>提示：</b>部分幣種（如 XRP）提現時需填寫標籤（Tag），通常為一串數字。請務必同時填寫提現地址及標籤，否則資產可能遺失。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "站內轉帳",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 選擇 <b>提幣</b>，然後選擇您要提取的 <b>幣種</b>
                    <br/>
                    2. 於 <b>選擇收款方</b> 中選擇 <b>OKX 用戶</b>，然後選擇您想要的 <b>網絡</b>
                    <br/>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/6.webp`,
                  },
                  {
                    type: "text",
                    content: `3. 填寫 <b>提現資訊</b> 並點擊 <b>提交</b>
                    <ul>
                      <li><b>選擇收款人</b>並填寫收款人資訊 <b>（手機號 / 電郵 / 子賬戶 / UID）</b><br/>
                      <b>提示：</b>收款人需為已完成實名認證的用戶，了解如何完成實名認證</li>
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
                      <li>輸入 <b>提現數量</b></li>
                      <br/><b>提示：</b>提現金額需大於最小限額，且不能超過您當前認證等級的限額。
                      <li>於 <b>選擇賬戶</b> 中選擇 <b>提現賬戶</b><br/><b>提示：</b>可選擇資金賬戶或交易賬戶；如資金賬戶餘額不足，剩餘部分將從交易賬戶扣除。</li>
                    </ul>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-make-a-withdrawal-app/8.webp`,
                  },
                  {
                    type: "text",
                    content: `4. 完成 2FA 驗證後點擊 <b>確認</b>，您的提現訂單將被提交
                    <br/><br/>
                    <b>提示：</b>如您改變主意，可於 1 分鐘內取消申請且不會收取手續費。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "如果對方平台未收到我的提現怎麼辦？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 122217,
        link: "what-should-i-do-if-the-other-platform-didnt-receive-my-withdrawal",
        description: `當您由本平台提現至其他平台時，提現會經歷三個階段：<br/><br/>
        <b>本平台發出資金 > 區塊礦工確認 > 資金到賬對方平台。</b>
        `,
        subTopics: [
          {
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如本平台顯示提現已轉出，但對方平台顯示未到賬，可能原因及處理方式如下：<br/>
                    <ul>
                      <li><b>區塊未確認，請耐心等候：</b><br/>
                      數位資產提現上鏈後，建議您將哈希值提供給收款平台進行追蹤。
                      </li>
                      <li><b>區塊已確認，請聯絡對方平台：</b><br/>
                      區塊鏈礦工確認交易並達到該幣種所需確認數後，如區塊已確認但資產仍未到賬，請聯絡對方平台客服進行核實。您可提供您的賬戶資訊（電郵或手機號）、充值幣種及交易哈希，協助對方查詢。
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
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "我的提現未到賬怎麼辦？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 122217,
        link: "what-should-i-do-if-my-withdrawal-isnt-successful",
        description: `當您於本平台發起提現但未到賬時，可能有多種原因，如提現處理中、提現被取消、資金提到錯誤地址等。具體情況如下：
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
                      <li><b>待提現</b></li>
                      <ul>
                        <li>您於平台發起提現後，會經歷四個階段：提現申請 > 待處理 > 處理中 > 已轉出。</li>
                        <li>如您的提現仍處於「提現申請」、「待處理」或「處理中」階段，代表提現尚未完成，請耐心等候。</li>
                      </ul>
                      <li><b>提現已取消</b><br/>
                      若提現狀態為「提現申請」或「待處理」，您可於 1 分鐘內主動取消提現，平台會撤銷提現操作，資金將退回您的賬戶。
                      </li>
                      <li><b>區塊已確認但提到錯誤地址</b></li>
                      <ul>
                        <li>如提現時填寫了錯誤的收款地址且區塊已確認，代表您的提現已成功發出。</li>
                        <li>由於區塊鏈交易不可逆且地址匿名，我們無法追回，也無法判斷地址來源。您需聯絡提供該地址的平台或個人協助處理。<br/>
                        <b>提示：</b>提現時請務必核對提現地址、網絡及金額，避免類似問題再次發生。
                        </li>
                      </ul>
                      <li><b>已轉出且區塊已確認</b></li>
                      <ul>
                        <li>如提現狀態顯示「已轉出」且有區塊確認記錄，代表平台已完成提現，資產已發出。上鏈交易不可逆，無法撤回。</li><br/>
                        請及時聯絡收款方確認資產狀態：
                        <ul>
                          <li>如收款方為錢包，請聯絡相關錢包客服協助處理。</li>
                          <li>如收款方為其他交易平台，請聯絡對方平台客服協助處理。</li>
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
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "可提現加密貨幣常見問題",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 122217,
        link: "crypto-available-for-withdrawal-faq",
        subTopics: [
          {
            title: "什麼是可提現額度？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `可提現額度指的是不包含被鎖定及受保護的加密貨幣部分，代表您在充值到賬後可立即提現的加密貨幣數量。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "什麼是鎖定額度？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `鎖定額度是指您最近充值的加密貨幣中暫時無法提現的部分。鎖定期會根據多種風險因素（如賬戶及交易行為異常）而定。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "什麼是受保護額度？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `受保護額度是指超出您賬戶現金充值提現限額的資產部分，以及對現金充值的持有限制。這部分資產暫時無法提現。限額會根據您的賬戶使用時長及風險等級等多種因素綜合評估。通過長期活躍使用平台並保持正常的支付及交易行為，您有機會提升提現限額。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何查看可用餘額、鎖定額度和受保護額度？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `您可以在<b>可提現額度明細</b>頁面查看所選加密貨幣的可用餘額、鎖定額度及受保護額度。操作步驟如下：<br/><br/>
                    <b>步驟 1：</b>進入您所選加密貨幣的提現頁面<br/>
                    <br/>
                    <b>步驟 2：</b>在提現金額輸入框下方點擊<b>查看詳情</b><br/>
                    <br/>
                    <b>步驟 3：</b>在<b>不可提現</b>頁面，點擊<b>可提現額度明細</b><br/>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "我想立即取出資金，怎麼辦？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `您的受保護額度仍可用於提現至銀行賬戶。您可以將受保護額度兌換為現金，並將最近充值的等值本地貨幣提現至您綁定的銀行賬戶。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "不可提現的加密貨幣還能在 OKX 買賣或交易嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `可以，您仍可隨時在平台買入、賣出及交易。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "為什麼我的提現比平時慢？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 122217,
        link: "why-is-my-withdrawal-taking-longer-than-usual",
        subTopics: [
          {
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `為保障用戶資產安全，部分資產會存儲於冷錢包中。我們會不定期進行冷錢包到熱錢包的資產劃轉以管理庫存。如熱錢包資產不足以滿足用戶提現需求，則需額外從冷錢包轉入熱錢包，這可能導致提現到賬時間延長，最長可達 24 小時。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
    ],
    cashDeposit: [
      {
        title: "如何使用 TRY 於 OKX 交易加密貨幣？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 122217,
        link: "how-do-i-trade-crypto-with-try-on-okx",
        subTopics: [
          {
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `想了解如何將土耳其里拉（TRY）充值到 OKX？以下是詳細操作步驟，助你順利充值並於 OKX 進行交易。
                    <ul>
                      <li>於 OKX TR 註冊並領取 <b>新用戶獎勵</b></li>
                      <li>免費充值 TRY，一鍵快速轉入 OKX</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何註冊 OKX TR？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `你可透過 <b>OKX TR 官方網站</b>註冊，或掃描二維碼<b>下載 OKX TR</b>。亦可於 App Store 或 Google Play 搜尋應用程式。
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-trade-crypto-with-try-on-okx/1.webp",
                  },
                  {
                    type: "text",
                    content: `登入 OKX TR 帳戶後，你可完成身份驗證，24 小時隨時充值或購買 TRY。歡迎探索 <b>OKX TR</b> 更多功能。如需進一步協助，請點擊 <b>此處</b>獲取更多指引。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何將資金由 OKX TR 轉入 OKX？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 開啟你的 OKX 帳戶 > <b>個人中心 > 總覽</b>，複製你的 OKX UID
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
                    content: `2. 登入 OKX TR 帳戶，發起內部轉帳：提現 > 提現加密貨幣 > 選擇可用幣種 > 選擇 <b>UID</b> 作為收款人 > 貼上 OKX UID 並填寫金額 > 提交<br/>
                    <b>注意：</b>內部轉帳僅支援使用你的用戶 ID。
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
                    content: `3. 你將於 5 分鐘內收到轉入的資金
                    `,
                  },
                  {
                    type: "image",
                    content:
                      "/images/help/how-do-i-trade-crypto-with-try-on-okx/6.webp",
                  },
                  {
                    type: "text",
                    content: `如於充值過程中遇到任何問題或有疑問，歡迎隨時透過支援門戶聯絡我們的客服團隊。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "如何申請提升 BRL 充值及提現限額？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 44,
        link: "how-do-i-request-an-increase-in-brl-deposit-and-withdrawal-limits",
        subTopics: [
          {
            title: "如何申請提升我的充值及提現限額？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如需申請提升充值及提現限額，請依照以下步驟操作：<br/><br/>
                    1. 於手機 App 或網站登入你的 OKX 帳戶<br/>
                    2. 透過網頁端 <b>客服聊天</b> 進入限額提升流程（選擇 <b>申請提升限額</b>）<br/>
                    3. 回答系統提示的問題<br/>
                    4. 完成後請耐心等候，我們將於 2 個工作天內完成審核
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "申請提升限額需要提交哪些文件？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `目前，OKX 巴西僅接受年度報稅表作為客戶資金來源證明的支持文件。還需提交一份額外且必須的文件，即年度報稅表的提交回執。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "限額提升申請需時多久處理？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `我們團隊將於 2 個工作天內審核你提交的文件並回覆。我們會盡快處理你的申請，確保為你帶來順暢體驗。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "我申請的限額提升一定會獲批嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `我們會盡力滿足你的需求，但限額提升的審批需基於對你提交文件的全面審核，無法保證所有申請都能獲批。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "申請提升限額需要支付費用嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `不需要，申請提升限額不收取任何費用。此服務完全免費，旨在提升你的使用體驗。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如首次申請被拒絕，還能再次申請提升限額嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `可以，如你的首次申請被拒絕，你可補充或更新文件後再次提交申請，審核結果並非最終決定。但我們無法保證後續申請一定會獲批。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何提高限額提升申請的通過率？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li>請提供清晰、易讀的文件。</li>
                      <li>確保所有提交的文件均為最新且相關。</li>
                      <li>如收到我們團隊的補充文件請求，請及時回覆。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "我已完成身份驗證，為何還需額外驗證才能提升限額？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `根據巴西有關金融犯罪、反洗錢及反恐怖融資的相關法規，OKX 巴西有義務對客戶的資金實力及資金來源進行加強盡職調查。<br/><br/>
                    如需進一步協助或有疑問，歡迎透過 <b>支援中心</b> 聊天機械人聯絡我們。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
    ],
    debitCreditCards: [
      {
        title: "如何使用我的現金餘額購買加密貨幣？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 44,
        link: "how-do-i-buy-crypto-with-my-cash-balance",
        description: `你現在可以使用現金餘額即時購買加密貨幣，且無需支付手續費。若要為你的餘額充值，你需要透過銀行轉帳或其他可用的支付方式將現金充值到你的 OKX 帳戶。你可以了解更多有關<b>現金充值與提現</b>的資訊。`,
        subTopics: [
          {
            title: "新手入門",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登入你的帳戶。首次完成現金充值後，即可開始購買加密貨幣：
                    <ul>
                      <li>打開 <b>OKX App</b> > <b>買幣</b></li>
                      <li>登入 <b>okx.com</b>，進入 <b>買幣 > 快速買幣</b></li>
                    </ul>
                    2. 選擇你想用現金購買的<b>加密貨幣</b><br/>
                    3. 輸入你要支付的現金金額或想要購買的加密貨幣數量，然後點擊<b>下一步</b><br/>
                    4. 預覽你的訂單並點擊<b>買入</b><br/>
                    5. 完成買入後，你的現金餘額將被扣除，所購加密貨幣會存入<b>我的資產</b>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "常見問題",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<h4><b>1. 使用現金餘額買幣有手續費嗎？</b></h4><br/>
                    沒有，使用現金餘額買幣不收取任何手續費。<br/><br/>
                    <h4><b>2. 為什麼我的購買失敗了？</b></h4><br/>
                    購買失敗可能由於餘額不足、市場波動較大或系統錯誤等原因導致。如遇問題，請重試，可能是暫時性問題。如問題仍未解決，歡迎聯絡客服獲得進一步協助。<br/><br/>
                    <h4><b>3. 為什麼買/賣幣列表中只顯示部分加密貨幣？</b></h4><br/>
                    平台上顯示的加密貨幣僅為目前支援的幣種。如需更多幣對及交易功能，可前往現貨交易或 DEX。<br/><br/>
                    <h4><b>4. 我在哪裡可以查看已購買的加密貨幣？</b></h4><br/>
                    購買完成後，你可以在資產中查看：
                    <ul>
                      <li><b>App：</b> 資產 > 總覽</li>
                      <li><b>網頁：</b> 資產 > 總覽</li>
                    </ul>
                    <h4><b>5. 我在哪裡可以查看歷史購買記錄？</b></h4><br/>
                    你可以在以下位置找到你的訂單記錄：<br/>
                    <ul>
                      <li><b>網頁版：</b> 買幣 > 快速買幣 > 訂單歷史</li>
                      <li><b>App：</b> 資產 > 交易記錄 > 篩選買入類型</li>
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
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
    ],
    thirdPartyPayment: [
      {
        title: "如何透過台灣的第三方管道購買加密貨幣？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 6,
        link: "how-do-i-buy-crypto-with-a-third-party-channel-in-taiwan",
        subTopics: [
          {
            title: "在 App 上操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登入你的 <b>OKX App</b> 帳戶，選擇 <b>買幣 > 買加密貨幣</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-buy-crypto-with-a-third-party-channel-in-taiwan/1.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 選擇 <b>買入</b> 以及你想要購買的 <b>加密貨幣</b><br/>
                    3. 選擇你偏好的 <b>法幣</b>，輸入你想要支付的金額或想要購買的 <b>加密貨幣數量</b>，然後點擊 <b>選擇支付方式</b>。<br/>
                    4. 在 <b>支付方式</b> 中選擇你偏好的第三方管道，然後點擊 <b>下一步</b><br/>
                    5. 若你選擇的加密貨幣不被該第三方管道支援，你需要先透過所選第三方管道購買 USDT，平台會自動將 USDT 兌換為你想要的加密貨幣。<br/>
                    <b>注意：</b>系統會彈出 <b>保證金餘額提醒</b>，提示如訂單保證金不足，將使用你交易帳戶的資金補足。請閱讀提醒後點擊 <b>下一步</b>。`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-buy-crypto-with-a-third-party-channel-in-taiwan/2.webp`,
                  },
                  {
                    type: "text",
                    content: `6. 預覽你的購買資訊並點擊 <b>買入{crypto}</b><br/>
                    7. 訂單完成後，你將在 <b>我的資產</b> 中收到加密貨幣<br/>
                    <b>注意：</b>此功能僅於你將 OKX App 升級至 6.90.0 或更高版本後可用。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "在網頁端操作",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 登入你的 <b>OKX 官網</b> 帳戶，選擇 <b>買幣 > 快速買幣</b><br/>
                    2. 選擇 <b>買入</b> 以及你想要購買的 <b>加密貨幣</b><br/>
                    3. 選擇你偏好的 <b>法幣</b>，輸入你想要支付的金額或想要購買的 <b>加密貨幣數量</b>，然後點擊 <b>買入{crypto}</b>。<br/>
                    4. 在 <b>支付方式</b> 中選擇你偏好的第三方管道購買加密貨幣，並點擊 <b>下一步</b><br/>
                    5. 若你選擇的加密貨幣不被該第三方管道支援，平台會自動先透過所選第三方管道購買 USDT，然後再兌換為你想要的加密貨幣。<br/>
                    <b>注意：</b>系統會彈出 <b>保證金餘額提醒</b>，提示如訂單保證金不足，將使用你交易帳戶的資金補足。請閱讀提醒後點擊 <b>下一步</b>。
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-buy-crypto-with-a-third-party-channel-in-taiwan/3.webp`,
                  },
                  {
                    type: "text",
                    content: `6. 預覽你的購買資訊並點擊 <b>買入{crypto}</b><br/>
                    7. 訂單完成後，你將在 <b>我的資產</b> 中收到加密貨幣
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "如何透過第三方買賣加密貨幣？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 6,
        link: "how-do-i-buy-sell-crypto-with-a-third-party",
        subTopics: [
          {
            title: "誰可以透過法幣通道買賣加密貨幣？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `任何已註冊 OKX 帳戶、完成電郵或手機號驗證、於安全設置中設置雙重驗證及資金密碼，並完成身份認證的用戶，均可使用法幣通道買賣加密貨幣。<br/><br/>
                    <b>注意：</b>你的第三方帳戶姓名需與 OKX 帳戶姓名一致。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "賣出加密貨幣後多久能收到法幣？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `到帳時間取決於法幣商戶的處理速度。若選擇透過銀行帳戶收款，通常需 1-3 個工作日；如透過數位錢包收款，通常數分鐘內即可到帳。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "什麼是法幣通道？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `法幣通道是與 OKX 合作的第三方服務商，為用戶提供買賣加密貨幣的選項。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "為什麼我選擇法幣、加密貨幣和支付方式後沒有可用的通道？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `可用通道會根據你的支付方式及地區而定。部分地區可能沒有支援的服務商。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "為什麼需要對法幣服務商進行身份驗證？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `法幣服務商負責處理你的法幣與加密貨幣交易。你需要於交易前完成其開戶及身份驗證流程。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "透過第三方買賣加密貨幣有交易限額嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `每個服務商會設定買賣限額。完成上述步驟後，你可於頁面上查看各服務商的限額資訊。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "多久可以收到加密貨幣？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `法幣服務商會於你完成付款後發放加密貨幣。大部分結算透過鏈上完成，通常需 1-30 分鐘，具體取決於網絡狀況。<br/><br/>
                    部分服務商會透過 OKX 直接進行鏈下結算，你於付款完成後即可收到加密貨幣。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何查看我的訂單狀態？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `你可於訂單頁面查看訂單狀態。大部分結算透過鏈上完成，通常 30 分鐘內到帳，具體取決於網絡狀況。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
    ],
    spotTrading: [
      {
        title: "什麼是限價單？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 158,
        link: "whats-a-limit-order",
        subTopics: [
          {
            title: "什麼是限價單？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `限價單讓你可以用自己設定的價格或更佳價格買入或賣出加密貨幣，具體視乎市場情況。<br/><br/>
                    主要優點是限價單可確保你的訂單不會以低於你設定價格的價格成交。你可以等市場到達目標價位，而毋須接受現時市價。<br/><br/>
                    但要注意，限價單雖有策略優勢，但也有可能只成交部分，甚至完全無法成交的風險。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "限價單如何運作？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `下達限價單時，你需要指定願意成交的價格。設定後，你的訂單會進入訂單簿，等待市場價格達到你設定的限價。與市價單即時按現價成交不同，限價單只有在市場價格達到你的限價時才會成交。<br/><br/>
                    一旦市場價格達到你的限價，你的訂單將以該限價或更佳價格成交。<br/><br/>
                    由於限價單為訂單簿提供流動性，通常可享有較低的掛單手續費。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何設定限價？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `買入限價單只會在限價或更低價格成交，賣出限價單只會在限價或更高價格成交。<br/><br/>
                    例如，若現時 BTC/USDT 市價為 50,000，買入限價單的價格應低於 50,000，賣出限價單的價格應高於 50,000。<br/><br/>
                    如果你的限價設在訂單簿的錯誤一方，訂單會即時以市價成交，並產生較高的吃單手續費。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "加密貨幣盈虧分析（PnL）常見問題",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 158,
        link: "crypto-profit-loss-analysis-pnl-faq",
        subTopics: [
          {
            title: "1. 加密貨幣盈虧分析功能有什麼作用？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `加密貨幣盈虧分析功能協助用戶查看其加密資產的盈虧情況，並支援盈虧分享。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 是否會顯示我持有的所有加密貨幣？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `不會。淨值低於 10 美元的加密貨幣不會顯示。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "3. 加密貨幣盈虧分析中的資產變動是即時的嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `資產數量是即時變動的，但盈虧數據有 5-10 分鐘延遲。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "4. 所有加密貨幣都支援盈虧分享嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `不是，目前穩定幣暫不支援盈虧分享。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "5. 累計盈虧是如何計算的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `當加密資產總價值大於 10 美元時，系統會開始計算累計盈虧。如有加密貨幣借貸，且借入幣種的絕對價值大於 10 美元，該幣種也會顯示。<br/><br/>
                    此時累計盈虧 = 賣出／提現總價值的絕對值 - 買入／充值總價值的絕對值 - 當前持倉負債的絕對值
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "6. 平均成本是如何計算的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `平均成本 =（上一次買入或充值前的平均成本 × 數量 + 上一次買入或充值價格 × 數量）/ 上一次買入或充值後的餘額
                    <br/><br/>
                    <b>註：</b>上一次充值價格為充值時的價格
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "7. 盈虧（PnL）是如何計算的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `盈虧 =（最新價格 - 平均成本）× 當前持倉數量
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "8. 盈虧百分比（PnL%）是如何計算的？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `盈虧百分比 =（最新價格 - 平均成本）/ 平均成本
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "9. 加密貨幣盈虧分析的歷史記錄可以追溯到多久？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `歷史數據自 2020 年 11 月 6 日起記錄。該日期前持有且未賣出的加密貨幣，將以 2020 年 11 月 6 日 00:00 的價格計算。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "10. 永續／期貨和保證金的盈虧會影響盈虧分析嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `會。基於加密貨幣的永續／期貨未實現盈虧及保證金會影響當前持倉數量，並計入盈虧分析的計算中。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "如何使用訂單線設置止盈／止損（TP／SL）？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 158,
        link: "how-do-i-set-up-tp-sl-with-the-order-line",
        description: `管理風險及鎖定利潤是成功交易的關鍵。透過訂單線設置止盈（TP）及止損（SL）訂單，讓你可於圖表上直觀管理訂單，並直接調整 TP／SL 水平，提升操作的精準度及效率。`,
        subTopics: [
          {
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `訂單線功能是我們平台上的強大工具，協助你作出明智調整，更好地管理交易。請依照以下步驟使用訂單線設置 TP／SL：<br/><br/>
                    1. 開啟所選交易對的圖表，將滑鼠懸停於圖表上。訂單線（虛線白色線）會顯示於圖表上。點擊圖表右側的（+）按鈕下單。
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-set-up-tp-sl-with-the-order-line/1.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 根據你的策略，選擇下達限價單或新增提醒。`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-set-up-tp-sl-with-the-order-line/2.webp`,
                  },
                  {
                    type: "text",
                    content: `3. 輸入你想要交易的訂單數量，或根據百分比輸入數量。`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-set-up-tp-sl-with-the-order-line/3.webp`,
                  },
                  {
                    type: "text",
                    content: `4. 下單後，你的掛單會顯示於圖表上。`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-set-up-tp-sl-with-the-order-line/4.webp`,
                  },
                  {
                    type: "text",
                    content: `5. 可直接於圖表上透過<b>拖動 TP</b>（止盈）沿 y 軸調整掛單的 TP／SL。為協助你更好地交易，我們亦提供預估盈虧。`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-set-up-tp-sl-with-the-order-line/5.webp`,
                  },
                  {
                    type: "text",
                    content: `6. 同樣，你可沿 y 軸移動 SL（止損）位置來調整止損。`,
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
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
    ],
    tradingGeneralInfo: [
      {
        title: "如何一鍵反向持倉？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 158,
        link: "how-do-i-reverse-my-trading-position-with-one-tap",
        description: `在瞬息萬變的市場中，快速回應價格變化至關重要。我們的<b>一鍵反向</b>功能可讓你無需手動平倉及重新開倉，即時將持倉方向反轉（多頭變空頭或反之亦然）。這不僅節省時間，亦有助你在行情突變時更靈活應對。`,
        subTopics: [
          {
            title: "為什麼要使用一鍵反向？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li><b>快速應對行情反轉：</b>當市場趨勢快速變化時，手動平倉再開倉會浪費寶貴時間。一鍵反向功能可讓你透過一次操作立即切換持倉方向。</li>
                      <li><b>自動保持倉位規模：</b>反向功能會自動以與原持倉相同的數量和槓桿開新倉，無需重新計算或設定參數。</li>
                      <li><b>減少操作失誤：</b>手動反向可能因輸入數量或價格出錯而導致失誤，一鍵反向可自動完成操作，降低風險。</li>
                      <li><b>適合高頻策略：</b>非常適合依賴快速決策和最小持倉間隔的剝頭皮或突破交易者。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何使用一鍵反向？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 進入<b>交易</b> > <b>持倉</b><br/>
                      2. 選擇你想要反向的持倉<br/>
                      3. 點擊<b>反向</b>按鈕（App 上為雙箭頭圖示）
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
                    content: `4. 核對訂單詳情`,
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
                    content: `5. 確認後即可立即反向持倉<br/><br/>
                    系統會自動平掉你當前的持倉，並以相同數量在相反方向開新倉。
                    <br/><br/>
                    <b>注意：</b><br/><br/>
                    <ul>
                      <li>當你預判行情反轉或需快速切換交易方向時可使用此功能。</li>
                      <li>建議於高流動性交易對中使用，以獲得更順暢的成交體驗。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "如何查看我的交易歷史？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 5,
        link: "how-do-i-review-my-trading-history",
        description: `回顧你的歷史交易對提升交易策略非常重要。透過我們的交易歷史功能，你可以快速查閱及篩選已成交訂單，分析交易表現，並從過往決策中學習——所有操作都集中於一個方便的介面。<br/><br/>
        無論你是日內交易者還是長線持有者，了解你的交易歷史都有助你作出更明智的決定。`,
        subTopics: [
          {
            title: "為什麼要使用此功能？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li><b>回顧過往訂單：</b> 發現異常交易或手續費差異，隨時掌握你的交易動態。</li>
                      <li><b>追蹤盈利能力與風險敞口：</b> 透過分析進出場點位、數量及時機，評估哪些交易表現最佳及原因，有助於風險管理及優化未來表現。</li>
                      <li><b>簡化記錄與報稅：</b> 保持準確的交易記錄有助於報稅或製作報表，網頁版更支援匯出功能，操作更方便。</li>
                      <li><b>識別技術或行為模式：</b> 你可能會發現自己經常過早進場或在小幅回調時賣出，歷史記錄有助於識別並修正這些習慣。</li>
                      <li><b>支援輔導與交流：</b> 如果你有導師或加入了交易小組，分享歷史交易可促進有意義的討論及更快提升。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何查看我的交易歷史？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 進入 <b>資產</b> > <b>訂單中心</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-review-my-trading-history/1.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 選擇 <b>訂單歷史</b> 或 <b>成交歷史</b>`,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-review-my-trading-history/2.webp`,
                  },
                  {
                    type: "text",
                    content: `3. 可按日期、幣種或合約篩選<br/>
                    4. 點擊任何交易可查看完整成交詳情<br/><br/>
                    <b>注意：</b><br/>
                    <ul>
                      <li>將最佳與最差的交易並列查看，有助發現規律。</li>
                      <li>使用日期篩選，比較不同市況下的表現。</li>
                      <li>（僅限網頁版）可匯出數據，方便用外部工具深入分析。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "如何用風險回報工具評估我的盈利能力？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 5,
        link: "how-do-i-assess-my-profitability-with-the-risk-reward-tool",
        description: `風險回報工具是一項圖表功能，旨在協助交易者評估單筆交易的潛在盈利能力與其風險之間的關係。透過將潛在收益（回報）與潛在虧損（風險）之間的比例可視化，交易者能更明智地決定是否進出場。`,
        subTopics: [
          {
            title: "風險回報工具如何運作？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `在交易圖表上應用風險回報工具後，您可以設定期望的入場點、止損位和止盈目標。該工具會自動計算並顯示風險回報比，告訴您每承擔一單位風險可獲得多少潛在收益。這種可視化有助於判斷交易是否符合您的風險承受能力及交易策略。`,
                  },
                ],
              },
            ],
          },
          {
            title: "為什麼風險回報比在交易中很重要？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `理解風險回報比對於有效的風險管理至關重要。理想的風險回報比意味著潛在收益大於潛在風險，這對於長期交易成功非常關鍵。持續選擇風險回報比理想的交易，即使不是每一筆都獲利，也能提升整體盈利能力。`,
                  },
                ],
              },
            ],
          },
          {
            title: "如何在平台上使用風險回報工具？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `在我們平台上使用風險回報工具的方法：<br/><br/>
                      1. 進入交易介面<br/>
                      2. 選擇您感興趣的交易對<br/>
                      3. 開啟該交易對的圖表工具<br/>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-assess-my-profitability-with-the-risk-reward-tool/1.webp`,
                  },
                  {
                    type: "text",
                    content: "4. 在圖表工具欄中找到並選擇 <b>風險回報</b> 工具",
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-assess-my-profitability-with-the-risk-reward-tool/2.webp`,
                  },
                  {
                    type: "text",
                    content: `5. 在圖表上點擊設定入場點，然後拖曳設定止損和止盈位置<br/>
                      6. 工具會根據您的設定自動顯示計算出的風險回報比。
                      `,
                  },
                ],
              },
            ],
          },
          {
            title: "常見問題",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<h4><b>風險回報工具可以自訂設定嗎？</b></h4><br/>
                    可以，風險回報工具支援多種自訂選項。您可以調整顏色、標籤等視覺效果，也可以直接在工具中精確設定入場、止損和止盈的具體價格，方便個人化規劃。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "風險回報工具支援桌面端和行動端嗎？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `風險回報工具目前主要於桌面端交易平台提供。行動端用戶雖然功能有限，但仍可透過手動計算價格區間及使用其他圖表工具來分析風險與回報。`,
                  },
                ],
              },
            ],
          },
          {
            title: "風險回報工具在波動市場中有何幫助？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `在波動較大的市場中，價格變動迅速且不可預測。風險回報工具協助交易者設定明確的風險與目標利潤界限，促進紀律性交易。透過可視化潛在結果，交易者能避免衝動決策，堅持既定交易計畫，尤其適用於高波動行情。`,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "如何分享訂單參數？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 3,
        link: "how-do-i-share-order-parameters",
        description: `分享您的訂單參數是一項有助於提升交易者之間協作的實用功能。無論您是想交流交易策略、討論市場趨勢，還是尋求他人回饋，我們都為您提供安全高效的訂單詳情分享方式。這樣無需手動解釋，確保交易討論的準確性與清晰度。<br/><br/>
        透過此功能，您可以快速產生可分享的連結或訂單詳情截圖，方便展示您的交易設定、提供交易見解，或與他人共同分析市場走勢。無論您是向有經驗的交易者學習的新手，還是指導他人的專家，這個工具都能協助您高效交流、優化交易策略。
        `,
        subTopics: [
          {
            title: "為什麼要使用訂單分享功能？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `<ul>
                      <li><b>高效溝通：</b>無需手動輸入訂單詳情，只需幾秒即可產生並分享。</li>
                      <li><b>提升協作：</b>輕鬆與其他交易者討論交易設定、市場情況及執行策略。</li>
                      <li><b>準確透明：</b>清楚說明交易參數，減少誤解。</li>
                      <li><b>節省時間：</b>透過分享一個連結或圖片，避免重複複製貼上多項資訊。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "如何使用訂單參數進行分享？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `請依照以下步驟快速高效地分享您的訂單詳情：<br/>
                      1. <b>進入交易頁面：</b>前往<b>交易</b>板塊，在這裡可以查看您的當前和掛單訂單。<br/>
                      2. <b>選擇要分享的訂單：</b>找到您想要分享的具體訂單，可以是當前、已完成或掛單，包含您想討論的交易詳情。<br/>
                      3. <b>點擊分享選項：</b>在訂單詳情面板中，找到<b>分享訂單</b>選項。此功能可產生可分享的連結或訂單詳情的圖片。<br/>
                      4. <b>選擇分享方式：</b>您可以選擇：<br/>
                      <ul>
                        <li><b>複製分享連結：</b>適合透過聊天、電郵或社交媒體發送訂單詳情。</li>
                        <li><b>下載訂單詳情圖片：</b>適合在討論、論壇或簡報中分享。</li>
                      </ul>
                      5. <b>與他人分享：</b>產生訂單詳情後，將連結或圖片發送給您的交易群組、導師或朋友，方便清晰有序地討論您的交易思路。<br/><br/>
                      使用我們的訂單分享功能，您可以更高效地參與交易討論，獲取專家建議，優化您的交易策略，無需繁瑣操作。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於您所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢您的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
    ],
    convert: [
      {
        title: "什麼是 OKX 快捷兌換？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 1792,
        link: "whats-okx-convert",
        subTopics: [
          {
            title: "1. 什麼是快捷兌換？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `快捷兌換簡化了加密貨幣兌換流程，無需多次交易或頻繁在帳戶間轉帳，為你帶來流暢的體驗。同時，兌換門檻低於現貨市場，支援小額兌換。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 快捷兌換與現貨交易有何不同？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `快捷兌換採用報價模式，與現貨交易的撮合成交模式不同，因此無交易手續費和滑點。報價價格與現貨市場價格可能存在差異。你只需確認價格即可一鍵完成兌換，無需了解現貨市場運作，實際到帳金額與預覽一致。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "3. OKX 支援兌換哪些加密貨幣？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `透過快捷兌換，你可以兌換平台上大多數加密貨幣。操作靈活便捷，例如可將泰達幣（USDT）兌換為比特幣（BTC）、以太幣（ETH）等，或將任何餘額兌換為你偏好的幣種。只需在下拉選單中選擇幣對，即可獲取即時匯率。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "4. 單筆兌換的最小和最大金額是多少？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `最小金額接近 0，支援低門檻小額兌換。<br/><br/>
                    最大金額取決於具體幣種。你可輸入金額並點擊<b>兌換</b>預覽結果。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "快捷兌換常見問題",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 1225,
        link: "convert-faq",
        subTopics: [
          {
            title: "1. 為什麼提示餘額不足？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `使用快捷兌換時，你的資金帳戶需有足夠的加密貨幣餘額。但無需將資產從交易帳戶轉入資金帳戶。如提示資金帳戶餘額不足，請確保已選擇資金帳戶和交易帳戶。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "2. 如何充值加密貨幣？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `快捷兌換支援資金帳戶和交易帳戶餘額。如你的交易帳戶餘額充足，可直接選擇<b>可用加密貨幣</b>，並同時選擇<b>資金帳戶和交易帳戶</b>完成操作。
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/convert-faq/1.webp`,
                  },
                  {
                    type: "text",
                    content: `
                    若資金帳戶和交易帳戶餘額均不足，可選擇<b>可用加密貨幣</b>，點擊<b>充值</b>，先向帳戶充值後再進行兌換操作。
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
            title: "3. 兌換後的加密貨幣在哪裡查看？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `兌換所得幣種將存入你的資金帳戶，可在交易記錄中查看。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: "4. 如何查看我的兌換記錄？",
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `你可在快捷兌換頁面點擊<b>記錄</b>查看交易記錄。也可前往<b>資產 > 歷史 > 資產</b>，篩選<b>兌換類型</b>進行查看。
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
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "如何進行快捷兌換？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 1044,
        link: "how-do-i-convert-my-crypto",
        subTopics: [
          {
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `1. 打開<b>OKX App</b>，選擇<b>交易 > 快捷兌換</b>
                    `,
                  },
                  {
                    type: "image",
                    content: `/images/help/how-do-i-convert-my-crypto/1.webp`,
                  },
                  {
                    type: "text",
                    content: `2. 在<b>兌換自/兌換至</b>區域選擇可用加密貨幣<br/>
                    3. 輸入兌換數量，點擊<b>預覽</b>查看訂單詳情<br/>
                    4. 點擊<b>兌換</b>完成訂單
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
                      <li>僅顯示支援快捷兌換的加密貨幣。</li>
                      <li>匯率每 10 秒更新一次，確保你獲得最新價格。如未在 10 秒內點擊<b>兌換</b>，需點擊<b>刷新</b>獲取最新匯率後完成訂單。</li>
                    </ul>
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
    ],
    liquidMarketplace: [
      {
        title: "大宗交易基礎知識",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 1044,
        link: "block-trading-basics",
        subTopics: [
          {
            title: `什麼是大宗交易？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `大宗交易是指大額、私下協商的證券交易。這類交易在機構投資者、對沖基金及高淨值人士中較為常見，他們通常會投入大量資金。於交易所執行大額訂單時，交易者可能會影響市場並導致價格滑點。作為替代，透過私下協商，交易者可向做市商發出報價請求（RFQ），預先確定結算價格。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: `什麼是 RFQ？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `RFQ（報價請求）是一種電子通知，發送給做市商，表達交易特定標的或策略的意向。RFQ 發送後，做市商會收到提示，並被要求對所請求的策略進行報價（買價及賣價）。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: `大宗交易的最小規模是多少？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `大宗交易的最小名義金額為 50,000 美元或等值金額。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: `為什麼 RFQ 產生器上的組合價格與做市商期望我支付的價格不同？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `產生器上顯示的組合價格是根據訂單簿最新買賣價的中間價計算。然而，大宗交易是在訂單簿之外，由買方與做市商私下協商完成。因此，做市商給您的報價不一定與訂單簿上的價格一致。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "如何註冊並開通大宗交易？",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 63,
        link: "how-do-i-sign-up-and-onboard-for-block-trading",
        subTopics: [
          {
            title: `如何註冊 OKX 大宗交易？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `首先，你需要一個 OKX 帳戶。關於如何在我們平台申請帳戶，請點擊此處了解詳情。擁有帳戶後，開通大宗交易非常簡單！首先，充值法幣或加密貨幣，確保你的資產達到 20 萬美元的最低要求。你可以在這裡查看詳細說明。然後，在頂部導航欄的<b>交易</b>選單中選擇<b>Liquid marketplace</b>，進入歡迎頁面，點擊「開始交易」即可。只要符合最低要求，點擊後系統會自動將你註冊為 Taker，你就可以開始提交 RFQ 並完成你的首筆大宗交易！
                    <br/><br/>
                    我們期望做市商具備充足的資產和專業能力，能夠提供合法、及時且具競爭力的報價，因此我們會對潛在做市商進行嚴格審核。若你已擁有帳戶，請聯絡你的客戶經理申請做市商；如為新用戶且有意成為做市商，請填寫此表單。若我們認為你符合條件，團隊會與你聯絡並協助後續流程。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: `使用 OKX 大宗交易前需要對帳戶做哪些調整？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `除滿足最低資產要求外，你無需對現有帳戶做任何更改！我們支援所有帳戶模式、本地貨幣和保證金模式。請注意，透過我們大宗交易提交的訂單預設採用淨額模式（Net mode），無論你在平台其他場景選擇了何種模式。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "發生交易錯誤時該怎麼辦",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 90,
        link: "what-to-do-in-the-event-of-a-trade-error",
        subTopics: [
          {
            title: `「交易錯誤」是什麼意思？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `交易錯誤是指在誠信前提下發生的錯誤交易，例如在同時與多個對手方交易時，將某一用戶的交易誤認為另一用戶的交易。如果交易後價格短時間內反向波動，或在執行前未做充分檢查，則不視為交易錯誤。我們期望 OKX 大宗交易用戶具備經驗和專業能力，因此會花時間了解如何正確使用平台和產品，在提交和接受報價時保持謹慎並做好檢查。<br/><br/>
                    OKX 對交易錯誤不承擔任何責任或經濟賠償。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: `發生交易錯誤後我該如何處理？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `最好的做法是盡快聯絡你的對手方，協商解決方案。OKX 無法作廢你與其他用戶場外（OTC）達成的交易，解決交易錯誤的唯一方式是與對手方協商如何處理。我們鼓勵用戶在溝通和解決此類問題時展現專業素養，以促進平台各方之間的信任和尊重。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: `如果對手方是匿名用戶，發生交易錯誤怎麼辦？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `如遇此情況，請聯絡你的客戶經理或透過你常用的平台聯絡客服。我們會在尊重對方匿名意願的前提下，代你向對手方說明情況並協助推動解決方案。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
      {
        title: "報價排序",
        date: "2025-07-14",
        postDate: { title: "發佈時間", date: "2025-07-13" },
        likes: 8,
        link: "quote-sorting",
        subTopics: [
          {
            title: `OKX 大宗交易如何確定 RFQ 看板上首行顯示的「最佳報價」？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `最佳買價和賣價會被獨立於做市商排序至頂部。這意味著最佳買價和最佳賣價可能分別來自不同的做市商。<br/><br/>對於所有報價幣種相同的 RFQ，最佳買價即為最高值，最佳賣價為最低值。若有兩個相同報價，提交時間更早的優先排序。對於包含多種報價幣種的 RFQ，我們會先將每腿價格換算為美元，再按上述邏輯排序：最佳買價為最高值，最佳賣價為最低值。我們理解並認可該方法可能無法為所有 Taker 提供最優排序，因此建議用戶在處理複雜 RFQ 時，結合自身情況評估所有報價，選擇最適合自己的。<br/><br/>網站僅顯示前三條買賣報價。如需查看更多報價，請透過 API 查詢所有做市商報價。<br/><br/>若你的 RFQ 活躍報價不足三條，已過期和已取消的報價也會顯示在 RFQ 看板上。活躍報價始終優先於已過期和已取消報價。對於相同的已過期或已取消報價，提交時間更早的優先排序。
                    `,
                  },
                ],
              },
            ],
          },
          {
            title: `我看到多個匿名做市商為我的 RFQ 報價，但過期後只顯示一個「ANON」台頭的過期報價，為什麼沒有顯示所有匿名做市商的過期報價？`,
            description: [
              {
                items: [
                  {
                    type: "text",
                    content: `為保護希望保持匿名的做市商，我們不會在 RFQ 看板上顯示超過一條匿名已過期或已取消報價。如果有多個做市商匿名報價，過期或取消後會被視為同一做市商的報價，統一排序在所有活躍報價之後。
                    `,
                  },
                ],
              },
            ],
          },
        ],
        disclaimer: {
          title: "免責聲明",
          description: `本內容僅供參考，部分產品可能於你所在地區無法使用。內容不構成（i）投資建議或推薦；（ii）購買、出售或持有加密／數位資產的要約或招攬；（iii）財務、會計、法律或稅務建議。加密／數位資產（包括穩定幣及 NFT）風險較高，價格波動大。請根據自身財務狀況審慎考慮是否適合交易或持有。如有疑問，請諮詢你的法律／稅務／投資專業人士。文中資訊（包括市場數據及統計資訊，如有）僅供一般參考。我們已盡合理努力準備數據及圖表，但不對其中的事實錯誤或遺漏承擔責任。OKX Web3 錢包及 OKX NFT 市場受 www.okx.com 上的獨立服務條款約束。
            <br/><br/>
            © 2025 OKX。本文可全文轉載或分發，或摘錄 100 字以內用於非商業用途。轉載全文須註明：「本文版權歸 OKX 所有，已獲授權使用。」摘錄須註明文章名稱及出處，例如「文章名稱，[作者名，如適用]，© 2025 OKX。」禁止改編或其他用途。`,
        },
      },
    ],
    // 常見問題分組
    faqGroups: [
      {
        title: "支付",
        items: [
          {
            itemTitle: "支付基本資訊",
            itemDesc: "在 OKX 輕鬆支付及接收加密貨幣",
          },
        ],
      },
      {
        title: "賬戶與安全設置",
        items: [
          {
            itemTitle: "個人驗證",
            itemDesc: "開始您的個人身份驗證",
          },
          {
            itemTitle: "賬戶管理與安全",
            itemDesc: "管理您的個人資訊、賬戶狀態及安全設置",
          },
          {
            itemTitle: "機構入駐",
            itemDesc: "了解我們的機構入駐流程",
          },
        ],
      },
      {
        title: "風險與詐騙",
        items: [
          {
            itemTitle: "詐騙預防",
            itemDesc:
              "深入了解如何識別詐騙行為、虛假賬戶，以及在遇到或發生詐騙時應採取的措施",
          },
          {
            itemTitle: "賬戶及錢包保護措施",
            itemDesc: "了解針對賬戶及錢包詐騙的防範方法和措施",
          },
        ],
      },
      {
        title: "充值與提現",
        items: [
          {
            itemTitle: "加密貨幣充值",
            itemDesc: "將加密貨幣充值到您的賬戶，輕鬆開始交易",
          },
          {
            itemTitle: "加密貨幣提現",
            itemDesc: "輕鬆將您的加密貨幣提取到其他平台",
          },
          {
            itemTitle: "現金充值",
            itemDesc: "將法幣充值到您的 OKX 賬戶",
          },
          {
            itemTitle: "現金提現",
            itemDesc: "將法幣提現到您的銀行賬戶",
          },
          {
            itemTitle: "儲備證明",
            itemDesc: "驗證 OKX 儲備並檢查您的資產是否包含在內",
          },
        ],
      },
      {
        title: "買賣加密貨幣",
        items: [
          {
            itemTitle: "借記卡和信用卡",
            itemDesc: "使用借記卡和信用卡輕鬆買賣加密貨幣",
          },
          {
            itemTitle: "第三方支付渠道",
            itemDesc: "透過其他平台買賣加密貨幣",
          },
        ],
      },
      {
        title: "交易",
        items: [
          {
            itemTitle: "現貨交易",
            itemDesc: "以當前市場價格買賣加密貨幣",
          },
          {
            itemTitle: "交易基本資訊",
            itemDesc: "交易者的基礎概念和技巧",
          },
          {
            itemTitle: "兌換",
            itemDesc: "無手續費及滑點兌換加密貨幣",
          },
          {
            itemTitle: "流動性市場",
            itemDesc: "在現貨、期貨及期權 OTC 進行大額交易",
          },
        ],
      },
      {
        title: "Web3 錢包",
        items: [
          {
            itemTitle: "錢包",
            itemDesc: "用您的專屬錢包探索元宇宙",
          },
          {
            itemTitle: "發現",
            itemDesc: "探索熱門 DeFi、DEX、GameFi、NFT、資訊及輔助工具",
          },
          {
            itemTitle: "DeFi",
            itemDesc: "發掘最佳機會，增長您的資產並開始賺取收益",
          },
          {
            itemTitle: "市場",
            itemDesc: "探索 NFT 世界，開啟您的收藏之旅",
          },
          {
            itemTitle: "交易",
            itemDesc: "按當前或指定市場價格進行兌換及跨鏈",
          },
        ],
      },
      {
        title: "項目與推廣",
        items: [
          {
            itemTitle: "推薦",
            itemDesc: "邀請好友一同賺取獎勵",
          },
          {
            itemTitle: "獎勵",
            itemDesc: "邀請好友獲得獎勵",
          },
        ],
      },
      {
        title: "其他",
        items: [
          {
            itemTitle: "雜項",
            itemDesc: "其他主題的常見問題",
          },
        ],
      },
    ],
    // 公告
    notices: [
      "新幣種上線",
      "幣對下線",
      "交易規則更新",
      "充值暫停/恢復公告",
      "Web3",
      "賺幣",
    ],
    // 產品文檔
    docs: [
      "基礎交易規則介紹",
      "風控規則",
      "盤前交易",
      "跟單交易",
      "流動性市場",
      "經紀商",
    ],
    // 更多幫助
    moreHelps: [
      {
        title: "在線溝通",
        icon: "pi pi-comments",
        desc: "與歐易客服在線溝通，我們為您提供全天候的幫助與支持。",
      },
      {
        title: "安全漏洞反饋",
        icon: "pi pi-exclamation-circle",
        desc: "如果您發現安全問題或漏洞，請向我們報告。",
      },
      {
        title: "協議條款",
        icon: "pi pi-book",
        desc: "在這裡，可查閱我們平台的使用條款、規則和指南。",
      },
    ],
  },
};
