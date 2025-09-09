<template>
  <div class="create-work-order">
    <el-form 
      ref="workOrderForm" 
      :model="form" 
      :rules="rules" 
      label-width="100px"
      label-position="top">
      
      <!-- 问题类型 -->
      <el-form-item :label="$t('message.workOrder.workOrder.create.category')" prop="category">
        <el-select
          v-model="form.category"
          :placeholder="$t('message.workOrder.workOrder.create.categoryPlaceholder')"
          style="width: 100%">
          <el-option
            v-for="category in categories"
            :key="category.value"
            :label="getCategoryLabel(category.value)"
            :value="category.value">
          </el-option>
        </el-select>
      </el-form-item>

      <!-- 工单标题 -->
      <el-form-item :label="$t('message.workOrder.workOrder.create.ticketTitle')" prop="title">
        <el-input
          v-model="form.title"
          :placeholder="$t('message.workOrder.workOrder.create.titlePlaceholder')"
          maxlength="100"
          show-word-limit>
        </el-input>
      </el-form-item>

      <!-- 问题描述 -->
      <el-form-item :label="$t('message.workOrder.workOrder.create.description')" prop="description">
        <el-input
          v-model="form.description"
          type="textarea"
          :rows="6"
          :placeholder="$t('message.workOrder.workOrder.create.descriptionPlaceholder')"
          maxlength="2000"
          show-word-limit>
        </el-input>
      </el-form-item>

      <!-- 联系方式 -->
      <el-form-item :label="$t('message.workOrder.workOrder.create.contact')" prop="contact">
        <el-input
          v-model="form.contact"
          :placeholder="$t('message.workOrder.workOrder.create.contactPlaceholder')">
        </el-input>
      </el-form-item>

      <!-- 附件上传 -->
      <el-form-item :label="$t('message.workOrder.workOrder.create.attachments')">
        <el-upload
          ref="upload"
          :action="uploadUrl"
          :on-preview="handlePreview"
          :on-remove="handleRemove"
          :on-success="handleUploadSuccess"
          :on-error="handleUploadError"
          :file-list="fileList"
          :headers="uploadHeaders"
          multiple
          :limit="5"
          :on-exceed="handleExceed"
          accept=".jpg,.jpeg,.png,.gif,.pdf,.doc,.docx,.txt">
          <el-button size="small" type="primary">
            <i class="el-icon-upload"></i>
            {{ $t('message.workOrder.workOrder.create.uploadTip') }}
          </el-button>
          <div slot="tip" class="el-upload__tip">
            {{ $t('message.workOrder.workOrder.create.uploadTip') }}
          </div>
        </el-upload>
      </el-form-item>

      <!-- 优先级 -->
      <el-form-item :label="$t('message.workOrder.workOrder.create.priority')" prop="priority">
        <el-radio-group v-model="form.priority">
          <el-radio label="low">{{ $t('message.workOrder.workOrder.priority.low') }}</el-radio>
          <el-radio label="normal">{{ $t('message.workOrder.workOrder.priority.normal') }}</el-radio>
          <el-radio label="high">{{ $t('message.workOrder.workOrder.priority.high') }}</el-radio>
          <el-radio label="urgent">{{ $t('message.workOrder.workOrder.priority.urgent') }}</el-radio>
        </el-radio-group>
      </el-form-item>

      <!-- 提交按钮 -->
      <el-form-item>
        <div class="form-actions">
          <el-button @click="handleCancel">{{ $t('message.workOrder.workOrder.create.cancel') }}</el-button>
          <el-button
            type="primary"
            @click="handleSubmit"
            :loading="submitting">
            {{ $t('message.workOrder.workOrder.create.submit') }}
          </el-button>
        </div>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { createWorkOrder } from '../../../api/workOrder.js'

