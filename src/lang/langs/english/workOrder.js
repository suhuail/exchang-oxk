export default {
  workOrder: {
    // Page title and description
    pageTitle: "My Support Tickets",
    pageDescription: "Here you can view ongoing tickets and check historical tickets.",
    helpCenter: "Help Center",
    
    // Breadcrumb navigation
    breadcrumb: {
      helpCenter: "Help Center",
      workOrder: "My Support Tickets",
      workOrderDetail: "Ticket Details"
    },
    
    // Filter and search
    filter: {
      status: "Status:",
      allStatus: "All Status",
      pending: "Pending",
      processing: "Processing",
      resolved: "Resolved",
      closed: "Closed",
      time: "Time:",
      startDate: "Start Date",
      endDate: "End Date",
      searchPlaceholder: "Search ticket title or ID",
      newTicket: "New Ticket"
    },
    
    // Ticket status
    status: {
      pending: "Pending",
      processing: "Processing",
      resolved: "Resolved",
      closed: "Closed",
      unknown: "Unknown"
    },
    
    // Ticket priority
    priority: {
      low: "Low",
      normal: "Normal",
      high: "High",
      urgent: "Urgent"
    },
    
    // Ticket category
    category: {
      deposit_withdraw: "Deposit/Withdraw",
      trading: "Trading Issues",
      account_security: "Account Security",
      kyc: "Identity Verification",
      technical: "Technical Issues",
      suggestion: "Product Suggestions",
      other: "Other Issues",
      unknown: "Unknown"
    },
    
    // Ticket list
    list: {
      lastReply: "Last Reply:",
      noRecords: "No Records",
      noRecordsDesc: "You haven't submitted any tickets yet",
      createFirst: "Create Your First Ticket"
    },
    
    // Pagination
    pagination: {
      total: "Total",
      items: "items",
      itemsPerPage: "items/page"
    },
    
    // Create ticket
    create: {
      title: "New Ticket",
      category: "Issue Type",
      categoryPlaceholder: "Please select issue type",
      ticketTitle: "Ticket Title",
      titlePlaceholder: "Please briefly describe your issue",
      description: "Issue Description",
      descriptionPlaceholder: "Please describe your issue in detail, including specific steps, error messages, etc.",
      contact: "Contact Information",
      contactPlaceholder: "Please enter your email or phone number for contact",
      attachments: "Related Attachments",
      uploadTip: "Support jpg/png/gif/pdf/doc/txt formats, max 10MB per file, up to 5 files",
      priority: "Priority",
      submit: "Submit Ticket",
      cancel: "Cancel",
      uploading: "Uploading...",
      uploadSuccess: "Upload successful",
      uploadFailed: "Upload failed"
    },
    
    // Ticket details
    detail: {
      basicInfo: "Basic Information",
      category: "Issue Type:",
      createTime: "Created:",
      updateTime: "Last Updated:",
      priority: "Priority:",
      contact: "Contact:",
      description: "Issue Description",
      attachments: "Related Attachments",
      conversation: "Conversation History",
      reply: "Reply",
      replyPlaceholder: "Please enter your reply...",
      addAttachment: "Add Attachment",
      sendReply: "Send Reply",
      closeTicket: "Close Ticket",
      confirmClose: "Are you sure you want to close this ticket? You won't be able to continue the conversation after closing.",
      confirmCloseTitle: "Confirm Close",
      confirm: "Confirm",
      user: "Me",
      agent: "Agent",
      loading: "Loading...",
      loadFailed: "Load Failed",
      loadFailedDesc: "Unable to load ticket details, please try again later",
      reload: "Reload"
    },
    
    // Messages
    messages: {
      createSuccess: "Ticket created successfully",
      createFailed: "Failed to create ticket, please try again",
      replySuccess: "Reply sent successfully",
      replyFailed: "Failed to send reply",
      closeSuccess: "Ticket closed",
      closeFailed: "Failed to close ticket",
      loadFailed: "Failed to load ticket list",
      uploadSuccess: "File uploaded successfully",
      uploadFailed: "File upload failed",
      fileTooLarge: "File size cannot exceed 10MB",
      tooManyFiles: "Maximum 5 files allowed",
      invalidFileType: "Unsupported file format",
      pleaseEnterReply: "Please enter reply content",
      demoMode: "Demo Mode",
      apiNotConfigured: "Using demo data, please contact administrator to configure API"
    },
    
    // Form validation
    validation: {
      categoryRequired: "Please select issue type",
      titleRequired: "Please enter ticket title",
      titleLength: "Title length should be 5 to 100 characters",
      descriptionRequired: "Please enter issue description",
      descriptionLength: "Description length should be 10 to 2000 characters",
      contactRequired: "Please enter contact information",
      contactInvalid: "Please enter valid email or phone number",
      formIncomplete: "Please complete the form"
    },
    
    // Time format
    time: {
      justNow: "Just now",
      minutesAgo: "minutes ago",
      hoursAgo: "hours ago",
      daysAgo: "days ago",
      monthsAgo: "months ago",
      yearsAgo: "years ago"
    }
  }
}
