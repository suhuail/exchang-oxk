export default {
  workOrder: {
    // 页面标题和描述
    pageTitle: "我的客服工单",
    pageDescription: "在这里，您可以查看进行中的工单及查看历史工单。",
    helpCenter: "帮助中心",
    
    // 面包屑导航
    breadcrumb: {
      helpCenter: "帮助中心",
      workOrder: "我的客服工单",
      workOrderDetail: "工单详情"
    },
    
    // 筛选和搜索
    filter: {
      status: "状态：",
      allStatus: "全部状态",
      pending: "待处理",
      processing: "处理中", 
      resolved: "已解决",
      closed: "已关闭",
      time: "时间：",
      startDate: "开始日期",
      endDate: "结束日期",
      searchPlaceholder: "搜索工单标题或ID",
      newTicket: "新建工单"
    },
    
    // 工单状态
    status: {
      pending: "待处理",
      processing: "处理中",
      resolved: "已解决", 
      closed: "已关闭",
      unknown: "未知"
    },
    
    // 工单优先级
    priority: {
      low: "低",
      normal: "普通",
      high: "高",
      urgent: "紧急"
    },
    
    // 工单分类
    category: {
      deposit_withdraw: "充值提现",
      trading: "交易问题",
      account_security: "账户安全",
      kyc: "身份验证",
      technical: "技术问题",
      suggestion: "产品建议",
      other: "其他问题",
      unknown: "未知"
    },
    
    // 工单列表
    list: {
      lastReply: "最后回复：",
      noRecords: "暂无记录",
      noRecordsDesc: "您还没有提交工单",
      createFirst: "创建第一个工单"
    },
    
    // 分页
    pagination: {
      total: "共",
      items: "条记录",
      itemsPerPage: "条/页"
    },
    
    // 新建工单
    create: {
      title: "新建工单",
      category: "问题类型",
      categoryPlaceholder: "请选择问题类型",
      ticketTitle: "工单标题",
      titlePlaceholder: "请简要描述您的问题",
      description: "问题描述",
      descriptionPlaceholder: "请详细描述您遇到的问题，包括具体的操作步骤、错误信息等",
      contact: "联系方式",
      contactPlaceholder: "请输入您的邮箱或手机号，以便我们联系您",
      attachments: "相关附件",
      uploadTip: "支持jpg/png/gif/pdf/doc/txt格式，单个文件不超过10MB，最多5个文件",
      priority: "优先级",
      submit: "提交工单",
      cancel: "取消",
      uploading: "上传中...",
      uploadSuccess: "上传成功",
      uploadFailed: "上传失败"
    },
    
    // 工单详情
    detail: {
      basicInfo: "基本信息",
      category: "问题类型：",
      createTime: "创建时间：",
      updateTime: "最后更新：",
      priority: "优先级：",
      contact: "联系方式：",
      description: "问题描述",
      attachments: "相关附件",
      conversation: "对话记录",
      reply: "回复",
      replyPlaceholder: "请输入您的回复...",
      addAttachment: "添加附件",
      sendReply: "发送回复",
      closeTicket: "关闭工单",
      confirmClose: "确定要关闭此工单吗？关闭后将无法继续对话。",
      confirmCloseTitle: "确认关闭",
      confirm: "确定",
      user: "我",
      agent: "客服",
      loading: "加载中...",
      loadFailed: "加载失败",
      loadFailedDesc: "无法加载工单详情，请稍后重试",
      reload: "重新加载"
    },
    
    // 消息提示
    messages: {
      createSuccess: "工单创建成功",
      createFailed: "创建工单失败，请重试",
      replySuccess: "回复发送成功",
      replyFailed: "发送回复失败",
      closeSuccess: "工单已关闭",
      closeFailed: "关闭工单失败",
      loadFailed: "加载工单列表失败",
      uploadSuccess: "文件上传成功",
      uploadFailed: "文件上传失败",
      fileTooLarge: "文件大小不能超过10MB",
      tooManyFiles: "最多只能上传5个文件",
      invalidFileType: "不支持的文件格式",
      pleaseEnterReply: "请输入回复内容",
      demoMode: "演示模式",
      apiNotConfigured: "使用演示数据，请联系管理员配置API接口"
    },
    
    // 表单验证
    validation: {
      categoryRequired: "请选择问题类型",
      titleRequired: "请输入工单标题",
      titleLength: "标题长度在 5 到 100 个字符",
      descriptionRequired: "请输入问题描述",
      descriptionLength: "描述长度在 10 到 2000 个字符",
      contactRequired: "请输入联系方式",
      contactInvalid: "请输入有效的邮箱或手机号",
      formIncomplete: "请完善表单信息"
    },
    
    // 时间格式
    time: {
      justNow: "刚刚",
      minutesAgo: "分钟前",
      hoursAgo: "小时前",
      daysAgo: "天前",
      monthsAgo: "个月前",
      yearsAgo: "年前"
    }
  }
}
