import Axios from '../util/http'

/**
 * 工单相关API接口
 */

// 获取工单列表
export const getWorkOrderList = (params = {}) => {
  return Axios.fetch('api/workOrder!list.action', {
    page: params.page || 1,
    pageSize: params.pageSize || 10,
    status: params.status || '',
    category: params.category || '',
    keyword: params.keyword || '',
    startDate: params.startDate || '',
    endDate: params.endDate || ''
  })
}

// 获取工单详情
export const getWorkOrderDetail = (orderId) => {
  return Axios.fetch('api/workOrder!detail.action', {
    orderId: orderId
  })
}

// 创建新工单
export const createWorkOrder = (data) => {
  return Axios.fetch('api/workOrder!create.action', {
    title: data.title,
    description: data.description,
    category: data.category,
    priority: data.priority || 'normal',
    contact: data.contact,
    attachments: data.attachments || []
  })
}

// 更新工单状态
export const updateWorkOrderStatus = (orderId, status) => {
  return Axios.fetch('api/workOrder!updateStatus.action', {
    orderId: orderId,
    status: status
  })
}

// 关闭工单
export const closeWorkOrder = (orderId, reason = '') => {
  return Axios.fetch('api/workOrder!close.action', {
    orderId: orderId,
    reason: reason
  })
}

// 发送工单回复
export const sendWorkOrderReply = (orderId, content, attachments = []) => {
  return Axios.fetch('api/workOrder!reply.action', {
    orderId: orderId,
    content: content,
    attachments: attachments
  })
}

// 获取工单消息列表
export const getWorkOrderMessages = (orderId, params = {}) => {
  return Axios.fetch('api/workOrder!messages.action', {
    orderId: orderId,
    page: params.page || 1,
    pageSize: params.pageSize || 20
  })
}

// 上传工单附件
export const uploadWorkOrderAttachment = (file, orderId = '') => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('orderId', orderId)
  formData.append('type', 'workOrder')
  
  return Axios.upload('api/upload!workOrderFile.action', formData)
}

// 下载工单附件
export const downloadWorkOrderAttachment = (attachmentId) => {
  return Axios.fetch('api/workOrder!downloadAttachment.action', {
    attachmentId: attachmentId
  })
}

// 获取工单统计信息
export const getWorkOrderStats = () => {
  return Axios.fetch('api/workOrder!stats.action', {})
}

// 获取工单分类列表
export const getWorkOrderCategories = () => {
  return Axios.fetch('api/workOrder!categories.action', {})
}

// 评价工单服务
export const rateWorkOrder = (orderId, rating, comment = '') => {
  return Axios.fetch('api/workOrder!rate.action', {
    orderId: orderId,
    rating: rating,
    comment: comment
  })
}

// 搜索工单
export const searchWorkOrders = (keyword, filters = {}) => {
  return Axios.fetch('api/workOrder!search.action', {
    keyword: keyword,
    status: filters.status || '',
    category: filters.category || '',
    startDate: filters.startDate || '',
    endDate: filters.endDate || '',
    page: filters.page || 1,
    pageSize: filters.pageSize || 10
  })
}

// 获取常见问题
export const getFAQList = (category = '') => {
  return Axios.fetch('api/workOrder!faq.action', {
    category: category
  })
}

// 获取工单模板
export const getWorkOrderTemplates = (category = '') => {
  return Axios.fetch('api/workOrder!templates.action', {
    category: category
  })
}

// 批量操作工单
export const batchUpdateWorkOrders = (orderIds, action, params = {}) => {
  return Axios.fetch('api/workOrder!batchUpdate.action', {
    orderIds: orderIds,
    action: action,
    params: params
  })
}

// 导出工单数据
export const exportWorkOrders = (filters = {}) => {
  return Axios.fetch('api/workOrder!export.action', {
    status: filters.status || '',
    category: filters.category || '',
    startDate: filters.startDate || '',
    endDate: filters.endDate || '',
    format: filters.format || 'excel'
  })
}

// 获取客服在线状态
export const getCustomerServiceStatus = () => {
  return Axios.fetch('api/workOrder!serviceStatus.action', {})
}

// 申请人工客服
export const requestHumanService = (orderId, reason = '') => {
  return Axios.fetch('api/workOrder!requestHuman.action', {
    orderId: orderId,
    reason: reason
  })
}

