<template>
  <div class="work-order-detail-page">
    <!-- 顶部导航栏 -->
    <div class="work-order-header">
      <div class="header-content">
        <div class="logo-section">
          <img src="../../assets/newImages/home/logo.png" alt="Logo" class="logo" @click="$router.push('/')">
        </div>
        <div class="nav-section">
          <span class="nav-item" @click="goToHelpCenter">帮助中心</span>
          <span class="nav-item" @click="$router.push('/my/workOrder')">我的客服工单</span>
          <span class="nav-item active">工单详情</span>
        </div>
      </div>
    </div>

    <div class="work-order-detail">
    <!-- 面包屑导航 -->
    <div class="breadcrumb">
      <span class="breadcrumb-item" @click="goToHelpCenter">帮助中心</span>
      <span class="breadcrumb-separator">></span>
      <span class="breadcrumb-item" @click="$router.push('/my/workOrder')">我的客服工单</span>
      <span class="breadcrumb-separator">></span>
      <span class="breadcrumb-item current">工单详情</span>
    </div>

    <div class="detail-container" v-if="workOrder">
      <!-- 工单基本信息 -->
      <div class="order-info-card">
        <div class="card-header">
          <div class="order-title-section">
            <h1 class="order-title">{{ workOrder.title }}</h1>
            <div class="order-meta">
              <span class="order-id">#{{ workOrder.id }}</span>
              <el-tag 
                :type="getStatusType(workOrder.status)"
                size="medium">
                {{ getStatusText(workOrder.status) }}
              </el-tag>
            </div>
          </div>
          <div class="order-actions">
            <el-button 
              v-if="workOrder.status !== 'closed'" 
              type="danger" 
              plain 
              size="small"
              @click="closeOrder">
              关闭工单
            </el-button>
          </div>
        </div>

        <div class="order-details">
          <div class="detail-row">
            <span class="label">问题类型：</span>
            <span class="value">{{ getCategoryText(workOrder.category) }}</span>
          </div>
          <div class="detail-row">
            <span class="label">创建时间：</span>
            <span class="value">{{ formatDate(workOrder.createdAt) }}</span>
          </div>
          <div class="detail-row">
            <span class="label">最后更新：</span>
            <span class="value">{{ formatDate(workOrder.updatedAt) }}</span>
          </div>
          <div class="detail-row">
            <span class="label">优先级：</span>
            <span class="value priority" :class="workOrder.priority">
              {{ getPriorityText(workOrder.priority) }}
            </span>
          </div>
          <div class="detail-row">
            <span class="label">联系方式：</span>
            <span class="value">{{ workOrder.contact }}</span>
          </div>
        </div>

        <div class="order-description">
          <h3>问题描述</h3>
          <p>{{ workOrder.description }}</p>
        </div>

        <!-- 附件 -->
        <div class="attachments" v-if="workOrder.attachments && workOrder.attachments.length > 0">
          <h3>相关附件</h3>
          <div class="attachment-list">
            <div 
              v-for="attachment in workOrder.attachments" 
              :key="attachment.id"
              class="attachment-item"
              @click="downloadAttachment(attachment)">
              <i class="el-icon-document"></i>
              <span class="attachment-name">{{ attachment.name }}</span>
              <span class="attachment-size">({{ formatFileSize(attachment.size) }})</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 对话记录 -->
      <div class="conversation-card">
        <div class="card-header">
          <h2>对话记录</h2>
        </div>
        
        <div class="conversation-list">
          <div 
            v-for="message in workOrder.messages" 
            :key="message.id"
            class="message-item"
            :class="{ 'user-message': message.sender === 'user', 'agent-message': message.sender === 'agent' }">
            
            <div class="message-avatar">
              <img 
                v-if="message.sender === 'agent'" 
                src="../../assets/newImages/home/service.png" 
                alt="客服">
              <div v-else class="user-avatar">
                <i class="el-icon-user"></i>
              </div>
            </div>
            
            <div class="message-content">
              <div class="message-header">
                <span class="sender-name">
                  {{ message.sender === 'user' ? '我' : '客服' }}
                </span>
                <span class="message-time">{{ formatDate(message.createdAt) }}</span>
              </div>
              <div class="message-text">{{ message.content }}</div>
              
              <!-- 消息附件 -->
              <div class="message-attachments" v-if="message.attachments && message.attachments.length > 0">
                <div 
                  v-for="attachment in message.attachments" 
                  :key="attachment.id"
                  class="message-attachment"
                  @click="downloadAttachment(attachment)">
                  <i class="el-icon-paperclip"></i>
                  <span>{{ attachment.name }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 回复区域 -->
        <div class="reply-section" v-if="workOrder.status !== 'closed'">
          <div class="reply-form">
            <el-input
              v-model="replyContent"
              type="textarea"
              :rows="4"
              placeholder="请输入您的回复..."
              maxlength="1000"
              show-word-limit>
            </el-input>
            
            <div class="reply-actions">
              <el-upload
                ref="replyUpload"
                :action="uploadUrl"
                :on-success="handleReplyUploadSuccess"
                :on-error="handleReplyUploadError"
                :file-list="replyFileList"
                :headers="uploadHeaders"
                multiple
                :limit="3"
                :show-file-list="true"
                accept=".jpg,.jpeg,.png,.gif,.pdf,.doc,.docx,.txt">
                <el-button size="small" type="text">
                  <i class="el-icon-paperclip"></i>
                  添加附件
                </el-button>
              </el-upload>
              
              <el-button 
                type="primary" 
                @click="sendReply"
                :disabled="!replyContent.trim()"
                :loading="sendingReply">
                发送回复
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 加载状态 -->
    <div class="loading-container" v-else-if="loading">
      <el-loading text="加载中..."></el-loading>
    </div>

    <!-- 错误状态 -->
    <div class="error-container" v-else>
      <el-result
        icon="error"
        title="加载失败"
        sub-title="无法加载工单详情，请稍后重试">
        <template slot="extra">
          <el-button type="primary" @click="loadWorkOrderDetail">重新加载</el-button>
        </template>
      </el-result>
    </div>
    </div>
  </div>
</template>

<script>
import { getWorkOrderDetail, sendWorkOrderReply, closeWorkOrder } from '../../api/workOrder.js'

export default {
  name: 'WorkOrderDetail',
  data() {
    return {
      workOrder: null,
      loading: true,
      replyContent: '',
      replyFileList: [],
      sendingReply: false,
      uploadUrl: '/api/upload',
      uploadHeaders: {}
    }
  },
  computed: {
    orderId() {
      return this.$route.params.id
    }
  },
  mounted() {
    this.loadWorkOrderDetail()
  },
  methods: {
    // 加载工单详情
    async loadWorkOrderDetail() {
      this.loading = true
      try {
        const response = await getWorkOrderDetail(this.orderId)

        if (response && response.success) {
          this.workOrder = response.data
        } else {
          // 如果API调用失败，使用模拟数据
          this.workOrder = {
          id: this.orderId,
          title: '充值未到账问题',
          description: '我在12月14日进行了USDT充值，但是到现在还没有到账，请帮忙查看一下。交易哈希：0x1234567890abcdef...',
          status: 'processing',
          category: 'deposit_withdraw',
          priority: 'high',
          contact: 'user@example.com',
          createdAt: '2023-12-15T10:30:00Z',
          updatedAt: '2023-12-15T14:20:00Z',
          attachments: [
            {
              id: 1,
              name: '充值截图.png',
              size: 1024000,
              url: '/uploads/screenshot.png'
            }
          ],
          messages: [
            {
              id: 1,
              sender: 'user',
              content: '我在12月14日进行了USDT充值，但是到现在还没有到账，请帮忙查看一下。',
              createdAt: '2023-12-15T10:30:00Z',
              attachments: []
            },
            {
              id: 2,
              sender: 'agent',
              content: '您好，我们已经收到您的工单。请提供您的交易哈希，我们会立即为您查询。',
              createdAt: '2023-12-15T11:00:00Z',
              attachments: []
            },
            {
              id: 3,
              sender: 'user',
              content: '交易哈希：0x1234567890abcdef1234567890abcdef12345678',
              createdAt: '2023-12-15T11:15:00Z',
              attachments: []
            },
            {
              id: 4,
              sender: 'agent',
              content: '感谢您提供的信息。我们正在核实您的充值记录，预计在2小时内给您回复。',
              createdAt: '2023-12-15T14:20:00Z',
              attachments: []
            }
          ]
          }
        }
      } catch (error) {
        console.error('加载工单详情错误:', error)
        // 使用模拟数据作为后备
        this.workOrder = {
          id: this.orderId,
          title: '充值未到账问题',
          description: '我在12月14日进行了USDT充值，但是到现在还没有到账，请帮忙查看一下。交易哈希：0x1234567890abcdef...',
          status: 'processing',
          category: 'deposit_withdraw',
          priority: 'high',
          contact: 'user@example.com',
          createdAt: '2023-12-15T10:30:00Z',
          updatedAt: '2023-12-15T14:20:00Z',
          attachments: [],
          messages: [
            {
              id: 1,
              sender: 'user',
              content: '我在12月14日进行了USDT充值，但是到现在还没有到账，请帮忙查看一下。',
              createdAt: '2023-12-15T10:30:00Z',
              attachments: []
            }
          ]
        }
        this.$message.warning('使用演示数据，请联系管理员配置API接口')
      } finally {
        this.loading = false
      }
    },

    // 发送回复
    async sendReply() {
      if (!this.replyContent.trim()) {
        this.$message.warning('请输入回复内容')
        return
      }

      this.sendingReply = true
      try {
        const attachments = this.replyFileList.map(file => ({
          name: file.name,
          url: file.url,
          size: file.size
        }))

        const response = await sendWorkOrderReply(this.orderId, this.replyContent, attachments)

        if (response && response.success) {
          // 重新加载工单详情以获取最新消息
          await this.loadWorkOrderDetail()
          this.replyContent = ''
          this.replyFileList = []
          this.$message.success('回复发送成功')
        } else {
          // 如果API调用失败，使用本地模拟
          const newMessage = {
            id: Date.now(),
            sender: 'user',
            content: this.replyContent,
            createdAt: new Date().toISOString(),
            attachments: attachments
          }

          this.workOrder.messages.push(newMessage)
          this.workOrder.updatedAt = new Date().toISOString()

          this.replyContent = ''
          this.replyFileList = []

          this.$message.success('回复发送成功（演示模式）')
        }
        
        // 滚动到最新消息
        this.$nextTick(() => {
          const conversationList = document.querySelector('.conversation-list')
          if (conversationList) {
            conversationList.scrollTop = conversationList.scrollHeight
          }
        })
      } catch (error) {
        this.$message.error('发送回复失败')
        console.error('发送回复错误:', error)
      } finally {
        this.sendingReply = false
      }
    },

    // 关闭工单
    async closeOrder() {
      try {
        await this.$confirm('确定要关闭此工单吗？关闭后将无法继续对话。', '确认关闭', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })

        const response = await closeWorkOrder(this.orderId)

        if (response && response.success) {
          this.workOrder.status = 'closed'
          this.workOrder.updatedAt = new Date().toISOString()
          this.$message.success('工单已关闭')
        } else {
          // 如果API调用失败，使用本地模拟
          this.workOrder.status = 'closed'
          this.workOrder.updatedAt = new Date().toISOString()
          this.$message.success('工单已关闭（演示模式）')
        }
      } catch (error) {
        if (error !== 'cancel') {
          this.$message.error('关闭工单失败')
          console.error('关闭工单错误:', error)
        }
      }
    },

    // 下载附件
    downloadAttachment(attachment) {
      // 实现文件下载逻辑
      console.log('下载附件:', attachment)
      window.open(attachment.url, '_blank')
    },

    // 回复上传成功
    handleReplyUploadSuccess(response, file, fileList) {
      this.replyFileList = fileList
      this.$message.success('文件上传成功')
    },

    // 回复上传失败
    handleReplyUploadError(err, file, fileList) {
      this.$message.error('文件上传失败')
      console.error('上传错误:', err)
    },

    // 获取状态类型
    getStatusType(status) {
      const statusMap = {
        'pending': 'warning',
        'processing': 'primary',
        'resolved': 'success',
        'closed': 'info'
      }
      return statusMap[status] || 'info'
    },

    // 获取状态文本
    getStatusText(status) {
      const statusMap = {
        'pending': '待处理',
        'processing': '处理中',
        'resolved': '已解决',
        'closed': '已关闭'
      }
      return statusMap[status] || '未知'
    },

    // 获取分类文本
    getCategoryText(category) {
      const categoryMap = {
        'deposit_withdraw': '充值提现',
        'trading': '交易问题',
        'account_security': '账户安全',
        'kyc': '身份验证',
        'technical': '技术问题',
        'suggestion': '产品建议',
        'other': '其他问题'
      }
      return categoryMap[category] || '未知'
    },

    // 获取优先级文本
    getPriorityText(priority) {
      const priorityMap = {
        'low': '低',
        'normal': '普通',
        'high': '高',
        'urgent': '紧急'
      }
      return priorityMap[priority] || '普通'
    },

    // 格式化日期
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    },

    // 格式化文件大小
    formatFileSize(bytes) {
      if (bytes === 0) return '0 B'
      const k = 1024
      const sizes = ['B', 'KB', 'MB', 'GB']
      const i = Math.floor(Math.log(bytes) / Math.log(k))
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
    },

    // 跳转到帮助中心
    goToHelpCenter() {
      this.$router.push('/help')
    }
  }
}
</script>

