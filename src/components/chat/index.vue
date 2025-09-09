<template>
  <div class="chat" v-loading="loading">
    <el-scrollbar style="height: 500px" ref="scroll">
      <div
        class="history"
        @click="onMore"
        :style="{ visibility: finished ? 'hidden' : 'visiable' }"
      >
        {{ $t("message.login.historyMsg") }}
      </div>
      <ul>
        <li v-for="(item, index) in list" :key="item.id">
          <p class="date" v-if="showTime(index)">
            {{ item.createtime && item.createtime.split(" ")[0] }}
          </p>
          <div
            class="content-box"
            :class="
              item.send_receive === 'send' ? 'justify-end' : 'justify-start'
            "
          >
            <template v-if="item.send_receive === 'receive'">
              <img src="./responser.png" class="avatar" />
              <div
                class="responser bg-grey px-50 py-35 font-30 rounded-lg font-26"
              >
                <p
                  class="break-words"
                  style="max-width: 300px"
                  v-if="item.type === 'text'"
                >
                  {{ item.content }}
                </p>
                <!-- <img v-else :src="item.content" class="w-200 h-200" @click="onPreview(item.content)"/> -->
                <el-image
                  v-else
                  :src="item.content"
                  class="w-200 h-200"
                  :preview-src-list="[item.content]"
                ></el-image>
              </div>
            </template>
            <div class="responser" v-else>
              <el-image
                :src="`${item.content}`"
                class="w-200 h-200"
                :preview-src-list="[item.content]"
                v-if="item.type === 'img'"
              ></el-image>
              <!-- <img :src="`${item.content}`" class="w-200 h-200"
                                v-if="item.type === 'img'" @click="onPreview(item.content)"/> -->
              <p class="break-words" v-else style="max-width: 300px">
                {{ item.content }}
              </p>
            </div>
          </div>
        </li>
      </ul>
    </el-scrollbar>
    <div class="input-box">
      <img src="./photo.png" class="w-72 h-72" @click="test" />
      <input
        ref="upload"
        type="file"
        hidden
        @change="onImageFileChanged"
        accept="image/png, image/gif, image/jpeg, image/bmp, image/x-icon"
      />
      <input
        ref="input"
        type="text"
        v-model="value"
        :placeholder="$t('message.login.input')"
        class="flex-1 mx-20 h-full border-none"
      />
      <!-- <el-input v-model="value" placeholder="请输入内容"></el-input> -->
      <img src="./send.png" class="w-72 h-72" @click="send('text', value)" />
    </div>
  </div>
</template>

