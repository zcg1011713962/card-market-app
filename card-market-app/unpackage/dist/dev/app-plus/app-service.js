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
  const _sfc_main$5 = {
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
  function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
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
  const LoginPopup = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$4], ["__scopeId", "data-v-c54df569"], ["__file", "D:/projects/uniapp/card-market-app/pages/components/LoginPopup.vue"]]);
  const STORAGE_KEY = "userInfo";
  const defaultUserInfo = {
    nickname: "点击登录",
    avatar: "/static/user/user-default.png",
    gold: 0,
    level: 1,
    token: ""
  };
  const userInfo = vue.ref(loadUser());
  function loadUser() {
    const cache = uni.getStorageSync(STORAGE_KEY);
    return cache ? { ...defaultUserInfo, ...cache } : { ...defaultUserInfo };
  }
  const isLogin = vue.computed(() => !!userInfo.value.token);
  function useUserStatus() {
    const loginSuccess = (user) => {
      userInfo.value = {
        ...defaultUserInfo,
        ...user
      };
      uni.setStorageSync(STORAGE_KEY, userInfo.value);
    };
    const logout = () => {
      userInfo.value = { ...defaultUserInfo };
      uni.removeStorageSync(STORAGE_KEY);
    };
    return {
      userInfo,
      isLogin,
      loginSuccess,
      logout
    };
  }
  const _sfc_main$4 = {
    __name: "index",
    setup(__props, { expose: __expose }) {
      __expose();
      const { isLogin: isLogin2, userInfo: userInfo2, logout } = useUserStatus();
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
        formatAppLog("log", "at pages/index/index.vue:131", "登录状态", isLogin2.value);
        const { show, hide } = useLoginPopup();
        if (!isLogin2.value) {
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
      const __returned__ = { isLogin: isLogin2, userInfo: userInfo2, logout, statusBarHeight, tabs, currentTab, tags, activeTag, functions, feeds, switchTab, switchTag, ref: vue.ref, get onLoad() {
        return onLoad;
      }, get onShow() {
        return onShow;
      }, LoginPopup, get useLoginPopup() {
        return useLoginPopup;
      }, get useUserStatus() {
        return useUserStatus;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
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
  const PagesIndexIndex = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__scopeId", "data-v-1cf27b2a"], ["__file", "D:/projects/uniapp/card-market-app/pages/index/index.vue"]]);
  const _imports_0$2 = "/static/msg/system.png";
  const _sfc_main$3 = {
    __name: "friend",
    setup(__props, { expose: __expose }) {
      __expose();
      const { isLogin: isLogin2 } = useUserStatus();
      const isRefreshing = vue.ref(false);
      const statusBarHeight = vue.ref(0);
      const keyword = vue.ref("");
      const systemUnread = vue.ref(2);
      const chatList = vue.ref([]);
      const tabs = ["好友", "群组"];
      const currentTab = vue.ref(0);
      const showMenu = vue.ref(false);
      onLoad(() => {
        statusBarHeight.value = uni.getSystemInfoSync().statusBarHeight;
        getChatList();
      });
      const switchTab = (index) => {
        currentTab.value = index;
      };
      const getChatList = () => {
        const list = [
          {
            userId: 1001,
            nickname: "小美",
            avatar: "https://dummyimage.com/100x100",
            lastMessage: "刚赢了1000金币！",
            lastTime: Date.now() - 6e4,
            unreadCount: 3,
            online: true
          },
          {
            userId: 1002,
            nickname: "阿强",
            avatar: "https://dummyimage.com/100x100",
            lastMessage: "来一局？",
            lastTime: Date.now() - 36e5,
            unreadCount: 0,
            online: false
          },
          {
            userId: 1002,
            nickname: "小王",
            avatar: "https://dummyimage.com/100x100",
            lastMessage: "来一局？",
            lastTime: Date.now() - 36e5,
            unreadCount: 0,
            online: false
          }
        ];
        chatList.value = list.sort((a, b) => b.lastTime - a.lastTime);
      };
      const onRefresh = () => {
        if (isRefreshing.value)
          return;
        isRefreshing.value = true;
        setTimeout(() => {
          getChatList();
          isRefreshing.value = false;
        }, 800);
      };
      const goChat = (item) => {
        uni.navigateTo({
          url: `/pages/chat/chat?userId=${item.userId}`
        });
      };
      const goSystem = () => {
        uni.navigateTo({
          url: "/pages/system/index"
        });
      };
      const formatTime = (time) => {
        const diff = Date.now() - time;
        if (diff < 6e4)
          return "刚刚";
        if (diff < 36e5)
          return Math.floor(diff / 6e4) + "分钟前";
        if (diff < 864e5)
          return Math.floor(diff / 36e5) + "小时前";
        const d = new Date(time);
        return `${d.getMonth() + 1}-${d.getDate()}`;
      };
      const filteredList = vue.computed(() => {
        if (!keyword.value)
          return chatList.value;
        return chatList.value.filter(
          (item) => item.nickname.includes(keyword.value)
        );
      });
      const toggleMenu = () => {
        showMenu.value = !showMenu.value;
      };
      const scanCode = () => {
        showMenu.value = false;
        uni.scanCode({
          success: (res) => {
            formatAppLog("log", "at pages/friend/friend.vue:225", "扫码结果", res);
          }
        });
      };
      const addFriend = () => {
        showMenu.value = false;
        uni.navigateTo({ url: "/pages/friend/add" });
      };
      const createGroup = () => {
        showMenu.value = false;
        uni.navigateTo({ url: "/pages/group/create" });
      };
      const __returned__ = { isLogin: isLogin2, isRefreshing, statusBarHeight, keyword, systemUnread, chatList, tabs, currentTab, showMenu, switchTab, getChatList, onRefresh, goChat, goSystem, formatTime, filteredList, toggleMenu, scanCode, addFriend, createGroup, ref: vue.ref, computed: vue.computed, get onLoad() {
        return onLoad;
      }, get useUserStatus() {
        return useUserStatus;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_LoginPopup = vue.resolveComponent("LoginPopup");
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
              vue.createElementVNode("view", { class: "tabs" }, [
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
              ]),
              vue.createElementVNode("view", {
                class: "plus-btn",
                onClick: $setup.toggleMenu
              }, " ＋ ")
            ],
            4
            /* STYLE */
          ),
          vue.createElementVNode("view", { class: "search-box" }, [
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.keyword = $event),
                class: "search-input",
                placeholder: "同音字 / 拼音 / 首字母 / 编号"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $setup.keyword]
            ])
          ]),
          vue.createElementVNode("view", {
            class: "system-msg",
            onClick: $setup.goSystem
          }, [
            vue.createElementVNode("view", { class: "left" }, [
              vue.createElementVNode("image", {
                src: _imports_0$2,
                class: "avatar"
              }),
              vue.createElementVNode("text", { class: "name" }, "系统通知")
            ]),
            vue.createElementVNode("view", { class: "right" }, [
              $setup.systemUnread > 0 ? (vue.openBlock(), vue.createElementBlock(
                "view",
                {
                  key: 0,
                  class: "badge"
                },
                vue.toDisplayString($setup.systemUnread),
                1
                /* TEXT */
              )) : vue.createCommentVNode("v-if", true)
            ])
          ]),
          vue.createElementVNode("scroll-view", {
            "scroll-y": "",
            class: "list",
            "refresher-enabled": "",
            "refresher-triggered": $setup.isRefreshing,
            onRefresherrefresh: $setup.onRefresh
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.filteredList, (item) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  key: item.userId,
                  class: "item",
                  onClick: ($event) => $setup.goChat(item)
                }, [
                  vue.createElementVNode("view", { class: "avatar-box" }, [
                    vue.createElementVNode("image", {
                      src: item.avatar,
                      class: "avatar"
                    }, null, 8, ["src"]),
                    item.online ? (vue.openBlock(), vue.createElementBlock("view", {
                      key: 0,
                      class: "online"
                    })) : vue.createCommentVNode("v-if", true)
                  ]),
                  vue.createElementVNode("view", { class: "content" }, [
                    vue.createElementVNode("view", { class: "top" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "name" },
                        vue.toDisplayString(item.nickname),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "time" },
                        vue.toDisplayString($setup.formatTime(item.lastTime)),
                        1
                        /* TEXT */
                      )
                    ]),
                    vue.createElementVNode("view", { class: "bottom" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "msg" },
                        vue.toDisplayString(item.lastMessage),
                        1
                        /* TEXT */
                      ),
                      item.unreadCount > 0 ? (vue.openBlock(), vue.createElementBlock(
                        "view",
                        {
                          key: 0,
                          class: "badge"
                        },
                        vue.toDisplayString(item.unreadCount > 99 ? "99+" : item.unreadCount),
                        1
                        /* TEXT */
                      )) : vue.createCommentVNode("v-if", true)
                    ])
                  ])
                ], 8, ["onClick"]);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            $setup.filteredList.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "empty"
            }, " 暂无消息 ")) : vue.createCommentVNode("v-if", true)
          ], 40, ["refresher-triggered"]),
          $setup.showMenu ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "menu-mask",
            onClick: _cache[2] || (_cache[2] = ($event) => $setup.showMenu = false)
          }, [
            vue.createElementVNode("view", {
              class: "menu",
              onClick: _cache[1] || (_cache[1] = vue.withModifiers(() => {
              }, ["stop"]))
            }, [
              vue.createElementVNode("view", {
                class: "menu-item",
                onClick: $setup.scanCode
              }, "📷 扫一扫"),
              vue.createElementVNode("view", {
                class: "menu-item",
                onClick: $setup.addFriend
              }, "➕ 加好友"),
              vue.createElementVNode("view", {
                class: "menu-item",
                onClick: $setup.createGroup
              }, "👥 创建群组")
            ])
          ])) : vue.createCommentVNode("v-if", true)
        ]),
        vue.createVNode(_component_LoginPopup)
      ],
      64
      /* STABLE_FRAGMENT */
    );
  }
  const PagesFriendFriend = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__scopeId", "data-v-b7e6a9a8"], ["__file", "D:/projects/uniapp/card-market-app/pages/friend/friend.vue"]]);
  const _imports_0$1 = "/static/login/icon-back.png";
  const _imports_1$1 = "/static/login/icon-eye.png";
  const _imports_2$1 = "/static/login/icon-wx.png";
  const _sfc_main$2 = {
    __name: "login",
    setup(__props, { expose: __expose }) {
      __expose();
      const { loginSuccess } = useUserStatus();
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
          loginSuccess({
            nickname: "小飞棍",
            avatar: "/static/user/head3.png",
            gold: 9999,
            level: 5,
            token: "tttttttttttttttt"
          });
          goHome();
        }
      };
      const __returned__ = { loginSuccess, email, password, showPwd, goHome, goBack, login, ref: vue.ref, get useLoginPopup() {
        return useLoginPopup;
      }, get useUserStatus() {
        return useUserStatus;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "container" }, [
      vue.createElementVNode("view", { class: "top" }, [
        vue.createElementVNode("image", {
          src: _imports_0$1,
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
          src: _imports_1$1,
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
        vue.createElementVNode("image", { src: _imports_2$1 })
      ])
    ]);
  }
  const PagesLoginLogin = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__file", "D:/projects/uniapp/card-market-app/pages/login/login.vue"]]);
  const _imports_0 = "/static/user/gold.png";
  const _imports_1 = "/static/user/v1.png";
  const _imports_2 = "/static/icons/card.png";
  const _imports_3 = "/static/icons/fav.png";
  const _imports_4 = "/static/icons/msg.png";
  const _imports_5 = "/static/icons/order.png";
  const _sfc_main$1 = {
    __name: "profile",
    setup(__props, { expose: __expose }) {
      __expose();
      const { isLogin: isLogin2, userInfo: userInfo2, logout } = useUserStatus();
      const { show, hide } = useLoginPopup();
      onLoad(() => {
      });
      onShow(() => {
        formatAppLog("log", "at pages/profile/profile.vue:108", "登录状态", isLogin2.value);
        hide();
      });
      const handleLogin = () => {
        if (!isLogin2.value) {
          show();
        }
      };
      const checkLogin = () => {
        if (!isLogin2.value) {
          show();
          return;
        }
      };
      const __returned__ = { isLogin: isLogin2, userInfo: userInfo2, logout, show, hide, handleLogin, checkLogin, LoginPopup, get useUserStatus() {
        return useUserStatus;
      }, get useLoginPopup() {
        return useLoginPopup;
      }, get onLoad() {
        return onLoad;
      }, get onShow() {
        return onShow;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createElementVNode("view", { class: "page" }, [
          vue.createElementVNode("view", { class: "header" }, [
            vue.createElementVNode("view", {
              class: "user-box",
              onClick: $setup.handleLogin
            }, [
              vue.createElementVNode("image", {
                class: "avatar",
                src: $setup.userInfo.avatar
              }, null, 8, ["src"]),
              vue.createElementVNode("view", { class: "info" }, [
                vue.createElementVNode("view", { class: "name-row" }, [
                  vue.createElementVNode(
                    "text",
                    { class: "name" },
                    vue.toDisplayString($setup.isLogin ? $setup.userInfo.nickname : "点击登录"),
                    1
                    /* TEXT */
                  ),
                  $setup.isLogin ? (vue.openBlock(), vue.createElementBlock(
                    "text",
                    {
                      key: 0,
                      class: "lv-badge"
                    },
                    " Lv." + vue.toDisplayString($setup.userInfo.level),
                    1
                    /* TEXT */
                  )) : vue.createCommentVNode("v-if", true)
                ])
              ])
            ])
          ]),
          vue.createElementVNode("view", { class: "card" }, [
            vue.createElementVNode("view", { class: "item" }, [
              vue.createElementVNode("image", {
                class: "icon",
                src: _imports_0
              }),
              vue.createElementVNode("view", { class: "info" }, [
                vue.createElementVNode("text", { class: "label" }, "金币"),
                vue.createElementVNode(
                  "text",
                  { class: "value" },
                  vue.toDisplayString($setup.isLogin ? $setup.userInfo.gold : "--"),
                  1
                  /* TEXT */
                )
              ])
            ]),
            vue.createElementVNode("view", { class: "divider" }),
            vue.createElementVNode("view", { class: "item" }, [
              vue.createElementVNode("image", {
                class: "icon",
                src: _imports_1
              }),
              vue.createElementVNode("view", { class: "info" }, [
                vue.createElementVNode("text", { class: "label" }, "等级"),
                vue.createElementVNode(
                  "text",
                  { class: "value" },
                  vue.toDisplayString($setup.isLogin ? $setup.userInfo.level : "--"),
                  1
                  /* TEXT */
                )
              ])
            ])
          ]),
          vue.createElementVNode("view", { class: "grid" }, [
            vue.createElementVNode("view", {
              class: "grid-item",
              onClick: $setup.checkLogin
            }, [
              vue.createElementVNode("image", {
                src: _imports_2,
                class: "grid-icon"
              }),
              vue.createElementVNode("text", null, "播放")
            ]),
            vue.createElementVNode("view", {
              class: "grid-item",
              onClick: $setup.checkLogin
            }, [
              vue.createElementVNode("image", {
                src: _imports_3,
                class: "grid-icon"
              }),
              vue.createElementVNode("text", null, "战绩")
            ]),
            vue.createElementVNode("view", {
              class: "grid-item",
              onClick: $setup.checkLogin
            }, [
              vue.createElementVNode("image", {
                src: _imports_4,
                class: "grid-icon"
              }),
              vue.createElementVNode("text", null, "消息")
            ]),
            vue.createElementVNode("view", {
              class: "grid-item",
              onClick: $setup.checkLogin
            }, [
              vue.createElementVNode("image", {
                src: _imports_5,
                class: "grid-icon"
              }),
              vue.createElementVNode("text", null, "订单")
            ])
          ]),
          vue.createElementVNode("view", { class: "list" }, [
            vue.createElementVNode("view", {
              class: "list-item",
              onClick: $setup.checkLogin
            }, "设置"),
            vue.createElementVNode("view", {
              class: "list-item",
              onClick: $setup.checkLogin
            }, "联系客服"),
            $setup.isLogin ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "list-item",
              onClick: _cache[0] || (_cache[0] = (...args) => $setup.logout && $setup.logout(...args))
            }, "退出登录")) : vue.createCommentVNode("v-if", true)
          ])
        ]),
        vue.createVNode($setup["LoginPopup"])
      ],
      64
      /* STABLE_FRAGMENT */
    );
  }
  const PagesProfileProfile = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__file", "D:/projects/uniapp/card-market-app/pages/profile/profile.vue"]]);
  __definePage("pages/index/index", PagesIndexIndex);
  __definePage("pages/friend/friend", PagesFriendFriend);
  __definePage("pages/login/login", PagesLoginLogin);
  __definePage("pages/profile/profile", PagesProfileProfile);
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