<style scoped>
.work-order-detail-page {
  min-height: 100vh;
  background: #f5f5f5;
}

/* 顶部导航栏 */
.work-order-header {
  background: #fff;
  border-bottom: 1px solid #e6e6e6;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.header-content {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo-section {
  display: flex;
  align-items: center;
}

.logo {
  height: 32px;
  cursor: pointer;
  transition: opacity 0.3s ease;
}

.logo:hover {
  opacity: 0.8;
}

.nav-section {
  display: flex;
  gap: 24px;
  align-items: center;
}

.nav-item {
  font-size: 16px;
  color: #666;
  cursor: pointer;
  padding: 8px 16px;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.nav-item:hover {
  color: #409eff;
  background: rgba(64, 158, 255, 0.1);
}

.nav-item.active {
  color: #409eff;
  font-weight: 500;
  background: rgba(64, 158, 255, 0.1);
}

.work-order-detail {
  padding: 24px;
  background: #f5f5f5;
  min-height: calc(100vh - 64px);
}

/* 面包屑 */
.breadcrumb {
  margin-bottom: 24px;
  font-size: 14px;
  color: #666;
}

.breadcrumb-item {
  color: #666;
  cursor: pointer;
}

.breadcrumb-item:hover {
  color: #409eff;
}

.breadcrumb-item.current {
  color: #333;
  font-weight: 500;
  cursor: default;
}

.breadcrumb-separator {
  margin: 0 8px;
  color: #ccc;
}

/* 详情容器 */
.detail-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* 工单信息卡片 */
.order-info-card {
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e6e6e6;
}

.order-title-section {
  flex: 1;
}

.order-title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin: 0 0 12px 0;
  line-height: 1.3;
}

