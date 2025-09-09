<template>
    <el-menu v-if="menuItems && menuItems.length && activeMenu" class="mainnet-menu"
        :default-active="activeMenu" mode="horizontal" style="max-width: 700px" :router="true">
        <template>
            <div v-for="item in menuItems" :key="item.index" class="float-left">
                <el-menu-item v-if="!item.children" :index="item.route" :class="{ 'is-active': activeMenu === item.route }">
                    {{ item.label }}
                </el-menu-item>
                <el-submenu v-else :index="item.route" :class="{ 'is-active': activeMenu === item.route }">
                    <template #title>{{ item.label }}</template>
                    <el-menu-item v-for="sub in item.children" :key="sub.index" :index="sub.route">
                        {{ sub.label }}
                    </el-menu-item>
                </el-submenu>
            </div>
        </template>
    </el-menu>
</template>

<script>

export default {
    name: "MainnetMenu",
    props: {
        menuItems: {
            type: Array,
            required: true,
        },
    },
    data() {
        return {
            activeMenu: null,
        };
    },
    methods: {
        getActiveMenu() {
            const path = this.$route.path;
            for (let i = 0; i < this.menuItems.length; i++)
                if (this.menuItems[i].route === path || (this.menuItems[i].children && this.menuItems[i].children.some(item => item.route === path)))
                    return this.menuItems[i].route;
            return null;
        },
    },
    watch: {
        '$route.path'(newPath) {
            console.log(this.activeMenu)
            this.activeMenu = this.getActiveMenu();
            console.log(this.activeMenu)

        },
    },
    mounted() {
        this.$nextTick(() => {
            this.activeMenu = this.getActiveMenu();
        });
    },
};
</script>

<style scoped>
.mainnet-menu {
    border-bottom: none;
}

.mainnet-menu /deep/ li.el-menu-item {
    background-color: #f3f3f3;
    border-radius: 8px;
    color: black;
    margin: 0 6px;
    padding: 7.5px 23px;
    display: flex;
    align-items: center;
    height: 40px;
}

.mainnet-menu /deep/ li.el-submenu {
    background-color: #f3f3f3;
    border-radius: 8px;
    margin: 0 6px;
    padding: 0;
}

.mainnet-menu /deep/ li.el-submenu .el-submenu__title {
    color: black;
    height: 40px;
    padding: 7.5px 38px 7.5px 23px;
    display: flex;
    align-items: center;
}

.mainnet-menu /deep/ li.el-menu-item.is-active {
    background-color: black;
    color: white;
    border-bottom: none;
}

.mainnet-menu /deep/ li.el-submenu.is-active {
    background-color: black;
}

.mainnet-menu /deep/ li.el-submenu.is-active .el-submenu__title {
    color: white;
    border-bottom: none;
}
</style>