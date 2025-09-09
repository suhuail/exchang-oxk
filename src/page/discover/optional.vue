<template>
  <div class="mt-30">
    <p class="title">{{ $t("message.discover.selectCoinPair") }}</p>

    <div class="flex justify-between gap-23 mt-20">
      <div v-for="item in 4" :key="item" class="square">
        <div>
          <p class="currency">BTC/USDT</p>
          <p class="network">Bitcoin</p>
        </div>
        <div class="check-icon">
          <i class="el-icon-success"></i>
        </div>
      </div>
    </div>
    <div class="flex justify-center mt-30">
      <el-button type="primary" round class="add-optional">
        {{ $t("message.discover.addOptional") }}
      </el-button>
    </div>
  </div>
</template>
<script>
export default {
  name: "optional",
};
</script>

<style scoped>
.mt-20 {
  margin-top: 20px;
}
.mt-30 {
  margin-top: 30px;
}
.title {
  font-size: 18px;
  font-weight: 500;
  color: #333;
}

.gap-23 {
  gap: 23px;
}

.square {
  background-color: #f3f3f3;
  width: 100%;
  height: 92px;
  border-radius: 6px;
  padding: 0 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.currency {
  font-size: 17px;
  font-weight: 500;
  color: #000000;
}

.network {
  font-size: 15px;
  font-weight: 400;
  color: #929292;
}

.check-icon {
  width: 20px;
  height: 20px;
}

.add-optional {
  width: 370px;
  height: 55px;
  border-radius: 100px;
  font-size: 18px;
}

.add-optional.el-button--primary {
  background-color: #000000;
  border-color: #000000;
  color: white !important;
}
</style>