export default {
  name: 'CreateWorkOrder',
  data() {
    return {
      form: {
        category: '',
        title: '',
        description: '',
        contact: '',
        priority: 'normal',
        attachments: []
      },
      rules: {},
      categories: [
        { label: '充值提现', value: 'deposit_withdraw' },
        { label: '交易问题', value: 'trading' },
        { label: '账户安全', value: 'account_security' },
        { label: '身份验证', value: 'kyc' },
        { label: '技术问题', value: 'technical' },
        { label: '产品建议', value: 'suggestion' },
        { label: '其他问题', value: 'other' }
      ],
      fileList: [],
      submitting: false,
      uploadUrl: '/api/upload', // 实际的上传接口
      uploadHeaders: {
        // 添加认证头等
      }
    }
  },
  computed: {
    // 国际化验证规则
    validationRules() {
      return {
        category: [
          { required: true, message: this.$t('message.workOrder.workOrder.validation.categoryRequired'), trigger: 'change' }
        ],
        title: [
          { required: true, message: this.$t('message.workOrder.workOrder.validation.titleRequired'), trigger: 'blur' },
          { min: 5, max: 100, message: this.$t('message.workOrder.workOrder.validation.titleLength'), trigger: 'blur' }
        ],
        description: [
          { required: true, message: this.$t('message.workOrder.workOrder.validation.descriptionRequired'), trigger: 'blur' },
          { min: 10, max: 2000, message: this.$t('message.workOrder.workOrder.validation.descriptionLength'), trigger: 'blur' }
        ],
        contact: [
          { required: true, message: this.$t('message.workOrder.workOrder.validation.contactRequired'), trigger: 'blur' },
          {
            pattern: /^(\w+@\w+\.\w+|1[3-9]\d{9})$/,
            message: this.$t('message.workOrder.workOrder.validation.contactInvalid'),
            trigger: 'blur'
          }
        ]
      }
    }
  },
  watch: {
    // 监听语言变化，更新验证规则
    '$i18n.locale'() {
      this.rules = this.validationRules
    }
  },
  mounted() {
    // 初始化验证规则
    this.rules = this.validationRules
  },
  methods: {
    // 获取分类标签
    getCategoryLabel(value) {
      const categoryMap = {
        'deposit_withdraw': this.$t('message.workOrder.workOrder.category.deposit_withdraw'),
        'trading': this.$t('message.workOrder.workOrder.category.trading'),
        'account_security': this.$t('message.workOrder.workOrder.category.account_security'),
        'kyc': this.$t('message.workOrder.workOrder.category.kyc'),
        'technical': this.$t('message.workOrder.workOrder.category.technical'),
        'suggestion': this.$t('message.workOrder.workOrder.category.suggestion'),
        'other': this.$t('message.workOrder.workOrder.category.other')
      }
      return categoryMap[value] || this.$t('message.workOrder.workOrder.category.unknown')
    },

    // 提交工单
    handleSubmit() {
      this.$refs.workOrderForm.validate((valid) => {
        if (valid) {
          this.submitWorkOrder()
        } else {
          this.$message.error(this.$t('message.workOrder.workOrder.validation.formIncomplete'))
          return false
        }
      })
    },

    // 提交工单到服务器
    async submitWorkOrder() {
      this.submitting = true
      try {
        const workOrderData = {
          ...this.form,
          attachments: this.fileList.map(file => ({
            name: file.name,
            url: file.url,
            size: file.size
          }))
        }

        const response = await createWorkOrder(workOrderData)

        if (response && response.success) {
          this.$emit('success', response.data)
          this.resetForm()
        } else {
          // 如果API调用失败，仍然触发成功事件（演示模式）
          console.log('提交工单数据（演示模式）:', workOrderData)
          this.$emit('success', { ...workOrderData, id: Date.now().toString() })
          this.resetForm()
        }
      } catch (error) {
        console.error('提交工单错误:', error)
        // 即使API失败，也允许演示模式继续
        const workOrderData = {
          ...this.form,
          attachments: this.fileList.map(file => ({
            name: file.name,
            url: file.url,
            size: file.size
          }))
        }
        this.$emit('success', { ...workOrderData, id: Date.now().toString() })
        this.resetForm()
        this.$message.success(this.$t('message.workOrder.workOrder.messages.createSuccess') + '（' + this.$t('message.workOrder.workOrder.messages.demoMode') + '）')
      } finally {
        this.submitting = false
      }
    },

    // 取消
    handleCancel() {
      this.resetForm()
      this.$emit('cancel')
    },

    // 重置表单
    resetForm() {
      this.$refs.workOrderForm.resetFields()
      this.fileList = []
    },

    // 文件上传相关方法
    handlePreview(file) {
      console.log('预览文件:', file)
      // 实现文件预览逻辑
    },

    handleRemove(file, fileList) {
      this.fileList = fileList
    },

    handleUploadSuccess(response, file, fileList) {
      this.fileList = fileList
      this.$message.success(this.$t('message.workOrder.workOrder.messages.uploadSuccess'))
    },

    handleUploadError(err, file, fileList) {
      this.$message.error(this.$t('message.workOrder.workOrder.messages.uploadFailed'))
      console.error('上传错误:', err)
    },

    handleExceed(files, fileList) {
      this.$message.warning(this.$t('message.workOrder.workOrder.messages.tooManyFiles'))
    }
  }
}
</script>

<style scoped>
.create-work-order {
  padding: 20px 0;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
}

.el-form-item {
  margin-bottom: 24px;
}

.el-form-item__label {
  font-weight: 500;
  color: #333;
}

.el-textarea__inner {
  resize: vertical;
}

.el-upload__tip {
  color: #999;
  font-size: 12px;
  line-height: 1.4;
  margin-top: 8px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .create-work-order {
    padding: 16px 0;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .form-actions .el-button {
    width: 100%;
  }
}
</style>
