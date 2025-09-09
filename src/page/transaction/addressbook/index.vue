<template>
    <div class="addressbook-page">
      <!-- Breadcrumb -->
        <el-breadcrumb separator=">">
            <el-breadcrumb-item>{{ $t('message.account.securityCenter.title') }}</el-breadcrumb-item>
            <el-breadcrumb-item>{{ $t('message.transaction.withdraw') }}</el-breadcrumb-item>
            <el-breadcrumb-item>{{ $t('message.transaction.addressBook.title') }}</el-breadcrumb-item>
        </el-breadcrumb>
    
        <!-- Title -->
        <h2 class="page-title">{{ $t('message.transaction.addressBook.title') }}</h2>
    
        <!-- Info Cards -->
        <el-card class="info-card">
            <div class="info-row">
                <el-icon><i class="el-icon-info"></i></el-icon>
                <span>{{ $t('message.transaction.addressBook.whitelistModeOff') }}</span>
                <el-switch class="ml-auto" disabled></el-switch>
            </div>
            <div class="info-row mt-2">
                <el-icon><i class="el-icon-lock"></i></el-icon>
                <span>{{ $t('message.transaction.addressBook.newAddressLock') }}</span>
                <span class="desc">{{ $t('message.transaction.addressBook.newAddressLockDesc') }}</span>
                <el-switch class="ml-auto" disabled></el-switch>
            </div>
        </el-card>
    
        <!-- Tabs -->
        <el-tabs v-model="activeTab" class="mt-4">
            <el-tab-pane :label="$t('message.transaction.onchainWithdraw')" name="onchain">
                <div class="filters-bar">
                    <el-select v-model="filterCoin" :placeholder="$t('message.transaction.all')" class="filter-item">
                        <el-option :label="$t('message.transaction.all')" value=""></el-option>
                        <!-- Add more options -->
                    </el-select>
                    <el-select v-model="filterType" :placeholder="$t('message.transaction.addressBook.allAddressTypes')" class="filter-item">
                        <el-option :label="$t('message.transaction.addressBook.allAddressTypes')" value=""></el-option>
                        <!-- Add more options -->
                    </el-select>
                    <el-select v-model="filterStatus" :placeholder="$t('message.transaction.addressBook.allStatus')" class="filter-item">
                        <el-option :label="$t('message.transaction.addressBook.allStatus')" value=""></el-option>
                        <!-- Add more options -->
                    </el-select>
                    <el-input v-model="search" :placeholder="$t('message.transaction.addressBook.searchAddressOrName')" class="filter-item search-input" clearable>
                        <template #prefix>
                            <el-icon><i class="el-icon-search"></i></el-icon>
                        </template>
                    </el-input>
                    <el-button class="filter-item" plain>{{ $t('message.transaction.addressBook.exportAddress') }}</el-button>
                    <el-dropdown>
                        <el-button type="primary">{{ $t('message.transaction.addressBook.addAddress') }}<i class="el-icon-arrow-down el-icon--right"></i></el-button>
                        <el-dropdown-menu slot="dropdown">
                            <el-dropdown-item @click.native="goToAddAddress">
                                {{ $t('message.transaction.addressBook.addAddress') }}
                            </el-dropdown-item>
                        </el-dropdown-menu>
                    </el-dropdown>
                </div>
            
                <!-- Table Header -->
                <el-table :data="[]" class="address-table" :empty-text="$t('message.transaction.noData')">
                    <el-table-column type="selection" width="55"></el-table-column>
                    <el-table-column prop="coin" :label="$t('message.transaction.coinType')"></el-table-column>
                    <el-table-column prop="network" :label="$t('message.transaction.network')"></el-table-column>
                    <el-table-column prop="address" :label="$t('message.transaction.address')"></el-table-column>
                    <el-table-column prop="name" :label="$t('message.transaction.addressBook.addressName')"></el-table-column>
                    <el-table-column prop="time" :label="$t('message.transaction.addressBook.addTime')"></el-table-column>
                    <el-table-column :label="$t('message.transaction.action')"></el-table-column>
                </el-table>
            
                <!-- Empty State -->
                <div class="empty-state flex flex-col items-center justify-center" v-if="true">
                    <img src="@/assets/images/transaction/noData.png" alt="empty" class="mx-auto" />
                    <div class="empty-title">{{ $t('message.transaction.noResultsFound') }}</div>
                    <div class="empty-desc">{{ $t('message.transaction.tryChangingFiltersOrSearch') }}</div>
                </div>
            </el-tab-pane>
            <el-tab-pane :label="$t('message.transaction.internalTransfer')" name="internal">
                <div class="filters-bar">
                    <el-select v-model="filterStatus" :placeholder="$t('message.transaction.addressBook.allStatus')" class="filter-item">
                        <el-option :label="$t('message.transaction.addressBook.allStatus')" value=""></el-option>
                        <!-- Add more options -->
                    </el-select>
                    <el-input v-model="search" :placeholder="$t('message.transaction.addressBook.searchRecipientOrAddressName')" class="filter-item search-input" clearable>
                        <template #prefix>
                            <el-icon><i class="el-icon-search"></i></el-icon>
                        </template>
                    </el-input>
                    <el-button class="filter-item" plain>{{ $t('message.transaction.addressBook.exportAddress') }}</el-button>
                    <el-button class="filter-item" plain>{{ $t('message.transaction.addressBook.addRecipient') }}</el-button>
                </div>
            
                <!-- Table Header -->
                <el-table :data="[]" class="address-table" :empty-text="$t('message.transaction.noData')">
                    <el-table-column type="selection" width="55"></el-table-column>
                    <el-table-column prop="coin" :label="$t('message.transaction.coinType')"></el-table-column>
                    <el-table-column prop="network" :label="$t('message.transaction.network')"></el-table-column>
                    <el-table-column prop="address" :label="$t('message.transaction.address')"></el-table-column>
                    <el-table-column prop="name" :label="$t('message.transaction.addressBook.addressName')"></el-table-column>
                    <el-table-column prop="time" :label="$t('message.transaction.addressBook.addTime')"></el-table-column>
                    <el-table-column :label="$t('message.transaction.action')"></el-table-column>
                </el-table>
                <div class="internal-empty-state flex flex-col items-center justify-center">
                    <img src="@/assets/images/transaction/noData.png" alt="empty" class="mx-auto" />
                    <div class="internal-empty-title">{{ $t('message.transaction.noRecords') }}</div>
                    <div class="internal-empty-desc">{{ $t('message.transaction.addressBook.noSavedAddresses') }}</div>
                    <el-button class="internal-add-btn" type="primary" plain @click="goToAddAddress">{{ $t('message.transaction.addressBook.addAddress') }}</el-button>
                </div>
            </el-tab-pane>
        </el-tabs>
    
        
    </div>
