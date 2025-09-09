<template>
    <div class="image">
            <img
                  class="mica-lazy-img css-1n081nb"
                  style="background-color: transparent"
                  :src="require('../../public/symbol/'+ImageSrc+'.png')"
                />
    </div>
</template>
<script>
export default{
name:"Image",
  ImageSrc: {
      type: String,
      default: 'bian'
    },
}

</script>
<style lang="css" scoped>

</style>