// 获取工单处理时效统计
export const getWorkOrderTimeStats = (period = '30d') => {
  return Axios.fetch('api/workOrder!timeStats.action', {
    period: period
  })
}

// 获取用户工单配额信息
export const getUserWorkOrderQuota = () => {
  return Axios.fetch('api/workOrder!userQuota.action', {})
}

// 工单满意度调查
export const submitWorkOrderSurvey = (orderId, surveyData) => {
  return Axios.fetch('api/workOrder!survey.action', {
    orderId: orderId,
    ...surveyData
  })
}

// 获取工单处理进度
export const getWorkOrderProgress = (orderId) => {
  return Axios.fetch('api/workOrder!progress.action', {
    orderId: orderId
  })
}

// 工单催办
export const urgeWorkOrder = (orderId, message = '') => {
  return Axios.fetch('api/workOrder!urge.action', {
    orderId: orderId,
    message: message
  })
}

// 转发工单给其他部门
export const transferWorkOrder = (orderId, department, reason = '') => {
  return Axios.fetch('api/workOrder!transfer.action', {
    orderId: orderId,
    department: department,
    reason: reason
  })
}

// 获取工单相关的系统通知
export const getWorkOrderNotifications = (params = {}) => {
  return Axios.fetch('api/workOrder!notifications.action', {
    page: params.page || 1,
    pageSize: params.pageSize || 10,
    unreadOnly: params.unreadOnly || false
  })
}

// 标记通知为已读
export const markNotificationAsRead = (notificationIds) => {
  return Axios.fetch('api/workOrder!markNotificationRead.action', {
    notificationIds: Array.isArray(notificationIds) ? notificationIds : [notificationIds]
  })
}

// 获取工单相关的帮助文档
export const getWorkOrderHelpDocs = (category = '') => {
  return Axios.fetch('api/workOrder!helpDocs.action', {
    category: category
  })
}

// 提交工单反馈
export const submitWorkOrderFeedback = (orderId, feedbackType, content) => {
  return Axios.fetch('api/workOrder!feedback.action', {
    orderId: orderId,
    feedbackType: feedbackType,
    content: content
  })
}

// 获取工单处理历史
export const getWorkOrderHistory = (orderId) => {
  return Axios.fetch('api/workOrder!history.action', {
    orderId: orderId
  })
}

// 重新打开已关闭的工单
export const reopenWorkOrder = (orderId, reason = '') => {
  return Axios.fetch('api/workOrder!reopen.action', {
    orderId: orderId,
    reason: reason
  })
}

// 获取智能推荐解决方案
export const getSmartSolutions = (description, category = '') => {
  return Axios.fetch('api/workOrder!smartSolutions.action', {
    description: description,
    category: category
  })
}

// 工单优先级调整
export const adjustWorkOrderPriority = (orderId, priority, reason = '') => {
  return Axios.fetch('api/workOrder!adjustPriority.action', {
    orderId: orderId,
    priority: priority,
    reason: reason
  })
}

// 获取工单相关的用户偏好设置
export const getWorkOrderPreferences = () => {
  return Axios.fetch('api/workOrder!preferences.action', {})
}

// 更新工单相关的用户偏好设置
export const updateWorkOrderPreferences = (preferences) => {
  return Axios.fetch('api/workOrder!updatePreferences.action', preferences)
}

export default {
  getWorkOrderList,
  getWorkOrderDetail,
  createWorkOrder,
  updateWorkOrderStatus,
  closeWorkOrder,
  sendWorkOrderReply,
  getWorkOrderMessages,
  uploadWorkOrderAttachment,
  downloadWorkOrderAttachment,
  getWorkOrderStats,
  getWorkOrderCategories,
  rateWorkOrder,
  searchWorkOrders,
  getFAQList,
  getWorkOrderTemplates,
  batchUpdateWorkOrders,
  exportWorkOrders,
  getCustomerServiceStatus,
  requestHumanService,
  getWorkOrderTimeStats,
  getUserWorkOrderQuota,
  submitWorkOrderSurvey,
  getWorkOrderProgress,
  urgeWorkOrder,
  transferWorkOrder,
  getWorkOrderNotifications,
  markNotificationAsRead,
  getWorkOrderHelpDocs,
  submitWorkOrderFeedback,
  getWorkOrderHistory,
  reopenWorkOrder,
  getSmartSolutions,
  adjustWorkOrderPriority,
  getWorkOrderPreferences,
  updateWorkOrderPreferences
}
