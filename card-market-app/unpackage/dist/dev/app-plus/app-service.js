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
  const ON_SHOW = "onShow";
  const ON_LOAD = "onLoad";
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  const createLifeCycleHook = (lifecycle, flag = 0) => (hook, target = vue.getCurrentInstance()) => {
    !vue.isInSSRComponentSetup && vue.injectHook(lifecycle, hook, target);
  };
  const onShow = /* @__PURE__ */ createLifeCycleHook(
    ON_SHOW,
    1 | 2
    /* HookFlags.PAGE */
  );
  const onLoad = /* @__PURE__ */ createLifeCycleHook(
    ON_LOAD,
    2
    /* HookFlags.PAGE */
  );
  const visible = vue.ref(false);
  function useLoginPopup() {
    const show = () => {
      visible.value = true;
    };
    const hide = () => {
      visible.value = false;
    };
    return { visible, show, hide };
  }
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$3 = {
    __name: "LoginPopup",
    setup(__props, { expose: __expose }) {
      __expose();
      const { visible: visible2, show, hide } = useLoginPopup();
      const close = () => {
        hide();
      };
      const login = () => {
        uni.navigateTo({
          url: "/pages/login/login"
        });
      };
      const __returned__ = { visible: visible2, show, hide, close, login, ref: vue.ref, get useLoginPopup() {
        return useLoginPopup;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    return $setup.visible ? (vue.openBlock(), vue.createElementBlock("view", {
      key: 0,
      class: "login-popup"
    }, [
      vue.createElementVNode("view", { class: "popup-content" }, [
        vue.createElementVNode("view", { class: "desc-line" }, [
          vue.createElementVNode("text", { class: "desc" }, " 登录体验更多功能 "),
          vue.createElementVNode("view", {
            class: "login-btn",
            onClick: $setup.login
          }, "立即登录")
        ])
      ])
    ])) : vue.createCommentVNode("v-if", true);
  }
  const LoginPopup = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__scopeId", "data-v-c54df569"], ["__file", "D:/projects/uniapp/card-market-app/pages/components/LoginPopup.vue"]]);
  const isLoggedIn = vue.ref(false);
  const loginSuccess = () => {
    isLoggedIn.value = true;
  };
  const _sfc_main$2 = {
    __name: "index",
    setup(__props, { expose: __expose }) {
      __expose();
      const statusBarHeight = vue.ref(0);
      const tabs = ["关注", "探索", "广州"];
      const currentTab = vue.ref(1);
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
          title: "游戏王（10）",
          sub: "赛事大厅",
          img: "static/feeds/yxw.png"
        },
        {
          id: 2,
          title: "宝可梦卡牌的故事（222）",
          sub: "保姆曼波",
          img: "static/feeds/bkm.png"
        },
        {
          id: 3,
          title: "高达三弹环境分析（11）",
          sub: "赛事大厅",
          img: "static/feeds/gd.png"
        }
      ]);
      onLoad(() => {
        statusBarHeight.value = uni.getSystemInfoSync().statusBarHeight;
      });
      onShow(() => {
        formatAppLog("log", "at pages/index/index.vue:130", "登录状态", isLoggedIn.value);
        const { show, hide } = useLoginPopup();
        if (!isLoggedIn.value) {
          show();
        } else {
          hide();
        }
      });
      const switchTab = (index) => {
        currentTab.value = index;
      };
      const switchTag = (tag) => {
        activeTag.value = tag;
      };
      const __returned__ = { statusBarHeight, tabs, currentTab, tags, activeTag, functions, feeds, switchTab, switchTag, ref: vue.ref, get onLoad() {
        return onLoad;
      }, get onShow() {
        return onShow;
      }, LoginPopup, get useLoginPopup() {
        return useLoginPopup;
      }, get isLoggedIn() {
        return isLoggedIn;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createElementVNode("view", { class: "page" }, [
          vue.createElementVNode(
            "view",
            {
              class: "top-tabs",
              style: vue.normalizeStyle({ paddingTop: $setup.statusBarHeight + "px" })
            },
            [
              (vue.openBlock(), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList($setup.tabs, (item, index) => {
                  return vue.createElementVNode("view", {
                    key: item,
                    class: vue.normalizeClass(["tab", { active: $setup.currentTab === index }]),
                    onClick: ($event) => $setup.switchTab(index)
                  }, vue.toDisplayString(item), 11, ["onClick"]);
                }),
                64
                /* STABLE_FRAGMENT */
              ))
            ],
            4
            /* STYLE */
          ),
          vue.createElementVNode("view", { class: "search-box" }, [
            vue.createElementVNode("input", {
              class: "search-input",
              placeholder: "同音字 / 拼音 / 首字母 / 编号"
            })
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
                  vue.createElementVNode(
                    "view",
                    {
                      class: "feed-img",
                      style: vue.normalizeStyle({ backgroundImage: `url(${item.img})` })
                    },
                    null,
                    4
                    /* STYLE */
                  ),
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
        ]),
        vue.createVNode($setup["LoginPopup"])
      ],
      64
      /* STABLE_FRAGMENT */
    );
  }
  const PagesIndexIndex = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__scopeId", "data-v-1cf27b2a"], ["__file", "D:/projects/uniapp/card-market-app/pages/index/index.vue"]]);
  const _imports_0 = "/static/login/icon-back.png";
  const _imports_1 = "/static/icon-eye.png";
  const _imports_2 = "/static/login/icon-wx.png";
  const _sfc_main$1 = {
    __name: "login",
    setup(__props, { expose: __expose }) {
      __expose();
      const email = vue.ref("");
      const password = vue.ref("");
      const showPwd = vue.ref(false);
      const goHome = () => {
        uni.switchTab({
          url: "/pages/index/index"
        });
      };
      const goBack = () => {
        const pages = getCurrentPages();
        if (pages.length > 1) {
          uni.navigateBack();
        } else {
          goHome();
        }
      };
      const login = () => {
        {
          loginSuccess();
          goHome();
        }
      };
      const __returned__ = { email, password, showPwd, goHome, goBack, login, ref: vue.ref, get useLoginPopup() {
        return useLoginPopup;
      }, get loginSuccess() {
        return loginSuccess;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createElementVNode("view", { class: "top" }, [
        vue.createElementVNode("image", {
          src: _imports_0,
          class: "back",
          onClick: $setup.goBack
        })
      ]),
      vue.createElementVNode("view", { class: "title" }, "嗨，欢迎回来"),
      vue.createElementVNode("view", { class: "input-box" }, [
        vue.withDirectives(vue.createElementVNode(
          "input",
          {
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.email = $event),
            placeholder: "手机号"
          },
          null,
          512
          /* NEED_PATCH */
        ), [
          [vue.vModelText, $setup.email]
        ])
      ]),
      vue.createElementVNode("view", { class: "input-box password" }, [
        vue.withDirectives(vue.createElementVNode("input", {
          password: !$setup.showPwd,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.password = $event),
          placeholder: "密码"
        }, null, 8, ["password"]), [
          [vue.vModelText, $setup.password]
        ]),
        vue.createElementVNode("image", {
          src: _imports_1,
          class: "eye",
          onClick: _cache[2] || (_cache[2] = ($event) => $setup.showPwd = !$setup.showPwd)
        })
      ]),
      vue.createElementVNode("view", { class: "row" }, [
        vue.createElementVNode("label", null, [
          vue.createElementVNode("checkbox"),
          vue.createTextVNode(" 记住密码 ")
        ]),
        vue.createElementVNode("text", { class: "link" }, "忘记密码 ?")
      ]),
      vue.createElementVNode("button", {
        class: "loginBtn",
        onClick: $setup.login
      }, "登录"),
      vue.createElementVNode("view", { class: "bottom" }, [
        vue.createTextVNode(" 还没有帐号? "),
        vue.createElementVNode("text", { class: "link" }, "请注册")
      ]),
      vue.createElementVNode("view", { class: "other" }, "其他登录方式"),
      vue.createElementVNode("view", { class: "icons" }, [
        vue.createElementVNode("image", { src: _imports_2 })
      ])
    ]);
  }
  const PagesLoginLogin = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__file", "D:/projects/uniapp/card-market-app/pages/login/login.vue"]]);
  __definePage("pages/index/index", PagesIndexIndex);
  __definePage("pages/login/login", PagesLoginLogin);
  const _sfc_main = {
    onLaunch: function() {
      formatAppLog("log", "at App.vue:5", "App Launch");
    },
    onShow: function() {
      formatAppLog("log", "at App.vue:8", "App Show");
    },
    onHide: function() {
      formatAppLog("log", "at App.vue:11", "App Hide");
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