.order-meta {
  display: flex;
  align-items: center;
  gap: 12px;
}

.order-id {
  font-size: 14px;
  color: #666;
  font-family: monospace;
}

.order-details {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.detail-row {
  display: flex;
  align-items: center;
}

.detail-row .label {
  font-weight: 500;
  color: #666;
  min-width: 80px;
}

.detail-row .value {
  color: #333;
}

.priority.high {
  color: #f56c6c;
  font-weight: 500;
}

.priority.urgent {
  color: #e6a23c;
  font-weight: 500;
}

.priority.normal {
  color: #409eff;
}

.priority.low {
  color: #67c23a;
}

.order-description {
  margin-bottom: 24px;
}

.order-description h3 {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin: 0 0 12px 0;
}

.order-description p {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin: 0;
  white-space: pre-wrap;
}

/* 附件 */
.attachments {
  margin-bottom: 24px;
}

.attachments h3 {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin: 0 0 12px 0;
}

.attachment-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.attachment-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: #f8f9fa;
  border: 1px solid #e6e6e6;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.attachment-item:hover {
  background: #e6f7ff;
  border-color: #409eff;
}

.attachment-name {
  font-size: 14px;
  color: #333;
}

.attachment-size {
  font-size: 12px;
  color: #999;
}

/* 对话卡片 */
.conversation-card {
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.conversation-card .card-header {
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e6e6e6;
}

.conversation-card h2 {
  font-size: 18px;
  font-weight: 500;
  color: #333;
  margin: 0;
}

/* 对话列表 */
.conversation-list {
  max-height: 600px;
  overflow-y: auto;
  margin-bottom: 24px;
}

.message-item {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.message-avatar {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
}

.message-avatar img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.user-avatar {
  width: 40px;
  height: 40px;
  background: #409eff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 18px;
}

.message-content {
  flex: 1;
  min-width: 0;
}

.message-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.sender-name {
  font-weight: 500;
  color: #333;
  font-size: 14px;
}

.message-time {
  font-size: 12px;
  color: #999;
}

.message-text {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
}

.user-message .message-text {
  background: #e6f7ff;
  padding: 12px;
  border-radius: 8px;
  border-top-left-radius: 2px;
}

.agent-message .message-text {
  background: #f8f9fa;
  padding: 12px;
  border-radius: 8px;
  border-top-right-radius: 2px;
}

/* 消息附件 */
.message-attachments {
  margin-top: 8px;
}

.message-attachment {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: rgba(64, 158, 255, 0.1);
  border-radius: 4px;
  font-size: 12px;
  color: #409eff;
  cursor: pointer;
  margin-right: 8px;
}

.message-attachment:hover {
  background: rgba(64, 158, 255, 0.2);
}

/* 回复区域 */
.reply-section {
  border-top: 1px solid #e6e6e6;
  padding-top: 20px;
}

.reply-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.reply-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* 加载和错误状态 */
.loading-container,
.error-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .work-order-detail {
    padding: 16px;
  }

  .card-header {
    flex-direction: column;
    gap: 16px;
    align-items: stretch;
  }

  .order-details {
    grid-template-columns: 1fr;
  }

  .detail-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

  .message-item {
    gap: 8px;
  }

  .message-avatar {
    width: 32px;
    height: 32px;
  }

  .user-avatar {
    width: 32px;
    height: 32px;
    font-size: 14px;
  }

  .reply-actions {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
  }
}
</style>