<script>
import { _sendMsg, _getMsg, _uploadImage } from "@/api/chat.api";
export default {
  name: "Chat",
  data() {
    return {
      list: [],
      value: "",
      lastMsgId: "",
      interval: null,
      unread: 0,
      loading: false,
      finished: false, // 没有历史消息
    };
  },
  created() {
    this.fetchList();
    // const model=navigator.userAgent;
    // 判断是否是安卓手机，是则是true
    // this.androidAttrs=model.indexOf('Android') > -1 || model.indexOf('Linux') >-1
    // _getMsg().then(data => {
    //     console.log(data)
    // })
  },
  methods: {
    // onPreview(url) { // 预览
    //     ImagePreview([url])
    // },
    test() {
      this.$refs["upload"].click();
      console.log(111);
    },
    showTime(index) {
      // 时间显示
      if (index === 0) {
        return true;
      }
      if (index === this.list.length - 1) {
        return false;
      }
      if (
        this.list[index].createtime.split(" ")[0] ===
        this.list[index + 1].createtime.split(" ")[1]
      ) {
        return false;
      }
    },
    onImageFileChanged(e) {
      const file = e.target.files[0];
      this.afterRead(file);
    },
    afterRead(file) {
      // 文件上传
      this.loading = true;
      _uploadImage(file, (percent) => {
        console.log(percent);
      })
        .then((data) => {
          this.loading = false;
          this.send("img", data);
        })
        .catch(() => {
          this.loading = false;
        });
    },
    fetchList(message_id = "") {
      // 获取消息列表
      _getMsg(message_id).then((data) => {
        // this.lastMsgId
        if (!this.lastMsgId) {
          this.lastMsgId = data.length && data[data.length - 1]["id"];
        }
        if (data.length) {
          if (message_id) {
            // 加载更多
            this.lastMsgId = data[data.length - 1]["id"];
            this.list = [...data.reverse(), ...this.list];
          } else {
            this.list = [...this.list, ...data.reverse()];
            let hash = {};
            this.list = this.list.reduce(function (preVal, curVal) {
              hash[curVal.id]
                ? " "
                : (hash[curVal.id] = true && preVal.push(curVal));
              return preVal;
            }, []);
          }
          if (data.length < 10) {
            this.finished = true;
          }
        } else {
          this.list = [
            {
              id: "1",
              send_receive: "receive",
              content: this.$t("message.login.welcome"),
              type: "text",
            },
          ];
        }
        if (!message_id) {
          this.clearInterval();
          this.interval = setInterval(() => {
            this.fetchList();
          }, 1000);
        }
        if (!this.lastMsgId) {
          this.scrollToBottom();
        }
      });
    },
    scrollToBottom() {
      this.$nextTick(() => {
        this.$refs["scroll"].wrap.scrollTop = 10000000;
      });
    },
    onMore() {
      // 加载更多
      this.fetchList(this.lastMsgId);
    },
    clearInterval() {
      if (this.interval) {
        clearInterval(this.interval);
        this.interval = null;
      }
    },
    fetchUnread() {
      // 获取未读
      _getUnreadMsg().then((data) => {
        this.unread = data;
        // console.log(data)
      });
    },
    send(type = "text", content = "") {
      // 发送消息, img 也当消息text
      if (!content) {
        this.$message("请输入消息内容");
        return;
      }
      _sendMsg(type, content).then((data) => {
        console.log(data);
        this.value = "";
        this.scrollToBottom();
        // document.getElementById('bottom').click()
        this.fetchList();
      });
    },
  },
  beforeDestroy() {
    this.clearInterval();
  },
};
</script>

<style scoped>
/deep/ .el-scrollbar .el-scrollbar__wrap {
  /* height: 620px; */
  overflow-x: hidden;
}

.w-100 {
  width: 200px;
}
.h-200 {
  height: 200px;
}
.date {
  text-align: center;
  padding: 5px 0;
}
.justify-end {
  justify-content: flex-end;
}
.chat {
  width: 100%;
  display: flex;
  height: 100%;
  flex-direction: column;
}
.history {
  padding: 10px 0;
  text-align: center;
}
ul {
  /* display: flex; */
  flex: 1;
  /* overflow-y: scroll; */
  /* flex-direction: column; */
}
ul li {
  display: flex;
  margin-bottom: 10px;
  flex-direction: column;
}
ul li .content-box {
  display: flex;
  padding: 0 10px;
  width: 100%;
  box-sizing: border-box;
}
ul li .content-box .avatar {
  width: 40px;
  height: 40px;
  margin-right: 10px;
}

ul li .content-box .responser {
  position: relative;
  background: #f0f0f0;
  padding: 10px 20px;
  border-radius: 10px;
}

ul li .content-box.justify-end {
  padding-right: 20px;
}
ul li .content-box.justify-end .responser::after {
  content: "";
  width: 0;
  height: 0;
  border-top: 10px solid transparent;
  border-bottom: 10px solid transparent;
  /* border-right:20px solid #f3f3f3; */
  position: absolute;
  /* left: -10px; */
  top: 10px;
  border-left: 20px solid #f3f3f3;
  right: -10px;
}

ul li .content-box.justify-start .responser::after {
  content: "";
  width: 0;
  height: 0;
  border-top: 10px solid transparent;
  border-bottom: 10px solid transparent;
  border-right: 20px solid #f3f3f3;
  position: absolute;
  left: -10px;
  top: 10px;
}

ul li .content-box .responser .break-words {
  font-size: 16px;
  color: #000;
  word-break: break-all;
}
.input-box {
  height: 50px;
  border-top: 1px solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
  padding: 0 10px;
  position: relative;
  z-index: 2;
}
.input-box input {
  flex: 1;
  height: 100%;
  border: none;
  outline: none;
  padding-left: 5px;
}
.input-box img {
  width: 35px;
  height: 35px;
}
</style>