</template>
  
<script>
export default {
    data() {
        return {
        activeTab: 'onchain',
        filterCoin: '',
        filterType: '',
        filterStatus: '',
        search: ''
        }
    },
    methods: {
        goToAddAddress() {
            this.$router.push('/address-manage/add');
        }
    }
}
</script>

<style scoped>
.addressbook-page {
padding: 24px;
background: #fff;
}
.page-title {
font-size: 22px;
font-weight: bold;
margin: 16px 0;
}
.info-card {
margin-bottom: 16px;
padding: 16px;
}
.info-row {
display: flex;
align-items: center;
margin-bottom: 8px;
}
.info-row .desc {
margin-left: 8px;
color: #888;
font-size: 12px;
}
.ml-2 { margin-left: 8px; }
.ml-auto { margin-left: auto; }
.mt-2 { margin-top: 8px; }
.mt-4 { margin-top: 24px; }
.filters-bar {
display: flex;
align-items: center;
margin: 16px 0;
gap: 8px;
}
.filter-item {
min-width: 120px;
}
.search-input {
width: 240px;
}
.address-table {
margin-bottom: 0;
}
.empty-state {
text-align: center;
margin-top: 48px;
color: #888;
}
.empty-state img {
width: 80px;
margin-bottom: 16px;
}
.empty-title {
font-size: 18px;
font-weight: bold;
}
.empty-desc {
margin-top: 8px;
font-size: 14px;
}
.internal-empty-state {
  text-align: center;
  margin-top: 80px;
  color: #222;
}
.internal-empty-state img {
  width: 80px;
  margin-bottom: 16px;
}
.internal-empty-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 8px;
}
.internal-empty-desc {
  font-size: 14px;
  color: #888;
  margin-bottom: 16px;
}
.internal-add-btn {
  margin-top: 8px;
}
</style>