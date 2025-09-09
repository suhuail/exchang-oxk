<template>
  <div class="work-order-page">
    <!-- 顶部导航栏 -->
    <div class="work-order-header">
      <div class="header-content">
        <div class="logo-section">
          <img src="../../assets/newImages/home/logo.png" alt="Logo" class="logo" @click="$router.push('/')">
        </div>
        <div class="nav-section">
          <span class="nav-item" @click="$router.push('/help')">{{ $t('message.workOrder.workOrder.helpCenter') }}</span>
          <span class="nav-item active">{{ $t('message.workOrder.workOrder.pageTitle') }}</span>
        </div>
      </div>
    </div>

    <div class="work-order-container">
    <!-- 面包屑导航 -->
    <div class="breadcrumb">
      <span class="breadcrumb-item" @click="goToHelpCenter">{{ $t('message.workOrder.workOrder.breadcrumb.helpCenter') }}</span>
      <span class="breadcrumb-separator">></span>
      <span class="breadcrumb-item current">{{ $t('message.workOrder.workOrder.breadcrumb.workOrder') }}</span>
    </div>

    <!-- 页面标题 -->
    <div class="page-header">
      <h1 class="page-title">{{ $t('message.workOrder.workOrder.pageTitle') }}</h1>
      <p class="page-description">{{ $t('message.workOrder.workOrder.pageDescription') }}</p>
    </div>

    <!-- 工单操作区 -->
    <div class="work-order-actions">
      <div class="actions-left">
        <!-- 状态筛选 -->
        <div class="filter-group">
          <label>{{ $t('message.workOrder.workOrder.filter.status') }}</label>
          <el-select v-model="filterStatus" :placeholder="$t('message.workOrder.workOrder.filter.allStatus')" clearable>
            <el-option :label="$t('message.workOrder.workOrder.filter.allStatus')" value=""></el-option>
            <el-option :label="$t('message.workOrder.workOrder.filter.pending')" value="pending"></el-option>
            <el-option :label="$t('message.workOrder.workOrder.filter.processing')" value="processing"></el-option>
            <el-option :label="$t('message.workOrder.workOrder.filter.resolved')" value="resolved"></el-option>
            <el-option :label="$t('message.workOrder.workOrder.filter.closed')" value="closed"></el-option>
          </el-select>
        </div>

        <!-- 时间筛选 -->
        <div class="filter-group">
          <label>{{ $t('message.workOrder.workOrder.filter.time') }}</label>
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            range-separator="~"
            :start-placeholder="$t('message.workOrder.workOrder.filter.startDate')"
            :end-placeholder="$t('message.workOrder.workOrder.filter.endDate')"
            format="yyyy-MM-dd"
            value-format="yyyy-MM-dd">
          </el-date-picker>
        </div>

        <!-- 搜索 -->
        <div class="filter-group">
          <el-input
            v-model="searchKeyword"
            :placeholder="$t('message.workOrder.workOrder.filter.searchPlaceholder')"
            prefix-icon="el-icon-search"
            clearable>
          </el-input>
        </div>
      </div>

      <div class="actions-right">
        <el-button type="primary" @click="showCreateDialog = true">
          <i class="el-icon-plus"></i>
          {{ $t('message.workOrder.workOrder.filter.newTicket') }}
        </el-button>
      </div>
    </div>

    <!-- 工单列表 -->
    <div class="work-order-list" v-if="workOrders.length > 0">
      <div 
        v-for="order in filteredWorkOrders" 
        :key="order.id" 
        class="work-order-item"
        @click="viewOrderDetail(order)"
      >
        <div class="order-header">
          <div class="order-info">
            <span class="order-id">#{{ order.id }}</span>
            <span class="order-title">{{ order.title }}</span>
          </div>
          <div class="order-status">
            <el-tag 
              :type="getStatusType(order.status)"
              size="small">
              {{ getStatusText(order.status) }}
            </el-tag>
          </div>
        </div>
        
        <div class="order-content">
          <div class="order-meta">
            <span class="order-category">{{ order.category }}</span>
            <span class="order-date">{{ formatDate(order.createdAt) }}</span>
          </div>
          <div class="order-description">
            {{ order.description }}
          </div>
        </div>

        <div class="order-footer">
          <div class="order-actions">
            <span class="last-reply" v-if="order.lastReply">
              {{ $t('message.workOrder.workOrder.list.lastReply') }}{{ formatDate(order.lastReply) }}
            </span>
          </div>
          <div class="order-arrow">
            <i class="el-icon-arrow-right"></i>
          </div>
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div class="empty-state" v-else>
      <div class="empty-icon">
        <i class="el-icon-document"></i>
      </div>
      <div class="empty-text">
        <h3>{{ $t('message.workOrder.workOrder.list.noRecords') }}</h3>
        <p>{{ $t('message.workOrder.workOrder.list.noRecordsDesc') }}</p>
      </div>
      <el-button type="primary" @click="showCreateDialog = true">
        {{ $t('message.workOrder.workOrder.list.createFirst') }}
      </el-button>
    </div>

    <!-- 分页 -->
    <div class="pagination-wrapper" v-if="workOrders.length > 0">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="totalCount">
      </el-pagination>
    </div>

    <!-- 新建工单对话框 -->
    <el-dialog
      :title="$t('message.workOrder.workOrder.create.title')"
      :visible.sync="showCreateDialog"
      width="600px"
      :close-on-click-modal="false">
      <create-work-order 
        @success="handleCreateSuccess"
        @cancel="showCreateDialog = false" />
    </el-dialog>
    </div>
  </div>
