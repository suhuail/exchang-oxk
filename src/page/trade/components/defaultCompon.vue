<template>
    <div class="defaultCompon">
     
          <div
                          class="item"
                          data-type="COIN"
                          data-id="AGLD"
                          style="height: 50px; width: 100%"
                          v-for="(item, index) in staticDta"
                          :key="index"
                        >
                          <div class="left">
                            <i
                              class="icon iconfont icon-Mul_favorite star checked"
                            ></i>
                            <picture class="okui-image ccy-img-box">
                              <div
                                class="okui-image-picture-sizer"
                                style="padding-top: 100%"
                              ></div>
                              <img
                                class="okui-image-layout okui-image-layout-responsive"
                                :src="
                                  require('../../../../public/symbol/' +
                                    item.symbol +
                                    '.png')
                                "
                                alt="logo"
                              />
                            </picture>
                            <div class="name-wrapper">
                              <span
                                ><span class="name">{{item.symbol}}</span></span
                              ><span class="full-name">{{item.symbol}}</span>
                            </div>
                          </div>
                          <div class="right">
                            <span class="text-end">——</span
                            ><span
                              class="
                                text-end'
                             "
                              >——</span
                            >
                          </div>
                        </div> 
    </div>
</template>
<script>
export default{
name:"defaultCompon",
props:{
    staticDta:{
      type: Array,
      // 对象或数组默认值必须从一个工厂函数获取
      default: function () {
        return []
      }
    },
}
}

</script>