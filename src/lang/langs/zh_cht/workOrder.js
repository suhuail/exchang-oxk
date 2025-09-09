export default {
  workOrder: {
    // 頁面標題和描述
    pageTitle: "我的客服工單",
    pageDescription: "在這裡，您可以查看進行中的工單及查看歷史工單。",
    helpCenter: "幫助中心",
    
    // 面包屑導航
    breadcrumb: {
      helpCenter: "幫助中心",
      workOrder: "我的客服工單",
      workOrderDetail: "工單詳情"
    },
    
    // 篩選和搜索
    filter: {
      status: "狀態：",
      allStatus: "全部狀態",
      pending: "待處理",
      processing: "處理中",
      resolved: "已解決",
      closed: "已關閉",
      time: "時間：",
      startDate: "開始日期",
      endDate: "結束日期",
      searchPlaceholder: "搜索工單標題或ID",
      newTicket: "新建工單"
    },
    
    // 工單狀態
    status: {
      pending: "待處理",
      processing: "處理中",
      resolved: "已解決",
      closed: "已關閉",
      unknown: "未知"
    },
    
    // 工單優先級
    priority: {
      low: "低",
      normal: "普通",
      high: "高",
      urgent: "緊急"
    },
    
    // 工單分類
    category: {
      deposit_withdraw: "充值提現",
      trading: "交易問題",
      account_security: "賬戶安全",
      kyc: "身份驗證",
      technical: "技術問題",
      suggestion: "產品建議",
      other: "其他問題",
      unknown: "未知"
    },
    
    // 工單列表
    list: {
      lastReply: "最後回復：",
      noRecords: "暫無記錄",
      noRecordsDesc: "您還沒有提交工單",
      createFirst: "創建第一個工單"
    },
    
    // 分頁
    pagination: {
      total: "共",
      items: "條記錄",
      itemsPerPage: "條/頁"
    },
    
    // 新建工單
    create: {
      title: "新建工單",
      category: "問題類型",
      categoryPlaceholder: "請選擇問題類型",
      ticketTitle: "工單標題",
      titlePlaceholder: "請簡要描述您的問題",
      description: "問題描述",
      descriptionPlaceholder: "請詳細描述您遇到的問題，包括具體的操作步驟、錯誤信息等",
      contact: "聯繫方式",
      contactPlaceholder: "請輸入您的郵箱或手機號，以便我們聯繫您",
      attachments: "相關附件",
      uploadTip: "支持jpg/png/gif/pdf/doc/txt格式，單個文件不超過10MB，最多5個文件",
      priority: "優先級",
      submit: "提交工單",
      cancel: "取消",
      uploading: "上傳中...",
      uploadSuccess: "上傳成功",
      uploadFailed: "上傳失敗"
    },
    
    // 工單詳情
    detail: {
      basicInfo: "基本信息",
      category: "問題類型：",
      createTime: "創建時間：",
      updateTime: "最後更新：",
      priority: "優先級：",
      contact: "聯繫方式：",
      description: "問題描述",
      attachments: "相關附件",
      conversation: "對話記錄",
      reply: "回復",
      replyPlaceholder: "請輸入您的回復...",
      addAttachment: "添加附件",
      sendReply: "發送回復",
      closeTicket: "關閉工單",
      confirmClose: "確定要關閉此工單嗎？關閉後將無法繼續對話。",
      confirmCloseTitle: "確認關閉",
      confirm: "確定",
      user: "我",
      agent: "客服",
      loading: "加載中...",
      loadFailed: "加載失敗",
      loadFailedDesc: "無法加載工單詳情，請稍後重試",
      reload: "重新加載"
    },
    
    // 消息提示
    messages: {
      createSuccess: "工單創建成功",
      createFailed: "創建工單失敗，請重試",
      replySuccess: "回復發送成功",
      replyFailed: "發送回復失敗",
      closeSuccess: "工單已關閉",
      closeFailed: "關閉工單失敗",
      loadFailed: "加載工單列表失敗",
      uploadSuccess: "文件上傳成功",
      uploadFailed: "文件上傳失敗",
      fileTooLarge: "文件大小不能超過10MB",
      tooManyFiles: "最多只能上傳5個文件",
      invalidFileType: "不支持的文件格式",
      pleaseEnterReply: "請輸入回復內容",
      demoMode: "演示模式",
      apiNotConfigured: "使用演示數據，請聯繫管理員配置API接口"
    },
    
    // 表單驗證
    validation: {
      categoryRequired: "請選擇問題類型",
      titleRequired: "請輸入工單標題",
      titleLength: "標題長度在 5 到 100 個字符",
      descriptionRequired: "請輸入問題描述",
      descriptionLength: "描述長度在 10 到 2000 個字符",
      contactRequired: "請輸入聯繫方式",
      contactInvalid: "請輸入有效的郵箱或手機號",
      formIncomplete: "請完善表單信息"
    },
    
    // 時間格式
    time: {
      justNow: "剛剛",
      minutesAgo: "分鐘前",
      hoursAgo: "小時前",
      daysAgo: "天前",
      monthsAgo: "個月前",
      yearsAgo: "年前"
    }
  }
}
