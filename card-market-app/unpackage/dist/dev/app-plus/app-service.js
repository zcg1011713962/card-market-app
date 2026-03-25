if (typeof Promise !== "undefined" && !Promise.prototype.finally) {
  Promise.prototype.finally = function(callback) {
    const promise = this.constructor;
    return this.then(
      (value) => promise.resolve(callback()).then(() => value),
      (reason) => promise.resolve(callback()).then(() => {
        throw reason;
      })
    );
  };
}
;
if (typeof uni !== "undefined" && uni && uni.requireGlobal) {
  const global = uni.requireGlobal();
  ArrayBuffer = global.ArrayBuffer;
  Int8Array = global.Int8Array;
  Uint8Array = global.Uint8Array;
  Uint8ClampedArray = global.Uint8ClampedArray;
  Int16Array = global.Int16Array;
  Uint16Array = global.Uint16Array;
  Int32Array = global.Int32Array;
  Uint32Array = global.Uint32Array;
  Float32Array = global.Float32Array;
  Float64Array = global.Float64Array;
  BigInt64Array = global.BigInt64Array;
  BigUint64Array = global.BigUint64Array;
}
;
if (uni.restoreGlobal) {
  uni.restoreGlobal(Vue, weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
(function(vue) {
  "use strict";
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const __default__ = {
    data() {
      return {
        statusBarHeight: 0,
        tabs: ["关注", "探索", "广州"],
        currentTab: 1
      };
    },
    onLoad() {
      this.statusBarHeight = uni.getSystemInfoSync().statusBarHeight;
    },
    methods: {
      switchTab(index) {
        this.currentTab = index;
      }
    }
  };
  const _sfc_main$1 = /* @__PURE__ */ Object.assign(__default__, {
    __name: "index",
    setup(__props, { expose: __expose }) {
      __expose();
      const topTabs = ["关注", "探索", "广州"];
      const activeTopTab = vue.ref(1);
      const tags = ["最新", "宝可梦", "游戏王", "符文战场", "高达"];
      const activeTag = vue.ref("最新");
      const functions = [
        { name: "集换行情", icon: "static/icons/jh.png" },
        { name: "集换卡册", icon: "static/icons/kc.png" },
        { name: "线下店家", icon: "static/icons/dj.png" },
        { name: "卡组广场", icon: "static/icons/gc.png" },
        { name: "竞价中心", icon: "static/icons/zx.png" }
      ];
      const feeds = vue.ref([
        {
          id: 1,
          title: "宝可梦卡牌的故事（222）",
          sub: "保姆曼波"
        },
        {
          id: 2,
          title: "高达三弹环境分析",
          sub: "赛事大厅"
        }
      ]);
      function switchTopTab(index) {
        activeTopTab.value = index;
        formatAppLog("log", "at pages/explore/index.vue:122", "切换顶部 Tab：", topTabs[index]);
      }
      function switchTag(tag) {
        activeTag.value = tag;
        formatAppLog("log", "at pages/explore/index.vue:131", "切换分类：", tag);
      }
      const __returned__ = { topTabs, activeTopTab, tags, activeTag, functions, feeds, switchTopTab, switchTag, ref: vue.ref };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode(
        "view",
        {
          class: "top-tabs",
          style: vue.normalizeStyle({ paddingTop: $data.statusBarHeight + "px" })
        },
        [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($data.tabs, (item, index) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                key: item,
                class: vue.normalizeClass(["tab", { active: $data.currentTab === index }]),
                onClick: ($event) => $options.switchTab(index)
              }, vue.toDisplayString(item), 11, ["onClick"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ],
        4
        /* STYLE */
      ),
      vue.createElementVNode("view", { class: "search-box" }, [
        vue.createElementVNode("text", { class: "placeholder" }, " 同音字 / 拼音 / 首字母 / 编号 ")
      ]),
      vue.createElementVNode("view", { class: "grid" }, [
        (vue.openBlock(), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.functions, (item) => {
            return vue.createElementVNode("view", {
              class: "grid-item",
              key: item.name
            }, [
              vue.createElementVNode(
                "view",
                {
                  class: "icon",
                  style: vue.normalizeStyle({ backgroundImage: "url(" + item.icon + ")" })
                },
                null,
                4
                /* STYLE */
              ),
              vue.createElementVNode(
                "text",
                { class: "grid-text" },
                vue.toDisplayString(item.name),
                1
                /* TEXT */
              )
            ]);
          }),
          64
          /* STABLE_FRAGMENT */
        ))
      ]),
      vue.createElementVNode("scroll-view", {
        "scroll-x": "",
        class: "tags"
      }, [
        (vue.openBlock(), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.tags, (tag) => {
            return vue.createElementVNode("view", {
              key: tag,
              class: vue.normalizeClass(["tag", { active: $setup.activeTag === tag }]),
              onClick: ($event) => $setup.switchTag(tag)
            }, vue.toDisplayString(tag), 11, ["onClick"]);
          }),
          64
          /* STABLE_FRAGMENT */
        ))
      ]),
      vue.createElementVNode("view", { class: "feed" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.feeds, (item) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              key: item.id,
              class: "feed-card"
            }, [
              vue.createElementVNode("view", { class: "feed-img" }),
              vue.createElementVNode("view", { class: "feed-info" }, [
                vue.createElementVNode(
                  "text",
                  { class: "feed-title" },
                  vue.toDisplayString(item.title),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "feed-sub" },
                  vue.toDisplayString(item.sub),
                  1
                  /* TEXT */
                )
              ])
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesExploreIndex = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__scopeId", "data-v-4fcb34c5"], ["__file", "D:/projects/uniapp/card-market-app/pages/explore/index.vue"]]);
  __definePage("pages/explore/index", PagesExploreIndex);
  const _sfc_main = {
    onLaunch: function() {
      formatAppLog("log", "at App.vue:4", "App Launch");
    },
    onShow: function() {
      formatAppLog("log", "at App.vue:7", "App Show");
    },
    onHide: function() {
      formatAppLog("log", "at App.vue:10", "App Hide");
    }
  };
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "D:/projects/uniapp/card-market-app/App.vue"]]);
  function createApp() {
    const app = vue.createVueApp(App);
    return {
      app
    };
  }
  const { app: __app__, Vuex: __Vuex__, Pinia: __Pinia__ } = createApp();
  uni.Vuex = __Vuex__;
  uni.Pinia = __Pinia__;
  __app__.provide("__globalStyles", __uniConfig.styles);
  __app__._component.mpType = "app";
  __app__._component.render = () => {
  };
  __app__.mount("#app");
})(Vue);
