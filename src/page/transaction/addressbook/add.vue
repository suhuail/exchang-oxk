<template>
    <div class="add-address-page">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item>{{ $t('message.account.securityCenter.title') }}</el-breadcrumb-item>
        <el-breadcrumb-item>{{ $t('message.transaction.withdraw') }}</el-breadcrumb-item>
        <el-breadcrumb-item>{{ $t('message.transaction.addressBook.title') }}</el-breadcrumb-item>
        <el-breadcrumb-item>{{ $t('message.transaction.addressBook.addAddress') }}</el-breadcrumb-item>
      </el-breadcrumb>
      <h2 class="page-title">{{ $t('message.transaction.addressBook.addAddress') }}</h2>
      <div class="desc">{{ $t('message.transaction.addressBook.addAddressDesc') }}</div>
      <el-form class="add-address-form" style="width: 100%;">
        <el-table :data="addressList" style="width: 100% !important; border: none;">
          <el-table-column :label="$t('message.transaction.addressType')" width="240">
            <template #default="scope">
              <el-select v-model="scope.row.addressType" :placeholder="$t('message.transaction.normalAddress')">
                <el-option :label="$t('message.transaction.normalAddress')" value="normal"></el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column :label="$t('message.transaction.coinType')" width="150">
            <template #default="scope">
              <el-select v-model="scope.row.coin" :placeholder="$t('message.transaction.selectCoin')">
                <el-option label="BTC" value="BTC"></el-option>
                <el-option label="ETH" value="ETH"></el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column :label="$t('message.transaction.network')" width="150">
            <template #default="scope">
              <el-select v-model="scope.row.network" :placeholder="$t('message.transaction.selectNetwork')">
                <el-option label="ERC20" value="ERC20"></el-option>
                <el-option label="TRC20" value="TRC20"></el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column :label="$t('message.transaction.address')" width="220">
            <template #default="scope">
              <el-input v-model="scope.row.address" :placeholder="$t('message.transaction.blockchainAddress')"></el-input>
            </template>
          </el-table-column>
          <el-table-column label="Tag/memo/comment" width="180">
            <template #default="scope">
              <el-input v-model="scope.row.memo" :placeholder="$t('message.transaction.noNeedToFill')"></el-input>
            </template>
          </el-table-column>
          <el-table-column :label="$t('message.transaction.addressNameOptional')" width="180">
            <template #default="scope">
              <el-input v-model="scope.row.name" :placeholder="$t('message.transaction.addressBook.exampleWalletName')"></el-input>
            </template>
          </el-table-column>
          <el-table-column :label="$t('message.transaction.action')" width="60">
            <template #default="scope">
              <el-button icon="el-icon-delete" type="danger" @click="removeRow(scope.$index)" circle />
            </template>
          </el-table-column>
        </el-table>
        <div class="add-btn-row">
          <el-button class="add-btn" icon="el-icon-plus" @click="addRow" plain round>
            {{ $t('message.transaction.add') }}
          </el-button>
        </div>
        <div class="form-footer">
          <el-checkbox v-model="checked" :disabled="true">
            {{ $t('message.transaction.addressBook.verifyAddress') }}
          </el-checkbox>
          <el-button class="mt-2" type="primary" :disabled="true">{{ $t('message.transaction.addressBook.saveAddress') }}</el-button>
        </div>
      </el-form>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        addressList: [
          {
            addressType: 'normal',
            coin: '',
            network: '',
            address: '',
            memo: '',
            name: ''
          }
        ],
        checked: false
      }
    },
    methods: {
      addRow() {
        if (this.addressList.length < 50) {
          this.addressList.push({
            addressType: 'normal',
            coin: '',
            network: '',
            address: '',
            memo: '',
            name: ''
          });
        }
      },
      removeRow(index) {
        this.addressList.splice(index, 1);
      }
    }
  }
  </script>
  
<style scoped>
.add-address-page {
  padding: 24px;
  background: #fff;
  width: 100%;
  box-sizing: border-box;
}
  .page-title {
    font-size: 22px;
    font-weight: bold;
    margin: 16px 0;
  }
  .desc {
    color: #888;
    margin-bottom: 16px;
  }
.add-address-form {
  margin-top: 24px;
  width: 100%;
  padding: 0;
  box-sizing: border-box;
}
.el-table {
  background: transparent !important;
  border: none !important;
}
.el-table th, .el-table__header-wrapper {
  background: #fafbfc !important;
  color: #888;
  font-weight: normal;
  border: none !important;
  border-bottom: none !important;
}
.el-table td, .el-table th {
  border: none !important;
  border-bottom: none !important;
  padding: 8px 4px !important;
}
.el-table__body tr {
    background: transparent !important;
}
  .el-table__row {
    transition: background 0.2s;
  }
  .el-table__row:hover {
    background: #f5f7fa !important;
  }
  .el-select, .el-input {
    width: 100%;
  }
  .el-button[type="danger"] {
    color: #bbb;
    background: none;
    border: none;
    font-size: 18px;
    padding: 0;
    min-width: 0;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .el-button[type="danger"]:hover {
    color: #f56c6c;
    background: none;
  }
  .add-btn-row {
    margin-top: 8px;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
  }
  .add-btn {
    border-radius: 20px !important;
    padding: 4px 16px !important;
    font-size: 16px;
    background: #fff;
    border: 1px solid #d9d9d9;
    color: #333;
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .add-btn .el-icon-plus {
    font-size: 18px;
  }
  .add-btn:hover {
    border-color: #409EFF;
    color: #409EFF;
    background: #f4faff;
  }
  .mt-2 {
    margin-top: 16px;
  }
  .form-footer {
    background: #fafbfc;
    border-radius: 6px;
    padding: 16px 12px;
    margin-top: 16px;
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .add-address-form .el-checkbox {
    margin-right: 24px;
  }
  .add-address-form .el-button[type="primary"] {
    min-width: 120px;
  }
  </style>