</template>

<script>
import CreateWorkOrder from './components/createWorkOrder.vue'
import { getWorkOrderList } from '../../api/workOrder.js'

export default {
  name: 'WorkOrder',
  components: {
    CreateWorkOrder
  },
  data() {
    return {
      // 筛选条件
      filterStatus: '',
      dateRange: [],
      searchKeyword: '',
      
      // 分页
      currentPage: 1,
      pageSize: 10,
      totalCount: 0,
      
      // 对话框
      showCreateDialog: false,
      
      // 工单数据
      workOrders: [],
      loading: false
    }
  },
  computed: {
    filteredWorkOrders() {
      let filtered = [...this.workOrders]
      
      // 状态筛选
      if (this.filterStatus) {
        filtered = filtered.filter(order => order.status === this.filterStatus)
      }
      
      // 关键词搜索
      if (this.searchKeyword) {
        const keyword = this.searchKeyword.toLowerCase()
        filtered = filtered.filter(order => 
          order.title.toLowerCase().includes(keyword) ||
          order.id.toString().includes(keyword)
        )
      }
      
      // 时间筛选
      if (this.dateRange && this.dateRange.length === 2) {
        const [startDate, endDate] = this.dateRange
        filtered = filtered.filter(order => {
          const orderDate = new Date(order.createdAt).toISOString().split('T')[0]
          return orderDate >= startDate && orderDate <= endDate
        })
      }
      
      return filtered
    }
  },
  mounted() {
    this.loadWorkOrders()
  },
  methods: {
    // 加载工单列表
    async loadWorkOrders() {
      this.loading = true
      try {
        const params = {
          page: this.currentPage,
          pageSize: this.pageSize,
          status: this.filterStatus,
          keyword: this.searchKeyword,
          startDate: this.dateRange && this.dateRange.length > 0 ? this.dateRange[0] : '',
          endDate: this.dateRange && this.dateRange.length > 1 ? this.dateRange[1] : ''
        }

        const response = await getWorkOrderList(params)

        if (response && response.success) {
          this.workOrders = response.data.list || []
          this.totalCount = response.data.total || 0
        } else {
          // 如果API调用失败，使用模拟数据
          this.workOrders = [
            {
              id: '202312150001',
              title: '充值未到账问题',
              description: '我在12月14日进行了USDT充值，但是到现在还没有到账，请帮忙查看一下。',
              status: 'processing',
              category: '充值提现',
              createdAt: '2023-12-15T10:30:00Z',
              lastReply: '2023-12-15T14:20:00Z'
            },
            {
              id: '202312140002',
              title: '账户安全验证问题',
              description: '无法通过谷歌验证器验证，需要重置验证器。',
              status: 'resolved',
              category: '账户安全',
              createdAt: '2023-12-14T09:15:00Z',
              lastReply: '2023-12-14T16:45:00Z'
            }
          ]
          this.totalCount = this.workOrders.length
        }
      } catch (error) {
        console.error('加载工单列表错误:', error)
        // 使用模拟数据作为后备
        this.workOrders = [
          {
            id: '202312150001',
            title: '充值未到账问题',
            description: '我在12月14日进行了USDT充值，但是到现在还没有到账，请帮忙查看一下。',
            status: 'processing',
            category: '充值提现',
            createdAt: '2023-12-15T10:30:00Z',
            lastReply: '2023-12-15T14:20:00Z'
          }
        ]
        this.totalCount = this.workOrders.length
        this.$message.warning('使用演示数据，请联系管理员配置API接口')
      } finally {
        this.loading = false
      }
    },
    
    // 查看工单详情
    viewOrderDetail(order) {
      this.$router.push(`/my/workOrder/${order.id}`)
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
        'pending': this.$t('message.workOrder.workOrder.status.pending'),
        'processing': this.$t('message.workOrder.workOrder.status.processing'),
        'resolved': this.$t('message.workOrder.workOrder.status.resolved'),
        'closed': this.$t('message.workOrder.workOrder.status.closed')
      }
      return statusMap[status] || this.$t('message.workOrder.workOrder.status.unknown')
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
    
    // 分页处理
    handleSizeChange(val) {
      this.pageSize = val
      this.loadWorkOrders()
    },
    
    handleCurrentChange(val) {
      this.currentPage = val
      this.loadWorkOrders()
    },
    
    // 创建工单成功
    handleCreateSuccess() {
      this.showCreateDialog = false
      this.loadWorkOrders()
      this.$message.success(this.$t('message.workOrder.workOrder.messages.createSuccess'))
    },

    // 跳转到帮助中心
    goToHelpCenter() {
      this.$router.push('/helpCenter')
    }
  }
}
</script>

