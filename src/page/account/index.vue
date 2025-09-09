<template>
  <div class="w-full pb-36">
    <AssetsTab
      v-model="activeTab"
      :tabs="tabs"
    />
    <router-view>
      <div class="tab-content">
        <component :is="tabComponent" />
      </div>
    </router-view>
  </div>
</template>
<script>
import AssetsTab from "./AssetsTab";
// Import your tab content components
import AccountOverview from './overview';
// import UserCenter from './usercenter';
import AccountProfile from './profile';
import AccountSecurityCenter from './securityCenter';
import Preference from './Preference';
import SubAccount from './SubAccount';
import IDAuthentication from './IDAuthentication';
import APIManagement from './APIManagement';
import ThirdPartyAuthentication from './ThirdPartyAuthentication';

export default {
  components: { 
    AssetsTab, 
    AccountOverview, 
    // UserCenter,
    AccountProfile,
    AccountSecurityCenter,
    IDAuthentication,
    Preference,
    SubAccount,
    APIManagement,
    ThirdPartyAuthentication
  },
  data() {
    return {
      tabDefs: [
        { name: "overview", labelKey: "message.account.overview.title" },
        { name: "profile", labelKey: "message.account.profile.title" },
        // { name: "usercenter", labelKey: "account.usercenter" },
        { name: "securityCenter", labelKey: "message.account.securityCenter.title" },
        { name: "kyc", labelKey: "message.account.kyc.title" },
        { name: "preference", labelKey: "message.account.preference.title"},
        { name: "subaccount", labelKey: "message.account.subaccount.title"},
        { name: "api", labelKey: "message.account.api.title"},
        { name: "thirdparty", labelKey: "message.account.thirdparty.title"},
        // ...other tabs
      ],
    };
  },
  computed: {
    tabs() {
      // Map tabDefs to tabs with translated labels
      return this.tabDefs.map(tab => ({
        name: tab.name,
        label: this.$t(tab.labelKey)
      }));
    },
    activeTab: {
      get() {
        // Get the last segment of the path, e.g., "overview" from "/account/overview"
        const tab = this.$route.path.split('/').pop();
        // Check if tab is valid, otherwise default to "overview"
        const validTabs = this.tabDefs.map(t => t.name);
        return validTabs.includes(tab) ? tab : "overview";
      },
      set(val) {
        // Update the route when the tab changes
        if (val !== this.activeTab) {
          this.$router.push({ path: `/account/${val}` });
        }
      }
    },
    tabComponent() {
      switch (this.activeTab) {
        case "overview": return "AccountOverview";
        case "profile": return "AccountProfile";
        // case "usercenter": return "UserCenter";
        case "securityCenter": return "AccountSecurityCenter";
        case "kyc": return "IDAuthentication";
        case "preference": return "Preference";
        case "subaccount": return "SubAccount";
        case "api": return "APIManagement";
        case "thirdparty": return "ThirdPartyAuthentication";
        // ...other cases
        default: 
          return "AccountOverview";
      }
    },
  },
};
</script>
