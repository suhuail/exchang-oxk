<template>
  <div
    id="kline-BoxMain"
    style="width: 1042px; height: 385px; background: #121212"
  ></div>
</template>
<script>
import { init, dispose } from "klinecharts";
import { EventBus } from "@/event-bus";
function getLanguageOptions (language) {
    return {
      candle: {
        tooltip: {
          labels: language === 'zh-CN'
            ? ['时间：', '开：', '收：', '高：', '低：', '成交量：']
            : language === 'cht'
              ? ['時間：', '開：', '收：', '高：', '低：', '成交量：']
              :language === 'en'? ['Time: ', 'Open: ', 'Close: ', 'Height: ', 'Low: ', 'Volume: ']:''
        }
      }
    }
  }
export default {
  name: "klineBox",
  props: {
    data: {
      type: Array,
      default() {
        return [
          {
            close: 4976.16,
            high: 4977.99,
            low: 4970.12,
            open: 4972.89,
            timestamp: 1587660000000,
            volume: 204,
          },
          {
            close: 4977.33,
            high: 4979.94,
            low: 4971.34,
            open: 4973.2,
            timestamp: 1587660060000,
            volume: 194,
          },
          {
            close: 4977.93,
            high: 4977.93,
            low: 4974.2,
            open: 4976.53,
            timestamp: 1587660120000,
            volume: 197,
          },
          {
            close: 4966.77,
            high: 4968.53,
            low: 4962.2,
            open: 4963.88,
            timestamp: 1587660180000,
            volume: 28,
          },
          {
            close: 4961.56,
            high: 4972.61,
            low: 4961.28,
            open: 4961.28,
            timestamp: 1587660240000,
            volume: 184,
          },
          {
            close: 4964.19,
            high: 4964.74,
            low: 4961.42,
            open: 4961.64,
            timestamp: 1587660300000,
            volume: 191,
          },
          {
            close: 4968.93,
            high: 4972.7,
            low: 4964.55,
            open: 4966.96,
            timestamp: 1587660360000,
            volume: 105,
          },
          {
            close: 4979.31,
            high: 4979.61,
            low: 4973.99,
            open: 4977.06,
            timestamp: 1587660420000,
            volume: 35,
          },
          {
            close: 4977.02,
            high: 4981.66,
            low: 4975.14,
            open: 4981.66,
            timestamp: 1587660480000,
            volume: 135,
          },
          {
            close: 4985.09,
            high: 4988.62,
            low: 4980.3,
            open: 4986.72,
            timestamp: 1587660540000,
            volume: 76,
          },
        ];
      },
    },
    klineIndex: {
      type: String,
    },
  },
  data() {
    return {
      klineData: null,
      paneId: undefined,
      mssg: "",
      id: "",
    };
  },
  mounted() {
    EventBus.$on("aMsg", (msg) => {
      this.mssg = msg;
      for (var v of this.mssg) {
        this.id = this.klineData.createTechnicalIndicator(v, false, {
          id: "candle_panes",
          height: 100,
          dragEnabled: true,
        });
      }
    });
    EventBus.$on("removeKline", (msg) => {
      if (msg == "remove") {
        this.klineData.removeTechnicalIndicator("candle_panes");
        //  this.paneId
        //   this.klineData.removeTechnicalIndicator(this.paneId);
      }
    });
  },
  destroyed: function () {
    dispose("kline-BoxMain");
  },
  watch: {
    data(val) {
      this.klineInIt();
    },
    klineIndex(val) {
      if (val) {
        this.klineData.setStyleOptions({
          candle: {
            type: "area",
            lineColor: "#FFFFFF",
          },
        });
      } else {
        this.klineData.setStyleOptions({
          candle: {
            type: "candle_solid",
          },
        });
      }
    },
  },
  methods: {
    klineInIt() {
      this.klineData = init("kline-BoxMain", {
        grid: {
          show: true,
          // 网格水平线
          horizontal: {
            show: true,
            size: 1,
            color: "#393939",
            // 'solid'|'dash'
            style: "solid",
            dashValue: [2, 2],
          },
          // 网格垂直线
          vertical: {
            show: false,
            size: 1,
            color: "#393939",
            // 'solid'|'dash'
            style: "solid",
            dashValue: [2, 2],
          },
        },
        candle: {
          priceMark: {
            high: {
              color: "#FFFFFF",
            },
            low: {
              color: "#FFFFFF",
            },
          },
          // 蜡烛图上下间距，大于1为绝对值，大于0小余1则为比例
          margin: {
            top: 0.2,
            bottom: 0.1,
          },
          // 蜡烛图类型 'candle_solid'|'candle_stroke'|'candle_up_stroke'|'candle_down_stroke'|'ohlc'|'area'
          type: "candle_solid",
          // 蜡烛柱
          bar: {
            upColor: "#05C48E",
            downColor: "#DF473D",
            noChangeColor: "#888888",
          },
          area: {
            lineColor: "#FFFFFF",
            style: "fill",
          },
        },
        technicalIndicator: {
          line: {
            size: 1,
            colors: ["#B3994A","#C9C3C8","#A98946","#7D4F80"],
          },
        },
      });
      //   this.klineData.setStyleOptions({
      //     area: {
      //       lineSize: 2,
      //       lineColor: "#FFFFFF",
      //     },
      //     priceMark: {
      //     //   show: true,
      //       high: {
      //         show: true,
      //         color: "#E3E3E3",
      //       },
      //       // 最低价标记
      //       low: {
      //         show: true,
      //         color: "#E3E3E3",
      //       },
      //     },
      //   });
      //   this.klineData.createTechnicalIndicator("MA", false, {
      //     id: "candle_pane",
      //     height: 100,
      //     dragEnabled: true,
      //   });
      this.klineData.setStyleOptions(getLanguageOptions(localStorage.getItem("localLan")))
      this.klineData.createTechnicalIndicator("MA", false, {
        id: "candle_pane",
      });
      //   this.paneId = this.klineData.createTechnicalIndicator("VOL", false, {
      //     id: "pane_1",
      //     height: 100,
      //     dragEnabled: true,
      //   });
      let str = this.data[0] ? this.data[0].close.toString() : ''
      let length = 2
      if (str.indexOf('.') != -1) {
        length = str.split('.')[1].length
      }
      this.klineData.setPriceVolumePrecision(length, 2)
      this.klineData.applyNewData(this.data);
    },
  },
};
</script>
<style scoped>
#kline-BoxMain {
  position: absolute;
  left: 21px;
}
</style>