<style scoped>
.work-order-page {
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

.work-order-container {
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
  transition: color 0.3s ease;
}

.breadcrumb-item:hover {
  color: #409eff;
}

.breadcrumb-item.current {
  color: #333;
  font-weight: 500;
  cursor: default;
}

.breadcrumb-item.current:hover {
  color: #333;
}

.breadcrumb-separator {
  margin: 0 8px;
  color: #ccc;
}

/* 页面标题 */
.page-header {
  margin-bottom: 32px;
}

.page-title {
  font-size: 32px;
  font-weight: 600;
  color: #000;
  margin: 0 0 8px 0;
}

.page-description {
  font-size: 16px;
  color: #666;
  margin: 0;
}

/* 工单操作区 */
.work-order-actions {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 24px;
  padding: 20px;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  border: 1px solid #e6e6e6;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.actions-left {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-group label {
  font-size: 14px;
  color: #333;
  white-space: nowrap;
}

.actions-right .el-button {
  height: 40px;
  padding: 0 20px;
}

/* 工单列表 */
.work-order-list {
  margin-bottom: 24px;
}

/* 页面内容区域 */
.page-header,
.work-order-actions,
.work-order-list,
.empty-state,
.pagination-wrapper {
  background: #fff;
  border-radius: 12px;
  margin-bottom: 16px;
}

.page-header {
  padding: 32px;
}

.work-order-actions {
  background: #fff;
  border: 1px solid #e6e6e6;
}

.empty-state {
  padding: 80px 20px;
  border: 1px solid #e6e6e6;
}

.work-order-item {
  border: 1px solid #e6e6e6;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 16px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: #fff;
  position: relative;
  overflow: hidden;
}

.work-order-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #409eff, #67c23a);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.work-order-item:hover {
  border-color: #409eff;
  box-shadow: 0 8px 24px rgba(64, 158, 255, 0.12);
  transform: translateY(-2px);
}

.work-order-item:hover::before {
  transform: scaleX(1);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.order-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.order-id {
  font-size: 14px;
  color: #666;
  font-family: monospace;
}

.order-title {
  font-size: 16px;
  font-weight: 500;
  color: #333;
}

.order-content {
  margin-bottom: 16px;
}

.order-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 8px;
}

.order-category {
  font-size: 12px;
  color: #409eff;
  background: rgba(64, 158, 255, 0.1);
  padding: 2px 8px;
  border-radius: 4px;
}

.order-date {
  font-size: 12px;
  color: #999;
}

.order-description {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.last-reply {
  font-size: 12px;
  color: #999;
}

.order-arrow {
  color: #ccc;
  font-size: 16px;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 80px 20px;
  background: #fff;
  border-radius: 8px;
  border: 1px solid #e6e6e6;
}

.empty-icon {
  font-size: 64px;
  color: #ddd;
  margin-bottom: 16px;
}

.empty-text h3 {
  font-size: 18px;
  color: #333;
  margin: 0 0 8px 0;
}

.empty-text p {
  font-size: 14px;
  color: #666;
  margin: 0 0 24px 0;
}

/* 分页 */
.pagination-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 32px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .work-order-container {
    padding: 16px;
  }

  .work-order-actions {
    flex-direction: column;
    gap: 16px;
    align-items: stretch;
  }

  .actions-left {
    flex-direction: column;
    gap: 12px;
  }

  .filter-group {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

  .order-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .order-meta {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
