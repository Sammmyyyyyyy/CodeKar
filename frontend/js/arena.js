var qr = { exports: {} }, gu = {};
var Mh;
function dy() {
  if (Mh) return gu;
  Mh = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), m = /* @__PURE__ */ Symbol.for("react.fragment");
  function g(f, S, M) {
    var Y = null;
    if (M !== void 0 && (Y = "" + M), S.key !== void 0 && (Y = "" + S.key), "key" in S) {
      M = {};
      for (var H in S)
        H !== "key" && (M[H] = S[H]);
    } else M = S;
    return S = M.ref, {
      $$typeof: r,
      type: f,
      key: Y,
      ref: S !== void 0 ? S : null,
      props: M
    };
  }
  return gu.Fragment = m, gu.jsx = g, gu.jsxs = g, gu;
}
var Ah;
function my() {
  return Ah || (Ah = 1, qr.exports = dy()), qr.exports;
}
var i = my(), Gr = { exports: {} }, vt = {};
var zh;
function hy() {
  if (zh) return vt;
  zh = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), m = /* @__PURE__ */ Symbol.for("react.portal"), g = /* @__PURE__ */ Symbol.for("react.fragment"), f = /* @__PURE__ */ Symbol.for("react.strict_mode"), S = /* @__PURE__ */ Symbol.for("react.profiler"), M = /* @__PURE__ */ Symbol.for("react.consumer"), Y = /* @__PURE__ */ Symbol.for("react.context"), H = /* @__PURE__ */ Symbol.for("react.forward_ref"), D = /* @__PURE__ */ Symbol.for("react.suspense"), G = /* @__PURE__ */ Symbol.for("react.memo"), C = /* @__PURE__ */ Symbol.for("react.lazy"), d = /* @__PURE__ */ Symbol.for("react.activity"), T = /* @__PURE__ */ Symbol.for("react.view_transition"), w = Symbol.iterator;
  function B(h) {
    return h === null || typeof h != "object" ? null : (h = w && h[w] || h["@@iterator"], typeof h == "function" ? h : null);
  }
  var K = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, at = Object.assign, y = {};
  function P(h, _, $) {
    this.props = h, this.context = _, this.refs = y, this.updater = $ || K;
  }
  P.prototype.isReactComponent = {}, P.prototype.setState = function(h, _) {
    if (typeof h != "object" && typeof h != "function" && h != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, h, _, "setState");
  }, P.prototype.forceUpdate = function(h) {
    this.updater.enqueueForceUpdate(this, h, "forceUpdate");
  };
  function nt() {
  }
  nt.prototype = P.prototype;
  function tt(h, _, $) {
    this.props = h, this.context = _, this.refs = y, this.updater = $ || K;
  }
  var st = tt.prototype = new nt();
  st.constructor = tt, at(st, P.prototype), st.isPureReactComponent = !0;
  var zt = Array.isArray;
  function k() {
  }
  var q = { H: null, A: null, T: null, S: null }, rt = Object.prototype.hasOwnProperty;
  function X(h, _, $) {
    var lt = $.ref;
    return {
      $$typeof: r,
      type: h,
      key: _,
      ref: lt !== void 0 ? lt : null,
      props: $
    };
  }
  function L(h, _) {
    return X(h.type, _, h.props);
  }
  function Q(h) {
    return typeof h == "object" && h !== null && h.$$typeof === r;
  }
  function bt(h) {
    var _ = { "=": "=0", ":": "=2" };
    return "$" + h.replace(/[=:]/g, function($) {
      return _[$];
    });
  }
  var et = /\/+/g;
  function ft(h, _) {
    return typeof h == "object" && h !== null && h.key != null ? bt("" + h.key) : _.toString(36);
  }
  function A(h) {
    switch (h.status) {
      case "fulfilled":
        return h.value;
      case "rejected":
        throw h.reason;
      default:
        switch (typeof h.status == "string" ? h.then(k, k) : (h.status = "pending", h.then(
          function(_) {
            h.status === "pending" && (h.status = "fulfilled", h.value = _);
          },
          function(_) {
            h.status === "pending" && (h.status = "rejected", h.reason = _);
          }
        )), h.status) {
          case "fulfilled":
            return h.value;
          case "rejected":
            throw h.reason;
        }
    }
    throw h;
  }
  function U(h, _, $, lt, Tt) {
    var Ot = typeof h;
    (Ot === "undefined" || Ot === "boolean") && (h = null);
    var Nt = !1;
    if (h === null) Nt = !0;
    else
      switch (Ot) {
        case "bigint":
        case "string":
        case "number":
          Nt = !0;
          break;
        case "object":
          switch (h.$$typeof) {
            case r:
            case m:
              Nt = !0;
              break;
            case C:
              return Nt = h._init, U(
                Nt(h._payload),
                _,
                $,
                lt,
                Tt
              );
          }
      }
    if (Nt)
      return Tt = Tt(h), Nt = lt === "" ? "." + ft(h, 0) : lt, zt(Tt) ? ($ = "", Nt != null && ($ = Nt.replace(et, "$&/") + "/"), U(Tt, _, $, "", function(de) {
        return de;
      })) : Tt != null && (Q(Tt) && (Tt = L(
        Tt,
        $ + (Tt.key == null || h && h.key === Tt.key ? "" : ("" + Tt.key).replace(
          et,
          "$&/"
        ) + "/") + Nt
      )), _.push(Tt)), 1;
    Nt = 0;
    var W = lt === "" ? "." : lt + ":";
    if (zt(h))
      for (var dt = 0; dt < h.length; dt++)
        lt = h[dt], Ot = W + ft(lt, dt), Nt += U(
          lt,
          _,
          $,
          Ot,
          Tt
        );
    else if (dt = B(h), typeof dt == "function")
      for (h = dt.call(h), dt = 0; !(lt = h.next()).done; )
        lt = lt.value, Ot = W + ft(lt, dt++), Nt += U(
          lt,
          _,
          $,
          Ot,
          Tt
        );
    else if (Ot === "object") {
      if (typeof h.then == "function")
        return U(
          A(h),
          _,
          $,
          lt,
          Tt
        );
      throw _ = String(h), Error(
        "Objects are not valid as a React child (found: " + (_ === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : _) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Nt;
  }
  function Z(h, _, $) {
    if (h == null) return h;
    var lt = [], Tt = 0;
    return U(h, lt, "", "", function(Ot) {
      return _.call($, Ot, Tt++);
    }), lt;
  }
  function ut(h) {
    if (h._status === -1) {
      var _ = h._result, $ = _();
      $.then(
        function(lt) {
          (h._status === 0 || h._status === -1) && (h._status = 1, h._result = lt, $.status === void 0 && ($.status = "fulfilled", $.value = lt));
        },
        function(lt) {
          (h._status === 0 || h._status === -1) && (h._status = 2, h._result = lt, $.status === void 0 && ($.status = "rejected", $.reason = lt));
        }
      ), h._status === -1 && (h._status = 0, h._result = $);
    }
    if (h._status === 1) return h._result.default;
    throw h._result;
  }
  var it = typeof reportError == "function" ? reportError : function(h) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var _ = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof h == "object" && h !== null && typeof h.message == "string" ? String(h.message) : String(h),
        error: h
      });
      if (!window.dispatchEvent(_)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", h);
      return;
    }
    console.error(h);
  };
  function gt(h) {
    var _ = q.T, $ = {};
    $.types = _ !== null ? _.types : null, q.T = $;
    try {
      var lt = h(), Tt = q.S;
      Tt !== null && Tt($, lt), typeof lt == "object" && lt !== null && typeof lt.then == "function" && lt.then(k, it);
    } catch (Ot) {
      it(Ot);
    } finally {
      _ !== null && $.types !== null && (_.types = $.types), q.T = _;
    }
  }
  function ot(h) {
    var _ = q.T;
    if (_ !== null) {
      var $ = _.types;
      $ === null ? _.types = [h] : $.indexOf(h) === -1 && $.push(h);
    } else gt(ot.bind(null, h));
  }
  var Et = {
    map: Z,
    forEach: function(h, _, $) {
      Z(
        h,
        function() {
          _.apply(this, arguments);
        },
        $
      );
    },
    count: function(h) {
      var _ = 0;
      return Z(h, function() {
        _++;
      }), _;
    },
    toArray: function(h) {
      return Z(h, function(_) {
        return _;
      }) || [];
    },
    only: function(h) {
      if (!Q(h))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return h;
    }
  };
  return vt.Activity = d, vt.Children = Et, vt.Component = P, vt.Fragment = g, vt.Profiler = S, vt.PureComponent = tt, vt.StrictMode = f, vt.Suspense = D, vt.ViewTransition = T, vt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = q, vt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(h) {
      return q.H.useMemoCache(h);
    }
  }, vt.addTransitionType = ot, vt.cache = function(h) {
    return function() {
      return h.apply(null, arguments);
    };
  }, vt.cacheSignal = function() {
    return null;
  }, vt.cloneElement = function(h, _, $) {
    if (h == null)
      throw Error(
        "The argument must be a React element, but you passed " + h + "."
      );
    var lt = at({}, h.props), Tt = h.key;
    if (_ != null)
      for (Ot in _.key !== void 0 && (Tt = "" + _.key), _)
        !rt.call(_, Ot) || Ot === "key" || Ot === "__self" || Ot === "__source" || Ot === "ref" && _.ref === void 0 || (lt[Ot] = _[Ot]);
    var Ot = arguments.length - 2;
    if (Ot === 1) lt.children = $;
    else if (1 < Ot) {
      for (var Nt = Array(Ot), W = 0; W < Ot; W++)
        Nt[W] = arguments[W + 2];
      lt.children = Nt;
    }
    return X(h.type, Tt, lt);
  }, vt.createContext = function(h) {
    return h = {
      $$typeof: Y,
      _currentValue: h,
      _currentValue2: h,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, h.Provider = h, h.Consumer = {
      $$typeof: M,
      _context: h
    }, h;
  }, vt.createElement = function(h, _, $) {
    var lt, Tt = {}, Ot = null;
    if (_ != null)
      for (lt in _.key !== void 0 && (Ot = "" + _.key), _)
        rt.call(_, lt) && lt !== "key" && lt !== "__self" && lt !== "__source" && (Tt[lt] = _[lt]);
    var Nt = arguments.length - 2;
    if (Nt === 1) Tt.children = $;
    else if (1 < Nt) {
      for (var W = Array(Nt), dt = 0; dt < Nt; dt++)
        W[dt] = arguments[dt + 2];
      Tt.children = W;
    }
    if (h && h.defaultProps)
      for (lt in Nt = h.defaultProps, Nt)
        Tt[lt] === void 0 && (Tt[lt] = Nt[lt]);
    return X(h, Ot, Tt);
  }, vt.createRef = function() {
    return { current: null };
  }, vt.forwardRef = function(h) {
    return { $$typeof: H, render: h };
  }, vt.isValidElement = Q, vt.lazy = function(h) {
    return {
      $$typeof: C,
      _payload: { _status: -1, _result: h },
      _init: ut
    };
  }, vt.memo = function(h, _) {
    return {
      $$typeof: G,
      type: h,
      compare: _ === void 0 ? null : _
    };
  }, vt.startTransition = gt, vt.unstable_useCacheRefresh = function() {
    return q.H.useCacheRefresh();
  }, vt.use = function(h) {
    return q.H.use(h);
  }, vt.useActionState = function(h, _, $) {
    return q.H.useActionState(h, _, $);
  }, vt.useCallback = function(h, _) {
    return q.H.useCallback(h, _);
  }, vt.useContext = function(h) {
    return q.H.useContext(h);
  }, vt.useDebugValue = function() {
  }, vt.useDeferredValue = function(h, _) {
    return q.H.useDeferredValue(h, _);
  }, vt.useEffect = function(h, _) {
    return q.H.useEffect(h, _);
  }, vt.useEffectEvent = function(h) {
    return q.H.useEffectEvent(h);
  }, vt.useId = function() {
    return q.H.useId();
  }, vt.useImperativeHandle = function(h, _, $) {
    return q.H.useImperativeHandle(h, _, $);
  }, vt.useInsertionEffect = function(h, _) {
    return q.H.useInsertionEffect(h, _);
  }, vt.useLayoutEffect = function(h, _) {
    return q.H.useLayoutEffect(h, _);
  }, vt.useMemo = function(h, _) {
    return q.H.useMemo(h, _);
  }, vt.useOptimistic = function(h, _) {
    return q.H.useOptimistic(h, _);
  }, vt.useReducer = function(h, _, $) {
    return q.H.useReducer(h, _, $);
  }, vt.useRef = function(h) {
    return q.H.useRef(h);
  }, vt.useState = function(h) {
    return q.H.useState(h);
  }, vt.useSyncExternalStore = function(h, _, $) {
    return q.H.useSyncExternalStore(
      h,
      _,
      $
    );
  }, vt.useTransition = function() {
    return q.H.useTransition();
  }, vt.version = "19.3.1", vt;
}
var Oh;
function Ir() {
  return Oh || (Oh = 1, Gr.exports = hy()), Gr.exports;
}
var R = Ir(), Xr = { exports: {} }, yu = {}, Qr = { exports: {} }, Vr = {};
var Ch;
function vy() {
  return Ch || (Ch = 1, (function(r) {
    function m(A, U) {
      var Z = A.length;
      A.push(U);
      t: for (; 0 < Z; ) {
        var ut = Z - 1 >>> 1, it = A[ut];
        if (0 < S(it, U))
          A[ut] = U, A[Z] = it, Z = ut;
        else break t;
      }
    }
    function g(A) {
      return A.length === 0 ? null : A[0];
    }
    function f(A) {
      if (A.length === 0) return null;
      var U = A[0], Z = A.pop();
      if (Z !== U) {
        A[0] = Z;
        t: for (var ut = 0, it = A.length, gt = it >>> 1; ut < gt; ) {
          var ot = 2 * (ut + 1) - 1, Et = A[ot], h = ot + 1, _ = A[h];
          if (0 > S(Et, Z))
            h < it && 0 > S(_, Et) ? (A[ut] = _, A[h] = Z, ut = h) : (A[ut] = Et, A[ot] = Z, ut = ot);
          else if (h < it && 0 > S(_, Z))
            A[ut] = _, A[h] = Z, ut = h;
          else break t;
        }
      }
      return U;
    }
    function S(A, U) {
      var Z = A.sortIndex - U.sortIndex;
      return Z !== 0 ? Z : A.id - U.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var M = performance;
      r.unstable_now = function() {
        return M.now();
      };
    } else {
      var Y = Date, H = Y.now();
      r.unstable_now = function() {
        return Y.now() - H;
      };
    }
    var D = [], G = [], C = 1, d = null, T = 3, w = !1, B = !1, K = !1, at = !1, y = typeof setTimeout == "function" ? setTimeout : null, P = typeof clearTimeout == "function" ? clearTimeout : null, nt = typeof setImmediate < "u" ? setImmediate : null;
    function tt(A) {
      for (var U = g(G); U !== null; ) {
        if (U.callback === null) f(G);
        else if (U.startTime <= A)
          f(G), U.sortIndex = U.expirationTime, m(D, U);
        else break;
        U = g(G);
      }
    }
    function st(A) {
      if (K = !1, tt(A), !B)
        if (g(D) !== null)
          B = !0, zt || (zt = !0, Q());
        else {
          var U = g(G);
          U !== null && ft(st, U.startTime - A);
        }
    }
    var zt = !1, k = -1, q = 5, rt = -1;
    function X() {
      return at ? !0 : !(r.unstable_now() - rt < q);
    }
    function L() {
      if (at = !1, zt) {
        var A = r.unstable_now();
        rt = A;
        var U = !0;
        try {
          t: {
            B = !1, K && (K = !1, P(k), k = -1), w = !0;
            var Z = T;
            try {
              e: {
                for (tt(A), d = g(D); d !== null && !(d.expirationTime > A && X()); ) {
                  var ut = d.callback;
                  if (typeof ut == "function") {
                    d.callback = null, T = d.priorityLevel;
                    var it = ut(
                      d.expirationTime <= A
                    );
                    if (A = r.unstable_now(), typeof it == "function") {
                      d.callback = it, tt(A), U = !0;
                      break e;
                    }
                    d === g(D) && f(D), tt(A);
                  } else f(D);
                  d = g(D);
                }
                if (d !== null) U = !0;
                else {
                  var gt = g(G);
                  gt !== null && ft(
                    st,
                    gt.startTime - A
                  ), U = !1;
                }
              }
              break t;
            } finally {
              d = null, T = Z, w = !1;
            }
            U = void 0;
          }
        } finally {
          U ? Q() : zt = !1;
        }
      }
    }
    var Q;
    if (typeof nt == "function")
      Q = function() {
        nt(L);
      };
    else if (typeof MessageChannel < "u") {
      var bt = new MessageChannel(), et = bt.port2;
      bt.port1.onmessage = L, Q = function() {
        et.postMessage(null);
      };
    } else
      Q = function() {
        y(L, 0);
      };
    function ft(A, U) {
      k = y(function() {
        A(r.unstable_now());
      }, U);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, r.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : q = 0 < A ? Math.floor(1e3 / A) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return T;
    }, r.unstable_next = function(A) {
      switch (T) {
        case 1:
        case 2:
        case 3:
          var U = 3;
          break;
        default:
          U = T;
      }
      var Z = T;
      T = U;
      try {
        return A();
      } finally {
        T = Z;
      }
    }, r.unstable_requestPaint = function() {
      at = !0;
    }, r.unstable_runWithPriority = function(A, U) {
      switch (A) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          A = 3;
      }
      var Z = T;
      T = A;
      try {
        return U();
      } finally {
        T = Z;
      }
    }, r.unstable_scheduleCallback = function(A, U, Z) {
      var ut = r.unstable_now();
      switch (typeof Z == "object" && Z !== null ? (Z = Z.delay, Z = typeof Z == "number" && 0 < Z ? ut + Z : ut) : Z = ut, A) {
        case 1:
          var it = -1;
          break;
        case 2:
          it = 250;
          break;
        case 5:
          it = 1073741823;
          break;
        case 4:
          it = 1e4;
          break;
        default:
          it = 5e3;
      }
      return it = Z + it, A = {
        id: C++,
        callback: U,
        priorityLevel: A,
        startTime: Z,
        expirationTime: it,
        sortIndex: -1
      }, Z > ut ? (A.sortIndex = Z, m(G, A), g(D) === null && A === g(G) && (K ? (P(k), k = -1) : K = !0, ft(st, Z - ut))) : (A.sortIndex = it, m(D, A), B || w || (B = !0, zt || (zt = !0, Q()))), A;
    }, r.unstable_shouldYield = X, r.unstable_wrapCallback = function(A) {
      var U = T;
      return function() {
        var Z = T;
        T = U;
        try {
          return A.apply(this, arguments);
        } finally {
          T = Z;
        }
      };
    };
  })(Vr)), Vr;
}
var _h;
function gy() {
  return _h || (_h = 1, Qr.exports = vy()), Qr.exports;
}
var Zr = { exports: {} }, oe = {};
var Dh;
function yy() {
  if (Dh) return oe;
  Dh = 1;
  var r = Ir();
  function m(C) {
    var d = "https://react.dev/errors/" + C;
    if (1 < arguments.length) {
      d += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var T = 2; T < arguments.length; T++)
        d += "&args[]=" + encodeURIComponent(arguments[T]);
    }
    return "Minified React error #" + C + "; visit " + d + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function g() {
  }
  var f = {
    d: {
      f: g,
      r: function() {
        throw Error(m(522));
      },
      D: g,
      C: g,
      L: g,
      m: g,
      X: g,
      S: g,
      M: g
    },
    p: 0,
    findDOMNode: null
  }, S = /* @__PURE__ */ Symbol.for("react.portal"), M = /* @__PURE__ */ Symbol.for("react.recoverable"), Y = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function H(C, d, T) {
    var w = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: S,
      key: w == null ? null : w === Y ? Y : "" + w,
      children: C,
      containerInfo: d,
      implementation: T
    };
  }
  var D = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function G(C, d) {
    if (C === "font") return "";
    if (typeof d == "string")
      return d === "use-credentials" ? d : "";
  }
  return oe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, oe.browser = function(C) {
    return { $$typeof: M, _reason: C };
  }, oe.createPortal = function(C, d) {
    var T = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!d || d.nodeType !== 1 && d.nodeType !== 9 && d.nodeType !== 11)
      throw Error(m(299));
    return H(C, d, null, T);
  }, oe.flushSync = function(C) {
    var d = D.T, T = f.p;
    try {
      if (D.T = null, f.p = 2, C) return C();
    } finally {
      D.T = d, f.p = T, f.d.f();
    }
  }, oe.preconnect = function(C, d) {
    typeof C == "string" && (d ? (d = d.crossOrigin, d = typeof d == "string" ? d === "use-credentials" ? d : "" : void 0) : d = null, f.d.C(C, d));
  }, oe.prefetchDNS = function(C) {
    typeof C == "string" && f.d.D(C);
  }, oe.preinit = function(C, d) {
    if (typeof C == "string" && d && typeof d.as == "string") {
      var T = d.as, w = G(T, d.crossOrigin), B = typeof d.integrity == "string" ? d.integrity : void 0, K = typeof d.fetchPriority == "string" ? d.fetchPriority : void 0;
      T === "style" ? f.d.S(
        C,
        typeof d.precedence == "string" ? d.precedence : void 0,
        {
          crossOrigin: w,
          integrity: B,
          fetchPriority: K
        }
      ) : T === "script" && f.d.X(C, {
        crossOrigin: w,
        integrity: B,
        fetchPriority: K,
        nonce: typeof d.nonce == "string" ? d.nonce : void 0
      });
    }
  }, oe.preinitModule = function(C, d) {
    if (typeof C == "string")
      if (typeof d == "object" && d !== null) {
        if (d.as == null || d.as === "script") {
          var T = G(
            d.as,
            d.crossOrigin
          );
          f.d.M(C, {
            crossOrigin: T,
            integrity: typeof d.integrity == "string" ? d.integrity : void 0,
            nonce: typeof d.nonce == "string" ? d.nonce : void 0,
            fetchPriority: typeof d.fetchPriority == "string" ? d.fetchPriority : void 0
          });
        }
      } else d == null && f.d.M(C);
  }, oe.preload = function(C, d) {
    if (typeof C == "string" && typeof d == "object" && d !== null && typeof d.as == "string") {
      var T = d.as, w = G(T, d.crossOrigin);
      f.d.L(C, T, {
        crossOrigin: w,
        integrity: typeof d.integrity == "string" ? d.integrity : void 0,
        nonce: typeof d.nonce == "string" ? d.nonce : void 0,
        type: typeof d.type == "string" ? d.type : void 0,
        fetchPriority: typeof d.fetchPriority == "string" ? d.fetchPriority : void 0,
        referrerPolicy: typeof d.referrerPolicy == "string" ? d.referrerPolicy : void 0,
        imageSrcSet: typeof d.imageSrcSet == "string" ? d.imageSrcSet : void 0,
        imageSizes: typeof d.imageSizes == "string" ? d.imageSizes : void 0,
        media: typeof d.media == "string" ? d.media : void 0
      });
    }
  }, oe.preloadModule = function(C, d) {
    if (typeof C == "string")
      if (d) {
        var T = G(d.as, d.crossOrigin);
        f.d.m(C, {
          as: typeof d.as == "string" && d.as !== "script" ? d.as : void 0,
          crossOrigin: T,
          integrity: typeof d.integrity == "string" ? d.integrity : void 0,
          nonce: typeof d.nonce == "string" ? d.nonce : void 0,
          fetchPriority: typeof d.fetchPriority == "string" ? d.fetchPriority : void 0
        });
      } else f.d.m(C);
  }, oe.requestFormReset = function(C) {
    f.d.r(C);
  }, oe.unstable_batchedUpdates = function(C, d) {
    return C(d);
  }, oe.useFormState = function(C, d, T) {
    return D.H.useFormState(C, d, T);
  }, oe.useFormStatus = function() {
    return D.H.useHostTransitionStatus();
  }, oe.version = "19.3.1", oe;
}
var wh;
function $h() {
  if (wh) return Zr.exports;
  wh = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (m) {
        console.error(m);
      }
  }
  return r(), Zr.exports = yy(), Zr.exports;
}
var Rh;
function py() {
  if (Rh) return yu;
  Rh = 1;
  var r = gy(), m = Ir(), g = $h();
  function f(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function S(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function M(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function Y(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function H(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function D(t) {
    if (M(t) !== t)
      throw Error(f(188));
  }
  function G(t) {
    var e = t.alternate;
    if (!e) {
      if (e = M(t), e === null) throw Error(f(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ; ) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === l) return D(n), t;
          if (u === a) return D(n), e;
          u = u.sibling;
        }
        throw Error(f(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var c = !1, s = n.child; s; ) {
          if (s === l) {
            c = !0, l = n, a = u;
            break;
          }
          if (s === a) {
            c = !0, a = n, l = u;
            break;
          }
          s = s.sibling;
        }
        if (!c) {
          for (s = u.child; s; ) {
            if (s === l) {
              c = !0, l = u, a = n;
              break;
            }
            if (s === a) {
              c = !0, a = u, l = n;
              break;
            }
            s = s.sibling;
          }
          if (!c) throw Error(f(189));
        }
      }
      if (l.alternate !== a) throw Error(f(190));
    }
    if (l.tag !== 3) throw Error(f(188));
    return l.stateNode.current === l ? t : e;
  }
  function C(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = C(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function d(t, e, l, a, n, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && d(
        t.child,
        e,
        l,
        a,
        n,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function T(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function w(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function B(t) {
    var e = [null, null], l = T(t);
    return l === null || K(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function K(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && K(
        t,
        e,
        l.child,
        a
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function at(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(f(559));
    }
  }
  var y = null, P = null;
  function nt(t, e, l) {
    return t === l ? !0 : t === e ? (y = t, !0) : !1;
  }
  function tt(t, e, l) {
    return t === l ? (P = t, !1) : t === e ? (P !== null && (y = t), !0) : !1;
  }
  function st(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function zt(t, e, l) {
    for (var a = 0, n = t; n; n = l(n)) a++;
    n = 0;
    for (var u = e; u; u = l(u)) n++;
    for (; 0 < a - n; ) t = l(t), a--;
    for (; 0 < n - a; ) e = l(e), n--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var k = Object.assign, q = /* @__PURE__ */ Symbol.for("react.element"), rt = /* @__PURE__ */ Symbol.for("react.transitional.element"), X = /* @__PURE__ */ Symbol.for("react.portal"), L = /* @__PURE__ */ Symbol.for("react.fragment"), Q = /* @__PURE__ */ Symbol.for("react.strict_mode"), bt = /* @__PURE__ */ Symbol.for("react.profiler"), et = /* @__PURE__ */ Symbol.for("react.consumer"), ft = /* @__PURE__ */ Symbol.for("react.context"), A = /* @__PURE__ */ Symbol.for("react.forward_ref"), U = /* @__PURE__ */ Symbol.for("react.suspense"), Z = /* @__PURE__ */ Symbol.for("react.suspense_list"), ut = /* @__PURE__ */ Symbol.for("react.memo"), it = /* @__PURE__ */ Symbol.for("react.lazy"), gt = /* @__PURE__ */ Symbol.for("react.activity"), ot = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Et = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), h = /* @__PURE__ */ Symbol.for("react.view_transition"), _ = /* @__PURE__ */ Symbol.for("react.recoverable"), $ = Symbol.iterator;
  function lt(t) {
    return t === null || typeof t != "object" ? null : (t = $ && t[$] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Tt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Ot(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Tt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case L:
        return "Fragment";
      case bt:
        return "Profiler";
      case Q:
        return "StrictMode";
      case U:
        return "Suspense";
      case Z:
        return "SuspenseList";
      case gt:
        return "Activity";
      case h:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case X:
          return "Portal";
        case ft:
          return t.displayName || "Context";
        case et:
          return (t._context.displayName || "Context") + ".Consumer";
        case A:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case ut:
          return e = t.displayName || null, e !== null ? e : Ot(t.type) || "Memo";
        case it:
          e = t._payload, t = t._init;
          try {
            return Ot(t(e));
          } catch {
          }
      }
    return null;
  }
  var Nt = Array.isArray, W = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, dt = g.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, de = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ol = [], Je = -1;
  function he(t) {
    return { current: t };
  }
  function It(t) {
    0 > Je || (t.current = ol[Je], ol[Je] = null, Je--);
  }
  function Bt(t, e) {
    Je++, ol[Je] = t.current, t.current = e;
  }
  var He = he(null), F = he(null), ht = he(null), Yt = he(null);
  function Be(t, e) {
    switch (Bt(ht, e), Bt(F, t), Bt(He, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Um(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Um(e), t = Hm(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    It(He), Bt(He, t);
  }
  function Pt() {
    It(He), It(F), It(ht);
  }
  function Cl(t) {
    var e = t.memoizedState;
    e !== null && (pn._currentValue = e.memoizedState, Bt(Yt, t)), e = He.current;
    var l = Hm(e, t.type);
    e !== l && (Bt(F, t), Bt(He, l));
  }
  function ju(t) {
    F.current === t && (It(He), It(F)), Yt.current === t && (It(Yt), pn._currentValue = de);
  }
  var cc, tf;
  function _l(t) {
    if (cc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        cc = e && e[1] || "", tf = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + cc + t + tf;
  }
  var sc = !1;
  function rc(t, e) {
    if (!t || sc) return "";
    sc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var O = function() {
                throw Error();
              };
              if (Object.defineProperty(O.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(O, []);
                } catch (V) {
                  var p = V;
                }
                Reflect.construct(t, [], O);
              } else {
                try {
                  O.call();
                } catch (V) {
                  p = V;
                }
                O = !1;
                try {
                  var E = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), O = !0, new t();
                } finally {
                  O && (E !== void 0 ? Object.defineProperty(t.prototype, "props", E) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (V) {
                p = V;
              }
              (O = t()) && typeof O.catch == "function" && O.catch(function() {
              });
            }
          } catch (V) {
            if (V && p && typeof V.stack == "string")
              return [V.stack, p.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), c = u[0], s = u[1];
      if (c && s) {
        var o = c.split(`
`), x = s.split(`
`);
        for (n = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < x.length && !x[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === o.length || n === x.length)
          for (a = o.length - 1, n = x.length - 1; 1 <= a && 0 <= n && o[a] !== x[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (o[a] !== x[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || o[a] !== x[n]) {
                  var N = `
` + o[a].replace(" at new ", " at ");
                  return t.displayName && N.includes("<anonymous>") && (N = N.replace("<anonymous>", t.displayName)), N;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      sc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? _l(l) : "";
  }
  function g0(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return _l(t.type);
      case 16:
        return _l("Lazy");
      case 13:
        return t.child !== e && e !== null ? _l("Suspense Fallback") : _l("Suspense");
      case 19:
        return _l("SuspenseList");
      case 0:
      case 15:
        return rc(t.type, !1);
      case 11:
        return rc(t.type.render, !1);
      case 1:
        return rc(t.type, !0);
      case 31:
        return _l("Activity");
      case 30:
        return _l("ViewTransition");
      default:
        return "";
    }
  }
  function ef(t) {
    try {
      var e = "", l = null;
      do
        e += g0(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var fc = Object.prototype.hasOwnProperty, oc = r.unstable_scheduleCallback, dc = r.unstable_cancelCallback, y0 = r.unstable_shouldYield, p0 = r.unstable_requestPaint, Ne = r.unstable_now, b0 = r.unstable_getCurrentPriorityLevel, lf = r.unstable_ImmediatePriority, af = r.unstable_UserBlockingPriority, Eu = r.unstable_NormalPriority, x0 = r.unstable_LowPriority, nf = r.unstable_IdlePriority, S0 = r.log, j0 = r.unstable_setDisableYieldValue, En = null, Me = null;
  function Dl(t) {
    if (typeof S0 == "function" && j0(t), Me && typeof Me.setStrictMode == "function")
      try {
        Me.setStrictMode(En, t);
      } catch {
      }
  }
  var Ae = Math.clz32 ? Math.clz32 : N0, E0 = Math.log, T0 = Math.LN2;
  function N0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (E0(t) / T0 | 0) | 0;
  }
  var Tu = 256, Nu = 262144, Mu = 4194304;
  function ia(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Au(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, c = t.pingedLanes;
    t = t.warmLanes;
    var s = a & 134217727;
    return s !== 0 ? (a = s & ~u, a !== 0 ? n = ia(a) : (c &= s, c !== 0 ? n = ia(c) : l || (l = s & ~t, l !== 0 && (n = ia(l))))) : (s = a & ~u, s !== 0 ? n = ia(s) : c !== 0 ? n = ia(c) : l || (l = a & ~t, l !== 0 && (n = ia(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function Tn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function uf(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - Ae(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function M0(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function cf() {
    var t = Mu;
    return Mu <<= 1, (Mu & 62914560) === 0 && (Mu = 4194304), t;
  }
  function mc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Nn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function A0(t, e, l, a, n, u) {
    var c = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var s = t.entanglements, o = t.expirationTimes, x = t.hiddenUpdates;
    for (l = c & ~l; 0 < l; ) {
      var N = 31 - Ae(l), O = 1 << N;
      s[N] = 0, o[N] = -1;
      var p = x[N];
      if (p !== null)
        for (x[N] = null, N = 0; N < p.length; N++) {
          var E = p[N];
          E !== null && (E.lane &= -536870913);
        }
      l &= ~O;
    }
    a !== 0 && sf(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(c & ~e));
  }
  function sf(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Ae(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function rf(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - Ae(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function ff(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : hc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function hc(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function vc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function of() {
    var t = dt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : bh(t.type));
  }
  function df(t, e) {
    var l = dt.p;
    try {
      return dt.p = t, e();
    } finally {
      dt.p = l;
    }
  }
  var dl = Math.random().toString(36).slice(2), ue = "__reactFiber$" + dl, be = "__reactProps$" + dl, _a = "__reactContainer$" + dl, mf = "__reactEvents$" + dl, z0 = "__reactListeners$" + dl, O0 = "__reactHandles$" + dl, hf = "__reactResources$" + dl, Mn = "__reactMarker$" + dl, zu = "__reactLoad$" + dl;
  function Ou(t) {
    delete t[ue], delete t[be], delete t[z0], delete t[O0];
  }
  function ca(t) {
    var e;
    if (e = t[ue]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[_a] || l[ue]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Pm(t); t !== null; ) {
            if (l = t[ue]) return l;
            t = Pm(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Da(t) {
    if (t = t[ue] || t[_a]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function An(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function wa(t) {
    var e = t[hf];
    return e || (e = t[hf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ee(t) {
    t[Mn] = !0;
  }
  function vf(t) {
    t[zu] = void 0;
  }
  var gf = /* @__PURE__ */ new Set(), yf = {};
  function sa(t, e) {
    Ra(t, e), Ra(t + "Capture", e);
  }
  function Ra(t, e) {
    for (yf[t] = e, t = 0; t < e.length; t++)
      gf.add(e[t]);
  }
  var C0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), pf = {}, bf = {};
  function _0(t) {
    return fc.call(bf, t) ? !0 : fc.call(pf, t) ? !1 : C0.test(t) ? bf[t] = !0 : (pf[t] = !0, !1);
  }
  var _t = !1;
  function xf() {
    var t = _t;
    return _t = !1, t;
  }
  function Cu(t, e, l) {
    if (_0(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function _u(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function ml(t, e, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, a);
    }
  }
  function ze(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Sf(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function D0(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(c) {
          l = "" + c, u.call(this, c);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(c) {
          l = "" + c;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function gc(t) {
    if (!t._valueTracker) {
      var e = Sf(t) ? "checked" : "value";
      t._valueTracker = D0(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function jf(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = Sf(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var w0 = /[\n"\\]/g;
  function Ye(t) {
    return t.replace(
      w0,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function yc(t, e, l, a, n, u, c, s) {
    t.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"), e != null ? c === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + ze(e)) : t.value !== "" + ze(e) && (t.value = "" + ze(e)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"), e != null ? c === "number" && t.value == e ? pc(t, ze(t.value)) : pc(t, ze(e)) : l != null ? pc(t, ze(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.name = "" + ze(s) : t.removeAttribute("name");
  }
  function Ef(t, e, l, a, n, u, c, s) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        gc(t);
        return;
      }
      l = l != null ? "" + ze(l) : "", e = e != null ? "" + ze(e) : l, s || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = s ? t.checked : !!a, t.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c), gc(t);
  }
  function pc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Ua(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + ze(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Tf(t, e, l) {
    if (e != null && (e = "" + ze(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + ze(l) : "";
  }
  function Nf(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(f(92));
        if (Nt(a)) {
          if (1 < a.length) throw Error(f(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = ze(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), gc(t);
  }
  function Ha(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var R0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Mf(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || R0.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Af(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(f(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", _t = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (Mf(t, n, a), _t = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && Mf(t, u, e[u]);
  }
  function bc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var U0 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), H0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Du(t) {
    return H0.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function tl() {
  }
  var xc = null;
  function Sc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ba = null, Ya = null;
  function zf(t) {
    var e = Da(t);
    if (e && (t = e.stateNode)) {
      var l = t[be] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (yc(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + Ye(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[be] || null;
                if (!n) throw Error(f(90));
                yc(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              a = l[e], a.form === t.form && jf(a);
          }
          break t;
        case "textarea":
          Tf(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ua(t, !!l.multiple, e, !1);
      }
    }
  }
  var jc = !1;
  function Of(t, e, l) {
    if (jc) return t(e, l);
    jc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (jc = !1, (Ba !== null || Ya !== null) && (Di(), Ba && (e = Ba, t = Ya, Ya = Ba = null, zf(e), t)))
        for (e = 0; e < t.length; e++) zf(t[e]);
    }
  }
  function zn(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[be] || null;
    if (a === null) return null;
    l = a[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        f(231, e, typeof l)
      );
    return l;
  }
  var hl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ec = !1;
  if (hl)
    try {
      var On = {};
      Object.defineProperty(On, "passive", {
        get: function() {
          Ec = !0;
        }
      }), window.addEventListener("test", On, On), window.removeEventListener("test", On, On);
    } catch {
      Ec = !1;
    }
  var wl = null, Tc = null, wu = null;
  function Cf() {
    if (wu) return wu;
    var t, e = Tc, l = e.length, a, n = "value" in wl ? wl.value : wl.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var c = l - t;
    for (a = 1; a <= c && e[l - a] === n[u - a]; a++) ;
    return wu = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Ru(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Uu() {
    return !0;
  }
  function _f() {
    return !1;
  }
  function ve(t) {
    function e(l, a, n, u, c) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = c, this.currentTarget = null;
      for (var s in t)
        t.hasOwnProperty(s) && (l = t[s], this[s] = l ? l(u) : u[s]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Uu : _f, this.isPropagationStopped = _f, this;
    }
    return k(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Uu);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Uu);
      },
      persist: function() {
      },
      isPersistent: Uu
    }), e;
  }
  var Rl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Hu = ve(Rl), Cn = k({}, Rl, { view: 0, detail: 0 }), B0 = ve(Cn), Nc, Mc, _n, Bu = k({}, Cn, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: zc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== _n && (_n && t.type === "mousemove" ? (Nc = t.screenX - _n.screenX, Mc = t.screenY - _n.screenY) : Mc = Nc = 0, _n = t), Nc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Mc;
    }
  }), Df = ve(Bu), Y0 = k({}, Bu, { dataTransfer: 0 }), L0 = ve(Y0), q0 = k({}, Cn, { relatedTarget: 0 }), Ac = ve(q0), G0 = k({}, Rl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), X0 = ve(G0), Q0 = k({}, Rl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), V0 = ve(Q0), Z0 = k({}, Rl, { data: 0 }), wf = ve(Z0), K0 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, J0 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, k0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function F0(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = k0[t]) ? !!e[t] : !1;
  }
  function zc() {
    return F0;
  }
  var W0 = k({}, Cn, {
    key: function(t) {
      if (t.key) {
        var e = K0[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Ru(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? J0[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: zc,
    charCode: function(t) {
      return t.type === "keypress" ? Ru(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Ru(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), $0 = ve(W0), I0 = k({}, Bu, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Rf = ve(I0), P0 = k({}, Rl, { submitter: 0 }), tv = ve(P0), ev = k({}, Cn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: zc
  }), lv = ve(ev), av = k({}, Rl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), nv = ve(av), uv = k({}, Bu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), iv = ve(uv), cv = k({}, Rl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), sv = ve(cv), rv = [9, 13, 27, 32], Oc = hl && "CompositionEvent" in window, Dn = null;
  hl && "documentMode" in document && (Dn = document.documentMode);
  var fv = hl && "TextEvent" in window && !Dn, Uf = hl && (!Oc || Dn && 8 < Dn && 11 >= Dn), Hf = " ", Bf = !1;
  function Yf(t, e) {
    switch (t) {
      case "keyup":
        return rv.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Lf(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var La = !1;
  function ov(t, e) {
    switch (t) {
      case "compositionend":
        return Lf(e);
      case "keypress":
        return e.which !== 32 ? null : (Bf = !0, Hf);
      case "textInput":
        return t = e.data, t === Hf && Bf ? null : t;
      default:
        return null;
    }
  }
  function dv(t, e) {
    if (La)
      return t === "compositionend" || !Oc && Yf(t, e) ? (t = Cf(), wu = Tc = wl = null, La = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Uf && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var mv = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function qf(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!mv[t.type] : e === "textarea";
  }
  function Gf(t, e, l, a) {
    Ba ? Ya ? Ya.push(a) : Ya = [a] : Ba = a, e = Yi(e, "onChange"), 0 < e.length && (l = new Hu(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var wn = null, Rn = null;
  function hv(t) {
    Om(t, 0);
  }
  function Yu(t) {
    var e = An(t);
    if (jf(e)) return t;
  }
  function Xf(t, e) {
    if (t === "change") return e;
  }
  var Qf = !1;
  if (hl) {
    var Cc;
    if (hl) {
      var _c = "oninput" in document;
      if (!_c) {
        var Vf = document.createElement("div");
        Vf.setAttribute("oninput", "return;"), _c = typeof Vf.oninput == "function";
      }
      Cc = _c;
    } else Cc = !1;
    Qf = Cc && (!document.documentMode || 9 < document.documentMode);
  }
  function Zf() {
    wn && (wn.detachEvent("onpropertychange", Kf), Rn = wn = null);
  }
  function Kf(t) {
    if (t.propertyName === "value" && Yu(Rn)) {
      var e = [];
      Gf(
        e,
        Rn,
        t,
        Sc(t)
      ), Of(hv, e);
    }
  }
  function vv(t, e, l) {
    t === "focusin" ? (Zf(), wn = e, Rn = l, wn.attachEvent("onpropertychange", Kf)) : t === "focusout" && Zf();
  }
  function gv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Yu(Rn);
  }
  function yv(t, e) {
    if (t === "click") return Yu(e);
  }
  function pv(t, e) {
    if (t === "input" || t === "change")
      return Yu(e);
  }
  function bv(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Oe = typeof Object.is == "function" ? Object.is : bv;
  function Un(t, e) {
    if (Oe(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!fc.call(e, n) || !Oe(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function Dc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Jf(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function kf(t, e) {
    var l = Jf(t);
    t = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = t + l.textContent.length, t <= e && a >= e)
          return { node: l, offset: e - t };
        t = a;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Jf(l);
    }
  }
  function Ff(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Ff(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Wf(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Dc(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Dc(t.document);
    }
    return e;
  }
  function wc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var xv = hl && "documentMode" in document && 11 >= document.documentMode, qa = null, Rc = null, Hn = null, Uc = !1;
  function $f(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Uc || qa == null || qa !== Dc(a) || (a = qa, "selectionStart" in a && wc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Hn && Un(Hn, a) || (Hn = a, a = Yi(Rc, "onSelect"), 0 < a.length && (e = new Hu(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = qa)));
  }
  function ra(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var Ga = {
    animationend: ra("Animation", "AnimationEnd"),
    animationiteration: ra("Animation", "AnimationIteration"),
    animationstart: ra("Animation", "AnimationStart"),
    transitionrun: ra("Transition", "TransitionRun"),
    transitionstart: ra("Transition", "TransitionStart"),
    transitioncancel: ra("Transition", "TransitionCancel"),
    transitionend: ra("Transition", "TransitionEnd")
  }, Hc = {}, If = {};
  hl && (If = document.createElement("div").style, "AnimationEvent" in window || (delete Ga.animationend.animation, delete Ga.animationiteration.animation, delete Ga.animationstart.animation), "TransitionEvent" in window || delete Ga.transitionend.transition);
  function fa(t) {
    if (Hc[t]) return Hc[t];
    if (!Ga[t]) return t;
    var e = Ga[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in If)
        return Hc[t] = e[l];
    return t;
  }
  var Pf = fa("animationend"), to = fa("animationiteration"), eo = fa("animationstart"), Sv = fa("transitionrun"), jv = fa("transitionstart"), Ev = fa("transitioncancel"), lo = fa("transitionend"), ao = /* @__PURE__ */ new Map(), Bc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Bc.push("scrollEnd");
  function ke(t, e) {
    ao.set(t, e), sa(e, [t]);
  }
  var Tv = 0;
  function vl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Ie.identifierPrefix;
    var l = Tv++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function no(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = sn;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = t[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          e = e == null ? n : e + (" " + n);
        }
      }
    return e ?? t.default;
  }
  function gl(t, e) {
    return t = no(t), e = no(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Lu = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Le = [], Xa = 0, Yc = 0;
  function qu() {
    for (var t = Xa, e = Yc = Xa = 0; e < t; ) {
      var l = Le[e];
      Le[e++] = null;
      var a = Le[e];
      Le[e++] = null;
      var n = Le[e];
      Le[e++] = null;
      var u = Le[e];
      if (Le[e++] = null, a !== null && n !== null) {
        var c = a.pending;
        c === null ? n.next = n : (n.next = c.next, c.next = n), a.pending = n;
      }
      u !== 0 && uo(l, n, u);
    }
  }
  function Gu(t, e, l, a) {
    Le[Xa++] = t, Le[Xa++] = e, Le[Xa++] = l, Le[Xa++] = a, Yc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Lc(t, e, l, a) {
    return Gu(t, e, l, a), Xu(t);
  }
  function oa(t, e) {
    return Gu(t, null, null, e), Xu(t);
  }
  function uo(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - Ae(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function Xu(t) {
    if (50 < nu)
      throw nu = 0, _i = null, Error(f(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Qa = {};
  function Nv(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xe(t, e, l, a) {
    return new Nv(t, e, l, a);
  }
  function qc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function yl(t, e) {
    var l = t.alternate;
    return l === null ? (l = xe(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function io(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Qu(t, e, l, a, n, u) {
    var c = 0;
    if (a = t, typeof a == "function") qc(a) && (c = 1);
    else if (typeof a == "string")
      c = Pg(
        t,
        l,
        He.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case gt:
          return t = xe(31, l, e, n), t.elementType = gt, t.lanes = u, t;
        case L:
          return da(l.children, n, u, e);
        case Q:
          c = 8, n |= 24;
          break;
        case bt:
          return t = xe(12, l, e, n | 2), t.elementType = bt, t.lanes = u, t;
        case U:
          return t = xe(13, l, e, n), t.elementType = U, t.lanes = u, t;
        case Z:
          return t = xe(19, l, e, n), t.elementType = Z, t.lanes = u, t;
        case ot:
        case h:
          return t = n | 32, t = xe(30, l, e, t), t.elementType = h, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case ft:
                c = 10;
                break t;
              case et:
                c = 9;
                break t;
              case A:
                c = 11;
                break t;
              case ut:
                c = 14;
                break t;
              case it:
                c = 16, a = null;
                break t;
            }
          c = 29, l = Error(
            f(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = xe(c, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function da(t, e, l, a) {
    return t = xe(7, t, a, e), t.lanes = l, t;
  }
  function Gc(t, e, l) {
    return t = xe(6, t, null, e), t.lanes = l, t;
  }
  function co(t) {
    var e = xe(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Xc(t, e, l) {
    return e = xe(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var so = /* @__PURE__ */ new WeakMap();
  function qe(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = so.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: ef(e)
      }, so.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: ef(e)
    };
  }
  var Va = [], Za = 0, Vu = null, Bn = 0, Ge = [], Xe = 0, Ul = null, el = 1, ll = "";
  function pl(t, e) {
    Va[Za++] = Bn, Va[Za++] = Vu, Vu = t, Bn = e;
  }
  function ro(t, e, l) {
    Ge[Xe++] = el, Ge[Xe++] = ll, Ge[Xe++] = Ul, Ul = t;
    var a = el;
    t = ll;
    var n = 32 - Ae(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - Ae(e) + n;
    if (30 < u) {
      var c = n - n % 5;
      u = (a & (1 << c) - 1).toString(32), a >>= c, n -= c, el = 1 << 32 - Ae(e) + n | l << n | a, ll = u + t;
    } else
      el = 1 << u | l << n | a, ll = t;
  }
  function Zu(t) {
    t.return !== null && (pl(t, 1), ro(t, 1, 0));
  }
  function Qc(t) {
    for (; t === Vu; )
      Vu = Va[--Za], Va[Za] = null, Bn = Va[--Za], Va[Za] = null;
    for (; t === Ul; )
      Ul = Ge[--Xe], Ge[Xe] = null, ll = Ge[--Xe], Ge[Xe] = null, el = Ge[--Xe], Ge[Xe] = null;
  }
  function fo(t, e) {
    Ge[Xe++] = el, Ge[Xe++] = ll, Ge[Xe++] = Ul, el = e.id, ll = e.overflow, Ul = t;
  }
  var le = null, Gt = null, xt = !1, Hl = null, Qe = !1, Vc = Error(f(519));
  function Bl(t) {
    var e = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Yn(qe(e, t)), Vc;
  }
  function oo(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[ue] = t, e[be] = a, l) {
      case "dialog":
        jt("cancel", e), jt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        jt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < iu.length; l++)
          jt(iu[l], e);
        break;
      case "source":
        jt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        jt("error", e), jt("load", e);
        break;
      case "details":
        jt("toggle", e);
        break;
      case "input":
        jt("invalid", e), Ef(
          e,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        jt("invalid", e);
        break;
      case "textarea":
        jt("invalid", e), Nf(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || wm(e.textContent, l) ? (a.popover != null && (jt("beforetoggle", e), jt("toggle", e)), a.onScroll != null && jt("scroll", e), a.onScrollEnd != null && jt("scrollend", e), a.onClick != null && (e.onclick = tl), e = !0) : e = !1, e || Bl(t, !0);
  }
  function Ku(t) {
    for (le = t.return; le; )
      switch (le.tag) {
        case 5:
        case 31:
        case 13:
          Qe = !1;
          return;
        case 27:
        case 3:
          Qe = !0;
          return;
        default:
          le = le.return;
      }
  }
  function Ka(t) {
    if (t !== le) return !1;
    if (!xt) return Ku(t), xt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || xr(t.type, t.memoizedProps)), l = !l), l && Gt && Bl(t), Ku(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Gt = Im(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Gt = Im(t);
    } else
      e === 27 ? (e = Gt, Pl(t.type) ? (t = Or, Or = null, Gt = t) : Gt = e) : Gt = le ? Ze(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ma() {
    Gt = le = null, xt = !1;
  }
  function Zc() {
    var t = Hl;
    return t !== null && (Ee === null ? Ee = t : Ee.push.apply(
      Ee,
      t
    ), Hl = null), t;
  }
  function Yn(t) {
    Hl === null ? Hl = [t] : Hl.push(t);
  }
  var Kc = he(null), ha = null, bl = null;
  function Yl(t, e, l) {
    Bt(Kc, e._currentValue), e._currentValue = l;
  }
  function xl(t) {
    t._currentValue = Kc.current, It(Kc);
  }
  function Ju(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Jc(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var c = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var s = u;
          u = n;
          for (var o = 0; o < e.length; o++)
            if (s.context === e[o]) {
              u.lanes |= l, s = u.alternate, s !== null && (s.lanes |= l), Ju(
                u.return,
                l,
                t
              ), a || (c = null);
              break t;
            }
          u = s.next;
        }
      } else if (n.tag === 18) {
        if (c = n.return, c === null) throw Error(f(341));
        c.lanes |= l, u = c.alternate, u !== null && (u.lanes |= l), Ju(c, l, t), c = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, c = n.alternate, c !== null && (c.lanes |= l), Ju(
          n.return,
          l,
          t
        ), c = n.child, c = c !== null ? c.sibling : null) : c = n.child;
      if (c !== null) c.return = n;
      else
        for (c = n; c !== null; ) {
          if (c === t) {
            c = null;
            break;
          }
          if (n = c.sibling, n !== null) {
            n.return = c.return, c = n;
            break;
          }
          c = c.return;
        }
      n = c;
    }
  }
  function va(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var c = n.alternate;
        if (c === null) throw Error(f(387));
        if (c = c.memoizedProps, c !== null) {
          var s = n.type;
          Oe(n.pendingProps.value, c.value) || (t !== null ? t.push(s) : t = [s]);
        }
      } else if (n === Yt.current) {
        if (c = n.alternate, c === null) throw Error(f(387));
        c.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(pn) : t = [pn]);
      }
      n = n.return;
    }
    return t !== null && Jc(
      e,
      t,
      l,
      a
    ), e.flags |= 262144, t !== null;
  }
  function ku(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Oe(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function ga(t) {
    ha = t, bl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function ie(t) {
    return mo(ha, t);
  }
  function Fu(t, e) {
    return ha === null && ga(t), mo(t, e);
  }
  function mo(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, bl === null) {
      if (t === null) throw Error(f(308));
      bl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else bl = bl.next = e;
    return l;
  }
  var Mv = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, Av = r.unstable_scheduleCallback, zv = r.unstable_NormalPriority, kt = {
    $$typeof: ft,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function kc() {
    return {
      controller: new Mv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ln(t) {
    t.refCount--, t.refCount === 0 && Av(zv, function() {
      t.controller.abort();
    });
  }
  function ho(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var qn = null;
  function Ov(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Gn = null, Fc = 0, ya = 0, Ja = null;
  function Cv(t, e) {
    if (Gn === null) {
      var l = Gn = [];
      Fc = 0, ya = or(), Ja = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Fc++, e.then(vo, vo), e;
  }
  function vo() {
    if (--Fc === 0 && (qn = null, Gn !== null)) {
      Ja !== null && (Ja.status = "fulfilled");
      var t = Gn;
      Gn = null, ya = 0, Ja = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function _v(t, e) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var n = 0; n < l.length; n++) (0, l[n])(e);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var go = W.S;
  W.S = function(t, e) {
    if (sm = Ne(), typeof e == "object" && e !== null && typeof e.then == "function" && Cv(t, e), qn !== null)
      for (var l = dn; l !== null; )
        ho(l, qn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = dn; a !== null; )
        ho(a, l), a = a.next;
      if (ya !== 0) {
        a = qn, a === null && (a = qn = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    go !== null && go(t, e);
  };
  var pa = he(null);
  function Wc() {
    var t = pa.current;
    return t !== null ? t : qt.pooledCache;
  }
  function Wu(t, e) {
    e === null ? Bt(pa, pa.current) : Bt(pa, e.pool);
  }
  function yo() {
    var t = Wc();
    return t === null ? null : { parent: kt._currentValue, pool: t };
  }
  var ka = Error(f(460)), $c = Error(f(474)), $u = Error(f(542)), Iu = { then: function() {
  } };
  function po(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function bo(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(tl, tl), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, So(t), t === void 0 && !("reason" in e) ? Error(f(600)) : t;
      default:
        if (typeof e.status == "string") e.then(tl, tl);
        else {
          if (t = qt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(f(482));
          t = e, t.status = "pending", t.then(
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, So(t), t;
        }
        throw xa = e, ka;
    }
  }
  function ba(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (xa = l, ka) : l;
    }
  }
  var xa = null;
  function xo() {
    if (xa === null) throw Error(f(459));
    var t = xa;
    return xa = null, t;
  }
  function So(t) {
    if (t === ka || t === $u)
      throw Error(f(483));
  }
  var Fa = null, Xn = 0;
  function Pu(t) {
    var e = Xn;
    return Xn += 1, Fa === null && (Fa = []), bo(Fa, t, e);
  }
  function Ll(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function ti(t, e) {
    throw e.$$typeof === q ? Error(f(525)) : (t = Object.prototype.toString.call(e), Error(
      f(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function jo(t) {
    function e(b, v) {
      if (t) {
        var j = b.deletions;
        j === null ? (b.deletions = [v], b.flags |= 16) : j.push(v);
      }
    }
    function l(b, v) {
      if (!t) return null;
      for (; v !== null; )
        e(b, v), v = v.sibling;
      return null;
    }
    function a(b) {
      for (var v = /* @__PURE__ */ new Map(); b !== null; )
        b.key === null ? v.set(b.index, b) : v.set(b.key, b), b = b.sibling;
      return v;
    }
    function n(b, v) {
      return b = yl(b, v), b.index = 0, b.sibling = null, b;
    }
    function u(b, v, j) {
      return b.index = j, t ? (j = b.alternate, j !== null ? (j = j.index, j < v ? (b.flags |= 2, v) : j) : (b.flags |= 134217730, v)) : (b.flags |= 1048576, v);
    }
    function c(b) {
      return t && b.alternate === null && (b.flags |= 134217730), b;
    }
    function s(b, v, j, z) {
      return v === null || v.tag !== 6 ? (v = Gc(j, b.mode, z), v.return = b, v) : (v = n(v, j), v.return = b, v);
    }
    function o(b, v, j, z) {
      var J = j.type;
      return J === L ? (b = N(
        b,
        v,
        j.props.children,
        z,
        j.key
      ), Ll(b, j), b) : v !== null && (v.elementType === J || typeof J == "object" && J !== null && J.$$typeof === it && ba(J) === v.type) ? (v = n(v, j.props), Ll(v, j), v.return = b, v) : (v = Qu(
        j.type,
        j.key,
        j.props,
        null,
        b.mode,
        z
      ), Ll(v, j), v.return = b, v);
    }
    function x(b, v, j, z) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== j.containerInfo || v.stateNode.implementation !== j.implementation ? (v = Xc(j, b.mode, z), v.return = b, v) : (v = n(v, j.children || []), v.return = b, v);
    }
    function N(b, v, j, z, J) {
      return v === null || v.tag !== 7 ? (v = da(
        j,
        b.mode,
        z,
        J
      ), v.return = b, v) : (v = n(v, j), v.return = b, v);
    }
    function O(b, v, j) {
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return v = Gc(
          "" + v,
          b.mode,
          j
        ), v.return = b, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case rt:
            return j = Qu(
              v.type,
              v.key,
              v.props,
              null,
              b.mode,
              j
            ), Ll(j, v), j.return = b, j;
          case X:
            return v = Xc(
              v,
              b.mode,
              j
            ), v.return = b, v;
          case it:
            return v = ba(v), O(b, v, j);
        }
        if (Nt(v) || lt(v))
          return v = da(
            v,
            b.mode,
            j,
            null
          ), v.return = b, v;
        if (typeof v.then == "function")
          return O(b, Pu(v), j);
        if (v.$$typeof === ft)
          return O(
            b,
            Fu(b, v),
            j
          );
        ti(b, v);
      }
      return null;
    }
    function p(b, v, j, z) {
      var J = v !== null ? v.key : null;
      if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint")
        return J !== null ? null : s(b, v, "" + j, z);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case rt:
            return j.key === J ? o(b, v, j, z) : null;
          case X:
            return j.key === J ? x(b, v, j, z) : null;
          case it:
            return j = ba(j), p(b, v, j, z);
        }
        if (Nt(j) || lt(j))
          return J !== null ? null : N(b, v, j, z, null);
        if (typeof j.then == "function")
          return p(
            b,
            v,
            Pu(j),
            z
          );
        if (j.$$typeof === ft)
          return p(
            b,
            v,
            Fu(b, j),
            z
          );
        ti(b, j);
      }
      return null;
    }
    function E(b, v, j, z, J) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return b = b.get(j) || null, s(v, b, "" + z, J);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case rt:
            return b = b.get(
              z.key === null ? j : z.key
            ) || null, o(v, b, z, J);
          case X:
            return b = b.get(
              z.key === null ? j : z.key
            ) || null, x(v, b, z, J);
          case it:
            return z = ba(z), E(
              b,
              v,
              j,
              z,
              J
            );
        }
        if (Nt(z) || lt(z))
          return b = b.get(j) || null, N(v, b, z, J, null);
        if (typeof z.then == "function")
          return E(
            b,
            v,
            j,
            Pu(z),
            J
          );
        if (z.$$typeof === ft)
          return E(
            b,
            v,
            j,
            Fu(v, z),
            J
          );
        ti(v, z);
      }
      return null;
    }
    function V(b, v, j, z) {
      for (var J = null, At = null, ct = v, mt = v = 0, $t = null; ct !== null && mt < j.length; mt++) {
        ct.index > mt ? ($t = ct, ct = null) : $t = ct.sibling;
        var Ct = p(
          b,
          ct,
          j[mt],
          z
        );
        if (Ct === null) {
          ct === null && (ct = $t);
          break;
        }
        t && ct && Ct.alternate === null && e(b, ct), v = u(Ct, v, mt), At === null ? J = Ct : At.sibling = Ct, At = Ct, ct = $t;
      }
      if (mt === j.length)
        return l(b, ct), xt && pl(b, mt), J;
      if (ct === null) {
        for (; mt < j.length; mt++)
          ct = O(b, j[mt], z), ct !== null && (v = u(
            ct,
            v,
            mt
          ), At === null ? J = ct : At.sibling = ct, At = ct);
        return xt && pl(b, mt), J;
      }
      for (ct = a(ct); mt < j.length; mt++)
        $t = E(
          ct,
          b,
          mt,
          j[mt],
          z
        ), $t !== null && (t && (Ct = $t.alternate, Ct !== null && ct.delete(Ct.key === null ? mt : Ct.key)), v = u(
          $t,
          v,
          mt
        ), At === null ? J = $t : At.sibling = $t, At = $t);
      return t && ct.forEach(function(na) {
        return e(b, na);
      }), xt && pl(b, mt), J;
    }
    function I(b, v, j, z) {
      if (j == null) throw Error(f(151));
      for (var J = null, At = null, ct = v, mt = v = 0, $t = null, Ct = j.next(); ct !== null && !Ct.done; mt++, Ct = j.next()) {
        ct.index > mt ? ($t = ct, ct = null) : $t = ct.sibling;
        var na = p(b, ct, Ct.value, z);
        if (na === null) {
          ct === null && (ct = $t);
          break;
        }
        t && ct && na.alternate === null && e(b, ct), v = u(na, v, mt), At === null ? J = na : At.sibling = na, At = na, ct = $t;
      }
      if (Ct.done)
        return l(b, ct), xt && pl(b, mt), J;
      if (ct === null) {
        for (; !Ct.done; mt++, Ct = j.next())
          Ct = O(b, Ct.value, z), Ct !== null && (v = u(Ct, v, mt), At === null ? J = Ct : At.sibling = Ct, At = Ct);
        return xt && pl(b, mt), J;
      }
      for (ct = a(ct); !Ct.done; mt++, Ct = j.next())
        Ct = E(ct, b, mt, Ct.value, z), Ct !== null && (t && ($t = Ct.alternate, $t !== null && ct.delete(
          $t.key === null ? mt : $t.key
        )), v = u(Ct, v, mt), At === null ? J = Ct : At.sibling = Ct, At = Ct);
      return t && ct.forEach(function(oy) {
        return e(b, oy);
      }), xt && pl(b, mt), J;
    }
    function pt(b, v, j, z) {
      if (typeof j == "object" && j !== null && j.type === L && j.key === null && j.props.ref === void 0 && (j = j.props.children), typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case rt:
            t: {
              for (var J = j.key; v !== null; ) {
                if (v.key === J) {
                  if (J = j.type, J === L) {
                    if (v.tag === 7) {
                      l(
                        b,
                        v.sibling
                      ), z = n(
                        v,
                        j.props.children
                      ), Ll(z, j), z.return = b, b = z;
                      break t;
                    }
                  } else if (v.elementType === J || typeof J == "object" && J !== null && J.$$typeof === it && ba(J) === v.type) {
                    l(
                      b,
                      v.sibling
                    ), z = n(v, j.props), Ll(z, j), z.return = b, b = z;
                    break t;
                  }
                  l(b, v);
                  break;
                } else e(b, v);
                v = v.sibling;
              }
              j.type === L ? (z = da(
                j.props.children,
                b.mode,
                z,
                j.key
              ), Ll(z, j), z.return = b, b = z) : (z = Qu(
                j.type,
                j.key,
                j.props,
                null,
                b.mode,
                z
              ), Ll(z, j), z.return = b, b = z);
            }
            return c(b);
          case X:
            t: {
              for (J = j.key; v !== null; ) {
                if (v.key === J)
                  if (v.tag === 4 && v.stateNode.containerInfo === j.containerInfo && v.stateNode.implementation === j.implementation) {
                    l(
                      b,
                      v.sibling
                    ), z = n(v, j.children || []), z.return = b, b = z;
                    break t;
                  } else {
                    l(b, v);
                    break;
                  }
                else e(b, v);
                v = v.sibling;
              }
              z = Xc(j, b.mode, z), z.return = b, b = z;
            }
            return c(b);
          case it:
            return j = ba(j), pt(
              b,
              v,
              j,
              z
            );
        }
        if (Nt(j))
          return V(
            b,
            v,
            j,
            z
          );
        if (lt(j)) {
          if (J = lt(j), typeof J != "function") throw Error(f(150));
          return j = J.call(j), I(
            b,
            v,
            j,
            z
          );
        }
        if (typeof j.then == "function")
          return pt(
            b,
            v,
            Pu(j),
            z
          );
        if (j.$$typeof === ft)
          return pt(
            b,
            v,
            Fu(b, j),
            z
          );
        ti(b, j);
      }
      return typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint" ? (j = "" + j, v !== null && v.tag === 6 ? (l(b, v.sibling), z = n(v, j), z.return = b, b = z) : (l(b, v), z = Gc(j, b.mode, z), z.return = b, b = z), c(b)) : l(b, v);
    }
    return function(b, v, j, z) {
      try {
        Xn = 0;
        var J = pt(
          b,
          v,
          j,
          z
        );
        return Fa = null, J;
      } catch (ct) {
        if (ct === ka || ct === $u) throw ct;
        var At = xe(29, ct, null, b.mode);
        return At.lanes = z, At.return = b, At;
      }
    };
  }
  var Sa = jo(!0), Eo = jo(!1), ql = !1;
  function Ic(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Pc(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Gl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Xl(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Dt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Xu(t), uo(t, null, l), e;
    }
    return Gu(t, a, e, l), Xu(t);
  }
  function Qn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, rf(t, l);
    }
  }
  function ts(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var c = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = c : u = u.next = c, l = l.next;
        } while (l !== null);
        u === null ? n = u = e : u = u.next = e;
      } else n = u = e;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var es = !1;
  function Vn() {
    if (es) {
      var t = Ja;
      if (t !== null) throw t;
    }
  }
  function Zn(t, e, l, a) {
    es = !1;
    var n = t.updateQueue;
    ql = !1;
    var u = n.firstBaseUpdate, c = n.lastBaseUpdate, s = n.shared.pending;
    if (s !== null) {
      n.shared.pending = null;
      var o = s, x = o.next;
      o.next = null, c === null ? u = x : c.next = x, c = o;
      var N = t.alternate;
      N !== null && (N = N.updateQueue, s = N.lastBaseUpdate, s !== c && (s === null ? N.firstBaseUpdate = x : s.next = x, N.lastBaseUpdate = o));
    }
    if (u !== null) {
      var O = n.baseState;
      c = 0, N = x = o = null, s = u;
      do {
        var p = s.lane & -536870913, E = p !== s.lane;
        if (E ? (Mt & p) === p : (a & p) === p) {
          p !== 0 && p === ya && (es = !0), N !== null && (N = N.next = {
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          });
          t: {
            var V = t, I = s;
            p = e;
            var pt = l;
            switch (I.tag) {
              case 1:
                if (V = I.payload, typeof V == "function") {
                  O = V.call(pt, O, p);
                  break t;
                }
                O = V;
                break t;
              case 3:
                V.flags = V.flags & -65537 | 128;
              case 0:
                if (V = I.payload, p = typeof V == "function" ? V.call(pt, O, p) : V, p == null) break t;
                O = k({}, O, p);
                break t;
              case 2:
                ql = !0;
            }
          }
          p = s.callback, p !== null && (t.flags |= 64, E && (t.flags |= 8192), E = n.callbacks, E === null ? n.callbacks = [p] : E.push(p));
        } else
          E = {
            lane: p,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, N === null ? (x = N = E, o = O) : N = N.next = E, c |= p;
        if (s = s.next, s === null) {
          if (s = n.shared.pending, s === null)
            break;
          E = s, s = E.next, E.next = null, n.lastBaseUpdate = E, n.shared.pending = null;
        }
      } while (!0);
      N === null && (o = O), n.baseState = o, n.firstBaseUpdate = x, n.lastBaseUpdate = N, u === null && (n.shared.lanes = 0), Fl |= c, t.lanes = c, t.memoizedState = O;
    }
  }
  function To(t, e) {
    if (typeof t != "function")
      throw Error(f(191, t));
    t.call(e);
  }
  function No(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        To(l[t], e);
  }
  var Ql = he(null), ei = he(0);
  function Mo(t, e) {
    t = Nl, Bt(ei, t), Bt(Ql, e), Nl = t | e.baseLanes;
  }
  function ls() {
    Bt(ei, Nl), Bt(Ql, Ql.current);
  }
  function as() {
    Nl = ei.current, It(Ql), It(ei);
  }
  var ce = he(null), me = null;
  function Vl(t) {
    var e = t.alternate;
    Bt(se, se.current & 1), Bt(ce, t), me === null && (e === null || Ql.current !== null || e.memoizedState !== null) && (me = t);
  }
  function ns(t) {
    Bt(se, se.current), Bt(ce, t), me === null && (me = t);
  }
  function Ao(t) {
    t.tag === 22 ? (Bt(se, se.current), Bt(ce, t), me === null && (me = t)) : Zl();
  }
  function Zl() {
    Bt(se, se.current), Bt(ce, ce.current);
  }
  function Ce(t) {
    It(ce), me === t && (me = null), It(se);
  }
  var se = he(0);
  function Kn(t, e) {
    Bt(ce, ce.current), Bt(se, e);
  }
  function us(t) {
    It(se), It(ce), me === t && (me = null);
  }
  function li(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Ar(l) || zr(l)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var Sl = 0, yt = null, Lt = null, Ft = null, ai = !1, Wa = !1, ja = !1, ni = 0, Jn = 0, $a = null, Dv = 0;
  function Zt() {
    throw Error(f(321));
  }
  function is(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Oe(t[l], e[l])) return !1;
    return !0;
  }
  function cs(t, e, l, a, n, u) {
    return Sl = u, yt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, W.H = t === null || t.memoizedState === null ? fd : od, ja = !1, u = l(a, n), ja = !1, Wa && (u = Oo(
      e,
      l,
      a,
      n
    )), zo(t), u;
  }
  function zo(t) {
    W.H = oi;
    var e = Lt !== null && Lt.next !== null;
    if (Sl = 0, Ft = Lt = yt = null, ai = !1, Jn = 0, $a = null, e) throw Error(f(300));
    t === null || Wt || (t = t.dependencies, t !== null && ku(t) && (Wt = !0));
  }
  function Oo(t, e, l, a) {
    yt = t;
    var n = 0;
    do {
      if (Wa && ($a = null), Jn = 0, Wa = !1, 25 <= n) throw Error(f(301));
      if (n += 1, Ft = Lt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      W.H = qv, u = e(l, a);
    } while (Wa);
    return u;
  }
  function wv() {
    var t = W.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? kn(e) : e, t = t.useState()[0], (Lt !== null ? Lt.memoizedState : null) !== t && (yt.flags |= 1024), e;
  }
  function ss() {
    var t = ni !== 0;
    return ni = 0, t;
  }
  function rs(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function fs(t) {
    if (ai) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      ai = !1;
    }
    Sl = 0, Ft = Lt = yt = null, Wa = !1, Jn = ni = 0, $a = null;
  }
  function ge() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ft === null ? yt.memoizedState = Ft = t : Ft = Ft.next = t, Ft;
  }
  function Jt() {
    if (Lt === null) {
      var t = yt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Lt.next;
    var e = Ft === null ? yt.memoizedState : Ft.next;
    if (e !== null)
      Ft = e, Lt = t;
    else {
      if (t === null)
        throw yt.alternate === null ? Error(f(467)) : Error(f(310));
      Lt = t, t = {
        memoizedState: Lt.memoizedState,
        baseState: Lt.baseState,
        baseQueue: Lt.baseQueue,
        queue: Lt.queue,
        next: null
      }, Ft === null ? yt.memoizedState = Ft = t : Ft = Ft.next = t;
    }
    return Ft;
  }
  function ui() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function kn(t) {
    var e = Jn;
    return Jn += 1, $a === null && ($a = []), t = bo($a, t, e), e = yt, (Ft === null ? e.memoizedState : Ft.next) === null && (e = e.alternate, W.H = e === null || e.memoizedState === null ? fd : od), t;
  }
  function ii(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return kn(t);
      if (t.$$typeof === _) return;
      if (t.$$typeof === ft) return ie(t);
    }
    throw Error(f(438, String(t)));
  }
  function os(t) {
    var e = null, l = yt.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = yt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = ui(), yt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = Et;
    return e.index++, l;
  }
  function jl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ci(t) {
    var e = Jt();
    return ds(e, Lt, t);
  }
  function ds(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(f(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var c = n.next;
        n.next = u.next, u.next = c;
      }
      e.baseQueue = n = u, a.pending = null;
    }
    if (u = t.baseState, n === null) t.memoizedState = u;
    else {
      e = n.next;
      var s = c = null, o = null, x = e, N = !1;
      do {
        var O = x.lane & -536870913;
        if (O !== x.lane ? (Mt & O) === O : (Sl & O) === O) {
          var p = x.revertLane;
          if (p === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: x.action,
              hasEagerState: x.hasEagerState,
              eagerState: x.eagerState,
              next: null
            }), O === ya && (N = !0);
          else if ((Sl & p) === p) {
            x = x.next, p === ya && (N = !0);
            continue;
          } else
            O = {
              lane: 0,
              revertLane: x.revertLane,
              gesture: null,
              action: x.action,
              hasEagerState: x.hasEagerState,
              eagerState: x.eagerState,
              next: null
            }, o === null ? (s = o = O, c = u) : o = o.next = O, yt.lanes |= p, Fl |= p;
          O = x.action, ja && l(u, O), u = x.hasEagerState ? x.eagerState : l(u, O);
        } else
          p = {
            lane: O,
            revertLane: x.revertLane,
            gesture: x.gesture,
            action: x.action,
            hasEagerState: x.hasEagerState,
            eagerState: x.eagerState,
            next: null
          }, o === null ? (s = o = p, c = u) : o = o.next = p, yt.lanes |= O, Fl |= O;
        x = x.next;
      } while (x !== null && x !== e);
      if (o === null ? c = u : o.next = s, !Oe(u, t.memoizedState) && (Wt = !0, N && (l = Ja, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = c, t.baseQueue = o, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function ms(t) {
    var e = Jt(), l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var c = n = n.next;
      do
        u = t(u, c.action), c = c.next;
      while (c !== n);
      Oe(u, e.memoizedState) || (Wt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function Co(t, e, l) {
    var a = yt, n = Jt(), u = xt;
    if (u) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var c = !Oe(
      (Lt || n).memoizedState,
      l
    );
    if (c && (n.memoizedState = l, Wt = !0), n = n.queue, gs(wo.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || c || Ft !== null && (Ft.memoizedState.tag & 1) !== 0, Ia(
      t ? 9 : 8,
      { destroy: void 0 },
      Do.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, qt === null) throw Error(f(349));
      u || (Sl & 127) !== 0 || _o(a, e, l);
    }
    return l;
  }
  function _o(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = yt.updateQueue, e === null ? (e = ui(), yt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Do(t, e, l, a) {
    e.value = l, e.getSnapshot = a, Ro(e) && Uo(t);
  }
  function wo(t, e, l) {
    return l(function() {
      Ro(e) && Uo(t);
    });
  }
  function Ro(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Oe(t, l);
    } catch {
      return !0;
    }
  }
  function Uo(t) {
    var e = oa(t, 2);
    e !== null && Te(e, t, 2);
  }
  function hs(t) {
    var e = ge();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), ja) {
        Dl(!0);
        try {
          l();
        } finally {
          Dl(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: jl,
      lastRenderedState: t
    }, e;
  }
  function Ho(t, e, l, a) {
    return t.baseState = l, ds(
      t,
      Lt,
      typeof a == "function" ? a : jl
    );
  }
  function Rv(t, e, l, a, n) {
    if (fi(t)) throw Error(f(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          u.listeners.push(c);
        }
      };
      W.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, Bo(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function Bo(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = W.T, c = {};
      c.types = u !== null ? u.types : null, W.T = c;
      try {
        var s = l(n, a), o = W.S;
        o !== null && o(c, s), Yo(t, e, s);
      } catch (x) {
        vs(t, e, x);
      } finally {
        u !== null && c.types !== null && (u.types = c.types), W.T = u;
      }
    } else
      try {
        u = l(n, a), Yo(t, e, u);
      } catch (x) {
        vs(t, e, x);
      }
  }
  function Yo(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Lo(t, e, a);
      },
      function(a) {
        return vs(t, e, a);
      }
    ) : Lo(t, e, l);
  }
  function Lo(t, e, l) {
    e.status = "fulfilled", e.value = l, qo(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Bo(t, l)));
  }
  function vs(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, qo(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function qo(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Go(t, e) {
    return e;
  }
  function Xo(t, e) {
    if (xt) {
      var l = qt.formState;
      if (l !== null) {
        t: {
          var a = yt;
          if (xt) {
            if (Gt) {
              e: {
                for (var n = Gt, u = Qe; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (n = Ze(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                Gt = Ze(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            Bl(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = ge(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Go,
      lastRenderedState: e
    }, l.queue = a, l = cd.bind(
      null,
      yt,
      a
    ), a.dispatch = l, a = hs(!1), u = Ss.bind(
      null,
      yt,
      !1,
      a.queue
    ), a = ge(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = Rv.bind(
      null,
      yt,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Qo(t) {
    var e = Jt();
    return Vo(e, Lt, t);
  }
  function Vo(t, e, l) {
    if (e = ds(
      t,
      e,
      Go
    )[0], t = ci(jl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = kn(e);
      } catch (c) {
        throw c === ka ? $u : c;
      }
    else a = e;
    e = Jt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (yt.flags |= 2048, Ia(
      9,
      { destroy: void 0 },
      Uv.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function Uv(t, e) {
    t.action = e;
  }
  function Zo(t) {
    var e = Jt(), l = Lt;
    if (l !== null)
      return Vo(e, l, t);
    Jt(), e = e.memoizedState, l = Jt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function Ia(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = yt.updateQueue, e === null && (e = ui(), yt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Ko() {
    return Jt().memoizedState;
  }
  function si(t, e, l, a) {
    var n = ge();
    yt.flags |= t, n.memoizedState = Ia(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function ri(t, e, l, a) {
    var n = Jt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Lt !== null && a !== null && is(a, Lt.memoizedState.deps) ? n.memoizedState = Ia(e, u, l, a) : (yt.flags |= t, n.memoizedState = Ia(
      1 | e,
      u,
      l,
      a
    ));
  }
  function Jo(t, e) {
    si(8390656, 8, t, e);
  }
  function gs(t, e) {
    ri(2048, 8, t, e);
  }
  function Hv(t) {
    yt.flags |= 4;
    var e = yt.updateQueue;
    if (e === null)
      e = ui(), yt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function ko(t) {
    var e = Jt().memoizedState;
    return Hv({ ref: e, nextImpl: t }), function() {
      if ((Dt & 2) !== 0) throw Error(f(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Fo(t, e) {
    return ri(4, 2, t, e);
  }
  function Wo(t, e) {
    return ri(4, 4, t, e);
  }
  function $o(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function Io(t, e, l) {
    l = l != null ? l.concat([t]) : null, ri(4, 4, $o.bind(null, e, t), l);
  }
  function ys() {
  }
  function Po(t, e) {
    var l = Jt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && is(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function td(t, e) {
    var l = Jt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && is(e, a[1]))
      return a[0];
    if (a = t(), ja) {
      Dl(!0);
      try {
        t();
      } finally {
        Dl(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function ps(t, e, l) {
    return l === void 0 || (Sl & 1073741824) !== 0 && (Mt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = fm(), yt.lanes |= t, Fl |= t, l);
  }
  function ed(t, e, l, a) {
    return Oe(l, e) ? l : Ql.current !== null ? (t = ps(t, l, a), Oe(t, e) || (Wt = !0), t) : (Sl & 106) === 0 || (Sl & 1073741824) !== 0 && (Mt & 261930) === 0 ? (Wt = !0, t.memoizedState = l) : (t = fm(), yt.lanes |= t, Fl |= t, e);
  }
  function ld(t, e, l, a, n) {
    var u = dt.p;
    dt.p = u !== 0 && 8 > u ? u : 8;
    var c = W.T, s = {};
    s.types = c !== null ? c.types : null, W.T = s, Ss(t, !1, e, l);
    try {
      var o = n(), x = W.S;
      if (x !== null && x(s, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var N = _v(
          o,
          a
        );
        Fn(
          t,
          e,
          N,
          Re(t)
        );
      } else
        Fn(
          t,
          e,
          a,
          Re(t)
        );
    } catch (O) {
      Fn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: O },
        Re()
      );
    } finally {
      dt.p = u, c !== null && s.types !== null && (c.types = s.types), W.T = c;
    }
  }
  function Bv() {
  }
  function bs(t, e, l, a) {
    if (t.tag !== 5) throw Error(f(476));
    var n = ad(t).queue;
    ld(
      t,
      n,
      e,
      de,
      l === null ? Bv : function() {
        return nd(t), l(a);
      }
    );
  }
  function ad(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: de,
      baseState: de,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: jl,
        lastRenderedState: de
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: jl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function nd(t) {
    var e = ad(t);
    e.next === null && (e = t.alternate.memoizedState), Fn(
      t,
      e.next.queue,
      {},
      Re()
    );
  }
  function xs() {
    return ie(pn);
  }
  function ud() {
    return Jt().memoizedState;
  }
  function id() {
    return Jt().memoizedState;
  }
  function Yv(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Re();
          t = Gl(l);
          var a = Xl(e, t, l);
          a !== null && (Te(a, e, l), Qn(a, e, l)), e = { cache: kc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Lv(t, e, l) {
    var a = Re();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fi(t) ? sd(e, l) : (l = Lc(t, e, l, a), l !== null && (Te(l, t, a), rd(l, e, a)));
  }
  function cd(t, e, l) {
    var a = Re();
    Fn(t, e, l, a);
  }
  function Fn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (fi(t)) sd(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var c = e.lastRenderedState, s = u(c, l);
          if (n.hasEagerState = !0, n.eagerState = s, Oe(s, c))
            return Gu(t, e, n, 0), qt === null && qu(), !1;
        } catch {
        }
      if (l = Lc(t, e, n, a), l !== null)
        return Te(l, t, a), rd(l, e, a), !0;
    }
    return !1;
  }
  function Ss(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: or(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fi(t)) {
      if (e) throw Error(f(479));
    } else
      e = Lc(
        t,
        l,
        a,
        2
      ), e !== null && Te(e, t, 2);
  }
  function fi(t) {
    var e = t.alternate;
    return t === yt || e !== null && e === yt;
  }
  function sd(t, e) {
    Wa = ai = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function rd(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, rf(t, l);
    }
  }
  var oi = {
    readContext: ie,
    use: ii,
    useCallback: Zt,
    useContext: Zt,
    useEffect: Zt,
    useImperativeHandle: Zt,
    useLayoutEffect: Zt,
    useInsertionEffect: Zt,
    useMemo: Zt,
    useReducer: Zt,
    useRef: Zt,
    useState: Zt,
    useDebugValue: Zt,
    useDeferredValue: Zt,
    useTransition: Zt,
    useSyncExternalStore: Zt,
    useId: Zt,
    useHostTransitionStatus: Zt,
    useFormState: Zt,
    useActionState: Zt,
    useOptimistic: Zt,
    useMemoCache: Zt,
    useCacheRefresh: Zt,
    useEffectEvent: Zt
  }, fd = {
    readContext: ie,
    use: ii,
    useCallback: function(t, e) {
      return ge().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: ie,
    useEffect: Jo,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, si(
        4194308,
        4,
        $o.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return si(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      si(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = ge();
      e = e === void 0 ? null : e;
      var a = t();
      if (ja) {
        Dl(!0);
        try {
          t();
        } finally {
          Dl(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = ge();
      if (l !== void 0) {
        var n = l(e);
        if (ja) {
          Dl(!0);
          try {
            l(e);
          } finally {
            Dl(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = Lv.bind(
        null,
        yt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = ge();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = hs(t);
      var e = t.queue, l = cd.bind(null, yt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: ys,
    useDeferredValue: function(t, e) {
      var l = ge();
      return ps(l, t, e);
    },
    useTransition: function() {
      var t = hs(!1);
      return t = ld.bind(
        null,
        yt,
        t.queue,
        !0,
        !1
      ), ge().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = yt, n = ge();
      if (xt) {
        if (l === void 0)
          throw Error(f(407));
        l = l();
      } else {
        if (l = e(), qt === null)
          throw Error(f(349));
        (Mt & 127) !== 0 || _o(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Jo(wo.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, Ia(
        9,
        { destroy: void 0 },
        Do.bind(
          null,
          a,
          u,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = ge(), e = qt.identifierPrefix;
      if (xt) {
        var l = ll, a = el;
        l = (a & ~(1 << 32 - Ae(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = ni++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = Dv++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: xs,
    useFormState: Xo,
    useActionState: Xo,
    useOptimistic: function(t) {
      var e = ge();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Ss.bind(
        null,
        yt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: os,
    useCacheRefresh: function() {
      return ge().memoizedState = Yv.bind(
        null,
        yt
      );
    },
    useEffectEvent: function(t) {
      var e = ge(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Dt & 2) !== 0)
          throw Error(f(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, od = {
    readContext: ie,
    use: ii,
    useCallback: Po,
    useContext: ie,
    useEffect: gs,
    useImperativeHandle: Io,
    useInsertionEffect: Fo,
    useLayoutEffect: Wo,
    useMemo: td,
    useReducer: ci,
    useRef: Ko,
    useState: function() {
      return ci(jl);
    },
    useDebugValue: ys,
    useDeferredValue: function(t, e) {
      var l = Jt();
      return ed(
        l,
        Lt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ci(jl)[0], e = Jt().memoizedState;
      return [
        typeof t == "boolean" ? t : kn(t),
        e
      ];
    },
    useSyncExternalStore: Co,
    useId: ud,
    useHostTransitionStatus: xs,
    useFormState: Qo,
    useActionState: Qo,
    useOptimistic: function(t, e) {
      var l = Jt();
      return Ho(l, Lt, t, e);
    },
    useMemoCache: os,
    useCacheRefresh: id,
    useEffectEvent: ko
  }, qv = {
    readContext: ie,
    use: ii,
    useCallback: Po,
    useContext: ie,
    useEffect: gs,
    useImperativeHandle: Io,
    useInsertionEffect: Fo,
    useLayoutEffect: Wo,
    useMemo: td,
    useReducer: ms,
    useRef: Ko,
    useState: function() {
      return ms(jl);
    },
    useDebugValue: ys,
    useDeferredValue: function(t, e) {
      var l = Jt();
      return Lt === null ? ps(l, t, e) : ed(
        l,
        Lt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ms(jl)[0], e = Jt().memoizedState;
      return [
        typeof t == "boolean" ? t : kn(t),
        e
      ];
    },
    useSyncExternalStore: Co,
    useId: ud,
    useHostTransitionStatus: xs,
    useFormState: Zo,
    useActionState: Zo,
    useOptimistic: function(t, e) {
      var l = Jt();
      return Lt !== null ? Ho(l, Lt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: os,
    useCacheRefresh: id,
    useEffectEvent: ko
  };
  function js(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : k({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Es = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = Re(), n = Gl(a);
      n.payload = e, l != null && (n.callback = l), e = Xl(t, n, a), e !== null && (Te(e, t, a), Qn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = Re(), n = Gl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Xl(t, n, a), e !== null && (Te(e, t, a), Qn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Re(), a = Gl(l);
      a.tag = 2, e != null && (a.callback = e), e = Xl(t, a, l), e !== null && (Te(e, t, l), Qn(e, t, l));
    }
  };
  function dd(t, e, l, a, n, u, c) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, c) : e.prototype && e.prototype.isPureReactComponent ? !Un(l, a) || !Un(n, u) : !0;
  }
  function md(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && Es.enqueueReplaceState(e, e.state, null);
  }
  function Ea(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = k({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function hd(t) {
    Lu(t);
  }
  function vd(t) {
    console.error(t);
  }
  function gd(t) {
    Lu(t);
  }
  function di(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function yd(t, e, l) {
    try {
      var a = t.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Ts(t, e, l) {
    return l = Gl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      di(t, e);
    }, l;
  }
  function pd(t) {
    return t = Gl(t), t.tag = 3, t;
  }
  function bd(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        yd(e, l, a);
      };
    }
    var c = l.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
      yd(e, l, a), typeof n != "function" && (Wl === null ? Wl = /* @__PURE__ */ new Set([this]) : Wl.add(this));
      var s = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: s !== null ? s : ""
      });
    });
  }
  function Gv(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && va(
        e,
        l,
        n,
        !0
      ), l = ce.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return me === null ? wi() : l.alternate === null && Kt === 0 && (Kt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Iu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), sr(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Iu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), sr(t, a, n)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return sr(t, a, n), wi(), !1;
    }
    if (xt)
      return e = ce.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Vc && (t = Error(f(422), { cause: a }), Yn(qe(t, l)))) : (a !== Vc && (e = Error(f(423), {
        cause: a
      }), Yn(
        qe(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = qe(a, l), n = Ts(
        t.stateNode,
        a,
        n
      ), ts(t, n), Kt !== 4 && (Kt = 2)), !1;
    var u = Error(f(520), { cause: a });
    if (u = qe(u, l), au === null ? au = [u] : au.push(u), Kt !== 4 && (Kt = 2), e === null) return !0;
    a = qe(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = Ts(l.stateNode, a, t), ts(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Wl === null || !Wl.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = pd(n), bd(
              n,
              t,
              l,
              a
            ), ts(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Ns = Error(f(461)), Wt = !1;
  function te(t, e, l, a) {
    e.child = t === null ? Eo(e, null, l, a) : Sa(
      e,
      t.child,
      l,
      a
    );
  }
  function xd(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var c = {};
      for (var s in a)
        s !== "ref" && (c[s] = a[s]);
    } else c = a;
    return ga(e), a = cs(
      t,
      e,
      l,
      c,
      u,
      n
    ), s = ss(), t !== null && !Wt ? (rs(t, e, n), El(t, e, n)) : (xt && s && Zu(e), e.flags |= 1, te(t, e, a, n), e.child);
  }
  function Sd(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !qc(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, jd(
        t,
        e,
        u,
        a,
        n
      )) : (t = Qu(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !ws(t, n)) {
      var c = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Un, l(c, a) && t.ref === e.ref)
        return El(t, e, n);
    }
    return e.flags |= 1, t = yl(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function jd(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Un(u, a) && t.ref === e.ref)
        if (Wt = !1, e.pendingProps = a = u, ws(t, n))
          (t.flags & 131072) !== 0 && (Wt = !0);
        else
          return e.lanes = t.lanes, El(t, e, n);
    }
    return Ms(
      t,
      e,
      l,
      a,
      n
    );
  }
  function Ed(t, e, l, a) {
    var n = a.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, t !== null) {
          for (a = e.child = t.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, e.child = null;
        return Td(
          t,
          e,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Wu(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? Mo(e, u) : ls(), Ao(e);
      else
        return a = e.lanes = 536870912, Td(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (Wu(e, u.cachePool), Mo(e, u), Zl(), e.memoizedState = null) : (t !== null && Wu(e, null), ls(), Zl());
    return te(t, e, n, l), e.child;
  }
  function Wn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Td(t, e, l, a, n) {
    var u = Wc();
    return u = u === null ? null : { parent: kt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && Wu(e, null), ls(), Ao(e), t !== null && va(t, e, a, !0), e.childLanes = n, null;
  }
  function mi(t, e) {
    return e = hi(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Nd(t, e, l) {
    return Sa(e, t.child, null, l), t = mi(e, e.pendingProps), t.flags |= 2, Ce(e), e.memoizedState = null, t;
  }
  function Xv(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (xt) {
        if (a.mode === "hidden")
          return t = mi(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Wn(null, t);
        if (ns(e), (t = Gt) ? (t = $m(
          t,
          Qe
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ul !== null ? { id: el, overflow: ll } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = co(t), l.return = e, e.child = l, le = e, Gt = null)) : t = null, t === null) throw Bl(e);
        return e.lanes = 536870912, null;
      }
      return mi(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var c = u.dehydrated;
      if (ns(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = Nd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(f(558));
      else if (Wt || va(t, e, l, !1), n = (l & t.childLanes) !== 0, Wt || n) {
        if (Ql.current === null) {
          if (a = qt, a !== null && (c = ff(a, l), c !== 0 && c !== u.retryLane))
            throw u.retryLane = c, oa(t, c), Te(a, t, c), Ns;
          wi();
        }
        e = Nd(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, Gt = Ze(c.nextSibling), le = e, xt = !0, Hl = null, Qe = !1, t !== null && fo(e, t), e = mi(e, a), e.flags |= 134221824;
      return e;
    }
    return t = yl(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Pa(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(f(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Ms(t, e, l, a, n) {
    return ga(e), l = cs(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = ss(), t !== null && !Wt ? (rs(t, e, n), El(t, e, n)) : (xt && a && Zu(e), e.flags |= 1, te(t, e, l, n), e.child);
  }
  function Md(t, e, l, a, n, u) {
    return ga(e), e.updateQueue = null, l = Oo(
      e,
      a,
      l,
      n
    ), zo(t), a = ss(), t !== null && !Wt ? (rs(t, e, u), El(t, e, u)) : (xt && a && Zu(e), e.flags |= 1, te(t, e, l, u), e.child);
  }
  function Ad(t, e, l, a, n) {
    if (ga(e), e.stateNode === null) {
      var u = Qa, c = l.contextType;
      typeof c == "object" && c !== null && (u = ie(c)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Es, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, Ic(e), c = l.contextType, u.context = typeof c == "object" && c !== null ? ie(c) : Qa, u.state = e.memoizedState, c = l.getDerivedStateFromProps, typeof c == "function" && (js(
        e,
        l,
        c,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (c = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), c !== u.state && Es.enqueueReplaceState(u, u.state, null), Zn(e, a, u, n), Vn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var s = e.memoizedProps, o = Ea(l, s);
      u.props = o;
      var x = u.context, N = l.contextType;
      c = Qa, typeof N == "object" && N !== null && (c = ie(N));
      var O = l.getDerivedStateFromProps;
      N = typeof O == "function" || typeof u.getSnapshotBeforeUpdate == "function", s = e.pendingProps !== s, N || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s || x !== c) && md(
        e,
        u,
        a,
        c
      ), ql = !1;
      var p = e.memoizedState;
      u.state = p, Zn(e, a, u, n), Vn(), x = e.memoizedState, s || p !== x || ql ? (typeof O == "function" && (js(
        e,
        l,
        O,
        a
      ), x = e.memoizedState), (o = ql || dd(
        e,
        l,
        o,
        a,
        p,
        x,
        c
      )) ? (N || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = x), u.props = a, u.state = x, u.context = c, a = o) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Pc(t, e), c = e.memoizedProps, N = Ea(l, c), u.props = N, O = e.pendingProps, p = u.context, x = l.contextType, o = Qa, typeof x == "object" && x !== null && (o = ie(x)), s = l.getDerivedStateFromProps, (x = typeof s == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c !== O || p !== o) && md(
        e,
        u,
        a,
        o
      ), ql = !1, p = e.memoizedState, u.state = p, Zn(e, a, u, n), Vn();
      var E = e.memoizedState;
      c !== O || p !== E || ql || t !== null && t.dependencies !== null && ku(t.dependencies) ? (typeof s == "function" && (js(
        e,
        l,
        s,
        a
      ), E = e.memoizedState), (N = ql || dd(
        e,
        l,
        N,
        a,
        p,
        E,
        o
      ) || t !== null && t.dependencies !== null && ku(t.dependencies)) ? (x || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, E, o), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        E,
        o
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = E), u.props = a, u.state = E, u.context = o, a = N) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, Pa(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = Sa(
      e,
      t.child,
      null,
      n
    ), e.child = Sa(
      e,
      null,
      l,
      n
    )) : te(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = El(
      t,
      e,
      n
    ), t;
  }
  function zd(t, e, l, a) {
    return ma(), e.flags |= 256, te(t, e, l, a), e.child;
  }
  var As = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function zs(t) {
    return { baseLanes: t, cachePool: yo() };
  }
  function Os(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= we), t;
  }
  function Od(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, c;
    if ((c = u) || (c = t !== null && t.memoizedState === null ? !1 : (se.current & 2) !== 0), c && (n = !0, e.flags &= -129), c = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (xt) {
        if (n ? Vl(e) : Zl(), (t = Gt) ? (t = $m(
          t,
          Qe
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ul !== null ? { id: el, overflow: ll } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = co(t), l.return = e, e.child = l, le = e, Gt = null)) : t = null, t === null) throw Bl(e);
        return zr(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Zl(), n = e.mode, u = hi(
        { mode: "hidden", children: u },
        n
      ), a = da(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = zs(l), a.childLanes = Os(
        t,
        c,
        l
      ), e.memoizedState = As, Wn(null, a)) : (Vl(e), Cs(e, u));
    }
    var s = t.memoizedState;
    if (s !== null) {
      var o = s.dehydrated;
      if (o !== null)
        return Qv(
          t,
          e,
          u,
          c,
          a,
          o,
          s,
          l
        );
    }
    return n ? (Zl(), n = a.fallback, u = e.mode, s = t.child, o = s.sibling, a = yl(s, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = s.subtreeFlags & 1206910976, o !== null ? n = yl(o, n) : (n = da(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Wn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = zs(l) : (u = n.cachePool, u !== null ? (s = kt._currentValue, u = u.parent !== s ? { parent: s, pool: s } : u) : u = yo(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = Os(
      t,
      c,
      l
    ), e.memoizedState = As, Wn(t.child, a)) : (Vl(e), l = t.child, t = l.sibling, l = yl(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (c = e.deletions, c === null ? (e.deletions = [t], e.flags |= 16) : c.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Cs(t, e) {
    return e = hi(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function hi(t, e) {
    return t = xe(22, t, null, e), t.lanes = 0, t;
  }
  function vi(t, e, l) {
    return Sa(e, t.child, null, l), t = Cs(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Qv(t, e, l, a, n, u, c, s) {
    if (l)
      return e.flags & 256 ? (Vl(e), e.flags &= -257, vi(
        t,
        e,
        s
      )) : e.memoizedState !== null ? (Zl(), e.child = t.child, e.flags |= 128, null) : (Zl(), u = n.fallback, c = e.mode, n = hi(
        { mode: "visible", children: n.children },
        c
      ), u = da(
        u,
        c,
        s,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, Sa(e, t.child, null, s), n = e.child, n.memoizedState = zs(s), n.childLanes = Os(
        t,
        a,
        s
      ), e.memoizedState = As, Wn(null, n));
    if (Vl(e), zr(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (n = Error(f(419)), n.stack = "", n.digest = a, Yn({ value: n, source: null, stack: null })), vi(
        t,
        e,
        s
      );
    }
    if (Wt || va(t, e, s, !1), a = (s & t.childLanes) !== 0, Wt || a) {
      if (Ql.current !== null)
        return vi(
          t,
          e,
          s
        );
      if (a = qt, a !== null && (n = ff(
        a,
        s
      ), n !== 0 && n !== c.retryLane))
        throw c.retryLane = n, oa(t, n), Te(a, t, n), Ns;
      return Ar(u) || wi(), vi(
        t,
        e,
        s
      );
    }
    return Ar(u) ? (e.flags |= 192, e.child = t.child, null) : (t = c.treeContext, Gt = Ze(u.nextSibling), le = e, xt = !0, Hl = null, Qe = !1, t !== null && fo(e, t), e = Cs(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function Cd(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Ju(t.return, e, l);
  }
  function _d(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && li(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function gi(t, e, l, a, n, u) {
    var c = t.memoizedState;
    c === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (c.isBackwards = e, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = l, c.tailMode = n, c.treeForkCount = u);
  }
  function _s(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Ds(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var c = se.current;
    if (e.flags & 128)
      return Kn(e, c), null;
    var s = (c & 2) !== 0;
    if (s ? (c = c & 1 | 2, e.flags |= 128) : c &= 1, Kn(e, c), n === "backwards" && t !== null ? (_s(t), te(t, e, a, l), _s(t)) : te(t, e, a, l), a = xt ? Bn : 0, !s && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Cd(t, l, e);
        else if (t.tag === 19)
          Cd(t, l, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (n) {
      case "backwards":
        l = _d(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, _s(e)), gi(
          e,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && li(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        gi(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        gi(
          e,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = _d(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), gi(
          e,
          !1,
          n,
          l,
          u,
          a
        );
    }
    return e.child;
  }
  function Dd(t, e, l) {
    var a = e.pendingProps;
    return Yl(e, e.type, a.value), te(t, e, a.children, l), e.child;
  }
  function El(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Fl |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (va(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(f(153));
    if (e.child !== null) {
      for (t = e.child, l = yl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = yl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function ws(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && ku(t)));
  }
  function Vv(t, e, l) {
    switch (e.tag) {
      case 3:
        Be(e, e.stateNode.containerInfo), Yl(e, kt, t.memoizedState.cache), ma();
        break;
      case 27:
      case 5:
        Cl(e);
        break;
      case 4:
        Be(e, e.stateNode.containerInfo);
        break;
      case 10:
        Yl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, ns(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Vl(e), e.flags |= 128, null;
          a = va(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? Od(t, e, l) : (Vl(e), t = El(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Vl(e);
        break;
      case 19:
        if (e.flags & 128)
          return Ds(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (va(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return Ds(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Kn(e, se.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, Ed(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Yl(e, kt, t.memoizedState.cache);
    }
    return El(t, e, l);
  }
  function wd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Wt = !0;
      else {
        if (!ws(t, l) && (e.flags & 128) === 0)
          return Wt = !1, Vv(
            t,
            e,
            l
          );
        Wt = (t.flags & 131072) !== 0;
      }
    else
      Wt = !1, xt && (e.flags & 1048576) !== 0 && ro(e, Bn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = ba(e.elementType), e.type = t, typeof t == "function")
            qc(t) ? (a = Ea(t, a), e.tag = 1, e = Ad(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = Ms(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === A) {
                e.tag = 11, e = xd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === ut) {
                e.tag = 14, e = Sd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === ft) {
                e.tag = 10, e.type = t, e = Dd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = Ot(t) || t, Error(f(306, e, ""));
          }
        }
        return e;
      case 0:
        return Ms(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = Ea(
          a,
          e.pendingProps
        ), Ad(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (Be(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(f(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, Pc(t, e), Zn(e, a, null, l);
          var c = e.memoizedState;
          if (a = c.cache, Yl(e, kt, a), a !== u.cache && Jc(
            e,
            [kt],
            l,
            !0
          ), Vn(), a = c.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = zd(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = qe(
                Error(f(424)),
                e
              ), Yn(n), e = zd(
                t,
                e,
                a,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Gt = Ze(t.firstChild), le = e, xt = !0, Hl = null, Qe = !0, l = Eo(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (ma(), a === n) {
              e = El(
                t,
                e,
                l
              );
              break t;
            }
            te(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Pa(t, e), t === null ? (l = nh(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : xt || (e.stateNode = Bm(
          e.type,
          e.pendingProps,
          ht.current,
          e
        )) : e.memoizedState = nh(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Cl(e), t === null && xt && (a = e.stateNode = th(
          e.type,
          e.pendingProps,
          ht.current
        ), le = e, Qe = !0, n = Gt, Pl(e.type) ? (Or = n, Gt = Ze(a.firstChild)) : Gt = n), te(
          t,
          e,
          e.pendingProps.children,
          l
        ), Pa(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && xt && ((n = a = Gt) && (a = Yg(
          a,
          e.type,
          e.pendingProps,
          Qe
        ), a !== null ? (e.stateNode = a, le = e, Gt = Ze(a.firstChild), Qe = !1, n = !0) : n = !1), n || Bl(e)), Cl(e), n = e.type, u = e.pendingProps, c = t !== null ? t.memoizedProps : null, a = u.children, xr(n, u) ? a = null : c !== null && xr(n, c) && (e.flags |= 32), e.memoizedState !== null && (n = cs(
          t,
          e,
          wv,
          null,
          null,
          l
        ), pn._currentValue = n), Pa(t, e), te(t, e, a, l), e.child;
      case 6:
        return t === null && xt && ((t = l = Gt) && (l = Lg(
          l,
          e.pendingProps,
          Qe
        ), l !== null ? (e.stateNode = l, le = e, Gt = null, t = !0) : t = !1), t || Bl(e)), null;
      case 13:
        return Od(t, e, l);
      case 4:
        return Be(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = Sa(
          e,
          null,
          a,
          l
        ) : te(t, e, a, l), e.child;
      case 11:
        return xd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, Pa(t, e), te(t, e, a, l), e.child;
      case 8:
        return te(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return te(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Dd(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, ga(e), n = ie(n), a = a(n), e.flags |= 1, te(t, e, a, l), e.child;
      case 14:
        return Sd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return jd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Ds(t, e, l);
      case 31:
        return Xv(t, e, l);
      case 22:
        return Ed(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return ga(e), a = ie(kt), t === null ? (n = Wc(), n === null && (n = qt, u = kc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, Ic(e), Yl(e, kt, n)) : ((t.lanes & l) !== 0 && (Pc(t, e), Zn(e, null, null, l), Vn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Yl(e, kt, a)) : (a = u.cache, Yl(e, kt, a), a !== n.cache && Jc(
          e,
          [kt],
          l,
          !0
        ))), te(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : xt && Zu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Pa(t, e), te(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function Tl(t) {
    t.flags |= 4;
  }
  function Rs(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? sh(e, a) : sh(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (hm()) t.flags |= 8192;
        else
          throw xa = Iu, $c;
    } else t.flags &= -16777217;
  }
  function Rd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !rh(e))
      if (hm()) t.flags |= 8192;
      else
        throw xa = Iu, $c;
  }
  function yi(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? cf() : 536870912, t.lanes |= e, nn |= e);
  }
  function $n(t, e) {
    if (!xt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
      }
  }
  function Xt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function Zv(t, e, l) {
    var a = e.pendingProps;
    switch (Qc(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Xt(e), null;
      case 1:
        return Xt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), xl(kt), Pt(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Ka(e) ? Tl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Zc())), Xt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (Tl(e), u !== null ? (Xt(e), Rd(e, u)) : (Xt(e), Rs(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (Tl(e), Xt(e), Rd(e, u)) : (Xt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Tl(e), Xt(e), Rs(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (ju(e), l = ht.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Tl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(f(166));
            return Xt(e), e.subtreeFlags &= -33554433, null;
          }
          t = He.current, Ka(e) ? oo(e) : (t = th(n, a, l), e.stateNode = t, Tl(e));
        }
        return Xt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (ju(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Tl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(f(166));
            return Xt(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = He.current, Ka(e))
            oo(e);
          else {
            var c = su(
              ht.current
            );
            switch (u) {
              case 1:
                u = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = c.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? c.createElement(n, { is: a.is }) : c.createElement(n);
                }
            }
            u[ue] = e, u[be] = a;
            t: for (c = e.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                u.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === e) break t;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === e)
                  break t;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            e.stateNode = u;
            t: switch (fe(u, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && Tl(e);
          }
        }
        return Xt(e), e.subtreeFlags &= -33554433, Rs(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && Tl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(f(166));
          if (t = ht.current, Ka(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = le, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[ue] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || wm(t.nodeValue, l)), t || Bl(e, !0);
          } else
            t = su(t).createTextNode(
              a
            ), t[ue] = e, e.stateNode = t;
        }
        return Xt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Ka(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(f(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
              t[ue] = e;
            } else
              ma(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Xt(e), t = !1;
          } else
            l = Zc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Ce(e), e) : (Ce(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(f(558));
        }
        return Xt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Ka(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(f(317));
              n[ue] = e;
            } else
              ma(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Xt(e), n = !1;
          } else
            n = Zc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (Ce(e), e) : (Ce(e), null);
        }
        return Ce(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), yi(e, e.updateQueue), Xt(e), null);
      case 4:
        return Pt(), t === null && vr(e.stateNode.containerInfo), e.flags |= 67108864, Xt(e), null;
      case 10:
        return xl(e.type), Xt(e), null;
      case 19:
        if (us(e), a = e.memoizedState, a === null) return Xt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) $n(a, !1);
          else {
            if (Kt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = li(t), u !== null) {
                  for (e.flags |= 128, $n(a, !1), t = u.updateQueue, e.updateQueue = t, yi(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    io(l, t), l = l.sibling;
                  return Kn(
                    e,
                    se.current & 1 | 2
                  ), xt && pl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Ne() > Oi && (e.flags |= 128, n = !0, $n(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = li(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, yi(e, t), $n(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !xt)
                return Xt(e), null;
            } else
              2 * Ne() - a.renderingStartTime > Oi && l !== 536870912 && (e.flags |= 128, n = !0, $n(a, !1), e.lanes = 4194304);
          a.isBackwards ? (u.sibling = e.child, e.child = u) : (t = a.last, t !== null ? t.sibling = u : e.child = u, a.last = u);
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (l = t; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Ne(), t.sibling = null, u = se.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || xt ? Kn(e, u) : (l = u, Bt(ce, e), Bt(se, l), me === null && (me = e)), xt && pl(e, a.treeForkCount), t;
        }
        return Xt(e), null;
      case 22:
      case 23:
        return Ce(e), as(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Xt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Xt(e), l = e.updateQueue, l !== null && yi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && It(pa), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), xl(kt), Xt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Xt(e), null;
    }
    throw Error(f(156, e.tag));
  }
  function Kv(t, e) {
    switch (Qc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return xl(kt), Pt(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return ju(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Ce(e), e.alternate === null)
            throw Error(f(340));
          ma();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Ce(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(f(340));
          ma();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return us(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Pt(), null;
      case 10:
        return xl(e.type), null;
      case 22:
      case 23:
        return Ce(e), as(), t !== null && It(pa), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return xl(kt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Ud(t, e) {
    switch (Qc(e), e.tag) {
      case 3:
        xl(kt), Pt();
        break;
      case 26:
      case 27:
      case 5:
        ju(e);
        break;
      case 4:
        Pt();
        break;
      case 31:
        e.memoizedState !== null && Ce(e);
        break;
      case 13:
        Ce(e);
        break;
      case 19:
        us(e);
        break;
      case 10:
        xl(e.type);
        break;
      case 22:
      case 23:
        Ce(e), as(), t !== null && It(pa);
        break;
      case 24:
        xl(kt);
    }
  }
  function In(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var u = l.create, c = l.inst;
            a = u(), c.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (s) {
      Ut(e, e.return, s);
    }
  }
  function Kl(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var c = a.inst, s = c.destroy;
            if (s !== void 0) {
              c.destroy = void 0, n = e;
              var o = l, x = s;
              try {
                x();
              } catch (N) {
                Ut(
                  n,
                  o,
                  N
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (N) {
      Ut(e, e.return, N);
    }
  }
  function Hd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        No(e, l);
      } catch (a) {
        Ut(t, t.return, a);
      }
    }
  }
  function Bd(t, e, l) {
    l.props = Ea(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Ut(t, e, a);
    }
  }
  function al(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var n = t.stateNode, u = vl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = Vm(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var c = new Ue(t);
              d(
                t.child,
                !1,
                Hg,
                c,
                void 0,
                void 0
              ), t.stateNode = c;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(a) : l.current = a;
      }
    } catch (s) {
      Ut(t, e, s);
    }
  }
  function re(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Ut(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Ut(t, e, n);
        }
      else l.current = null;
  }
  function pi(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        Wm(
          t.stateNode,
          e[l]
        );
  }
  function Yd(t) {
    for (var e = t.return; e !== null && (Hs(e) && Wm(t.stateNode, e.stateNode), !Us(e)); )
      e = e.return;
  }
  function Pn(t) {
    for (var e = t.return; e !== null && (Hs(e) && Bg(t.stateNode, e.stateNode), !Us(e)); )
      e = e.return;
  }
  function Us(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Hs(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Bs(t) {
    var e = t.type, l = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break t;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      Ut(t, t.return, n);
    }
  }
  function Ys(t, e, l) {
    try {
      var a = t.stateNode;
      pg(a, t.type, l, e), a[be] = e;
    } catch (n) {
      Ut(t, t.return, n);
    }
  }
  function Ld(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Pl(t.type) || t.tag === 4;
  }
  function Ls(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Ld(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Pl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function qs(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = tl)), pi(t, a), _t = !0;
    else if (n !== 4 && (n === 27 && (pi(t, a), a = null, Pl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (qs(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        qs(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function bi(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), pi(t, a), _t = !0;
    else if (n !== 4 && (n === 27 && (pi(t, a), a = null, Pl(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (bi(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        bi(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function qd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      fe(e, a, l), e[ue] = t, e[be] = l;
    } catch (u) {
      Ut(t, t.return, u);
    }
  }
  var xi = !1, _e = null;
  function Gd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (xi = !0);
  }
  var nl = null;
  function Xd() {
    var t = nl;
    return nl = null, t;
  }
  var Se = 0;
  function tn(t, e, l, a, n) {
    return Se = 0, Qd(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function Qd(t, e, l, a, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (a !== null) {
          var s = Er(c);
          a.push(s), s.view && (u = !0);
        } else
          u || Er(c).view && (u = !0);
        xi = !0, Xm(
          c,
          Se === 0 ? e : e + "_" + Se,
          l
        ), Se++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Qd(
        t.child,
        e,
        l,
        a,
        n
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function ul(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Qm(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ul(
        t.child,
        e
      )), t = t.sibling;
  }
  function Si(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Si(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(f(544));
          var l = e.name;
          e = gl(e.default, e.share), e !== "none" && (tn(
            t,
            l,
            e,
            null,
            !1
          ) || ul(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Gs(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = vl(a, l), u = gl(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? tn(t, n, u, null, !1) ? (Si(t), l.paired || e || rn(t, a.onEnter)) : ul(t.child, !1) : Si(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Gs(t, e), t = t.sibling;
    else Si(t);
  }
  function Xs(t) {
    if (_e !== null && _e.size !== 0) {
      var e = _e;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = e.get(a);
                if (n !== void 0) {
                  var u = gl(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && (tn(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, rn(t, l.onShare)) : ul(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Xs(t);
          }
          t = t.sibling;
        }
    }
  }
  function Qs(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = vl(e, t.stateNode), a = _e !== null ? _e.get(l) : void 0, n = gl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (tn(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, _e.delete(l), rn(t, e.onShare)) : rn(t, e.onExit) : ul(t.child, !1)), _e !== null && Xs(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Qs(t), t = t.sibling;
    else
      _e !== null && Xs(t);
  }
  function Vd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = vl(e, t.stateNode);
        e = gl(e.default, e.update), t.flags &= -5, e !== "none" && tn(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Vd(t);
      t = t.sibling;
    }
  }
  function Vs(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, ul(t.child, !1));
          }
          Vs(t);
        }
        t = t.sibling;
      }
  }
  function ji(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ul(t.child, !1), Vs(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ji(t), t = t.sibling;
    else Vs(t);
  }
  function Zd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ul(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Zd(t), t = t.sibling;
  }
  function Zs(t, e, l, a, n, u, c) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var o = e.stateNode;
        if (u !== null && Se < u.length) {
          var x = u[Se], N = Er(o);
          (x.view || N.view) && (s = !0);
          var O;
          if (O = (t.flags & 4) === 0)
            if (N.clip) O = !0;
            else {
              O = x.rect;
              var p = N.rect;
              O = O.y !== p.y || O.x !== p.x || O.height !== p.height || O.width !== p.width;
            }
          O && (t.flags |= 4), N.abs ? N = !x.abs : (x = x.rect, N = N.rect, N = x.height !== N.height || x.width !== N.width), N && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Xm(
          o,
          Se === 0 ? l : l + "_" + Se,
          n
        ), s && (t.flags & 4) !== 0 || (nl === null && (nl = []), nl.push(
          o,
          Se === 0 ? a : a + "_" + Se,
          e.memoizedProps
        )), Se++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c ? t.flags |= e.flags & 32 : Zs(
        t,
        e.child,
        l,
        a,
        n,
        u,
        c
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function Kd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = vl(l, a), u = gl(l.default, l.update), c;
        c = t.memoizedState, t.memoizedState = null, a = t;
        var s = t.child;
        Se = 0, n = Zs(
          a,
          s,
          n,
          n,
          u,
          c,
          !1
        ), (t.flags & 4) !== 0 && n && rn(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Kd(t);
      t = t.sibling;
    }
  }
  var ae = !1, wt = !1, il = !1, Ks = !1, Jd = typeof WeakSet == "function" ? WeakSet : Set, ne = null, cl = !1, tu = !1, Ei = !1, Js = !1;
  function Jv(t, e, l) {
    if (t = t.containerInfo, pr = bn, t = Wf(t), wc(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var u = n.anchorOffset, c = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break t;
            }
            var s = 0, o = -1, x = -1, N = 0, O = 0, p = t, E = null;
            e: for (; ; ) {
              for (var V; p !== a || u !== 0 && p.nodeType !== 3 || (o = s + u), p !== c || n !== 0 && p.nodeType !== 3 || (x = s + n), p.nodeType === 3 && (s += p.nodeValue.length), (V = p.firstChild) !== null; )
                E = p, p = V;
              for (; ; ) {
                if (p === t) break e;
                if (E === a && ++N === u && (o = s), E === c && ++O === n && (x = s), (V = p.nextSibling) !== null) break;
                p = E, E = p.parentNode;
              }
              p = V;
            }
            a = o === -1 || x === -1 ? null : { start: o, end: x };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (br = { focusedElem: t, selectionRange: a }, bn = !1, l = (l & 335544064) === l, ne = e, e = l ? 9270 : 1024; ne !== null; ) {
      if (t = ne, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && Qs(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Gd(t), Ti(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Qs(a), Ti(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Gd(t), Ti(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, ne = a) : (l && Vd(t), Ti(l));
      }
    }
    _e = null;
  }
  function Ti(t) {
    for (; ne !== null; ) {
      var e = ne, l = t, a = e.alternate, n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var u = e.stateNode;
            try {
              var c = Ea(
                e.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                c,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = l;
            } catch (s) {
              Ut(e, e.return, s);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              Mr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Mr(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && a !== null && (l = vl(
            a.memoizedProps,
            a.stateNode
          ), n = e.memoizedProps, n = gl(n.default, n.update), n !== "none" && tn(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(f(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, ne = a;
        break;
      }
      ne = e.return;
    }
  }
  function kd(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        sl(t, l), a & 4 && In(5, l);
        break;
      case 1:
        if (sl(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (c) {
              Ut(l, l.return, c);
            }
          else {
            var n = Ea(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                n,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              Ut(
                l,
                l.return,
                c
              );
            }
          }
        a & 64 && Hd(l), a & 512 && al(l, l.return);
        break;
      case 3:
        if (sl(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            No(t, e);
          } catch (c) {
            Ut(l, l.return, c);
          }
        }
        break;
      case 27:
        e === null && a & 4 && qd(l);
      case 26:
      case 5:
        sl(t, l), e === null && a & 4 && Bs(l), a & 512 && al(l, l.return);
        break;
      case 12:
        sl(t, l);
        break;
      case 31:
        sl(t, l), a & 4 && Id(t, l);
        break;
      case 13:
        sl(t, l), a & 4 && Pd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = ug.bind(
          null,
          l
        ), qg(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || ae, !a) {
          var u = e !== null && e.memoizedState !== null || wt;
          e = ae, n = wt, ae = a, (wt = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), $e(
            t,
            l,
            a
          )) : sl(t, l), ae = e, wt = n;
        }
        break;
      case 30:
        sl(t, l), a & 512 && al(l, l.return);
        break;
      case 7:
        a & 512 && al(l, l.return);
      default:
        sl(t, l);
    }
  }
  function ks(t, e) {
    for (t = t.child; t !== null; )
      Fd(t, e), t = t.sibling;
  }
  function Fd(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = t.stateNode, u = t.memoizedProps.style, c = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (o) {
          Ut(t, t.return, o);
        }
        Fs(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, _t = !0;
        } catch (o) {
          Ut(t, t.return, o);
        }
        break;
      case 18:
        try {
          var s = t.stateNode;
          e ? Gm(s, !0) : Gm(t.stateNode, !1);
        } catch (o) {
          Ut(t, t.return, o);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && ks(t, e);
        break;
      default:
        ks(t, e);
    }
  }
  function Fs(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Fd(l, a);
              break t;
            case 22:
              l.memoizedState === null && Fs(l, a);
              break t;
            default:
              Fs(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function Wd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Wd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Ou(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Qt = null, je = !1;
  function Fe(t, e, l) {
    for (l = l.child; l !== null; )
      $d(t, e, l), l = l.sibling;
  }
  function $d(t, e, l) {
    if (Me && typeof Me.onCommitFiberUnmount == "function")
      try {
        Me.onCommitFiberUnmount(En, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        wt || re(l, e), Fe(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !wt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        wt || re(l, e), Pn(l);
        var a = Qt, n = je;
        Pl(l.type) && (Qt = l.stateNode, je = !1), Fe(
          t,
          e,
          l
        ), eh(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Qt = a, je = n;
        break;
      case 5:
        wt || re(l, e), Pn(l);
      case 6:
        if (l.tag === 6 && Pn(l), a = Qt, n = je, Qt = null, Fe(
          t,
          e,
          l
        ), Qt = a, je = n, Qt !== null)
          if (je)
            try {
              (Qt.nodeType === 9 ? Qt.body : Qt.nodeName === "HTML" ? Qt.ownerDocument.body : Qt).removeChild(l.stateNode), _t = !0;
            } catch (u) {
              Ut(
                l,
                e,
                u
              );
            }
          else
            try {
              Qt.removeChild(l.stateNode), _t = !0;
            } catch (u) {
              Ut(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Qt !== null && (je ? (t = Qt, qm(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), xn(t)) : qm(Qt, l.stateNode));
        break;
      case 4:
        a = Qt, n = je, Qt = l.stateNode.containerInfo, je = !0, Fe(
          t,
          e,
          l
        ), Qt = a, je = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Kl(2, l, e), wt || Kl(4, l, e), Fe(
          t,
          e,
          l
        );
        break;
      case 1:
        wt || (re(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Bd(
          l,
          e,
          a
        )), Fe(
          t,
          e,
          l
        );
        break;
      case 21:
        Fe(
          t,
          e,
          l
        );
        break;
      case 22:
        wt = (a = wt) || l.memoizedState !== null, Fe(
          t,
          e,
          l
        ), wt = a;
        break;
      case 30:
        re(l, e), Fe(
          t,
          e,
          l
        );
        break;
      case 7:
        wt || re(l, e), Fe(
          t,
          e,
          l
        );
        break;
      default:
        Fe(
          t,
          e,
          l
        );
    }
  }
  function Id(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        xn(t);
      } catch (l) {
        Ut(e, e.return, l);
      }
    }
  }
  function Pd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        xn(t);
      } catch (l) {
        Ut(e, e.return, l);
      }
  }
  function kv(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Jd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Jd()), e;
      default:
        throw Error(f(435, t.tag));
    }
  }
  function Ni(t, e) {
    var l = kv(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = ig.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function ye(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], c = t, s = e, o = s;
        t: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Pl(o.type)) {
                Qt = o.stateNode, je = !1;
                break t;
              }
              break;
            case 5:
              Qt = o.stateNode, je = !1;
              break t;
            case 3:
            case 4:
              Qt = o.stateNode.containerInfo, je = !0;
              break t;
          }
          o = o.return;
        }
        if (Qt === null) throw Error(f(160));
        $d(c, s, u), Qt = null, je = !1, c = u.alternate, c !== null && (c.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        tm(e, t, l), e = e.sibling;
  }
  var We = null;
  function tm(t, e, l) {
    var a = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var c = a[u];
            c.ref.impl = c.nextImpl;
          }
        ye(e, t, l), pe(t), n & 4 && (Kl(3, t, t.return), In(3, t), Kl(5, t, t.return));
        break;
      case 1:
        ye(e, t, l), pe(t), n & 512 && (wt || a === null || re(a, a.return)), n & 64 && ae && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = We, ye(e, t, l), pe(t), n & 512 && (wt || a === null || re(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (ae)
                  t.stateNode = Bm(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, n = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[Mn] || a[ue] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), fe(a, e, l), a[ue] = t, ee(a), e = a;
                        break t;
                      case "link":
                        if (u = ch(
                          "link",
                          "href",
                          n
                        ).get(e + (l.href || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (a = u[c], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              u.splice(c, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), fe(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = ch(
                          "meta",
                          "content",
                          n
                        ).get(e + (l.content || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (a = u[c], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              u.splice(c, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), fe(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(f(468, e));
                    }
                    a[ue] = t, ee(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                ae || wr(u, t.type, t.stateNode);
            else
              t.stateNode = ih(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || wt || e.parentNode.removeChild(e)) : n.count--, l === null ? ae || wr(u, t.type, t.stateNode) : ih(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && Ys(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ye(e, t, l), pe(t), n & 512 && (wt || a === null || re(a, a.return)), a !== null && n & 4 && Ys(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = il, il = !1, ye(e, t, l), il = u, pe(t), n & 512 && (wt || a === null || re(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ha(e, ""), _t = !0;
          } catch (N) {
            Ut(t, t.return, N);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Ys(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Ks = !0);
        break;
      case 6:
        if (ye(e, t, l), pe(t), n & 4) {
          if (t.stateNode === null)
            throw Error(f(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, _t = !0;
          } catch (N) {
            Ut(t, t.return, N);
          }
        }
        break;
      case 3:
        if (_t = !1, qi = null, u = We, We = ru(e.containerInfo), ye(e, t, l), We = u, pe(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            xn(e.containerInfo);
          } catch (N) {
            Ut(t, t.return, N);
          }
        Ks && (Ks = !1, em(t)), _t = !1;
        break;
      case 4:
        n = il, il = ae, a = xf(), u = We, We = ru(
          t.stateNode.containerInfo
        ), ye(e, t, l), pe(t), We = u, _t && tu && (Ei = !0), _t = a, il = n;
        break;
      case 12:
        ye(e, t, l), pe(t);
        break;
      case 31:
        ye(e, t, l), pe(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ni(t, e)));
        break;
      case 13:
        ye(e, t, l), pe(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (zi = Ne()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ni(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var s = ae, o = wt, x = il;
        ae = s || u, il = x || u, wt = o || c, ye(e, t, l), wt = o, il = x, ae = s, pe(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || c || ae || wt || (e = c || wt, l = ae, a = wt, ae = u || ae, wt = e, Jl(t, 2), ae = l, wt = a), !u && il || ks(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Ni(t, l))));
        break;
      case 19:
        ye(e, t, l), pe(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ni(t, e)));
        break;
      case 30:
        n & 512 && (wt || a === null || re(a, a.return)), n = xf(), u = tu, c = (l & 335544064) === l, s = t.memoizedProps, tu = c && gl(
          s.default,
          s.update
        ) !== "none", ye(e, t, l), pe(t), c && a !== null && _t && (t.flags |= 4), tu = u, _t = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (wt || a === null || re(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        ye(e, t, l), pe(t);
    }
  }
  function pe(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Ld(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (Hs(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (Us(n)) break;
          n = n.return;
        }
        var c = a;
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var s = l.stateNode, o = Ls(t);
            bi(
              t,
              o,
              s,
              c
            );
            break;
          case 5:
            var x = l.stateNode;
            l.flags & 32 && (Ha(x, ""), l.flags &= -33);
            var N = Ls(t);
            bi(
              t,
              N,
              x,
              c
            );
            break;
          case 3:
          case 4:
            var O = l.stateNode.containerInfo, p = Ls(t);
            qs(
              t,
              p,
              O,
              c
            );
            break;
          default:
            throw Error(f(161));
        }
      } catch (E) {
        Ut(t, t.return, E);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function em(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        em(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, bn = !0, e.reset(), bn = !1), t = t.sibling;
      }
  }
  function en(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        lm(e, t), e = e.sibling;
    else Kd(e);
  }
  function lm(t, e) {
    var l = t.alternate;
    if (l === null) Gs(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Js = cl = !1, Xd(), en(e, t), !cl && !Ei) {
            if (t = nl, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                Qm(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Js = !0;
          }
          nl = null;
          break;
        case 5:
          en(e, t);
          break;
        case 4:
          a = cl, cl = !1, en(e, t), cl && (Ei = !0), cl = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Gs(t, !1) : en(e, t));
          break;
        case 30:
          a = cl, n = Xd(), cl = !1, en(e, t), cl && (t.flags |= 4);
          var u = t.memoizedProps, c = t.stateNode;
          e = vl(u, c), c = vl(l.memoizedProps, c);
          var s = gl(u.default, u.update);
          s === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, Se = 0, e = Zs(
            t,
            l,
            e,
            c,
            s,
            u,
            !0
          ), Se !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (rn(
            t,
            t.memoizedProps.onUpdate
          ), nl = n) : n !== null && (n.push.apply(n, nl), nl = n), cl = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          en(e, t);
      }
  }
  function sl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        kd(t, e.alternate, e), e = e.sibling;
  }
  function Jl(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Kl(4, l, l.return), Jl(
            l,
            a
          );
          break;
        case 1:
          re(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Bd(
            l,
            l.return,
            n
          ), Jl(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && eh(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          re(l, l.return), l.tag !== 5 && l.tag !== 27 || Pn(l), Jl(
            l,
            a
          );
          break;
        case 6:
          Pn(l);
          break;
        case 26:
          re(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || wt || n.parentNode.removeChild(n), Jl(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Jl(
            l,
            a
          );
          break;
        case 30:
          re(l, l.return), Jl(
            l,
            a
          );
          break;
        case 7:
          re(l, l.return);
        default:
          Jl(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function $e(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, c = u.flags, s = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          $e(
            n,
            u,
            l
          ), In(4, u);
          break;
        case 1:
          if ($e(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (N) {
              Ut(a, a.return, N);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var o = a.stateNode;
            try {
              var x = n.shared.hiddenCallbacks;
              if (x !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < x.length; n++)
                  To(x[n], o);
            } catch (N) {
              Ut(a, a.return, N);
            }
          }
          s && c & 64 && Hd(u), al(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && qd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Yd(u), $e(
            n,
            u,
            l
          ), s && a === null && c & 4 && Bs(u), al(u, u.return);
          break;
        case 6:
          Yd(u);
          break;
        case 26:
          o = u.stateNode, u.memoizedState !== null || o === null || ae || wr(
            ru(o.ownerDocument),
            u.type,
            o
          ), $e(
            n,
            u,
            l
          ), s && a === null && c & 4 && Bs(u), al(u, u.return);
          break;
        case 12:
          $e(
            n,
            u,
            l
          );
          break;
        case 31:
          $e(
            n,
            u,
            l
          ), s && c & 4 && Id(n, u);
          break;
        case 13:
          $e(
            n,
            u,
            l
          ), s && c & 4 && Pd(n, u);
          break;
        case 22:
          u.memoizedState === null && $e(
            n,
            u,
            l
          ), al(u, u.return);
          break;
        case 30:
          $e(
            n,
            u,
            l
          ), al(u, u.return);
          break;
        case 7:
          al(u, u.return);
        default:
          $e(
            n,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Ws(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Ln(l));
  }
  function $s(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Ln(t));
  }
  function Ve(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        am(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && Zd(e);
  }
  function am(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && ji(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ve(
          t,
          e,
          l,
          a
        ), u & 2048 && In(9, e);
        break;
      case 1:
        Ve(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        Ve(
          t,
          e,
          l,
          a
        ), n && Js && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Ln(u)));
        break;
      case 12:
        if (u & 2048) {
          Ve(
            t,
            e,
            l,
            a
          ), u = e.stateNode;
          try {
            var c = e.memoizedProps, s = c.id, o = c.onPostCommit;
            typeof o == "function" && o(
              s,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (x) {
            Ut(e, e.return, x);
          }
        } else
          Ve(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        Ve(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        Ve(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = e.stateNode, s = e.alternate, e.memoizedState !== null ? (n && s !== null && s.memoizedState === null && ji(s), c._visibility & 2 ? Ve(
          t,
          e,
          l,
          a
        ) : eu(
          t,
          e
        )) : (n && s !== null && s.memoizedState !== null && ji(e), c._visibility & 2 ? Ve(
          t,
          e,
          l,
          a
        ) : (c._visibility |= 2, ln(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Ws(s, e);
        break;
      case 24:
        Ve(
          t,
          e,
          l,
          a
        ), u & 2048 && $s(e.alternate, e);
        break;
      case 30:
        n && (u = e.alternate, u !== null && (ul(u.child, !0), ul(e.child, !0))), Ve(
          t,
          e,
          l,
          a
        );
        break;
      default:
        Ve(
          t,
          e,
          l,
          a
        );
    }
  }
  function ln(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, c = e, s = l, o = a, x = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          ln(
            u,
            c,
            s,
            o,
            n
          ), In(8, c);
          break;
        case 23:
          break;
        case 22:
          var N = c.stateNode;
          c.memoizedState !== null ? N._visibility & 2 ? ln(
            u,
            c,
            s,
            o,
            n
          ) : eu(
            u,
            c
          ) : (N._visibility |= 2, ln(
            u,
            c,
            s,
            o,
            n
          )), n && x & 2048 && Ws(
            c.alternate,
            c
          );
          break;
        case 24:
          ln(
            u,
            c,
            s,
            o,
            n
          ), n && x & 2048 && $s(c.alternate, c);
          break;
        default:
          ln(
            u,
            c,
            s,
            o,
            n
          );
      }
      e = e.sibling;
    }
  }
  function eu(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            eu(l, a), n & 2048 && Ws(
              a.alternate,
              a
            );
            break;
          case 24:
            eu(l, a), n & 2048 && $s(a.alternate, a);
            break;
          default:
            eu(l, a);
        }
        e = e.sibling;
      }
  }
  var Ta = 8192;
  function Na(t, e, l) {
    if (t.subtreeFlags & Ta)
      for (t = t.child; t !== null; )
        nm(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function nm(t, e, l) {
    switch (t.tag) {
      case 26:
        Na(
          t,
          e,
          l
        ), t.flags & Ta && (t.memoizedState !== null ? ty(
          l,
          We,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && oh(l, t)));
        break;
      case 5:
        Na(
          t,
          e,
          l
        ), t.flags & Ta && (t = t.stateNode, (e & 335544128) === e && oh(l, t));
        break;
      case 3:
      case 4:
        var a = We;
        We = ru(t.stateNode.containerInfo), Na(
          t,
          e,
          l
        ), We = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Ta, Ta = 16777216, Na(
          t,
          e,
          l
        ), Ta = a) : Na(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & Ta) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, _e === null && (_e = /* @__PURE__ */ new Map()), _e.set(a, n);
        }
        Na(
          t,
          e,
          l
        );
        break;
      default:
        Na(
          t,
          e,
          l
        );
    }
  }
  function um(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function lu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          ne = a, cm(
            a,
            t
          );
        }
      um(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        im(t), t = t.sibling;
  }
  function im(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        lu(t), t.flags & 2048 && Kl(9, t, t.return);
        break;
      case 3:
        lu(t);
        break;
      case 12:
        lu(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Mi(t)) : lu(t);
        break;
      default:
        lu(t);
    }
  }
  function Mi(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          ne = a, cm(
            a,
            t
          );
        }
      um(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Kl(8, e, e.return), Mi(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Mi(e));
          break;
        default:
          Mi(e);
      }
      t = t.sibling;
    }
  }
  function cm(t, e) {
    for (; ne !== null; ) {
      var l = ne;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Kl(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Ln(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, ne = a;
      else
        t: for (l = t; ne !== null; ) {
          a = ne;
          var n = a.sibling, u = a.return;
          if (Wd(a), a === l) {
            ne = null;
            break t;
          }
          if (n !== null) {
            n.return = u, ne = n;
            break t;
          }
          ne = u;
        }
    }
  }
  var Fv = {
    getCacheForType: function(t) {
      var e = ie(kt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return ie(kt).controller.signal;
    }
  }, Wv = typeof WeakMap == "function" ? WeakMap : Map, Dt = 0, qt = null, St = null, Mt = 0, Rt = 0, De = null, kl = !1, an = !1, Is = !1, Nl = 0, Kt = 0, Fl = 0, Ma = 0, Ai = 0, we = 0, nn = 0, au = null, Ee = null, Ps = !1, zi = 0, sm = 0, Oi = 1 / 0, Ci = null, Wl = null, Vt = 0, Ie = null, Aa = null, rl = 0, tr = 0, er = null, rm = null, un = null, cn = null, sn = null, nu = 0, _i = null;
  function Re() {
    return (Dt & 2) !== 0 && Mt !== 0 ? Mt & -Mt : W.T !== null ? or() : of();
  }
  function fm() {
    if (we === 0)
      if ((Mt & 536870912) === 0 || xt) {
        var t = Nu;
        Nu <<= 1, (Nu & 3932160) === 0 && (Nu = 262144), we = t;
      } else we = 536870912;
    return t = ce.current, t !== null && (t.flags |= 32), we;
  }
  function rn(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Vm(
        vl(t.memoizedProps, l)
      )), cn === null && (cn = []), cn.push(e.bind(null, a));
    }
  }
  function Te(t, e, l) {
    (t === qt && (Rt === 2 || Rt === 9) || t.cancelPendingCommit !== null) && (fn(t, 0), $l(
      t,
      Mt,
      we,
      !1
    )), Nn(t, l), ((Dt & 2) === 0 || t !== qt) && (t === qt && ((Dt & 2) === 0 && (Ma |= l), Kt === 4 && $l(
      t,
      Mt,
      we,
      !1
    )), fl(t));
  }
  function om(t, e, l) {
    if ((Dt & 6) !== 0) throw Error(f(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Tn(t, e), n = a ? Pv(t, e) : ar(t, e, !0), u = a;
    do {
      if (n === 0) {
        an && !a && $l(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !$v(l)) {
          n = ar(t, e, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var c = 0;
          else
            c = t.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            e = c;
            t: {
              var s = t;
              n = au;
              var o = s.current.memoizedState.isDehydrated;
              if (o && (fn(s, c).flags |= 256), c = ar(
                s,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (Is && !o) {
                  s.errorRecoveryDisabledLanes |= u, Ma |= u, n = 4;
                  break t;
                }
                u = Ee, Ee = n, u !== null && (Ee === null ? Ee = u : Ee.push.apply(
                  Ee,
                  u
                ));
              }
              n = c;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          fn(t, 0), $l(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              $l(
                a,
                e,
                we,
                !kl
              );
              break t;
            case 2:
              Ee = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((e & 62914560) === e && (n = zi + 300 - Ne(), 10 < n)) {
            if ($l(
              a,
              e,
              we,
              !kl
            ), Au(a, 0, !0) !== 0) break t;
            rl = e, a.timeoutHandle = jr(
              dm.bind(
                null,
                a,
                l,
                Ee,
                Ci,
                Ps,
                e,
                we,
                Ma,
                nn,
                kl,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          dm(
            a,
            l,
            Ee,
            Ci,
            Ps,
            e,
            we,
            Ma,
            nn,
            kl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    fl(t);
  }
  function dm(t, e, l, a, n, u, c, s, o, x, N, O, p, E) {
    t.timeoutHandle = -1;
    var V = e.subtreeFlags, I = (u & 335544064) === u;
    if (O = null, (I || V & 8192 || (V & 16785408) === 16785408) && (O = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: tl
    }, _e = null, nm(
      e,
      u,
      O
    ), I && (V = O, I = t.containerInfo, I = (I.nodeType === 9 ? I : I.ownerDocument).__reactViewTransition, I != null && (V.count++, V.waitingForViewTransition = !0, V = du.bind(V), I.finished.then(V, V))), V = (u & 62914560) === u ? zi - Ne() : (u & 4194048) === u ? sm - Ne() : 0, V = ey(
      O,
      V
    ), V !== null)) {
      rl = u, t.cancelPendingCommit = V(
        xm.bind(
          null,
          t,
          e,
          u,
          l,
          a,
          n,
          c,
          s,
          o,
          x,
          N,
          O,
          null,
          p,
          E
        )
      ), $l(t, u, c, !x);
      return;
    }
    xm(
      t,
      e,
      u,
      l,
      a,
      n,
      c,
      s,
      o,
      x,
      N,
      O
    );
  }
  function $v(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!Oe(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function $l(t, e, l, a) {
    e = uf(t, e), e &= ~Ai, e &= ~Ma, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - Ae(n), c = 1 << u;
      a[u] = -1, n &= ~c;
    }
    l !== 0 && sf(t, l, e);
  }
  function Di() {
    return (Dt & 6) === 0 ? (uu(0), !1) : !0;
  }
  function lr() {
    if (St !== null) {
      if (Rt === 0)
        var t = St.return;
      else
        t = St, bl = ha = null, fs(t), Fa = null, Xn = 0, t = St;
      for (; t !== null; )
        Ud(t.alternate, t), t = t.return;
      St = null;
    }
  }
  function fn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, Sg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), rl = 0, lr(), qt = t, St = l = yl(t.current, null), Mt = e, Rt = 0, De = null, kl = !1, an = Tn(t, e), Is = !1, nn = we = Ai = Ma = Fl = Kt = 0, Ee = au = null, Ps = !1, Nl = uf(t, e), qu(), l;
  }
  function mm(t, e) {
    yt = null, W.H = oi, e === ka || e === $u ? (e = xo(), Rt = 3) : e === $c ? (e = xo(), Rt = 4) : Rt = e === Ns ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, De = e, St === null && (Kt = 1, di(
      t,
      qe(e, t.current)
    ));
  }
  function hm() {
    var t = ce.current;
    return t === null ? !0 : (Mt & 4194048) === Mt ? me === null : (Mt & 62914560) === Mt || (Mt & 536870912) !== 0 ? t === me : !1;
  }
  function vm() {
    var t = W.H;
    return W.H = oi, t === null ? oi : t;
  }
  function gm() {
    var t = W.A;
    return W.A = Fv, t;
  }
  function wi() {
    Kt = 4, kl || (Mt & 4194048) !== Mt && ce.current !== null || (an = !0), (Fl & 134217727) === 0 && (Ma & 134217727) === 0 || qt === null || $l(
      qt,
      Mt,
      we,
      !1
    );
  }
  function ar(t, e, l) {
    var a = Dt;
    Dt |= 2;
    var n = vm(), u = gm();
    (qt !== t || Mt !== e) && (Ci = null, fn(t, e)), e = !1;
    var c = Kt;
    t: do
      try {
        if (Rt !== 0 && St !== null) {
          var s = St, o = De;
          switch (Rt) {
            case 8:
              lr(), c = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ce.current === null && (e = !0);
              var x = Rt;
              if (Rt = 0, De = null, on(t, s, o, x), l && an) {
                c = 0;
                break t;
              }
              break;
            default:
              x = Rt, Rt = 0, De = null, on(t, s, o, x);
          }
        }
        Iv(), c = Kt;
        break;
      } catch (N) {
        mm(t, N);
      }
    while (!0);
    return e && t.shellSuspendCounter++, bl = ha = null, Dt = a, W.H = n, W.A = u, St === null && (qt = null, Mt = 0, qu()), c;
  }
  function Iv() {
    for (; St !== null; ) ym(St);
  }
  function Pv(t, e) {
    var l = Dt;
    Dt |= 2;
    var a = vm(), n = gm();
    qt !== t || Mt !== e ? (Ci = null, Oi = Ne() + 500, fn(t, e)) : an = Tn(
      t,
      e
    );
    t: do
      try {
        if (Rt !== 0 && St !== null) {
          e = St;
          var u = De;
          e: switch (Rt) {
            case 1:
              Rt = 0, De = null, on(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (po(u)) {
                Rt = 0, De = null, pm(e);
                break;
              }
              e = function() {
                Rt !== 2 && Rt !== 9 || qt !== t || (Rt = 7), fl(t);
              }, u.then(e, e);
              break t;
            case 3:
              Rt = 7;
              break t;
            case 4:
              Rt = 5;
              break t;
            case 7:
              po(u) ? (Rt = 0, De = null, pm(e)) : (Rt = 0, De = null, on(t, e, u, 7));
              break;
            case 5:
              var c = null;
              switch (St.tag) {
                case 26:
                  c = St.memoizedState;
                case 5:
                case 27:
                  var s = St;
                  if (c ? rh(c) : s.stateNode.complete) {
                    Rt = 0, De = null;
                    var o = s.sibling;
                    if (o !== null) St = o;
                    else {
                      var x = s.return;
                      x !== null ? (St = x, Ri(x)) : St = null;
                    }
                    break e;
                  }
              }
              Rt = 0, De = null, on(t, e, u, 5);
              break;
            case 6:
              Rt = 0, De = null, on(t, e, u, 6);
              break;
            case 8:
              lr(), Kt = 6;
              break t;
            default:
              throw Error(f(462));
          }
        }
        tg();
        break;
      } catch (N) {
        mm(t, N);
      }
    while (!0);
    return bl = ha = null, W.H = a, W.A = n, Dt = l, St !== null ? 0 : (qt = null, Mt = 0, qu(), Kt);
  }
  function tg() {
    for (; St !== null && !y0(); )
      ym(St);
  }
  function ym(t) {
    var e = wd(t.alternate, t, Nl);
    t.memoizedProps = t.pendingProps, e === null ? Ri(t) : St = e;
  }
  function pm(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Md(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          Mt
        );
        break;
      case 11:
        e = Md(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Mt
        );
        break;
      case 5:
        fs(e);
        var a = e;
        a === le && (xt ? (Ku(a), a.tag === 5 && a.stateNode != null && (Gt = a.stateNode)) : (Ku(a), xt = !0));
      default:
        Ud(l, e), e = St = io(e, Nl), e = wd(l, e, Nl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Ri(t) : St = e;
  }
  function on(t, e, l, a) {
    bl = ha = null, fs(e), Fa = null, Xn = 0;
    var n = e.return;
    try {
      if (Gv(
        t,
        n,
        e,
        l,
        Mt
      )) {
        Kt = 1, di(
          t,
          qe(l, t.current)
        ), St = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw St = n, u;
      Kt = 1, di(
        t,
        qe(l, t.current)
      ), St = null;
      return;
    }
    e.flags & 32768 ? (xt || a === 1 ? t = !0 : an || (Mt & 536870912) !== 0 ? t = !1 : (kl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ce.current, a !== null && a.tag === 13 && (a.flags |= 16384))), bm(e, t)) : Ri(e);
  }
  function Ri(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        bm(
          e,
          kl
        );
        return;
      }
      t = e.return;
      var l = Zv(
        e.alternate,
        e,
        Nl
      );
      if (l !== null) {
        St = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        St = e;
        return;
      }
      St = e = t;
    } while (e !== null);
    Kt === 0 && (Kt = 5);
  }
  function bm(t, e) {
    do {
      var l = Kv(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, St = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        St = t;
        return;
      }
      St = t = l;
    } while (t !== null);
    Kt = 6, St = null;
  }
  function xm(t, e, l, a, n, u, c, s, o, x, N, O) {
    t.cancelPendingCommit = null;
    do
      Ui();
    while (Vt !== 0);
    if ((Dt & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      t === qt && (St = qt = null, Mt = 0), Aa = e, Ie = t, rl = l, er = n, rm = a, eg(
        t,
        e,
        l,
        c,
        s,
        o,
        O
      );
    }
  }
  function eg(t, e, l, a, n, u, c) {
    var s = e.lanes | e.childLanes;
    if (tr = s, s |= Yc, A0(
      t,
      l,
      s,
      a,
      n,
      u
    ), cn = null, (l & 335544064) === l ? (sn = Ov(t), a = 10262) : (sn = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, cg(Eu, function() {
      return cr(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), xi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = W.T, W.T = null, n = dt.p, dt.p = 2, u = Dt, Dt |= 4;
      try {
        Jv(t, e, l);
      } finally {
        Dt = u, dt.p = n, W.T = a;
      }
    }
    Vt = 1, xi ? un = Ag(
      c,
      t.containerInfo,
      sn,
      nr,
      ur,
      ag,
      ir,
      cr,
      lg
    ) : (nr(), ur(), ir());
  }
  function lg(t) {
    if (Vt !== 0) {
      var e = Ie.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function ag() {
    Vt === 3 && (Vt = 0, lm(Aa, Ie), Vt = 4);
  }
  function nr() {
    if (Vt === 1) {
      Vt = 0;
      var t = Ie, e = Aa, l = rl, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = W.T, W.T = null;
        var n = dt.p;
        dt.p = 2;
        var u = Dt;
        Dt |= 4;
        try {
          tu = Ei = !1, tm(e, t, l), l = br;
          var c = Wf(t.containerInfo), s = l.focusedElem, o = l.selectionRange;
          if (c !== s && s && s.ownerDocument && Ff(
            s.ownerDocument.documentElement,
            s
          )) {
            if (o !== null && wc(s)) {
              var x = o.start, N = o.end;
              if (N === void 0 && (N = x), "selectionStart" in s)
                s.selectionStart = x, s.selectionEnd = Math.min(
                  N,
                  s.value.length
                );
              else {
                var O = s.ownerDocument || document, p = O && O.defaultView || window;
                if (p.getSelection) {
                  var E = p.getSelection(), V = s.textContent.length, I = Math.min(o.start, V), pt = o.end === void 0 ? I : Math.min(o.end, V);
                  !E.extend && I > pt && (c = pt, pt = I, I = c);
                  var b = kf(
                    s,
                    I
                  ), v = kf(
                    s,
                    pt
                  );
                  if (b && v && (E.rangeCount !== 1 || E.anchorNode !== b.node || E.anchorOffset !== b.offset || E.focusNode !== v.node || E.focusOffset !== v.offset)) {
                    var j = O.createRange();
                    j.setStart(b.node, b.offset), E.removeAllRanges(), I > pt ? (E.addRange(j), E.extend(v.node, v.offset)) : (j.setEnd(v.node, v.offset), E.addRange(j));
                  }
                }
              }
            }
            for (O = [], E = s; E = E.parentNode; )
              E.nodeType === 1 && O.push({
                element: E,
                left: E.scrollLeft,
                top: E.scrollTop
              });
            for (typeof s.focus == "function" && s.focus(), s = 0; s < O.length; s++) {
              var z = O[s];
              z.element.scrollLeft = z.left, z.element.scrollTop = z.top;
            }
          }
          bn = !!pr, br = pr = null;
        } finally {
          Dt = u, dt.p = n, W.T = a;
        }
      }
      t.current = e, Vt = 2;
    }
  }
  function ur() {
    if (Vt === 2) {
      Vt = 0;
      var t = Ie, e = Aa, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = W.T, W.T = null;
        var a = dt.p;
        dt.p = 2;
        var n = Dt;
        Dt |= 4;
        try {
          kd(t, e.alternate, e);
        } finally {
          Dt = n, dt.p = a, W.T = l;
        }
      }
      Vt = 3;
    }
  }
  function ir() {
    if (Vt === 4 || Vt === 3) {
      Vt = 0;
      var t = un;
      un = null, p0();
      var e = Ie, l = Aa, a = rl, n = rm, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Vt = 5 : (Vt = 0, Aa = Ie = null, Sm(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Wl = null), vc(a), l = l.stateNode, Me && typeof Me.onCommitFiberRoot == "function")
        try {
          Me.onCommitFiberRoot(
            En,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = W.T, u = dt.p, dt.p = 2, W.T = null;
        try {
          for (var c = e.onRecoverableError, s = 0; s < n.length; s++) {
            var o = n[s];
            c(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          W.T = l, dt.p = u;
        }
      }
      if (n = cn, c = sn, sn = null, n !== null && (cn = null, c === null && (c = []), t !== null))
        for (o = 0; o < n.length; o++)
          l = (0, n[o])(
            c
          ), l !== void 0 && t.finished.finally(l);
      (rl & 3) !== 0 && Ui(), fl(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === _i ? nu++ : (nu = 0, _i = e) : (nu = 0, _i = null), uu(0);
    }
  }
  function Sm(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Ln(e)));
  }
  function Ui() {
    return un !== null && (un.skipTransition(), un = null), nr(), ur(), ir(), cr();
  }
  function cr() {
    if (Vt !== 5) return !1;
    var t = Ie, e = tr;
    tr = 0;
    var l = vc(rl), a = W.T, n = dt.p;
    try {
      dt.p = 32 > l ? 32 : l, W.T = null, l = er, er = null;
      var u = Ie, c = rl;
      if (Vt = 0, Aa = Ie = null, rl = 0, (Dt & 6) !== 0) throw Error(f(331));
      var s = Dt;
      if (Dt |= 4, im(u.current), am(
        u,
        u.current,
        c,
        l
      ), Dt = s, uu(0, !1), Me && typeof Me.onPostCommitFiberRoot == "function")
        try {
          Me.onPostCommitFiberRoot(En, u);
        } catch {
        }
      return !0;
    } finally {
      dt.p = n, W.T = a, Sm(t, e);
    }
  }
  function jm(t, e, l) {
    e = qe(l, e), e = Ts(t.stateNode, e, 2), t = Xl(t, e, 2), t !== null && (Nn(t, 2), fl(t));
  }
  function Ut(t, e, l) {
    if (t.tag === 3)
      jm(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          jm(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Wl === null || !Wl.has(a))) {
            t = qe(l, t), l = pd(2), a = Xl(e, l, 2), a !== null && (bd(
              l,
              a,
              e,
              t
            ), Nn(a, 2), fl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function sr(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Wv();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (Is = !0, n.add(l), t = ng.bind(null, t, e, l), e.then(t, t));
  }
  function ng(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, qt === t && (Mt & l) === l && ((Kt === 4 || Kt === 3 && (Mt & 62914560) === Mt && 300 > Ne() - zi) && (Dt & 2) === 0 ? fn(t, 0) : Ai |= l, nn === Mt && (nn = 0)), fl(t);
  }
  function Em(t, e) {
    e === 0 && (e = cf()), t = oa(t, e), t !== null && (Nn(t, e), fl(t));
  }
  function ug(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), Em(t, l);
  }
  function ig(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, n = t.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    a !== null && a.delete(e), Em(t, l);
  }
  function cg(t, e) {
    return oc(t, e);
  }
  var dn = null, mn = null, rr = !1, Hi = !1, fr = !1, Il = 0;
  function fl(t) {
    t !== mn && t.next === null && (mn === null ? dn = mn = t : mn = mn.next = t), Hi = !0, rr || (rr = !0, rg());
  }
  function uu(t, e) {
    if (!fr && Hi) {
      fr = !0;
      do
        for (var l = !1, a = dn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var c = a.suspendedLanes, s = a.pingedLanes;
              u = (1 << 31 - Ae(42 | t) + 1) - 1, u &= n & ~(c & ~s), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, Am(a, u));
          } else
            u = Mt, u = Au(
              a,
              a === qt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || Tn(a, u) || (l = !0, Am(a, u));
          a = a.next;
        }
      while (l);
      fr = !1;
    }
  }
  function sg() {
    Tm();
  }
  function Tm() {
    Hi = rr = !1;
    var t = 0;
    Il !== 0 && xg() && (t = Il);
    for (var e = Ne(), l = null, a = dn; a !== null; ) {
      var n = a.next, u = Nm(a, e);
      u === 0 ? (a.next = null, l === null ? dn = n : l.next = n, n === null && (mn = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Hi = !0)), a = n;
    }
    Vt !== 0 && Vt !== 5 || uu(t), Il !== 0 && (Il = 0);
  }
  function Nm(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var c = 31 - Ae(u), s = 1 << c, o = n[c];
      o === -1 ? ((s & l) === 0 || (s & a) !== 0) && (n[c] = M0(s, e)) : o <= e && (t.expiredLanes |= s), u &= ~s;
    }
    if (e = qt, l = Mt, l = Au(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (Rt === 2 || Rt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && dc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Tn(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && dc(a), vc(l)) {
        case 2:
        case 8:
          l = af;
          break;
        case 32:
          l = Eu;
          break;
        case 268435456:
          l = nf;
          break;
        default:
          l = Eu;
      }
      return a = Mm.bind(null, t), l = oc(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && dc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Mm(t, e) {
    if (Vt !== 0 && Vt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Ui() && t.callbackNode !== l)
      return null;
    var a = Mt;
    return a = Au(
      t,
      t === qt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (om(t, a, e), Nm(t, Ne()), t.callbackNode != null && t.callbackNode === l ? Mm.bind(null, t) : null);
  }
  function Am(t, e) {
    if (Ui()) return null;
    om(t, e, !0);
  }
  function rg() {
    jg(function() {
      (Dt & 6) !== 0 ? oc(
        lf,
        sg
      ) : Tm();
    });
  }
  function or() {
    if (Il === 0) {
      var t = ya;
      t === 0 && (t = Tu, Tu <<= 1, (Tu & 261888) === 0 && (Tu = 256)), Il = t;
    }
    return Il;
  }
  function zm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Du(t);
  }
  function fg(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = zm(
        (n[be] || null).action
      ), c = a.submitter;
      c && (e = (e = c[be] || null) ? zm(e.formAction) : c.getAttribute("formAction"), e !== null && (u = e, c = null));
      var s = new Hu(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: s,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Il !== 0) {
                  var o = new FormData(n, c);
                  bs(
                    l,
                    {
                      pending: !0,
                      data: o,
                      method: n.method,
                      action: u
                    },
                    null,
                    o
                  );
                }
              } else
                typeof u == "function" && (s.preventDefault(), o = new FormData(n, c), bs(
                  l,
                  {
                    pending: !0,
                    data: o,
                    method: n.method,
                    action: u
                  },
                  u,
                  o
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var dr = 0; dr < Bc.length; dr++) {
    var mr = Bc[dr], og = mr.toLowerCase(), dg = mr[0].toUpperCase() + mr.slice(1);
    ke(
      og,
      "on" + dg
    );
  }
  ke(Pf, "onAnimationEnd"), ke(to, "onAnimationIteration"), ke(eo, "onAnimationStart"), ke("dblclick", "onDoubleClick"), ke("focusin", "onFocus"), ke("focusout", "onBlur"), ke(Sv, "onTransitionRun"), ke(jv, "onTransitionStart"), ke(Ev, "onTransitionCancel"), ke(lo, "onTransitionEnd"), Ra("onMouseEnter", ["mouseout", "mouseover"]), Ra("onMouseLeave", ["mouseout", "mouseover"]), Ra("onPointerEnter", ["pointerout", "pointerover"]), Ra("onPointerLeave", ["pointerout", "pointerover"]), sa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), sa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), sa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), sa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), sa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), sa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var iu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), mg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(iu)
  );
  function Om(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var c = a.length - 1; 0 <= c; c--) {
            var s = a[c], o = s.instance, x = s.currentTarget;
            if (s = s.listener, o !== u && n.isPropagationStopped())
              break t;
            u = s, n.currentTarget = x;
            try {
              u(n);
            } catch (N) {
              Lu(N);
            }
            n.currentTarget = null, u = o;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (s = a[c], o = s.instance, x = s.currentTarget, s = s.listener, o !== u && n.isPropagationStopped())
              break t;
            u = s, n.currentTarget = x;
            try {
              u(n);
            } catch (N) {
              Lu(N);
            }
            n.currentTarget = null, u = o;
          }
      }
    }
  }
  function jt(t, e) {
    var l = e[mf];
    l === void 0 && (l = e[mf] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (Cm(e, t, 2, !1), l.add(a));
  }
  function hr(t, e, l) {
    var a = 0;
    e && (a |= 4), Cm(
      l,
      t,
      a,
      e
    );
  }
  var Bi = "_reactListening" + Math.random().toString(36).slice(2);
  function vr(t) {
    if (!t[Bi]) {
      t[Bi] = !0, gf.forEach(function(l) {
        l !== "selectionchange" && (mg.has(l) || hr(l, !1, t), hr(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Bi] || (e[Bi] = !0, hr("selectionchange", !1, e));
    }
  }
  function Cm(t, e, l, a) {
    switch (bh(e)) {
      case 2:
        var n = uy;
        break;
      case 8:
        n = iy;
        break;
      default:
        n = Ur;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !Ec || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function gr(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var s = a.stateNode.containerInfo;
          if (s === n) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var o = c.tag;
              if ((o === 3 || o === 4) && c.stateNode.containerInfo === n)
                return;
              c = c.return;
            }
          for (; s !== null; ) {
            if (c = ca(s), c === null) return;
            if (o = c.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = u = c;
              continue t;
            }
            s = s.parentNode;
          }
        }
        a = a.return;
      }
    Of(function() {
      var x = u, N = Sc(l), O = [];
      t: {
        var p = ao.get(t);
        if (p !== void 0) {
          var E = Hu, V = t;
          switch (t) {
            case "keypress":
              if (Ru(l) === 0) break t;
            case "keydown":
            case "keyup":
              E = $0;
              break;
            case "focusin":
              V = "focus", E = Ac;
              break;
            case "focusout":
              V = "blur", E = Ac;
              break;
            case "beforeblur":
            case "afterblur":
              E = Ac;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              E = Df;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              E = L0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              E = lv;
              break;
            case Pf:
            case to:
            case eo:
              E = X0;
              break;
            case lo:
              E = nv;
              break;
            case "scroll":
            case "scrollend":
              E = B0;
              break;
            case "wheel":
              E = iv;
              break;
            case "copy":
            case "cut":
            case "paste":
              E = V0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              E = Rf;
              break;
            case "submit":
              E = tv;
              break;
            case "toggle":
            case "beforetoggle":
              E = sv;
          }
          var I = (e & 4) !== 0, pt = !I && (t === "scroll" || t === "scrollend"), b = I ? p !== null ? p + "Capture" : null : p;
          I = [];
          for (var v = x, j; v !== null; ) {
            var z = v;
            if (j = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || j === null || b === null || (z = zn(v, b), z != null && I.push(
              cu(v, z, j)
            )), pt) break;
            v = v.return;
          }
          0 < I.length && (p = new E(
            p,
            V,
            null,
            l,
            N
          ), O.push({ event: p, listeners: I }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (E = t === "mouseover" || t === "pointerover", p = t === "mouseout" || t === "pointerout", E && l !== xc && (V = l.relatedTarget || l.fromElement) && (ca(V) || V[_a]))
            break t;
          (p || E) && (V = N.window === N ? N : (E = N.ownerDocument) ? E.defaultView || E.parentWindow : window, p ? (E = l.relatedTarget || l.toElement, p = x, E = E ? ca(E) : null, E !== null && (pt = M(E), I = E.tag, E !== pt || I !== 5 && I !== 27 && I !== 6) && (E = null)) : (p = null, E = x), p !== E && (I = Df, z = "onMouseLeave", b = "onMouseEnter", v = "mouse", (t === "pointerout" || t === "pointerover") && (I = Rf, z = "onPointerLeave", b = "onPointerEnter", v = "pointer"), pt = p == null ? V : An(p), j = E == null ? V : An(E), V = new I(
            z,
            v + "leave",
            p,
            l,
            N
          ), V.target = pt, V.relatedTarget = j, z = null, ca(N) === x && (I = new I(
            b,
            v + "enter",
            E,
            l,
            N
          ), I.target = j, I.relatedTarget = pt, z = I), pt = z, I = p && E ? zt(
            p,
            E,
            hg
          ) : null, p !== null && _m(
            O,
            V,
            p,
            I,
            !1
          ), E !== null && pt !== null && _m(
            O,
            pt,
            E,
            I,
            !0
          )));
        }
        t: {
          if (p = x ? An(x) : window, E = p.nodeName && p.nodeName.toLowerCase(), E === "select" || E === "input" && p.type === "file")
            var J = Xf;
          else if (qf(p))
            if (Qf)
              J = pv;
            else {
              J = gv;
              var At = vv;
            }
          else
            E = p.nodeName, !E || E.toLowerCase() !== "input" || p.type !== "checkbox" && p.type !== "radio" ? x && bc(x.elementType) && (J = Xf) : J = yv;
          if (J && (J = J(t, x))) {
            Gf(
              O,
              J,
              l,
              N
            );
            break t;
          }
          At && At(t, p, x);
        }
        switch (At = x ? An(x) : window, t) {
          case "focusin":
            (qf(At) || At.contentEditable === "true") && (qa = At, Rc = x, Hn = null);
            break;
          case "focusout":
            Hn = Rc = qa = null;
            break;
          case "mousedown":
            Uc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Uc = !1, $f(O, l, N);
            break;
          case "selectionchange":
            if (xv) break;
          case "keydown":
          case "keyup":
            $f(O, l, N);
        }
        var ct;
        if (Oc)
          t: {
            switch (t) {
              case "compositionstart":
                var mt = "onCompositionStart";
                break t;
              case "compositionend":
                mt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                mt = "onCompositionUpdate";
                break t;
            }
            mt = void 0;
          }
        else
          La ? Yf(t, l) && (mt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (mt = "onCompositionStart");
        mt && (Uf && l.locale !== "ko" && (La || mt !== "onCompositionStart" ? mt === "onCompositionEnd" && La && (ct = Cf()) : (wl = N, Tc = "value" in wl ? wl.value : wl.textContent, La = !0)), At = Yi(x, mt), 0 < At.length && (mt = new wf(
          mt,
          t,
          null,
          l,
          N
        ), O.push({ event: mt, listeners: At }), ct ? mt.data = ct : (ct = Lf(l), ct !== null && (mt.data = ct)))), (ct = fv ? ov(t, l) : dv(t, l)) && (mt = Yi(x, "onBeforeInput"), 0 < mt.length && (At = new wf(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          N
        ), O.push({
          event: At,
          listeners: mt
        }), At.data = ct)), fg(
          O,
          t,
          x,
          l,
          N
        );
      }
      Om(O, e);
    });
  }
  function cu(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Yi(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = zn(t, l), n != null && a.unshift(
        cu(t, n, u)
      ), n = zn(t, e), n != null && a.push(
        cu(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function hg(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function _m(t, e, l, a, n) {
    for (var u = e._reactName, c = []; l !== null && l !== a; ) {
      var s = l, o = s.alternate, x = s.stateNode;
      if (s = s.tag, o !== null && o === a) break;
      s !== 5 && s !== 26 && s !== 27 || x === null || (o = x, n ? (x = zn(l, u), x != null && c.unshift(
        cu(l, x, o)
      )) : n || (x = zn(l, u), x != null && c.push(
        cu(l, x, o)
      ))), l = l.return;
    }
    c.length !== 0 && t.push({ event: e, listeners: c });
  }
  var vg = /\r\n?/g, gg = /\u0000|\uFFFD/g;
  function Dm(t) {
    return (typeof t == "string" ? t : "" + t).replace(vg, `
`).replace(gg, "");
  }
  function wm(t, e) {
    return e = Dm(e), Dm(t) === e;
  }
  function Ht(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Ha(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Ha(t, "" + a);
        else return;
        break;
      case "className":
        _u(t, "class", a);
        break;
      case "tabIndex":
        _u(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        _u(t, l, a);
        break;
      case "style":
        Af(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          _u(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Du(a), t.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (l === "formAction" ? (e !== "input" && Ht(t, e, "name", n.name, n, null), Ht(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ht(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ht(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ht(t, e, "encType", n.encType, n, null), Ht(t, e, "method", n.method, n, null), Ht(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Du(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = tl);
        return;
      case "onScroll":
        a != null && jt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && jt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(f(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(f(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = Du(a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(l) : t.setAttribute(l, a);
        break;
      case "popover":
        jt("beforetoggle", t), jt("toggle", t), Cu(t, "popover", a);
        break;
      case "xlinkActuate":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ml(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ml(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ml(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Cu(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = U0.get(l) || l, Cu(t, l, a);
        else return;
    }
    _t = !0;
  }
  function yr(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        Af(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(f(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(f(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ha(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ha(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && jt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && jt("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = tl);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!yf.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), e = t[be] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, a, n);
              break t;
            }
            _t = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : Cu(t, l, a);
          }
        return;
    }
    _t = !0;
  }
  function fe(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        jt("error", t), jt("load", t);
        var a = !1, n = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var c = l[u];
            if (c != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, e));
                default:
                  Ht(t, e, u, c, l, null);
              }
          }
        n && Ht(t, e, "srcSet", l.srcSet, l, null), a && Ht(t, e, "src", l.src, l, null);
        return;
      case "input":
        jt("invalid", t);
        var s = u = c = n = null, o = null, x = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var N = l[a];
            if (N != null)
              switch (a) {
                case "name":
                  n = N;
                  break;
                case "type":
                  c = N;
                  break;
                case "checked":
                  o = N;
                  break;
                case "defaultChecked":
                  x = N;
                  break;
                case "value":
                  u = N;
                  break;
                case "defaultValue":
                  s = N;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (N != null)
                    throw Error(f(137, e));
                  break;
                default:
                  Ht(t, e, a, N, l, null);
              }
          }
        Ef(
          t,
          u,
          s,
          o,
          x,
          c,
          n,
          !1
        );
        return;
      case "select":
        jt("invalid", t), a = c = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (s = l[n], s != null))
            switch (n) {
              case "value":
                u = s;
                break;
              case "defaultValue":
                c = s;
                break;
              case "multiple":
                a = s;
              default:
                Ht(t, e, n, s, l, null);
            }
        e = u, l = c, t.multiple = !!a, e != null ? Ua(t, !!a, e, !1) : l != null && Ua(t, !!a, l, !0);
        return;
      case "textarea":
        jt("invalid", t), u = n = a = null;
        for (c in l)
          if (l.hasOwnProperty(c) && (s = l[c], s != null))
            switch (c) {
              case "value":
                a = s;
                break;
              case "defaultValue":
                n = s;
                break;
              case "children":
                u = s;
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(f(91));
                break;
              default:
                Ht(t, e, c, s, l, null);
            }
        Nf(t, a, n, u);
        return;
      case "option":
        for (o in l)
          l.hasOwnProperty(o) && (a = l[o], a != null) && (o === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : Ht(t, e, o, a, l, null));
        return;
      case "dialog":
        jt("beforetoggle", t), jt("toggle", t), jt("cancel", t), jt("close", t);
        break;
      case "iframe":
      case "object":
        jt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < iu.length; a++)
          jt(iu[a], t);
        break;
      case "image":
        jt("error", t), jt("load", t);
        break;
      case "details":
        jt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        jt("error", t), jt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (x in l)
          if (l.hasOwnProperty(x) && (a = l[x], a != null))
            switch (x) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, e));
              default:
                Ht(t, e, x, a, l, null);
            }
        return;
      default:
        if (bc(e)) {
          for (N in l)
            l.hasOwnProperty(N) && (a = l[N], a !== void 0 && yr(
              t,
              e,
              N,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (s in l)
      l.hasOwnProperty(s) && (a = l[s], a != null && Ht(t, e, s, a, l, null));
  }
  var yg = {};
  function pg(t, e, l, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, u = null, c = null, s = null, o = null, x = null, N = null;
        for (E in l) {
          var O = l[E];
          if (l.hasOwnProperty(E) && O != null)
            switch (E) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = O;
              default:
                a.hasOwnProperty(E) || Ht(t, e, E, null, a, O);
            }
        }
        for (var p in a) {
          var E = a[p];
          if (O = l[p], a.hasOwnProperty(p) && (E != null || O != null))
            switch (p) {
              case "type":
                E !== O && (_t = !0), u = E;
                break;
              case "name":
                E !== O && (_t = !0), n = E;
                break;
              case "checked":
                E !== O && (_t = !0), x = E;
                break;
              case "defaultChecked":
                E !== O && (_t = !0), N = E;
                break;
              case "value":
                E !== O && (_t = !0), c = E;
                break;
              case "defaultValue":
                E !== O && (_t = !0), s = E;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(f(137, e));
                break;
              default:
                E !== O && Ht(
                  t,
                  e,
                  p,
                  E,
                  a,
                  O
                );
            }
        }
        yc(
          t,
          c,
          s,
          o,
          x,
          N,
          u,
          n
        );
        return;
      case "select":
        E = c = s = p = null;
        for (u in l)
          if (o = l[u], l.hasOwnProperty(u) && o != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                E = o;
              default:
                a.hasOwnProperty(u) || Ht(
                  t,
                  e,
                  u,
                  null,
                  a,
                  o
                );
            }
        for (n in a)
          if (u = a[n], o = l[n], a.hasOwnProperty(n) && (u != null || o != null))
            switch (n) {
              case "value":
                u !== o && (_t = !0), p = u;
                break;
              case "defaultValue":
                u !== o && (_t = !0), s = u;
                break;
              case "multiple":
                u !== o && (_t = !0), c = u;
              default:
                u !== o && Ht(
                  t,
                  e,
                  n,
                  u,
                  a,
                  o
                );
            }
        e = s, l = c, a = E, p != null ? Ua(t, !!l, p, !1) : !!a != !!l && (e != null ? Ua(t, !!l, e, !0) : Ua(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        E = p = null;
        for (s in l)
          if (n = l[s], l.hasOwnProperty(s) && n != null && !a.hasOwnProperty(s))
            switch (s) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ht(t, e, s, null, a, n);
            }
        for (c in a)
          if (n = a[c], u = l[c], a.hasOwnProperty(c) && (n != null || u != null))
            switch (c) {
              case "value":
                n !== u && (_t = !0), p = n;
                break;
              case "defaultValue":
                n !== u && (_t = !0), E = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(f(91));
                break;
              default:
                n !== u && Ht(t, e, c, n, a, u);
            }
        Tf(t, p, E);
        return;
      case "option":
        for (var V in l)
          p = l[V], l.hasOwnProperty(V) && p != null && !a.hasOwnProperty(V) && (V === "selected" ? t.selected = !1 : Ht(
            t,
            e,
            V,
            null,
            a,
            p
          ));
        for (o in a)
          p = a[o], E = l[o], a.hasOwnProperty(o) && p !== E && (p != null || E != null) && (o === "selected" ? (p !== E && (_t = !0), t.selected = p && typeof p != "function" && typeof p != "symbol") : Ht(
            t,
            e,
            o,
            p,
            a,
            E
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var I in l)
          p = l[I], l.hasOwnProperty(I) && p != null && !a.hasOwnProperty(I) && Ht(t, e, I, null, a, p);
        for (x in a)
          if (p = a[x], E = l[x], a.hasOwnProperty(x) && p !== E && (p != null || E != null))
            switch (x) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (p != null)
                  throw Error(f(137, e));
                break;
              default:
                Ht(
                  t,
                  e,
                  x,
                  p,
                  a,
                  E
                );
            }
        return;
      default:
        if (bc(e)) {
          for (var pt in l)
            p = l[pt], l.hasOwnProperty(pt) && p !== void 0 && !a.hasOwnProperty(pt) && yr(
              t,
              e,
              pt,
              void 0,
              a,
              p
            );
          for (N in a)
            p = a[N], E = l[N], !a.hasOwnProperty(N) || p === E || p === void 0 && E === void 0 || yr(
              t,
              e,
              N,
              p,
              a,
              E
            );
          return;
        }
    }
    for (var b in l)
      p = l[b], l.hasOwnProperty(b) && p != null && !a.hasOwnProperty(b) && Ht(t, e, b, null, a, p);
    for (O in a)
      p = a[O], E = l[O], !a.hasOwnProperty(O) || p === E || p == null && E == null || Ht(t, e, O, p, a, E);
  }
  function Rm(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function bg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, c = n.initiatorType, s = n.duration;
        if (u && s && Rm(c)) {
          for (c = 0, s = n.responseEnd, a += 1; a < l.length; a++) {
            var o = l[a], x = o.startTime;
            if (x > s) break;
            var N = o.transferSize, O = o.initiatorType;
            N && Rm(O) && (o = o.responseEnd, c += N * (o < s ? 1 : (s - x) / (o - x)));
          }
          if (--a, e += 8 * (u + c) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var pr = null, br = null;
  function su(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Um(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Hm(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function Bm(t, e, l, a) {
    return l = su(
      l
    ).createElement(t), l[ue] = a, l[be] = e, fe(l, t, e), ee(l), l;
  }
  function xr(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Sr = null;
  function xg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Sr ? !1 : (Sr = t, !0) : (Sr = null, !1);
  }
  var jr = typeof setTimeout == "function" ? setTimeout : void 0, Sg = typeof clearTimeout == "function" ? clearTimeout : void 0, Ym = typeof Promise == "function" ? Promise : void 0, Lm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : jr, jg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ym < "u" ? function(t) {
    return Ym.resolve(null).then(t).catch(Eg);
  } : jr;
  function Eg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Pl(t) {
    return t === "head";
  }
  function qm(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), xn(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Cr(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Cr(l);
          for (var u = l.firstChild; u; ) {
            var c = u.nextSibling, s = u.nodeName;
            u[Mn] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = c;
          }
        } else
          l === "body" && Cr(t.ownerDocument.body);
      l = n;
    } while (l);
    xn(e);
  }
  function Gm(t, e) {
    var l = t;
    t = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = a;
    } while (l);
  }
  function Xm(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var n = a = 0; n < e.length; n++) {
          var u = e[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function Qm(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function Tg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Er(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return Tg(e, l, t);
  }
  function Ng(t) {
    return t.documentElement.clientHeight;
  }
  function Mg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Ag(t, e, l, a, n, u, c, s, o) {
    var x = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var N = x.startViewTransition({
        update: function() {
          var p = x.defaultView, E = p.navigation && p.navigation.transition, V = x.fonts.status;
          a();
          var I = [];
          if (V === "loaded" && (Ng(x), x.fonts.status === "loading" && I.push(x.fonts.ready)), V = I.length, t !== null)
            for (var pt = t.suspenseyImages, b = 0, v = 0; v < pt.length; v++) {
              var j = pt[v];
              if (!j.complete) {
                var z = j.getBoundingClientRect();
                if (0 < z.bottom && 0 < z.right && z.top < p.innerHeight && z.left < p.innerWidth) {
                  if (b += fh(j), b > Gi) {
                    I.length = V;
                    break;
                  }
                  j = new Promise(
                    Mg.bind(j)
                  ), I.push(j);
                }
              }
            }
          if (0 < I.length)
            return p = Promise.race([
              Promise.all(I),
              new Promise(function(J) {
                return setTimeout(J, 500);
              })
            ]).then(n, n), (E ? Promise.allSettled([E.finished, p]) : p).then(u, u);
          if (n(), E)
            return E.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      x.__reactViewTransition = N;
      var O = [];
      return N.ready.then(
        function() {
          for (var p = x.documentElement.getAnimations({
            subtree: !0
          }), E = 0; E < p.length; E++) {
            var V = p[E], I = V.effect, pt = I.pseudoElement;
            if (pt != null && pt.startsWith("::view-transition")) {
              O.push(V), V = I.getKeyframes();
              for (var b = pt = void 0, v = !0, j = 0; j < V.length; j++) {
                var z = V[j], J = z.width;
                if (pt === void 0) pt = J;
                else if (pt !== J) {
                  v = !1;
                  break;
                }
                if (J = z.height, b === void 0) b = J;
                else if (b !== J) {
                  v = !1;
                  break;
                }
                delete z.width, delete z.height, z.transform === "none" && delete z.transform;
              }
              v && pt !== void 0 && b !== void 0 && (I.setKeyframes(V), v = getComputedStyle(
                I.target,
                I.pseudoElement
              ), v.width !== pt || v.height !== b) && (v = V[0], v.width = pt, v.height = b, v = V[V.length - 1], v.width = pt, v.height = b, I.setKeyframes(V));
            }
          }
          c();
        },
        function(p) {
          x.__reactViewTransition === N && (x.__reactViewTransition = null);
          try {
            typeof p == "object" && p !== null && p.name === "InvalidStateError" && (p.message === "View transition was skipped because document visibility state is hidden." || p.message === "Skipping view transition because document visibility state has become hidden." || p.message === "Skipping view transition because viewport size changed." || p.message === "Transition was aborted because of invalid state") && (p = null), p !== null && o(p);
          } finally {
            a(), n(), c();
          }
        }
      ), N.finished.finally(function() {
        for (var p = 0; p < O.length; p++)
          O[p].cancel();
        x.__reactViewTransition === N && (x.__reactViewTransition = null), s();
      }), N;
    } catch {
      return a(), n(), c(), null;
    }
  }
  function za(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  za.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : k({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, za.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, za.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Vm(t) {
    return {
      name: t,
      group: new za("group", t),
      imagePair: new za("image-pair", t),
      old: new za("old", t),
      new: new za("new", t)
    };
  }
  function Ue(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Ue.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Km(u, t, e, l) === -1) {
        var c = this, s = e;
        l != null && typeof l != "boolean" && l.once === !0 && (s = function(o) {
          c.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, o) : e.handleEvent(o);
        }), a !== null && (n = c.removeEventListener.bind(
          c,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = hn(l), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: s,
          cleanup: n
        }), d(
          this._fragmentFiber.child,
          !1,
          zg,
          t,
          s,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function zg(t, e, l, a) {
    return at(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Ue.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = Km(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var u = n.cleanup;
      n = hn(n.optionsOrUseCapture), d(
        this._fragmentFiber.child,
        !1,
        Og,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function Og(t, e, l, a) {
    return at(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function hn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Zm(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Km(t, e, l, a) {
    if (t.length === 0) return -1;
    a = Zm(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === l && Zm(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Ue.prototype.dispatchEvent = function(t) {
    var e = T(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = at(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            hn(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            hn(u.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Ue.prototype.focus = function(t) {
    d(
      this._fragmentFiber.child,
      !0,
      Jm,
      t,
      void 0,
      void 0
    );
  };
  function Jm(t, e) {
    return t.tag === 6 ? !1 : (t = at(t), Gg(t, e));
  }
  Ue.prototype.focusLast = function(t) {
    var e = [];
    d(
      this._fragmentFiber.child,
      !0,
      Tr,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !Jm(e[l], t); l--) ;
  };
  function Tr(t, e) {
    return e.push(t), !1;
  }
  Ue.prototype.blur = function() {
    var t = T(
      this._fragmentFiber
    );
    t !== null && (t = at(t), t = su(t).activeElement, t !== null && d(
      this._fragmentFiber.child,
      !1,
      Cg,
      t,
      void 0,
      void 0
    ));
  };
  function Cg(t, e) {
    return t.tag === 6 ? !1 : (t = at(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Ue.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), d(
      this._fragmentFiber.child,
      !1,
      _g,
      t,
      void 0,
      void 0
    );
  };
  function _g(t, e) {
    return t.tag === 6 || (t = at(t), e.observe(t)), !1;
  }
  Ue.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), d(
        this._fragmentFiber.child,
        !1,
        Dg,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < Pe.length; l++) {
        var a = Pe[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Pe[e++] = a;
      }
      Pe.length = e;
    }
  };
  function Dg(t, e) {
    return t.tag === 6 || (t = at(t), e.unobserve(t)), !1;
  }
  var Pe = [], Nr = !1;
  function wg(t, e, l) {
    Pe.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Nr || (Nr = !0, Xg(function() {
      Nr = !1;
      var a = Pe;
      Pe = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Ue.prototype.getClientRects = function() {
    var t = [];
    return d(
      this._fragmentFiber.child,
      !1,
      Rg,
      t,
      void 0,
      void 0
    ), t;
  };
  function Rg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = at(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Ue.prototype.getRootNode = function(t) {
    var e = T(
      this._fragmentFiber
    );
    return e === null ? this : at(e).getRootNode(t);
  }, Ue.prototype.compareDocumentPosition = function(t) {
    var e = T(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    d(
      this._fragmentFiber.child,
      !1,
      Tr,
      l,
      void 0,
      void 0
    );
    var a = at(e);
    if (l.length === 0) {
      if (l = a, w(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (l = e);
      }
      e = this._fragmentFiber;
      var n = a = l.compareDocumentPosition(t);
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = B(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = at(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = at(l[0]), n = at(l[l.length - 1]);
    var u = w(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = e.compareDocumentPosition(t), s = n.compareDocumentPosition(t), o = c & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s = a && u && c & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && n === t || o || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Ug(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Ug(t, e, l, a, n) {
    var u = ca(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              l = !0;
              break t;
            }
            u = u.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = n.ownerDocument, n === u || n === u.documentElement || n === u.body;
      t: {
        for (u = e, e = T(e); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== e && u.alternate !== e)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = zt(
      l,
      u,
      st
    ), e === null ? e = !1 : (d(
      e,
      !0,
      nt,
      u,
      l
    ), u = y, y = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = zt(
      a,
      u,
      st
    ), e === null ? e = !1 : (d(
      e,
      !0,
      tt,
      u,
      a
    ), u = y, P = y = null, e = u !== null)), e) : !1;
  }
  function km(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Ue.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(f(566));
    var e = [];
    d(
      this._fragmentFiber.child,
      !1,
      Tr,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = B(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || T(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = at(a), km(t, l);
        return;
      }
      if (a = at(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = at(n), km(n, l)) : at(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function Hg(t, e) {
    return t = at(t), Fm(t, e), !1;
  }
  function Fm(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Wm(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          hn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      for (var c = 0, s = 0; s < Pe.length; s++) {
        var o = Pe[s];
        (o.fragmentInstance !== e || o.observer !== u || o.instance !== t) && (Pe[c++] = o);
      }
      Pe.length = c, u.observe(t);
    }), Fm(t, e));
  }
  function Bg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          hn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      typeof u.rootMargin == "string" ? wg(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Mr(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Mr(l), Ou(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function Yg(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Mn])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = Ze(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Lg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Ze(t.nextSibling), t === null)) return null;
    return t;
  }
  function $m(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ze(t.nextSibling), t === null)) return null;
    return t;
  }
  function Ar(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function zr(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function qg(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var a = function() {
        e(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function Ze(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Or = null;
  function Im(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return Ze(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Pm(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Gg(t, e) {
    function l() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function Xg(t) {
    Lm(function() {
      Lm(function(e) {
        return t(e);
      });
    });
  }
  function th(t, e, l) {
    switch (e = su(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(f(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(f(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(f(454));
        return t;
      default:
        throw Error(f(451));
    }
  }
  function eh(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Ht(t, e, a, null, yg, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === tl && (t.onclick = null), Ou(t);
  }
  function Cr(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Ou(t);
  }
  var Ke = /* @__PURE__ */ new Map(), lh = /* @__PURE__ */ new Set();
  function ru(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ml = dt.d;
  dt.d = {
    f: Qg,
    r: Vg,
    D: Zg,
    C: Kg,
    L: Jg,
    m: kg,
    X: Wg,
    S: Fg,
    M: $g
  };
  function Qg() {
    var t = Ml.f(), e = Di();
    return t || e;
  }
  function Vg(t) {
    var e = Da(t);
    e !== null && e.tag === 5 && e.type === "form" ? nd(e) : Ml.r(t);
  }
  var vn = typeof document > "u" ? null : document;
  function ah(t, e, l) {
    var a = vn;
    if (a && typeof e == "string" && e) {
      var n = Ye(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), lh.has(n) || (lh.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), fe(e, "link", t), ee(e), a.head.appendChild(e)));
    }
  }
  function Zg(t) {
    Ml.D(t), ah("dns-prefetch", t, null);
  }
  function Kg(t, e) {
    Ml.C(t, e), ah("preconnect", t, e);
  }
  function Jg(t, e, l) {
    Ml.L(t, e, l);
    var a = vn;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Ye(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Ye(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Ye(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Ye(t) + '"]';
      var u = n;
      switch (e) {
        case "style":
          u = gn(t);
          break;
        case "script":
          u = yn(t);
      }
      if (!(Ke.has(u) || (t = k(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ke.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(fu(u)) || e === "script" && a.querySelector(ou(u))))) {
        var c = a.createElement("link");
        fe(c, "link", t), e === "style" && (c[zu] = !0, c.onload = c.onerror = function() {
          vf(c);
        }), ee(c), a.head.appendChild(c);
      }
    }
  }
  function kg(t, e) {
    Ml.m(t, e);
    var l = vn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Ye(a) + '"][href="' + Ye(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = yn(t);
      }
      if (!Ke.has(u) && (t = k({ rel: "modulepreload", href: t }, e), Ke.set(u, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(ou(u)))
              return;
        }
        a = l.createElement("link"), fe(a, "link", t), ee(a), l.head.appendChild(a);
      }
    }
  }
  function Fg(t, e, l) {
    Ml.S(t, e, l);
    var a = vn;
    if (a && t) {
      var n = wa(a).hoistableStyles, u = gn(t);
      e = e || "default";
      var c = n.get(u);
      if (!c) {
        var s = { loading: 0, preload: null };
        if (c = a.querySelector(
          fu(u)
        ))
          s.loading = 5;
        else {
          t = k(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ke.get(u)) && _r(t, l);
          var o = c = a.createElement("link");
          ee(o), fe(o, "link", t), o._p = new Promise(function(x, N) {
            o.onload = x, o.onerror = N;
          }), o.addEventListener("load", function() {
            s.loading |= 1;
          }), o.addEventListener("error", function() {
            s.loading |= 2;
          }), s.loading |= 4, Li(c, e, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: s
        }, n.set(u, c);
      }
    }
  }
  function Wg(t, e) {
    Ml.X(t, e);
    var l = vn;
    if (l && t) {
      var a = wa(l).hoistableScripts, n = yn(t), u = a.get(n);
      u || (u = l.querySelector(ou(n)), u || (t = k({ src: t, async: !0 }, e), (e = Ke.get(n)) && Dr(t, e), u = l.createElement("script"), ee(u), fe(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function $g(t, e) {
    Ml.M(t, e);
    var l = vn;
    if (l && t) {
      var a = wa(l).hoistableScripts, n = yn(t), u = a.get(n);
      u || (u = l.querySelector(ou(n)), u || (t = k({ src: t, async: !0, type: "module" }, e), (e = Ke.get(n)) && Dr(t, e), u = l.createElement("script"), ee(u), fe(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function nh(t, e, l, a) {
    var n = (n = ht.current) ? ru(n) : null;
    if (!n) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = gn(l.href), e = wa(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = gn(l.href);
          var u = wa(
            n
          ).hoistableStyles, c = u.get(t);
          if (c || (n = n.ownerDocument || n, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, c), (u = n.querySelector(
            fu(t)
          )) ? u._p || (c.instance = u, c.state.loading = 5) : (u = Ke.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ke.set(t, u)), Ig(
            n,
            t,
            u,
            c.state
          ))), e && a === null)
            throw Error(f(528, ""));
          return c;
        }
        if (e && a !== null)
          throw Error(f(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = yn(l), e = wa(
          n
        ).hoistableScripts, a = e.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(f(444, t));
    }
  }
  function gn(t) {
    return 'href="' + Ye(t) + '"';
  }
  function fu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function uh(t) {
    return k({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Ig(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[zu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[zu] = !0, e.onload = e.onerror = vf.bind(null, e), fe(e, "link", l), ee(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function yn(t) {
    return '[src="' + Ye(t) + '"]';
  }
  function ou(t) {
    return "script[async]" + t;
  }
  function ih(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Ye(l.href) + '"]'
          );
          if (a)
            return e.instance = a, ee(a), a;
          var n = k({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), ee(a), fe(a, "style", n), Li(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = gn(l.href);
          var u = t.querySelector(
            fu(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, ee(u), u;
          a = uh(l), (n = Ke.get(n)) && _r(a, n), u = (t.ownerDocument || t).createElement("link"), ee(u);
          var c = u;
          return c._p = new Promise(function(s, o) {
            c.onload = s, c.onerror = o;
          }), fe(u, "link", a), e.state.loading |= 4, Li(u, l.precedence, t), e.instance = u;
        case "script":
          return u = yn(l.src), (n = t.querySelector(
            ou(u)
          )) ? (e.instance = n, ee(n), n) : (a = l, (n = Ke.get(u)) && (a = k({}, l), Dr(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), ee(n), fe(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(f(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Li(a, l.precedence, t));
    return e.instance;
  }
  function Li(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, c = 0; c < a.length; c++) {
      var s = a[c];
      if (s.dataset.precedence === e) u = s;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function _r(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Dr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var qi = null;
  function ch(t, e, l) {
    if (qi === null) {
      var a = /* @__PURE__ */ new Map(), n = qi = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = qi, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[Mn] || u[ue] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = u.getAttribute(e) || "";
        c = t + c;
        var s = a.get(c);
        s ? s.push(u) : a.set(c, [u]);
      }
    }
    return a;
  }
  function wr(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Pg(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function sh(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function rh(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function fh(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function oh(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += fh(e), t.suspenseyImages.push(e)), t = ly.bind(t), e.decode().then(t, t));
  }
  function ty(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = gn(a.href), u = e.querySelector(
          fu(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = du.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, ee(u);
          return;
        }
        u = e.ownerDocument || e, a = uh(a), (n = Ke.get(n)) && _r(a, n), u = u.createElement("link"), ee(u);
        var c = u;
        c._p = new Promise(function(s, o) {
          c.onload = s, c.onerror = o;
        }), fe(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = du.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Gi = 0;
  function ey(t, e) {
    return t.stylesheets && t.count === 0 && Qi(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Qi(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Gi === 0 && (Gi = 62500 * bg());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Qi(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Gi ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function dh(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Qi(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function du() {
    this.count--, dh(this);
  }
  function ly() {
    this.imgCount--, dh(this);
  }
  var Xi = null;
  function Qi(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Xi = /* @__PURE__ */ new Map(), e.forEach(ay, t), Xi = null, du.call(t));
  }
  function ay(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Xi.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Xi.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var c = n[u];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (l.set(c.dataset.precedence, c), a = c);
        }
        a && l.set(null, a);
      }
      n = e.instance, c = n.getAttribute("data-precedence"), u = l.get(c) || a, u === a && l.set(null, n), l.set(c, n), this.count++, a = du.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var pn = {
    $$typeof: ft,
    Provider: null,
    Consumer: null,
    _currentValue: de,
    _currentValue2: de,
    _threadCount: 0
  };
  function ny(t, e, l, a, n, u, c, s, o) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = mc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = mc(0), this.hiddenUpdates = mc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function mh(t, e, l, a, n, u, c, s, o, x, N, O) {
    return t = new ny(
      t,
      e,
      l,
      c,
      o,
      x,
      N,
      O,
      s
    ), e = 1, u === !0 && (e |= 24), u = xe(3, null, null, e), t.current = u, u.stateNode = t, e = kc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, Ic(u), t;
  }
  function hh(t) {
    return t ? (t = Qa, t) : Qa;
  }
  function vh(t, e, l, a, n, u) {
    n = hh(n), a.context === null ? a.context = n : a.pendingContext = n, a = Gl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Xl(t, a, e), l !== null && (Te(l, t, e), Qn(l, t, e));
  }
  function gh(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Rr(t, e) {
    gh(t, e), (t = t.alternate) && gh(t, e);
  }
  function yh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = oa(t, 67108864);
      e !== null && Te(e, t, 67108864), Rr(t, 67108864);
    }
  }
  function ph(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Re();
      e = hc(e);
      var l = oa(t, e);
      l !== null && Te(l, t, e), Rr(t, e);
    }
  }
  var bn = !0;
  function uy(t, e, l, a) {
    var n = W.T;
    W.T = null;
    var u = dt.p;
    try {
      dt.p = 2, Ur(t, e, l, a);
    } finally {
      dt.p = u, W.T = n;
    }
  }
  function iy(t, e, l, a) {
    var n = W.T;
    W.T = null;
    var u = dt.p;
    try {
      dt.p = 8, Ur(t, e, l, a);
    } finally {
      dt.p = u, W.T = n;
    }
  }
  function Ur(t, e, l, a) {
    if (bn) {
      var n = Hr(a);
      if (n === null)
        gr(
          t,
          e,
          a,
          Vi,
          l
        ), xh(t, a);
      else if (sy(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (xh(t, a), e & 4 && -1 < cy.indexOf(t)) {
        for (; n !== null; ) {
          var u = Da(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var c = ia(u.pendingLanes);
                  if (c !== 0) {
                    var s = u;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; c; ) {
                      var o = 1 << 31 - Ae(c);
                      s.entanglements[1] |= o, c &= ~o;
                    }
                    fl(u), (Dt & 6) === 0 && (Oi = Ne() + 500, uu(0));
                  }
                }
                break;
              case 31:
              case 13:
                s = oa(u, 2), s !== null && Te(s, u, 2), Di(), Rr(u, 2);
            }
          if (u = Hr(a), u === null && gr(
            t,
            e,
            a,
            Vi,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        gr(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Hr(t) {
    return t = Sc(t), Br(t);
  }
  var Vi = null;
  function Br(t) {
    if (Vi = null, t = ca(t), t !== null) {
      var e = M(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = Y(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = H(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Vi = t, null;
  }
  function bh(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (b0()) {
          case lf:
            return 2;
          case af:
            return 8;
          case Eu:
          case x0:
            return 32;
          case nf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Yr = !1, ta = null, ea = null, la = null, mu = /* @__PURE__ */ new Map(), hu = /* @__PURE__ */ new Map(), aa = [], cy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function xh(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        ta = null;
        break;
      case "dragenter":
      case "dragleave":
        ea = null;
        break;
      case "mouseover":
      case "mouseout":
        la = null;
        break;
      case "pointerover":
      case "pointerout":
        mu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        hu.delete(e.pointerId);
    }
  }
  function vu(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = Da(e), e !== null && yh(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function sy(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return ta = vu(
          ta,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return ea = vu(
          ea,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return la = vu(
          la,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return mu.set(
          u,
          vu(
            mu.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, hu.set(
          u,
          vu(
            hu.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function Sh(t) {
    var e = ca(t.target);
    if (e !== null) {
      var l = M(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = Y(l), e !== null) {
            t.blockedOn = e, df(t.priority, function() {
              ph(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = H(l), e !== null) {
            t.blockedOn = e, df(t.priority, function() {
              ph(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Zi(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Hr(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        xc = a, l.target.dispatchEvent(a), xc = null;
      } else
        return e = Da(l), e !== null && yh(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function jh(t, e, l) {
    Zi(t) && l.delete(e);
  }
  function ry() {
    Yr = !1, ta !== null && Zi(ta) && (ta = null), ea !== null && Zi(ea) && (ea = null), la !== null && Zi(la) && (la = null), mu.forEach(jh), hu.forEach(jh);
  }
  function Ki(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Yr || (Yr = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      ry
    )));
  }
  var Ji = null;
  function Eh(t) {
    Ji !== t && (Ji = t, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        Ji === t && (Ji = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Br(a || l) === null)
              continue;
            break;
          }
          var u = Da(l);
          u !== null && (t.splice(e, 3), e -= 3, bs(
            u,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function xn(t) {
    function e(o) {
      return Ki(o, t);
    }
    ta !== null && Ki(ta, t), ea !== null && Ki(ea, t), la !== null && Ki(la, t), mu.forEach(e), hu.forEach(e);
    for (var l = 0; l < aa.length; l++) {
      var a = aa[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < aa.length && (l = aa[0], l.blockedOn === null); )
      Sh(l), l.blockedOn === null && aa.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], c = n[be] || null;
        if (typeof u == "function")
          c || Eh(l);
        else if (c) {
          var s = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, c = u[be] || null)
              s = c.formAction;
            else if (Br(n) !== null) continue;
          } else s = c.action;
          typeof s == "function" ? l[a + 1] = s : (l.splice(a, 3), a -= 3), Eh(l);
        }
      }
  }
  function Th() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(c) {
            return n = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      n !== null && (n(), n = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), n !== null && (n(), n = null);
      };
    }
  }
  function Lr(t) {
    this._internalRoot = t;
  }
  ki.prototype.render = Lr.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(f(409));
    var l = e.current, a = Re();
    vh(l, a, t, e, null, null);
  }, ki.prototype.unmount = Lr.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      vh(t.current, 2, null, t, null, null), Di(), e[_a] = null;
    }
  };
  function ki(t) {
    this._internalRoot = t;
  }
  ki.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = of();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < aa.length && e !== 0 && e < aa[l].priority; l++) ;
      aa.splice(l, 0, t), l === 0 && Sh(t);
    }
  };
  var Nh = m.version;
  if (Nh !== "19.3.1")
    throw Error(
      f(
        527,
        Nh,
        "19.3.1"
      )
    );
  dt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
    return t = G(e), t = t !== null ? C(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var fy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: W,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Fi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Fi.isDisabled && Fi.supportsFiber)
      try {
        En = Fi.inject(
          fy
        ), Me = Fi;
      } catch {
      }
  }
  return yu.createRoot = function(t, e) {
    if (!S(t)) throw Error(f(299));
    var l = !1, a = "", n = hd, u = vd, c = gd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError)), e = mh(
      t,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      u,
      c,
      Th
    ), t[_a] = e.current, vr(t), new Lr(e);
  }, yu.hydrateRoot = function(t, e, l) {
    if (!S(t)) throw Error(f(299));
    var a = !1, n = "", u = hd, c = vd, s = gd, o = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (c = l.onCaughtError), l.onRecoverableError !== void 0 && (s = l.onRecoverableError), l.formState !== void 0 && (o = l.formState)), e = mh(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      o,
      u,
      c,
      s,
      Th
    ), e.context = hh(null), l = e.current, a = Re(), a = hc(a), n = Gl(a), n.callback = null, Xl(l, n, a), l = a, e.current.lanes = l, Nn(e, l), fl(e), t[_a] = e.current, vr(t), new ki(e);
  }, yu.version = "19.3.1", yu;
}
var Uh;
function by() {
  if (Uh) return Xr.exports;
  Uh = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (m) {
        console.error(m);
      }
  }
  return r(), Xr.exports = py(), Xr.exports;
}
var xy = by();
const pu = `function solve(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
}`, Hh = [
  { name: "Arrays", x: 70, y: 70, line: "main" },
  { name: "Strings", x: 250, y: 70, line: "main" },
  { name: "Hashing", x: 430, y: 70, line: "main" },
  { name: "Stacks", x: 610, y: 70, line: "main" },
  { name: "Binary search", x: 770, y: 70, line: "main" },
  { name: "Linked lists", x: 250, y: 170, line: "exp" },
  { name: "Trees", x: 430, y: 170, line: "exp" },
  { name: "Dynamic programming", x: 650, y: 170, line: "exp" }
];
function Sy({ paused: r }) {
  const m = R.useRef(null), g = R.useRef(null), [f, S] = R.useState(!1), [M, Y] = R.useState(0);
  R.useEffect(() => {
    const D = new IntersectionObserver(
      (G) => {
        for (const C of G)
          C.isIntersecting && (C.target.classList.add("seen"), C.target === g.current && S(!0), D.unobserve(C.target));
      },
      { threshold: 0.15 }
    );
    return m.current?.querySelectorAll("section").forEach((G) => D.observe(G)), () => D.disconnect();
  }, []), R.useEffect(() => {
    const D = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (r || D) {
      Y(pu.length);
      return;
    }
    if (!f) return;
    let G = 0;
    const C = window.setInterval(() => {
      G = Math.min(pu.length, G + 4), Y(G), G >= pu.length && clearInterval(C);
    }, 32);
    return () => clearInterval(C);
  }, [f, r]);
  const H = M >= pu.length;
  return /* @__PURE__ */ i.jsx("section", { className: "guide", ref: m, "data-paused": r, children: /* @__PURE__ */ i.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ i.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((D) => /* @__PURE__ */ i.jsx("li", { children: D }, D)) }),
    /* @__PURE__ */ i.jsxs("section", { ref: g, className: "story-section", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "story-head", children: [
        /* @__PURE__ */ i.jsx("span", { className: "demo-badge", children: "Demo · Sample battle" }),
        /* @__PURE__ */ i.jsxs("h2", { children: [
          "Practice DSA, race a friend, ",
          /* @__PURE__ */ i.jsx("span", { children: "trade hints." })
        ] }),
        /* @__PURE__ */ i.jsx("p", { children: "Same problem, same clock. Watch a sample round play out from first keystroke to finish." })
      ] }),
      /* @__PURE__ */ i.jsxs(
        "div",
        {
          className: "story-stage",
          "data-active": f,
          "data-done": H,
          children: [
            /* @__PURE__ */ i.jsxs("div", { className: "story-editor panel", children: [
              /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "1 · Code in 5 languages" }),
              /* @__PURE__ */ i.jsxs("pre", { className: "story-code", "aria-label": "Sample solution code", children: [
                pu.slice(0, M),
                !H && !r && /* @__PURE__ */ i.jsx("span", { className: "caret-block" })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "story-side", children: [
              /* @__PURE__ */ i.jsxs("div", { className: "story-hint panel", children: [
                /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "2 · Hint in flight (Demo)" }),
                /* @__PURE__ */ i.jsxs("div", { className: "plane-lane", "aria-hidden": "true", children: [
                  /* @__PURE__ */ i.jsx("span", { children: "You" }),
                  /* @__PURE__ */ i.jsx("div", { className: "plane-wire", children: /* @__PURE__ */ i.jsx(
                    "svg",
                    {
                      className: "paper-plane",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      children: /* @__PURE__ */ i.jsx(
                        "path",
                        {
                          d: "M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z",
                          stroke: "currentColor",
                          strokeWidth: "1.8",
                          strokeLinejoin: "round"
                        }
                      )
                    }
                  ) }),
                  /* @__PURE__ */ i.jsx("span", { children: "Akira" })
                ] }),
                /* @__PURE__ */ i.jsx("p", { className: "bubble", children: "Akira · Try keeping seen numbers in a map." })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { className: "story-race panel", children: [
                /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "3 · Live race progress (Demo)" }),
                /* @__PURE__ */ i.jsxs("div", { className: "story-track", children: [
                  /* @__PURE__ */ i.jsx("span", { children: "You" }),
                  /* @__PURE__ */ i.jsx("div", { className: "train-track", children: /* @__PURE__ */ i.jsx("span", { className: "story-train lead", children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
                    /* @__PURE__ */ i.jsx(
                      "rect",
                      {
                        x: "2",
                        y: "2",
                        width: "18",
                        height: "7",
                        rx: "1",
                        fill: "currentColor"
                      }
                    ),
                    /* @__PURE__ */ i.jsx(
                      "rect",
                      {
                        x: "19",
                        y: "5",
                        width: "3",
                        height: "3",
                        fill: "var(--signal)"
                      }
                    )
                  ] }) }) })
                ] }),
                /* @__PURE__ */ i.jsxs("div", { className: "story-track", children: [
                  /* @__PURE__ */ i.jsx("span", { children: "Akira" }),
                  /* @__PURE__ */ i.jsx("div", { className: "train-track", children: /* @__PURE__ */ i.jsx("span", { className: "story-train", children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
                    /* @__PURE__ */ i.jsx(
                      "rect",
                      {
                        x: "2",
                        y: "2",
                        width: "18",
                        height: "7",
                        rx: "1",
                        fill: "currentColor"
                      }
                    ),
                    /* @__PURE__ */ i.jsx(
                      "rect",
                      {
                        x: "19",
                        y: "5",
                        width: "3",
                        height: "3",
                        fill: "var(--peach)"
                      }
                    )
                  ] }) }) })
                ] })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs("div", { className: "story-cta", children: [
        /* @__PURE__ */ i.jsx("a", { className: "action primary", href: "#battles", children: "Try a sample battle →" }),
        /* @__PURE__ */ i.jsx("a", { className: "action secondary", href: "#tournaments", children: "Explore tournaments" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("section", { className: "metro-section", children: [
      /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "25 original problems" }),
      /* @__PURE__ */ i.jsx("h2", { children: "Topics on the practice line" }),
      /* @__PURE__ */ i.jsx("p", { children: "Follow the metro line from fundamentals to dynamic programming. Every problem includes examples, constraints, and five-language starters." }),
      /* @__PURE__ */ i.jsx("div", { className: "metro-wrap", children: /* @__PURE__ */ i.jsxs(
        "svg",
        {
          className: "metro-map",
          viewBox: "0 0 860 220",
          role: "img",
          "aria-label": "Metro map of 8 DSA problem topics",
          children: [
            /* @__PURE__ */ i.jsx(
              "path",
              {
                className: "metro-line main",
                d: "M70 70 H770",
                fill: "none",
                strokeWidth: "6",
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ i.jsx(
              "path",
              {
                className: "metro-line exp",
                d: "M250 70 V170 H650",
                fill: "none",
                strokeWidth: "6",
                strokeLinecap: "round",
                strokeLinejoin: "round"
              }
            ),
            Hh.map((D) => /* @__PURE__ */ i.jsxs("g", { className: "metro-station", children: [
              /* @__PURE__ */ i.jsx(
                "circle",
                {
                  cx: D.x,
                  cy: D.y,
                  r: "10",
                  className: "station-dot " + D.line
                }
              ),
              /* @__PURE__ */ i.jsx(
                "text",
                {
                  x: D.x,
                  y: D.y + (D.y < 120 ? -22 : 28),
                  textAnchor: "middle",
                  children: D.name
                }
              )
            ] }, D.name))
          ]
        }
      ) }),
      /* @__PURE__ */ i.jsx("ul", { className: "metro-chips", "aria-label": "Problem topics", children: Hh.map((D) => /* @__PURE__ */ i.jsx("li", { children: /* @__PURE__ */ i.jsx("a", { href: "#problems", children: D.name }) }, D.name)) })
    ] }),
    /* @__PURE__ */ i.jsxs("section", { children: [
      /* @__PURE__ */ i.jsx("h2", { children: "FAQ" }),
      [
        [
          "Is an account needed?",
          "Explore with sample data in Guest Mode. To play together, both players need accounts on the same server."
        ],
        [
          "Which languages can I use?",
          "C, C++, Java, Python and JavaScript."
        ],
        [
          "Is code really judged?",
          "Local accounts can run supported problems against test cases. Guest battles are simulated and guest attempts are ungraded."
        ]
      ].map(([D, G]) => /* @__PURE__ */ i.jsxs("details", { children: [
        /* @__PURE__ */ i.jsx("summary", { children: D }),
        /* @__PURE__ */ i.jsx("p", { children: G })
      ] }, D))
    ] }),
    /* @__PURE__ */ i.jsxs("section", { children: [
      /* @__PURE__ */ i.jsx("h2", { children: "One problem closer." }),
      /* @__PURE__ */ i.jsx("a", { className: "action primary", href: "#problems", children: "Start practicing →" })
    ] }),
    /* @__PURE__ */ i.jsxs("footer", { children: [
      /* @__PURE__ */ i.jsxs("a", { className: "brand", href: "#home", children: [
        /* @__PURE__ */ i.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
        " CodeKar"
      ] }),
      /* @__PURE__ */ i.jsx("a", { href: "#problems", children: "Practice" }),
      /* @__PURE__ */ i.jsx("a", { href: "#history", children: "Submissions" }),
      /* @__PURE__ */ i.jsx(
        "a",
        {
          href: "#home",
          onClick: () => {
            document.querySelector(".shell .brand")?.focus(), window.scrollTo(0, 0);
          },
          children: "Back to top ↑"
        }
      )
    ] })
  ] }) });
}
function jy(r, m, g) {
  const f = r.getContext("2d"), S = matchMedia("(prefers-reduced-motion: reduce)");
  let M = !1, Y = !1, H, D, G = 0;
  const C = [0, 1].map((q) => Array.from({ length: q ? 86 : 245 }, () => [Math.random() * 1910, Math.random() * 1e3, Math.random()]));
  function d(q, rt) {
    const X = rt === 1;
    f.strokeStyle = X ? "#aadfff55" : "#86bfff33", f.lineWidth = X ? 1.7 : 1, f.beginPath();
    for (const [L, Q, bt] of C[rt]) {
      const et = (Q + q * ((X ? 750 : 330) + bt * 130)) % 1e3, ft = L - et * 0.21, A = (X ? 25 : 10) + bt * 9;
      f.moveTo(ft, et), f.lineTo(ft - A * 0.21, et + A);
    }
    if (f.stroke(), f.lineWidth = 1, !!X)
      for (let L = 0; L < 16; L++) {
        const Q = (q * 2.8 + L * 0.731) % 1;
        if (Q > 0.56) continue;
        const bt = 154 + L * 67 % 352, et = 854 - (bt - 154) * 0.035;
        for (const ft of [-1, 1]) B(bt + ft * Q * 12, et - 65 * Q * (0.56 - Q), 3, 2, "#c1eaff99");
      }
  }
  function T(q) {
    for (let rt = 0; rt < 26; rt++) {
      const X = 26 + rt % 5 * 7, L = q * 1.6 + rt * 3, Q = (rt * 173 + q * X) % 980, bt = (rt * 719 + q * X * 1.5) % 1760 + Math.sin(L) * 13 - 44, et = 2 + Math.abs(Math.cos(L)) * 6;
      B(bt, Q, et, 4, "#ea7586bb"), B(bt + 2, Q - 2, et * 0.6, 3, "#ffced3");
    }
  }
  let w = -1;
  function B(q, rt, X, L, Q) {
    f.fillStyle = Q, f.fillRect(Math.round(q), Math.round(rt), Math.round(X), Math.round(L));
  }
  function K(q, rt, X, L) {
    const Q = f.createRadialGradient(q, rt, 0, q, rt, X);
    Q.addColorStop(0, L), Q.addColorStop(1, "transparent"), f.fillStyle = Q, f.fillRect(q - X, rt - X, X * 2, X * 2);
  }
  function at(q, rt, X, L, Q) {
    const bt = Math.floor(q * 12) % 6, et = Math.max(0, 1 - Math.abs(Q - Math.round(Q)) * 6), ft = et * (2 - et) * 6, A = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][bt], U = "#080e21", Z = "#8296b9", ut = "#253755";
    f.save(), f.translate(rt, X), f.scale(L / 34, L / 34), B(-6, -1, 12, 1, "#0008"), f.translate(0, -ft - (bt % 3 === 0 ? 1 : 0));
    function it(gt, ot, Et, h, _) {
      const $ = Math.max(Math.abs(Et - gt), Math.abs(h - ot));
      for (let lt = 0; lt <= $; lt++) B(gt + (Et - gt) * lt / $, ot + (h - ot) * lt / $, 3, 3, _);
    }
    for (const gt of [0, 2]) {
      const ot = A[gt], Et = Math.round(ot / 2) + 1, h = gt ? U : ut;
      it(-2, -8, Et, -6, h), it(Et, -6, ot, A[gt + 1] - 3, h), B(ot, A[gt + 1] - 1, 4, 1, Z);
    }
    it(-2, -9, 1, -13, U), it(1, -12, -6, -10, ut), B(-3, -9, 6, 2, "#c23322"), B(0, -18, 7, 6, U), B(1, -19, 5, 1, Z), B(1, -16, 6, 2, "#f4a55c"), B(4, -16, 2, 1, "white"), B(-1, -13, 6, 2, "#ff492a");
    for (let gt = 0; gt < 13; gt++) {
      const ot = -13 - gt * 0.21 + Math.sin(q * 10 - gt * 0.6) * gt * 0.11;
      B(-gt, ot, 1, 2, gt < 7 ? "#ff5531" : "#dc2814");
    }
    it(2, -11, 5, -9, ut), B(6, -11, 2, 3, U), f.restore();
  }
  function y(q, rt) {
    const X = (q + 8) % 24, L = Math.floor((q + 8) / 24);
    m && X >= 6 && w !== L && (w = L, g(L));
    const Q = 3.04 - X * 0.19;
    if (Q < -1.65) return;
    const bt = (U) => 590 + 940 / Math.max(0.77, U), et = (U) => 710 + (U - 590) * 0.051, ft = (U) => (U - 590) * 0.205;
    function A(U, Z, ut, it, gt) {
      f.fillStyle = gt, f.beginPath(), f.moveTo(U, et(U) - ft(U) * ut), f.lineTo(Z, et(Z) - ft(Z) * ut), f.lineTo(Z, et(Z) - ft(Z) * it), f.lineTo(U, et(U) - ft(U) * it), f.closePath(), f.fill();
    }
    f.save(), f.beginPath(), f.rect(590, 440, 903, 330), f.clip(), f.globalAlpha = Math.min(1, X / 2);
    for (let U = 8; U >= 0; U--) {
      const Z = Q + U * 0.31, ut = bt(Z), it = bt(Z + 0.305);
      if (it >= 1493) continue;
      const gt = (ot) => it + (ut - it) * ot;
      A(it, ut, 1, 0, rt ? "#acb9be" : "#475568"), A(it, ut, 1, 0.97, "#bec7ce"), A(it, ut, 0.94, 0.88, "#253040"), A(it, ut, 0.25, 0.18, "#ec4931"), A(it, ut, 0.1, 0, "#142331");
      for (let ot = 0; ot < 9; ot++) {
        const Et = gt((ot + 0.14) / 9), h = gt((ot + 0.92) / 9);
        ot % 3 === 0 && A(Et, h, 0.86, 0.12, "#273648"), A(Et, h, 0.78, 0.41, "#0c1625"), A(Et + 1, h - 1, 0.75, 0.44, rt ? "#485c74" : ot % 2 ? "#ffda98" : "#ffba77"), A(Et, h, 0.56, 0.53, "#533c4477"), A((Et + h) / 2, (Et + h) / 2 + 1, 0.77, 0.42, "#242733"), !rt && ot % 3 === 1 && A(Et + 2, h - 2, 0.53, 0.44, "#6c4540");
      }
      if (U === 0) {
        const ot = ft(ut), Et = ot * 0.72, h = et(ut) - ot;
        B(ut, h, Et, ot, "#253340"), B(ut + 2, h + 3, Et - 4, ot * 0.69, "#080f1c"), B(ut + Et * 0.21, h + ot * 0.065, Et * 0.58, ot * 0.067, "#fa603f"), B(ut, h + ot * 0.73, Et, ot * 0.09, "#fa4425");
        for (const _ of [0.07, 0.57])
          B(ut + _ * Et, h + ot * 0.2, Et * 0.36, ot * 0.37, "#18283b"), B(ut + _ * Et, h + ot * 0.7, Et * 0.24, ot * 0.09, "#fff1cf"), K(ut + (_ + 0.12) * Et, h + ot * 0.75, Et * 0.38, "#ff9556cc");
      }
    }
    if (m) {
      const U = 4.25 - X * 0.31, Z = bt(Q + U * 0.31);
      U > 0 && Z < 1470 && at(q, Z, et(Z) - ft(Z), ft(Z), U);
    }
    f.restore();
  }
  function P(q, rt) {
    if (rt) return;
    const X = 520 + (q + 6) % 27 * 34, L = 205 - (X - 520) * 0.157;
    if (!(X >= 1220)) {
      f.save(), f.globalAlpha = Math.max(0, Math.min(1, (X - 520) / 130, (1220 - X) / 80));
      for (let Q = 0; Q < 12; Q++) B(X - 9 - Q * 5, L + 2 + Q * 0.8, 5, 1, "#d2e5ff" + (85 - Q * 6).toString(16).padStart(2, "0"));
      B(X - 10, L, 21, 3, "#111e32"), B(X - 9, L - 4, 3, 5, "#111e32"), B(X - 3, L - 3, 5, 9, "#111e32"), B(X + 9, L, 3, 2, "#ffeed5"), q % 1.8 < 0.24 && (B(X - 10, L - 5, 3, 3, "#ff5037"), K(X - 9, L - 4, 12, "#ff5037bb")), f.restore();
    }
  }
  function nt(q) {
    const rt = document.documentElement.dataset.theme === "light";
    f.clearRect(0, 0, 1672, 941), m && P(q, rt), rt || d(q, 0), y(q, rt);
    for (let X = 0; X < 17; X++) {
      const L = 739 + Math.sin(X * 0.27 - q * 3) * X * 0.42;
      B(208 - X * 2, L, 2, 12 - X * 0.6, rt ? "#cc2716" : "#b92114"), B(208 - X * 2, L, 2, 2, "#ff4627");
    }
    if (rt) {
      T(q);
      for (let X = 0; X < 5; X++) {
        const L = (q * 38 + 710 + X * 25) % 1800, Q = 145 + Math.abs(X - 2) * 12, bt = Math.sin(q * 6 + X) * 6;
        f.strokeStyle = "#2f4567", f.lineWidth = 2, f.beginPath(), f.moveTo(L - 8, Q + bt), f.lineTo(L, Q), f.lineTo(L + 8, Q + bt), f.stroke(), f.lineWidth = 1;
      }
    } else {
      f.globalAlpha = 0.68 + 0.23 * Math.sin(q * 2.4) + 0.08 * Math.sin(q * 13), K(1474, 350, 124, "#ff301642");
      for (let X = 0; X < 10; X++) {
        const L = 745 + X * 76, Q = 741 + (L - 745) * 0.082;
        f.globalAlpha = 0.25 + 0.2 * Math.sin(q * 3 + X * 1.7), B(L, Q, 7, 5, "#ffc496"), B(L - 2, Q + 8, 11, 2, "#ff835c");
      }
      f.globalAlpha = 0.45 + 0.3 * Math.cos(q * 2.3), K(307, 627, 32, "#ff472f"), K(1233, 29, 18, "#ff4828"), f.globalAlpha = 1, d(q, 1);
    }
  }
  function tt(q) {
    q - D >= 30 && (G += Math.min(q - D, 90) / 1e3 * (m ? 1 : 0.5), D = q, nt(G)), H = requestAnimationFrame(tt);
  }
  function st() {
    cancelAnimationFrame(H);
    const q = M || S.matches || !Y || document.hidden;
    nt(G), D = performance.now(), q || (H = requestAnimationFrame(tt));
  }
  const zt = new IntersectionObserver(([q]) => {
    Y = q.isIntersecting, st();
  });
  zt.observe(r);
  const k = new MutationObserver(st);
  return k.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", st), S.addEventListener("change", st), st(), { pause(q) {
    M = q, st();
  }, dispose() {
    cancelAnimationFrame(H), zt.disconnect(), k.disconnect(), document.removeEventListener("visibilitychange", st), S.removeEventListener("change", st);
  } };
}
var Ey = $h();
function kr(r) {
  const m = (r % 24 + 24) % 24;
  return m >= 5 && m < 8 ? "sunrise" : m >= 8 && m < 17 ? "day" : m >= 17 && m < 19 ? "sunset" : "night";
}
function Ih(r) {
  try {
    return localStorage.getItem("codekar:" + r);
  } catch {
    return null;
  }
}
const $i = kr((/* @__PURE__ */ new Date()).getHours()), Pi = Ih("theme");
let bu = Pi === "light" ? "light" : Pi === "dark" || $i === "night" ? "dark" : "light", Ph = Pi === "light" ? $i === "night" ? "day" : $i : Pi === "dark" ? "night" : $i;
const Fr = /* @__PURE__ */ new Set();
function t0(r) {
  return Fr.add(r), () => Fr.delete(r);
}
function e0() {
  return R.useSyncExternalStore(t0, () => bu);
}
function Ty() {
  return R.useSyncExternalStore(t0, () => Ph);
}
function Ny() {
  const r = e0(), m = Ty(), [g, f] = R.useState(() => Ih("dissolve") !== "false"), S = R.useRef(!1);
  R.useLayoutEffect(() => {
    document.documentElement.dataset.theme = r, document.documentElement.dataset.phase = m;
    try {
      localStorage.setItem("codekar:dissolve", String(g));
    } catch {
    }
  }, [r, m, g]);
  async function M(Y) {
    if (S.current) return;
    const H = () => {
      bu = bu === "light" ? "dark" : "light", Ph = bu === "dark" ? "night" : kr((/* @__PURE__ */ new Date()).getHours()) === "night" ? "day" : kr((/* @__PURE__ */ new Date()).getHours());
      try {
        localStorage.setItem("codekar:theme", bu);
      } catch {
      }
      Fr.forEach((C) => C());
    };
    if (!g || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      H();
      return;
    }
    S.current = !0;
    const D = My(Y.getBoundingClientRect()), G = document.startViewTransition(() => Ey.flushSync(H));
    try {
      await G.ready, document.documentElement.animate(D, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await G.finished;
      } finally {
        S.current = !1;
      }
    }
  }
  return [r, M, g, f];
}
function My(r) {
  const m = innerWidth, g = innerHeight, f = Math.max(18, Math.ceil(Math.max(m, g) / 52)), S = r.left + r.width / 2, M = r.top + r.height / 2, Y = Math.hypot(Math.max(S, m - S), Math.max(M, g - M)), H = 26, D = Array.from(
    { length: Math.ceil(g / f) },
    (G, C) => Array.from({ length: Math.ceil(m / f) }, (d, T) => {
      const w = Math.hypot(
        (T + 0.5) * f - S,
        (C + 0.5) * f - M
      );
      return Math.min(1, 0.74 * w / Y + 0.26 * Math.random());
    })
  );
  return Array.from({ length: H + 1 }, (G, C) => {
    let d = "M0 0Z";
    return D.forEach((T, w) => {
      let B = -1;
      for (let K = 0; K <= T.length; K++)
        K < T.length && T[K] <= C / H ? B < 0 && (B = K) : B >= 0 && (d += "M" + B * f + " " + w * f + "H" + K * f + "v" + f + "H" + B * f + "Z", B = -1);
    }), { clipPath: 'path("' + d + '")', easing: "steps(1, end)" };
  });
}
const Bh = [
  ["two-sum", "Two Sum", "Easy"],
  ["coin-change", "Coin Change", "Medium"],
  ["minimum-window", "Minimum Window", "Hard"],
  ["mirror-check", "Mirror Check", "Easy"]
];
function l0({
  home: r,
  paused: m,
  toggle: g
}) {
  const f = e0(), S = R.useRef(null), M = R.useRef(null), [Y, H] = R.useState(0), [D, G, C] = Bh[Y % Bh.length];
  R.useEffect(() => {
    const T = jy(S.current, r, H);
    return M.current = T, () => {
      T.dispose(), M.current = null;
    };
  }, [r]), R.useEffect(() => M.current?.pause(m), [m]);
  const d = m ? "Play animation" : "Pause animation";
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsxs("div", { className: "city", "aria-hidden": "true", children: [
      /* @__PURE__ */ i.jsx(
        "img",
        {
          className: f === "light" ? "day" : "night",
          src: f === "light" ? "assets/sunrise.webp" : "assets/midnight-clean.webp",
          alt: "",
          fetchPriority: "high"
        }
      ),
      r && /* @__PURE__ */ i.jsx("span", { className: "robot-gaze" }),
      /* @__PURE__ */ i.jsx("canvas", { ref: S, id: "world", width: "1672", height: "941" })
    ] }),
    r && /* @__PURE__ */ i.jsx("a", { href: "#problem/" + D, className: "departure", children: /* @__PURE__ */ i.jsxs("span", { children: [
      "Next stop: ",
      G,
      " · ",
      C
    ] }, Y) }),
    /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": d,
        title: d,
        onClick: g,
        children: m ? "▶" : "Ⅱ"
      }
    )
  ] });
}
const Yh = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case."
];
function Ay({ paused: r }) {
  const [m, g] = R.useState(0), [f, S] = R.useState(!1);
  return R.useEffect(() => {
    if (r) return;
    const M = matchMedia("(prefers-reduced-motion: reduce)");
    let Y;
    const H = window.setInterval(() => {
      document.hidden || M.matches || (S(!0), Y = window.setTimeout(() => {
        M.matches || g((D) => (D + 1) % Yh.length), S(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(H), clearTimeout(Y), S(!1);
    };
  }, [r]), /* @__PURE__ */ i.jsx("b", { id: "motivation", style: { opacity: f ? 0 : 1 }, children: Yh[m] });
}
let Ca = "", ac = "", Pr = 0, a0, n0;
function u0() {
  Ca && (nc(), window.dispatchEvent(new Event("signed-out")));
}
function Oa() {
  Ca && Date.now() >= Pr && u0();
}
function zy(r) {
  try {
    const m = r.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: g } = JSON.parse(atob(m));
    if (Number.isSafeInteger(g) && g * 1e3 > Date.now()) return g * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function nc() {
  clearTimeout(a0), clearTimeout(n0), Pr = 0, Ca = "", ac = "";
}
async function Ol(r, m, g = !0, f = "") {
  g && Oa();
  const S = Ca, M = { Accept: "application/json, text/plain" };
  if (g) {
    if (!S) throw Error("Log in to continue.");
    M.Authorization = "Bearer " + S;
  }
  f && (M["X-Demo"] = f), m && (M["Content-Type"] = "application/json");
  let Y;
  try {
    Y = await fetch("/api/" + r, {
      method: m ? "POST" : "GET",
      body: JSON.stringify(m),
      headers: M,
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(r === "arena" && m?.action === "attempt" ? 32e3 : 15e3)
    });
  } catch {
    throw Error(r === "arena" ? "Local arena unavailable." : m && g ? "Could not confirm submission. Check My submissions before retrying." : "Could not reach CodeKar. Check your connection and try again.");
  }
  if (g && S !== Ca) throw Error("Session changed.");
  if (!Y.ok)
    throw g && Y.status === 401 && u0(), Error({
      400: "Check the fields and try again.",
      401: g ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[Y.status] || "The server could not complete this request.");
  if (r === "auth/logout") return;
  if (m && r !== "auth/login" && r !== "arena") {
    if (Y.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
    return;
  }
  if (!Y.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
  let H;
  try {
    H = await Y.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (g && S !== Ca) throw Error("Session changed.");
  return H;
}
async function Oy(r, m) {
  const g = await Ol("arena", r, !m, m);
  if (g.error) throw Error(g.error);
  return g;
}
async function i0(r, m, g = () => !0) {
  const f = await Ol("auth/login", { username: r, password: m }, !1);
  if (typeof f?.token != "string" || typeof f.username != "string" || !f.username)
    throw Error("Incomplete login response.");
  if (!g()) return;
  const S = zy(f.token);
  nc(), Pr = S;
  const M = S - Date.now();
  a0 = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, M - 12e4)), n0 = setTimeout(Oa, M + 10), Ca = f.token, ac = f.username;
}
const c0 = (r) => Ol("auth/register", r, !1), s0 = () => Ol("auth/logout", {});
function uc(r) {
  if (!r) throw Error("Unexpected data from CodeKar. Try again.");
}
const r0 = (r) => Number.isSafeInteger(r) && r > 0, f0 = (r) => Su(r?.slug) && typeof r.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(r.difficulty);
async function Cy() {
  const r = await Ol("problems");
  return uc(Array.isArray(r) && r.every(f0)), r;
}
async function _y() {
  const r = await Ol("users/me/submissions");
  return uc(Array.isArray(r) && r.every((m) => r0(m?.id) && typeof m.language == "string" && typeof m.verdict == "string")), r;
}
async function Dy(r) {
  if (!r0(r)) throw Error("Invalid submission.");
  const m = await Ol("submissions/" + r);
  return uc(m?.id === r && Su(m.problemSlug) && typeof m.code == "string"), m;
}
function Su(r) {
  return typeof r == "string" && /^[a-z0-9-]{1,220}$/i.test(r);
}
async function wy(r) {
  if (!Su(r)) throw Error("Invalid problem link.");
  const m = await Ol("problems/" + r);
  return uc(f0(m) && m.slug === r && typeof m.statement == "string"), m;
}
async function Ry(r, m, g) {
  if (!Su(r)) throw Error("Invalid problem.");
  await Ol("problems/" + r + "/submissions", { language: m, code: g });
}
const Uy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: Oy,
  checkExpiry: Oa,
  clearSession: nc,
  history: _y,
  listProblems: Cy,
  login: i0,
  logout: s0,
  problem: wy,
  register: c0,
  submission: Dy,
  submit: Ry,
  get username() {
    return ac;
  },
  validSlug: Su
}, Symbol.toStringTag, { value: "Module" })), Ii = document.documentElement.dataset.preview === "true";
function Hy({ motion: r }) {
  return /* @__PURE__ */ i.jsxs("section", { className: r.paused ? "hero still" : "hero", children: [
    /* @__PURE__ */ i.jsx(l0, { home: !0, ...r }),
    /* @__PURE__ */ i.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ i.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ i.jsx(Ay, { paused: r.paused })
      ] }),
      /* @__PURE__ */ i.jsxs("h1", { className: "hero-title", children: [
        /* @__PURE__ */ i.jsx("strong", { children: "Less scroll." }),
        " ",
        /* @__PURE__ */ i.jsx("span", { children: "More code." })
      ] }),
      /* @__PURE__ */ i.jsx("p", { className: "hero-description", children: Ii ? "Practice in five languages. Try a battle against a simulated opponent." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
      /* @__PURE__ */ i.jsxs("div", { className: "hero-actions", children: [
        /* @__PURE__ */ i.jsx("a", { href: "#problems", className: "btn-primary", children: "Start practicing →" }),
        /* @__PURE__ */ i.jsx("a", { className: "btn-secondary", href: "#battles", children: "Try a battle" })
      ] })
    ] })
  ] });
}
function By({
  signup: r,
  motion: m,
  notice: g,
  done: f
}) {
  const [S, M] = R.useState(!1), [Y, H] = R.useState(!1), [D, G] = R.useState(g), C = R.useRef(!0);
  R.useEffect(
    () => () => {
      C.current = !1;
    },
    []
  );
  async function d(T) {
    if (T.preventDefault(), S || Ii) return;
    const w = Object.fromEntries(new FormData(T.currentTarget)), B = String(w.password);
    if (!B.trim() || B.length < 8 || B.length > 24 || new TextEncoder().encode(B).length > 72) {
      G(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), T.currentTarget.querySelector("#password")?.focus();
      return;
    }
    M(!0), G("");
    try {
      r ? await c0(w) : await i0(w.username, B, () => C.current), C.current && f(r);
    } catch (K) {
      C.current && G(String(K));
    } finally {
      C.current && M(!1);
    }
  }
  return /* @__PURE__ */ i.jsxs("section", { id: "auth", children: [
    /* @__PURE__ */ i.jsx(l0, { home: !1, ...m }),
    /* @__PURE__ */ i.jsxs("div", { className: "auth-card", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ticket-line", children: [
        /* @__PURE__ */ i.jsx("img", { width: "36", height: "36", src: "assets/byte.svg", alt: "" }),
        /* @__PURE__ */ i.jsx("span", { children: "Practice club" })
      ] }),
      /* @__PURE__ */ i.jsx("h1", { id: "auth-title", children: r ? "Create account" : "Welcome back." }),
      /* @__PURE__ */ i.jsx("p", { id: "intro", children: Ii ? "Sign-in is unavailable on this preview. Continue as a guest." : r ? "Choose a username with letters, numbers or underscores." : "Log in to pick up where you left off." }),
      /* @__PURE__ */ i.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
        /* @__PURE__ */ i.jsx("b", { "aria-hidden": "true", children: "G" }),
        " Sign in with Google ",
        /* @__PURE__ */ i.jsx("small", { children: "Preview" })
      ] }),
      /* @__PURE__ */ i.jsxs("form", { onSubmit: d, method: "post", id: "credentials", children: [
        /* @__PURE__ */ i.jsxs("fieldset", { disabled: Ii || S, children: [
          /* @__PURE__ */ i.jsxs("label", { children: [
            "Username",
            /* @__PURE__ */ i.jsx(
              "input",
              {
                name: "username",
                pattern: "[A-Za-z0-9_]+",
                title: "Use letters, numbers or underscores",
                required: !0,
                maxLength: 32,
                autoComplete: "username",
                placeholder: "Your username"
              }
            )
          ] }),
          r && /* @__PURE__ */ i.jsxs("label", { id: "email-row", children: [
            "Email",
            /* @__PURE__ */ i.jsx(
              "input",
              {
                name: "email",
                type: "email",
                required: !0,
                autoComplete: "email",
                maxLength: 200,
                placeholder: "you@example.com"
              }
            )
          ] }),
          /* @__PURE__ */ i.jsx("label", { htmlFor: "password", children: "Password" }),
          /* @__PURE__ */ i.jsxs("span", { className: "password", children: [
            /* @__PURE__ */ i.jsx(
              "input",
              {
                id: "password",
                type: Y ? "text" : "password",
                required: !0,
                name: "password",
                minLength: 8,
                maxLength: 24,
                placeholder: "8–24 characters",
                autoComplete: r ? "new-password" : "current-password"
              }
            ),
            /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                id: "show",
                "aria-controls": "password",
                onClick: () => H(!Y),
                "aria-label": Y ? "Hide password" : "Show password",
                children: Y ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ i.jsx("button", { className: "action primary", id: "authenticate", children: S ? "Please wait…" : r ? "Create account" : "Log in" })
        ] }),
        /* @__PURE__ */ i.jsx("p", { role: "status", id: "auth-status", children: D })
      ] }),
      /* @__PURE__ */ i.jsx("span", { id: "prompt", children: r ? "Already have an account?" : "New to CodeKar?" }),
      " ",
      /* @__PURE__ */ i.jsx("a", { id: "switch", href: r ? "#login" : "#signup", children: r ? "Log in" : "Create account" }),
      /* @__PURE__ */ i.jsx("div", { className: "ticket-bottom", children: /* @__PURE__ */ i.jsx("a", { className: "action primary", href: "#guest", children: "Continue as guest ↗" }) })
    ] })
  ] });
}
const Yy = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function Ly({
  page: r,
  session: m
}) {
  const [g, f] = R.useState(
    null
  ), [S, M, Y, H] = Ny(), D = R.useRef(null), G = R.useRef(null), C = R.useRef(null), d = R.useRef(null), [T, w] = R.useState({
    x: 0,
    visible: !1
  }), { username: B, guest: K, onLogout: at } = m, y = g === "profile" || g === "settings", P = r === "studio" ? "problems" : r, nt = () => f(null);
  return R.useEffect(nt, [r, B]), R.useLayoutEffect(() => {
    const tt = G.current;
    if (!tt) return;
    const st = () => {
      const k = tt.querySelector(
        'a[aria-current="page"]'
      );
      if (!k || tt.offsetParent === null) {
        w((rt) => rt.visible ? { x: 0, visible: !1 } : rt);
        return;
      }
      const q = Math.round(k.offsetLeft + k.offsetWidth / 2);
      w({ x: q, visible: !0 });
    };
    st();
    const zt = new ResizeObserver(st);
    return zt.observe(tt), () => zt.disconnect();
  }, [P]), R.useEffect(() => {
    if (!g) return;
    function tt(k) {
      D.current?.contains(k.target) || nt();
    }
    function st(k) {
      k.key === "Escape" && (nt(), (g === "mobile" ? C : d).current?.focus());
    }
    const zt = matchMedia("(max-width: 1020px)");
    return zt.addEventListener("change", nt), document.addEventListener("pointerdown", tt), document.addEventListener("focusin", tt), document.addEventListener("keydown", st), () => {
      zt.removeEventListener("change", nt), document.removeEventListener("pointerdown", tt), document.removeEventListener("focusin", tt), document.removeEventListener("keydown", st);
    };
  }, [g]), /* @__PURE__ */ i.jsx("header", { className: "shell", children: /* @__PURE__ */ i.jsxs(
    "nav",
    {
      ref: D,
      "aria-label": "Main",
      onClick: (tt) => {
        tt.target instanceof Element && tt.target.closest("a") && nt();
      },
      children: [
        /* @__PURE__ */ i.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ i.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            ref: C,
            className: "nav-icon mobile-toggle",
            "aria-label": "Navigation menu",
            "aria-controls": "destinations",
            "aria-expanded": g === "mobile",
            onClick: () => f(g === "mobile" ? null : "mobile"),
            children: /* @__PURE__ */ i.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx(
              "path",
              {
                d: g === "mobile" ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"
              }
            ) })
          }
        ),
        /* @__PURE__ */ i.jsxs(
          "div",
          {
            id: "destinations",
            ref: G,
            className: "links",
            "data-open": g === "mobile",
            children: [
              Yy.map(([tt, st]) => /* @__PURE__ */ i.jsx(
                "a",
                {
                  href: "#" + tt,
                  "aria-current": P === tt ? "page" : void 0,
                  children: st
                },
                tt
              )),
              /* @__PURE__ */ i.jsx(
                "span",
                {
                  className: "nav-train",
                  "aria-hidden": "true",
                  "data-visible": T.visible,
                  style: { transform: `translateX(${T.x}px)` },
                  children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", children: [
                    /* @__PURE__ */ i.jsx(
                      "rect",
                      {
                        x: "2",
                        y: "2",
                        width: "18",
                        height: "7",
                        rx: "1",
                        fill: "currentColor"
                      }
                    ),
                    /* @__PURE__ */ i.jsx("rect", { x: "4", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
                    /* @__PURE__ */ i.jsx("rect", { x: "9", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
                    /* @__PURE__ */ i.jsx("rect", { x: "14", y: "4", width: "4", height: "2", fill: "var(--peach)" }),
                    /* @__PURE__ */ i.jsx("rect", { x: "19", y: "5", width: "3", height: "3", fill: "var(--signal)" }),
                    /* @__PURE__ */ i.jsx("rect", { x: "5", y: "9", width: "3", height: "2", fill: "var(--mute)" }),
                    /* @__PURE__ */ i.jsx("rect", { x: "14", y: "9", width: "3", height: "2", fill: "var(--mute)" })
                  ] })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ i.jsxs("div", { className: "account", children: [
          /* @__PURE__ */ i.jsx(
            "button",
            {
              type: "button",
              className: "nav-icon",
              id: "theme",
              "aria-label": "Switch to " + (S === "dark" ? "light" : "dark") + " mode",
              onClick: (tt) => {
                nt(), M(tt.currentTarget);
              },
              children: /* @__PURE__ */ i.jsxs(
                "svg",
                {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.8",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  children: [
                    /* @__PURE__ */ i.jsxs("g", { className: "sun", children: [
                      /* @__PURE__ */ i.jsx("circle", { cx: "12", cy: "12", r: "4" }),
                      /* @__PURE__ */ i.jsx("path", { d: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" })
                    ] }),
                    /* @__PURE__ */ i.jsx(
                      "path",
                      {
                        className: "moon",
                        d: "M20.8 14.1A9 9 0 0 1 9.9 3.2a9 9 0 1 0 10.9 10.9Z"
                      }
                    )
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ i.jsxs(
            "button",
            {
              ref: d,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (B || "signed out"),
              "aria-expanded": y,
              "aria-controls": "profile-panel",
              onClick: () => f(y ? null : "profile"),
              children: [
                /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ i.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ i.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ i.jsx("span", { children: K ? "Guest" : B || "Account" }),
                /* @__PURE__ */ i.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ i.jsxs("div", { id: "profile-panel", hidden: !y, children: [
            /* @__PURE__ */ i.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": r === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !B && /* @__PURE__ */ i.jsx("a", { href: "#guest", children: "Continue as guest" }),
            /* @__PURE__ */ i.jsxs(
              "button",
              {
                type: "button",
                "aria-controls": "preferences",
                "aria-expanded": g === "settings",
                onClick: () => f(g === "settings" ? "profile" : "settings"),
                children: [
                  "Settings",
                  " ",
                  /* @__PURE__ */ i.jsx("span", { "aria-hidden": "true", children: g === "settings" ? "−" : "+" })
                ]
              }
            ),
            /* @__PURE__ */ i.jsxs("div", { id: "preferences", hidden: g !== "settings", children: [
              /* @__PURE__ */ i.jsxs("label", { children: [
                /* @__PURE__ */ i.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: Y,
                    onChange: (tt) => H(tt.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              /* @__PURE__ */ i.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!B || K) && /* @__PURE__ */ i.jsx("a", { href: "#login", children: "Log in" }),
            !B && /* @__PURE__ */ i.jsx("a", { href: "#signup", children: "Create account" }),
            B && /* @__PURE__ */ i.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  nt(), at();
                },
                children: K ? "Exit guest mode" : "Log out"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const Lh = ["#ff452d", "#ffae77", "#ffcd87", "#fff5e5", "#7ee0b8"];
function qy({
  trigger: r,
  paused: m
}) {
  const g = R.useRef(null);
  return R.useEffect(() => {
    if (!r || m) return;
    const f = matchMedia("(prefers-reduced-motion: reduce)");
    if (f.matches) return;
    const S = g.current;
    if (!S) return;
    const M = S.getContext("2d");
    if (!M) return;
    const Y = () => {
      S.width = window.innerWidth, S.height = window.innerHeight;
    };
    Y(), window.addEventListener("resize", Y);
    const H = [], D = 5;
    for (let T = 0; T < D; T++) {
      const w = S.width * (0.2 + 0.6 * Math.random()), B = S.height * (0.18 + 0.35 * Math.random()), K = Lh[T % Lh.length];
      for (let at = 0; at < 24; at++) {
        const y = Math.PI * 2 * at / 24 + (Math.random() - 0.5) * 0.2, P = 2.2 + Math.random() * 4.2;
        H.push({
          x: w,
          y: B,
          vx: Math.cos(y) * P,
          vy: Math.sin(y) * P - 1,
          color: K,
          life: 1 + T * 0.14
        });
      }
    }
    let G = 0, C = performance.now();
    function d(T) {
      if (m || f.matches) {
        M.clearRect(0, 0, S.width, S.height);
        return;
      }
      const w = Math.min(0.05, (T - C) / 1e3);
      C = T, M.clearRect(0, 0, S.width, S.height);
      let B = !1;
      for (const K of H) {
        if (K.life > 1) {
          K.life -= w, B = !0;
          continue;
        }
        K.life <= 0 || (B = !0, K.x += K.vx * 60 * w, K.y += K.vy * 60 * w, K.vy += 4.5 * w, K.life -= w * 0.72, M.globalAlpha = Math.max(0, Math.min(1, K.life)), M.fillStyle = K.color, M.fillRect(Math.round(K.x / 3) * 3, Math.round(K.y / 3) * 3, 4, 4));
      }
      M.globalAlpha = 1, B ? G = requestAnimationFrame(d) : M.clearRect(0, 0, S.width, S.height);
    }
    return G = requestAnimationFrame(d), () => {
      cancelAnimationFrame(G), window.removeEventListener("resize", Y), M.clearRect(0, 0, S.width, S.height);
    };
  }, [r, m]), !r || m ? null : /* @__PURE__ */ i.jsx(
    "canvas",
    {
      ref: g,
      className: "fireworks",
      "aria-hidden": "true",
      style: {
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 60
      }
    }
  );
}
function Gy({
  route: r,
  label: m
}) {
  const g = R.useRef(r), [f, S] = R.useState(!1);
  return R.useEffect(() => {
    if (g.current === r || (g.current = r, matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    S(!0);
    const M = window.setTimeout(() => S(!1), 420);
    return () => clearTimeout(M);
  }, [r]), f ? /* @__PURE__ */ i.jsxs("div", { className: "train-doors", "aria-hidden": "true", children: [
    /* @__PURE__ */ i.jsx("div", { className: "door left" }),
    /* @__PURE__ */ i.jsx("div", { className: "door right" }),
    /* @__PURE__ */ i.jsx("span", { className: "door-sign", children: m })
  ] }) : null;
}
function xu({ label: r, title: m }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ i.jsx("div", { className: "kicker", children: r }),
    /* @__PURE__ */ i.jsx("h1", { children: m })
  ] });
}
function Xy({
  rows: r,
  guest: m,
  ready: g
}) {
  const [f, S] = R.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [M, Y] = R.useState("Number"), H = R.useRef(null), D = r.map((d, T) => ({ ...d, n: T + 1 })).filter(
    (d) => d.title.toLowerCase().includes(f.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
      (T) => !f[T] || d[T] === f[T]
    )
  ), G = ["EASY", "MEDIUM", "HARD"];
  M === "Title" && D.sort((d, T) => d.title.localeCompare(T.title)), M === "Difficulty" && D.sort(
    (d, T) => G.indexOf(d.difficulty) - G.indexOf(T.difficulty)
  );
  const C = (d) => /* @__PURE__ */ i.jsx(i.Fragment, { children: ["topic", "difficulty", "status"].map((T) => /* @__PURE__ */ i.jsxs("fieldset", { disabled: T === "status" && !g, children: [
    /* @__PURE__ */ i.jsx("legend", { className: "capitalize font-bold", children: T }),
    ["", ...new Set(r.map((w) => w[T]))].map((w) => /* @__PURE__ */ i.jsxs("label", { className: "flex items-center gap-2 py-1", children: [
      /* @__PURE__ */ i.jsx(
        "input",
        {
          type: "radio",
          name: d + T,
          checked: f[T] === w,
          onChange: () => S({ ...f, [T]: w })
        }
      ),
      w || "All"
    ] }, w))
  ] }, T)) });
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("p", { children: m ? "Guest mode · Sample progress and ungraded attempts" : g ? "Local grading · Five languages" : "Local grading offline · You can still save solutions" }),
    g && /* @__PURE__ */ i.jsxs("p", { className: "my-4", children: [
      r.filter((d) => d.status === "Solved").length,
      " / ",
      r.length,
      " ",
      "solved · ",
      r.filter((d) => d.status === "Attempted").length,
      " ",
      "attempted"
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "grid gap-6 lg:grid-cols-[14rem_1fr]", children: [
      /* @__PURE__ */ i.jsx("aside", { className: "panel hidden lg:block self-start", children: C("desktop") }),
      /* @__PURE__ */ i.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
          /* @__PURE__ */ i.jsx(
            "input",
            {
              className: "min-w-0 flex-1",
              type: "search",
              placeholder: "Search",
              "aria-label": "Search problems",
              value: f.query,
              onChange: (d) => S({ ...f, query: d.target.value })
            }
          ),
          /* @__PURE__ */ i.jsx(
            "select",
            {
              "aria-label": "Sort by",
              value: M,
              onChange: (d) => Y(d.target.value),
              children: ["Number", "Title", "Difficulty"].map((d) => /* @__PURE__ */ i.jsx("option", { children: d }, d))
            }
          ),
          /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "action lg:hidden!",
              onClick: () => H.current?.showModal(),
              children: "Filters"
            }
          )
        ] }),
        /* @__PURE__ */ i.jsxs("dialog", { className: "panel", "aria-label": "Filter problems", ref: H, children: [
          /* @__PURE__ */ i.jsxs("button", { className: "action", onClick: () => H.current?.close(), children: [
            "Show ",
            D.length,
            " results"
          ] }),
          C("drawer")
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "my-4 flex items-center gap-2 flex-wrap", role: "status", children: [
          D.length,
          " of ",
          r.length,
          " problems",
          Object.entries(f).map(
            ([d, T]) => T && /* @__PURE__ */ i.jsxs(
              "button",
              {
                className: "action break-all",
                onClick: () => S({ ...f, [d]: "" }),
                children: [
                  T,
                  " ×"
                ]
              },
              d
            )
          ),
          Object.values(f).some(Boolean) && /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "action",
              onClick: () => S({ query: "", topic: "", difficulty: "", status: "" }),
              children: "Clear all"
            }
          )
        ] }),
        /* @__PURE__ */ i.jsxs("table", { className: "w-full text-left", children: [
          /* @__PURE__ */ i.jsx("thead", { children: /* @__PURE__ */ i.jsxs("tr", { children: [
            /* @__PURE__ */ i.jsx("th", { "aria-label": "Status", children: "✓" }),
            /* @__PURE__ */ i.jsx("th", { children: "#" }),
            /* @__PURE__ */ i.jsx("th", { children: "Title" }),
            /* @__PURE__ */ i.jsx("th", { className: "hidden md:table-cell", children: "Topic" }),
            /* @__PURE__ */ i.jsx("th", { children: "Difficulty" })
          ] }) }),
          /* @__PURE__ */ i.jsx("tbody", { children: D.map((d) => /* @__PURE__ */ i.jsxs("tr", { children: [
            /* @__PURE__ */ i.jsx("td", { "aria-label": d.status, title: d.status, children: d.status === "Solved" ? "✓" : d.status === "Attempted" ? "◐" : "○" }),
            /* @__PURE__ */ i.jsx("td", { children: d.n }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              /* @__PURE__ */ i.jsx("a", { href: "#problem/" + d.slug, children: d.title }),
              /* @__PURE__ */ i.jsx("small", { className: "block md:hidden", children: d.topic })
            ] }),
            /* @__PURE__ */ i.jsx("td", { className: "hidden md:table-cell", children: d.topic }),
            /* @__PURE__ */ i.jsx("td", { children: /* @__PURE__ */ i.jsx("span", { className: d.difficulty, children: d.difficulty }) })
          ] }, d.slug)) })
        ] }),
        !D.length && /* @__PURE__ */ i.jsx("p", { children: r.length ? "No matches. Try another title or clear filters." : "No problems published yet." })
      ] })
    ] })
  ] });
}
const Qy = (r, m, g) => "codekar:draft:" + JSON.stringify([r, m, g]), tc = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, ec = /* @__PURE__ */ new Map();
function qh(r, m) {
  if (ec.has(r)) return ec.get(r);
  try {
    return localStorage.getItem(r) ?? m;
  } catch {
    return m;
  }
}
function Vy(r, m) {
  ec.set(r, m);
  try {
    return localStorage.setItem(r, m), ec.delete(r), !0;
  } catch {
    return !1;
  }
}
function o0({ api: r, slug: m }) {
  const [g, f] = R.useState(""), [S, M] = R.useState(""), [Y, H] = R.useState(""), [D, G] = R.useState(), [C, d] = R.useState(), [T, w] = R.useState(""), [B, K] = R.useState(0);
  if (R.useEffect(() => {
    let y = !0;
    async function P() {
      const nt = (await r.history()).slice().sort((st, zt) => zt.id - st.id), tt = [];
      for (let st = 0; st < nt.length; st += 4) {
        if (!y) return;
        const zt = await Promise.all(
          nt.slice(st, st + 4).map(async (k) => k.problemSlug && k.code !== void 0 ? k : { ...k, ...await r.submission(k.id) })
        );
        tt.push(...zt.filter((k) => !m || k.problemSlug === m)), y && tt.length && d([...tt]);
      }
      y && d(tt);
    }
    return P().catch((nt) => {
      y && w(nt.message);
    }), () => {
      y = !1;
    };
  }, [r, m, B]), T)
    return /* @__PURE__ */ i.jsxs("p", { role: "alert", children: [
      T,
      " ",
      /* @__PURE__ */ i.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            w(""), K(B + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!C) return /* @__PURE__ */ i.jsx("p", { role: "status", children: "Loading submissions…" });
  const at = C.filter(
    (y) => (!g || y.language === g) && (!S || y.verdict === S) && y.problemSlug?.replaceAll("-", " ").toLowerCase().includes(Y.trim().toLowerCase())
  );
  return /* @__PURE__ */ i.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !m && /* @__PURE__ */ i.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: Y,
          onChange: (y) => H(y.target.value)
        }
      ),
      /* @__PURE__ */ i.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: g,
          onChange: (y) => f(y.target.value),
          children: [
            /* @__PURE__ */ i.jsx("option", { value: "", children: "All languages" }),
            [...new Set(C.map((y) => y.language))].map((y) => /* @__PURE__ */ i.jsx("option", { value: y, children: tc[y]?.[0] || y }, y))
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: S,
          onChange: (y) => M(y.target.value),
          children: [
            /* @__PURE__ */ i.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(C.map((y) => y.verdict))].map((y) => /* @__PURE__ */ i.jsx("option", { children: y }, y))
          ]
        }
      )
    ] }),
    at.length ? /* @__PURE__ */ i.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ i.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ i.jsx("thead", { children: /* @__PURE__ */ i.jsxs("tr", { children: [
        /* @__PURE__ */ i.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ i.jsx("th", { children: "Language" }),
        /* @__PURE__ */ i.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ i.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ i.jsx("tbody", { children: at.map((y) => /* @__PURE__ */ i.jsxs(R.Fragment, { children: [
        /* @__PURE__ */ i.jsxs("tr", { children: [
          /* @__PURE__ */ i.jsx("td", { children: /* @__PURE__ */ i.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": y.id === D,
              onClick: () => G(D === y.id ? void 0 : y.id),
              children: [
                "#",
                y.id,
                " ",
                y.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ i.jsx("td", { children: tc[y.language]?.[0] || y.language }),
          /* @__PURE__ */ i.jsx("td", { children: y.verdict }),
          /* @__PURE__ */ i.jsx("td", { children: y.createdAt ? new Date(y.createdAt).toLocaleString() : "—" })
        ] }),
        y.id === D && /* @__PURE__ */ i.jsx("tr", { children: /* @__PURE__ */ i.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ i.jsx("a", { href: "#problem/" + y.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ i.jsx("pre", { children: y.code })
        ] }) })
      ] }, y.id)) })
    ] }) }) : /* @__PURE__ */ i.jsxs("p", { className: "empty-state", children: [
      C.length ? "No matching submissions. Clear your filters to see all attempts." : "No submissions yet. Pick a problem to submit your first solution.",
      " ",
      /* @__PURE__ */ i.jsx("a", { href: "#problems", children: "Browse problems →" })
    ] })
  ] });
}
const zl = {
  "two-sum": {
    topic: "Arrays",
    args: "nums, target",
    example: "solve([2,7,11,15], 9) → [0,1]"
  },
  "mirror-check": {
    topic: "Strings",
    args: "word",
    example: 'solve("level") → true'
  },
  "coin-change": {
    topic: "Dynamic programming",
    args: "coins, amount",
    example: "solve([1,2,5], 11) → 3"
  },
  "minimum-window": {
    topic: "Strings",
    args: "text, pattern",
    example: 'solve("ADOBECODEBANC", "ABC") → "BANC"'
  },
  "peak-profit": {
    topic: "Arrays",
    args: "prices",
    example: "solve([7,1,5,3,6,4]) → 5"
  },
  "max-streak": {
    topic: "Arrays",
    args: "nums",
    example: "solve([-2,1,-3,4,-1,2,1,-5,4]) → 6"
  },
  "trap-rain": {
    topic: "Arrays",
    args: "heights",
    example: "solve([0,1,0,2,1,0,1,3,2,1,2,1]) → 6"
  },
  "unique-span": {
    topic: "Strings",
    args: "text",
    example: 'solve("abcabcbb") → 3'
  },
  "first-unique": {
    topic: "Hashing",
    args: "word",
    example: 'solve("codekar") → 0'
  },
  "anagram-pair": {
    topic: "Hashing",
    args: "first, second",
    example: 'solve("listen", "silent") → true'
  },
  "majority-vote": {
    topic: "Hashing",
    args: "nums",
    example: "solve([3,2,3]) → 3"
  },
  "pair-diff": {
    topic: "Hashing",
    args: "nums, k",
    example: "solve([1,2,2,1], 1) → 4"
  },
  "bracket-balance": {
    topic: "Stacks",
    args: "text",
    example: 'solve("()[]{}") → true'
  },
  "postfix-eval": {
    topic: "Stacks",
    args: "expr",
    example: 'solve("2 1 + 3 *") → 9'
  },
  "binary-locate": {
    topic: "Binary search",
    args: "nums, target",
    example: "solve([-1,0,3,5,9,12], 9) → 4"
  },
  "insert-slot": {
    topic: "Binary search",
    args: "nums, target",
    example: "solve([1,3,5,6], 5) → 2"
  },
  "list-sum": {
    topic: "Linked lists",
    args: "head",
    example: "solve([1,[2,[3,[4,null]]]]) → 10"
  },
  "list-middle": {
    topic: "Linked lists",
    args: "head",
    example: "solve([1,[2,[3,[4,[5,null]]]]]) → 3"
  },
  "tree-depth": {
    topic: "Trees",
    args: "tree",
    example: "solve([1,[2],[3,[4]]]) → 3"
  },
  "tree-sum": {
    topic: "Trees",
    args: "tree",
    example: "solve([1,[2],[3,[4]]]) → 10"
  },
  "tree-max": {
    topic: "Trees",
    args: "tree",
    example: "solve([1,[9],[3,[4]]]) → 9"
  },
  "step-ways": {
    topic: "Dynamic programming",
    args: "steps",
    example: "solve(1) → 1"
  },
  "robber-line": {
    topic: "Dynamic programming",
    args: "houses",
    example: "solve([1,2,3,1]) → 4"
  },
  "jump-reach": {
    topic: "Dynamic programming",
    args: "jumps",
    example: "solve([2,3,1,1,4]) → true"
  },
  "edit-steps": {
    topic: "Dynamic programming",
    args: "source, target",
    example: 'solve("horse", "ros") → 3'
  }
}, Zy = {
  "two-sum": ["pair", "array", "int"],
  "peak-profit": ["int", "array"],
  "max-streak": ["int", "array"],
  "trap-rain": ["int", "array"],
  "mirror-check": ["bool", "string"],
  "minimum-window": ["string", "string", "string"],
  "unique-span": ["int", "string"],
  "first-unique": ["int", "string"],
  "anagram-pair": ["bool", "string", "string"],
  "majority-vote": ["int", "array"],
  "pair-diff": ["int", "array", "int"],
  "bracket-balance": ["bool", "string"],
  "postfix-eval": ["int", "string"],
  "binary-locate": ["int", "array", "int"],
  "insert-slot": ["int", "array", "int"],
  "list-sum": ["int", "list"],
  "list-middle": ["int", "list"],
  "tree-depth": ["int", "tree"],
  "tree-sum": ["int", "tree"],
  "tree-max": ["int", "tree"],
  "coin-change": ["int", "array", "int"],
  "step-ways": ["int", "int"],
  "robber-line": ["int", "array"],
  "jump-reach": ["bool", "array"],
  "edit-steps": ["int", "string", "string"]
}, Ky = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", tree: "Node*", list: "ListNode*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", tree: "Node*", list: "ListNode*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", tree: "Node", list: "ListNode" }
};
function Gh(r, m) {
  const { args: g } = zl[r];
  if (m === "JS") return "function solve(" + g + `) {
    
}`;
  if (m === "PYTHON") return "def solve(" + g + `):
    pass`;
  const [f, ...S] = Zy[r], M = m === "JAVA", Y = m === "C", H = Ky[m], D = g.split(", ").map((G, C) => {
    const d = S[C];
    return Y && d === "array" ? "int *" + G + ", int length" : (H[d] || d) + " " + G;
  }).join(", ");
  return (M ? "public static " : "") + (H[f] || f) + " solve(" + D + `) {
    
}`;
}
let Xh;
function Jy() {
  return Xh ??= new Promise((r, m) => {
    const g = document.createElement("link");
    g.rel = "stylesheet", g.href = "assets/monaco.css", g.onload = () => r(), g.onerror = () => {
      Xh = void 0, g.remove(), m(Error("Styles unavailable"));
    }, document.head.append(g);
  });
}
function ky(r) {
  const m = Math.floor(r / 60), g = r % 60;
  return String(m).padStart(2, "0") + ":" + String(g).padStart(2, "0");
}
function Fy({
  item: r,
  catalog: m = [],
  user: g,
  guest: f,
  api: S,
  children: M,
  submit: Y
}) {
  const { slug: H } = r, [D, G] = R.useState(!1), [C, d] = R.useState(
    "code"
  ), [T, w] = R.useState(44), [B, K] = R.useState(62), [at, y] = R.useState(!1), [P, nt] = R.useState("JS"), [tt, st] = R.useState(
    "cases"
  ), [zt, k] = R.useState(0), [q, rt] = R.useState(null), [X, L] = R.useState(""), [Q, bt] = R.useState(!1), [et, ft] = R.useState(0), [A, U] = R.useState(null), Z = R.useRef(null), ut = R.useRef(0), it = Qy(f ? "guest" : "account:" + g, H, P), gt = () => Object.hasOwn(zl, H) ? Gh(H, P) : "", [ot, Et] = R.useState(() => qh(it, gt())), [h, _] = R.useState(
    f ? "Preview: code isn't graded here. Drafts stay in this browser." : "Drafts stay in this browser."
  ), $ = R.useRef(ot), lt = R.useRef(null);
  R.useEffect(() => {
    const F = Object.hasOwn(zl, H) ? Gh(H, P) : "", ht = qh(it, F);
    $.current = ht, Et(ht), lt.current?.(ht);
  }, [it, H, P]), R.useEffect(() => {
    Z.current?.focus({ preventScroll: !0 });
    let F = Date.now();
    const ht = () => {
      F = Date.now();
    }, Yt = ["keydown", "pointerdown", "wheel", "input"];
    Yt.forEach((Pt) => document.addEventListener(Pt, ht));
    const Be = setInterval(() => {
      !document.hidden && Date.now() - F < 6e4 && (ut.current++, ft((Pt) => Pt + 1));
    }, 1e3);
    return () => {
      clearInterval(Be), Yt.forEach((Pt) => document.removeEventListener(Pt, ht));
    };
  }, []), R.useEffect(() => {
    if (!at) return;
    const F = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar"
    );
    F.forEach((Yt) => Yt.inert = !0);
    const ht = (Yt) => {
      Yt.key === "Escape" && !Yt.defaultPrevented && y(!1);
    };
    return document.addEventListener("keydown", ht), () => {
      document.removeEventListener("keydown", ht), F.forEach((Yt) => Yt.inert = !1);
    };
  }, [at]);
  const Tt = (F) => w(Math.max(26, Math.min(62, Math.round(F)))), Ot = (F) => K(Math.max(32, Math.min(78, Math.round(F)))), Nt = zl[H], W = Nt?.example || "", [dt, de] = W.includes(" → ") ? W.split(" → ") : [W, ""], ol = m.findIndex((F) => F.slug === H), Je = ol > 0 ? m[ol - 1] : null, he = ol >= 0 && ol < m.length - 1 ? m[ol + 1] : null;
  function It(F) {
    $.current = F, Et(F), _(
      Vy(it, F) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  async function Bt() {
    if (!ot.trim() || ot.length > 5e4)
      return st("results"), d("result"), _("Enter 1–50,000 characters.");
    const F = tt === "custom" && X.trim() ? X.trim() : dt;
    if (tt === "custom" && X.trim())
      try {
        JSON.parse(X);
      } catch {
        return st("results"), d("result"), _("Custom input must be valid JSON.");
      }
    if (st("results"), d("result"), f) {
      U({
        status: "preview",
        input: F || "—",
        output: "Preview: code isn't graded here",
        expected: de || "—"
      }), _("Preview: code isn't graded here.");
      return;
    }
    bt(!0), _("Running…");
    const ht = performance.now();
    try {
      const Yt = await Y(ot, P, ut.current), Be = Math.max(1, Math.round(performance.now() - ht));
      ut.current = 0;
      const Pt = Yt.toUpperCase().includes("ACCEPTED"), Cl = Yt.match(/(\d+)\s*\/\s*(\d+)/);
      U({
        status: Pt ? "pass" : "fail",
        input: F || "—",
        output: Yt,
        expected: de || "All tests pass",
        runtimeMs: Be,
        passedCount: Cl ? Number(Cl[1]) : void 0,
        totalCount: Cl ? Number(Cl[2]) : void 0
      }), _(Yt);
    } catch (Yt) {
      U({
        status: "fail",
        input: F || "—",
        output: String(Yt),
        expected: de || "—"
      }), _(String(Yt));
    } finally {
      bt(!1);
    }
  }
  async function He() {
    if (!ot.trim() || ot.length > 5e4)
      return st("results"), d("result"), _("Enter 1–50,000 characters.");
    bt(!0), st("results"), d("result"), _("Submitting…");
    const F = performance.now();
    try {
      const ht = await Y(ot, P, ut.current), Yt = Math.max(1, Math.round(performance.now() - F));
      if (ut.current = 0, G(!1), f)
        U({
          status: "preview",
          input: dt || "—",
          output: "Preview: code isn't graded here",
          expected: de || "—"
        });
      else {
        const Be = ht.toUpperCase().includes("ACCEPTED"), Pt = ht.match(/(\d+)\s*\/\s*(\d+)/);
        U({
          status: Be ? "pass" : "fail",
          input: dt || "—",
          output: ht,
          expected: de || "All tests pass",
          runtimeMs: Yt,
          passedCount: Pt ? Number(Pt[1]) : void 0,
          totalCount: Pt ? Number(Pt[2]) : void 0
        });
      }
      _(
        ht + ($.current !== ot ? " Submitted the previous draft." : "")
      );
    } catch (ht) {
      _(String(ht));
    } finally {
      bt(!1);
    }
  }
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsxs("div", { className: "studio-bar", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "studio-nav", children: [
        /* @__PURE__ */ i.jsx("a", { className: "action secondary", href: "#problems", children: "Problem list" }),
        /* @__PURE__ */ i.jsxs("div", { className: "studio-pager", "aria-label": "Problem navigation", children: [
          Je ? /* @__PURE__ */ i.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + Je.slug,
              "aria-label": "Previous problem: " + Je.title,
              title: "Prev: " + Je.title,
              children: "←"
            }
          ) : /* @__PURE__ */ i.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "←" }),
          he ? /* @__PURE__ */ i.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + he.slug,
              "aria-label": "Next problem: " + he.title,
              title: "Next: " + he.title,
              children: "→"
            }
          ) : /* @__PURE__ */ i.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "→" })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "studio-actions", children: [
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "action secondary",
            id: "run",
            disabled: Q,
            onClick: Bt,
            children: "Run"
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "primary action",
            id: "submit",
            disabled: Q,
            onClick: He,
            children: f ? "Save attempt" : "Submit"
          }
        )
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "studio-timer", "aria-label": "Session timer", children: /* @__PURE__ */ i.jsx("span", { children: ky(et) }) })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "mobile-tabs", role: "tablist", "aria-label": "Studio views", children: [
      ["problem", "Problem"],
      ["code", "Code"],
      ["result", "Result"]
    ].map(([F, ht]) => /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        className: "action",
        "aria-selected": C === F,
        onClick: () => d(F),
        children: ht
      },
      F
    )) }),
    /* @__PURE__ */ i.jsxs(
      "div",
      {
        id: "split",
        "data-mobile-tab": C,
        style: {
          "--left": T + "%",
          "--editor-h": B + "%"
        },
        children: [
          /* @__PURE__ */ i.jsxs("article", { className: "panel studio-left", children: [
            /* @__PURE__ */ i.jsx("div", { className: "tools compact-tabs", children: ["Description", "Submissions"].map((F, ht) => /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                className: "action",
                "aria-pressed": D === !!ht,
                onClick: () => G(!!ht),
                children: F
              },
              F
            )) }),
            /* @__PURE__ */ i.jsx("h1", { ref: Z, tabIndex: -1, id: "title", children: r.title }),
            D ? /* @__PURE__ */ i.jsx(o0, { api: S, slug: H }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
              /* @__PURE__ */ i.jsxs("div", { className: "problem-tags", children: [
                /* @__PURE__ */ i.jsx("span", { className: r.difficulty, children: r.difficulty }),
                Nt?.topic && /* @__PURE__ */ i.jsx("span", { className: "topic-pill", children: Nt.topic }),
                /* @__PURE__ */ i.jsxs("span", { id: "limits", children: [
                  r.timeLimitMs,
                  " ms · ",
                  r.memoryLimitMb,
                  " MB"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx("div", { id: "statement", children: r.statement }),
              r.examples && /* @__PURE__ */ i.jsxs("div", { className: "problem-meta", children: [
                /* @__PURE__ */ i.jsx("p", { className: "kicker", children: "Examples" }),
                /* @__PURE__ */ i.jsx("pre", { children: r.examples })
              ] }),
              r.constraints && /* @__PURE__ */ i.jsxs("div", { className: "problem-meta", children: [
                /* @__PURE__ */ i.jsx("p", { className: "kicker", children: "Constraints" }),
                /* @__PURE__ */ i.jsx("pre", { children: r.constraints })
              ] }),
              W && !r.examples && /* @__PURE__ */ i.jsxs("p", { id: "example", children: [
                "Example · ",
                W
              ] })
            ] }),
            /* @__PURE__ */ i.jsx("div", { id: "match", children: M })
          ] }),
          /* @__PURE__ */ i.jsx(
            "div",
            {
              role: "separator",
              tabIndex: 0,
              "aria-orientation": "vertical",
              "aria-valuemin": 26,
              "aria-valuemax": 62,
              "aria-valuenow": T,
              id: "divider",
              "aria-label": "Resize problem panel",
              onPointerDown: (F) => F.currentTarget.setPointerCapture(F.pointerId),
              onPointerMove: (F) => {
                if (!F.currentTarget.hasPointerCapture(F.pointerId)) return;
                const ht = F.currentTarget.parentElement.getBoundingClientRect();
                Tt(100 * (F.clientX - ht.left) / ht.width);
              },
              onKeyDown: (F) => {
                ["ArrowLeft", "ArrowRight"].includes(F.key) && (F.preventDefault(), Tt(T + (F.key === "ArrowLeft" ? -2 : 2)));
              }
            }
          ),
          /* @__PURE__ */ i.jsxs("div", { id: "right-pane", children: [
            /* @__PURE__ */ i.jsx("section", { id: "editor", className: "panel" + (at ? " full" : ""), children: /* @__PURE__ */ i.jsx(
              Wy,
              {
                lang: P,
                language: nt,
                slug: H,
                full: at,
                expand: y,
                busy: Q,
                code: ot,
                edit: It,
                initial: gt,
                current: $,
                sync: lt,
                notify: _
              },
              P
            ) }),
            /* @__PURE__ */ i.jsx(
              "div",
              {
                role: "separator",
                tabIndex: 0,
                "aria-orientation": "horizontal",
                "aria-valuemin": 32,
                "aria-valuemax": 78,
                "aria-valuenow": B,
                id: "h-divider",
                "aria-label": "Resize editor and console",
                onPointerDown: (F) => F.currentTarget.setPointerCapture(F.pointerId),
                onPointerMove: (F) => {
                  if (!F.currentTarget.hasPointerCapture(F.pointerId)) return;
                  const ht = F.currentTarget.parentElement.getBoundingClientRect();
                  Ot(100 * (F.clientY - ht.top) / ht.height);
                },
                onKeyDown: (F) => {
                  ["ArrowUp", "ArrowDown"].includes(F.key) && (F.preventDefault(), Ot(B + (F.key === "ArrowUp" ? -3 : 3)));
                }
              }
            ),
            /* @__PURE__ */ i.jsxs("section", { id: "cases-panel", className: "panel", children: [
              /* @__PURE__ */ i.jsxs("div", { className: "tools compact-tabs", children: [
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": tt === "cases",
                    onClick: () => st("cases"),
                    children: "Test cases"
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": tt === "custom",
                    onClick: () => st("custom"),
                    children: "Custom input"
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": tt === "results",
                    onClick: () => st("results"),
                    children: "Results"
                  }
                ),
                f && /* @__PURE__ */ i.jsx("span", { className: "preview-note", children: "Preview: code isn't graded here" }),
                /* @__PURE__ */ i.jsx("a", { href: "#history", className: "ml-auto", children: "My submissions →" })
              ] }),
              tt === "cases" ? /* @__PURE__ */ i.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ i.jsx("div", { className: "case-tabs", children: /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": zt === 0,
                    onClick: () => k(0),
                    children: "Case 1"
                  }
                ) }),
                /* @__PURE__ */ i.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ i.jsx("pre", { children: dt || "—" })
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ i.jsx("pre", { children: de || "—" })
                  ] })
                ] })
              ] }) : tt === "custom" ? /* @__PURE__ */ i.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ i.jsxs("label", { className: "kicker", htmlFor: "custom-input", children: [
                  "Custom input (",
                  Nt?.args || "args",
                  ")"
                ] }),
                /* @__PURE__ */ i.jsx(
                  "textarea",
                  {
                    id: "custom-input",
                    rows: 3,
                    spellCheck: !1,
                    placeholder: "Enter JSON arguments...",
                    value: X,
                    onChange: (F) => L(F.target.value)
                  }
                )
              ] }) : /* @__PURE__ */ i.jsxs("div", { className: "case-box", children: [
                A && /* @__PURE__ */ i.jsxs("div", { className: "result-head", children: [
                  /* @__PURE__ */ i.jsx("span", { className: "verdict-pill " + A.status, children: A.status === "pass" ? "Passed" : A.status === "fail" ? "Needs fix" : "Preview" }),
                  A.runtimeMs !== void 0 && /* @__PURE__ */ i.jsxs("span", { className: "runtime-pill", children: [
                    "Runtime: ",
                    A.runtimeMs,
                    " ms"
                  ] })
                ] }),
                /* @__PURE__ */ i.jsx("p", { id: "result", role: "status", children: h }),
                f && /* @__PURE__ */ i.jsxs(
                  "div",
                  {
                    className: "signal-track guest",
                    "aria-label": "Preview signals: code is not graded in Guest Mode",
                    children: [
                      /* @__PURE__ */ i.jsx("div", { className: "signal-lamps", children: [0, 1, 2, 3].map((F) => /* @__PURE__ */ i.jsx(
                        "span",
                        {
                          className: "signal-lamp grey",
                          title: `Case ${F + 1}: ungraded preview`
                        },
                        F
                      )) }),
                      /* @__PURE__ */ i.jsx("span", { className: "preview-note", children: "Preview: code isn't graded here" })
                    ]
                  }
                ),
                !f && A?.totalCount !== void 0 && A.totalCount > 0 && /* @__PURE__ */ i.jsxs(
                  "div",
                  {
                    className: "signal-track",
                    "aria-label": `Test signals: ${A.passedCount ?? 0} of ${A.totalCount} passed`,
                    children: [
                      /* @__PURE__ */ i.jsx("span", { className: "signal-train", "aria-hidden": "true", children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", children: [
                        /* @__PURE__ */ i.jsx(
                          "rect",
                          {
                            x: "2",
                            y: "2",
                            width: "18",
                            height: "7",
                            rx: "1",
                            fill: "currentColor"
                          }
                        ),
                        /* @__PURE__ */ i.jsx(
                          "rect",
                          {
                            x: "19",
                            y: "5",
                            width: "3",
                            height: "3",
                            fill: "var(--signal)"
                          }
                        )
                      ] }) }),
                      /* @__PURE__ */ i.jsx("div", { className: "signal-lamps", children: Array.from(
                        { length: A.totalCount },
                        (F, ht) => {
                          const Yt = ht < (A.passedCount ?? 0);
                          return /* @__PURE__ */ i.jsx(
                            "button",
                            {
                              type: "button",
                              className: Yt ? "signal-lamp pass" : "signal-lamp fail",
                              "aria-pressed": q === ht,
                              "aria-label": Yt ? `Test ${ht + 1}: passed` : `Test ${ht + 1}: failed. Click for details`,
                              title: Yt ? `Test ${ht + 1}: passed` : `Test ${ht + 1}: failed`,
                              onClick: () => rt(
                                (Be) => Be === ht ? null : ht
                              )
                            },
                            ht
                          );
                        }
                      ) })
                    ]
                  }
                ),
                !f && q !== null && A && /* @__PURE__ */ i.jsxs("div", { className: "case-grid signal-detail", children: [
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsxs("span", { className: "kicker", children: [
                      "Test ",
                      q + 1,
                      " · Input"
                    ] }),
                    /* @__PURE__ */ i.jsx("pre", { children: A.input })
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Your output" }),
                    /* @__PURE__ */ i.jsx("pre", { children: A.output })
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ i.jsx("pre", { children: A.expected })
                  ] })
                ] }),
                A && /* @__PURE__ */ i.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ i.jsx("pre", { children: A.input })
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Your output" }),
                    /* @__PURE__ */ i.jsx("pre", { children: A.output })
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ i.jsx("pre", { children: A.expected })
                  ] })
                ] })
              ] })
            ] })
          ] })
        ]
      }
    )
  ] });
}
function Wy({
  lang: r,
  language: m,
  slug: g,
  full: f,
  expand: S,
  busy: M,
  code: Y,
  edit: H,
  initial: D,
  current: G,
  sync: C,
  notify: d
}) {
  const [T, w] = R.useState(!1), B = R.useRef(null), K = R.useRef(null);
  R.useEffect(() => {
    let y = !0, P;
    const nt = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        nt
      ),
      Jy(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([tt]) => {
      if (!y) return;
      const st = tt.mount(
        B.current,
        G.current,
        r,
        H,
        () => K.current?.click()
      );
      C.current = st.set, P = st.dispose, w(!0);
    }).catch(() => {
      y && d("Basic editor active. Download and submit still work.");
    }), () => {
      y = !1, P?.();
    };
  }, []);
  const at = tc[r][1];
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsxs("div", { className: "tools editor-toolbar", children: [
      /* @__PURE__ */ i.jsx(
        "select",
        {
          id: "lang",
          disabled: M,
          "aria-label": "Programming language",
          value: r,
          onChange: (y) => m(y.target.value),
          children: Object.entries(tc).map(([y, P]) => /* @__PURE__ */ i.jsx("option", { value: y, children: P[0] }, y))
        }
      ),
      /* @__PURE__ */ i.jsxs("span", { id: "filename", children: [
        "solution.",
        at
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "icon-group", children: [
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": "Copy code",
            title: "Copy code",
            onClick: async () => {
              try {
                await navigator.clipboard.writeText(Y), d("Code copied.");
              } catch {
                d("Clipboard unavailable. Copy manually.");
              }
            },
            children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ i.jsx("rect", { x: "9", y: "9", width: "11", height: "11", rx: "2" }),
              /* @__PURE__ */ i.jsx("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
            ] })
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": "Reset to starter code",
            title: "Reset code",
            onClick: () => {
              confirm("Replace this draft with starter code?") && (H(D()), C.current?.(D()));
            },
            children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ i.jsx("path", { d: "M3 12a9 9 0 1 0 3-6.7L3 8" }),
              /* @__PURE__ */ i.jsx("path", { d: "M3 3v5h5" })
            ] })
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            ref: K,
            "aria-label": "Download solution",
            title: "Download solution",
            onClick: () => {
              const y = document.createElement("a");
              y.download = g + "." + at, y.href = URL.createObjectURL(
                new Blob([Y], { type: "text/plain" })
              ), y.click(), setTimeout(() => URL.revokeObjectURL(y.href), 1e4);
            },
            children: /* @__PURE__ */ i.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("path", { d: "M12 3v12m0 0-4-4m4 4 4-4M4 19h16" }) })
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": f ? "Exit fullscreen" : "Fullscreen editor",
            title: f ? "Exit fullscreen" : "Fullscreen",
            "aria-pressed": f,
            onClick: () => S(!f),
            children: /* @__PURE__ */ i.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: f ? /* @__PURE__ */ i.jsx("path", { d: "M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" }) : /* @__PURE__ */ i.jsx("path", { d: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" }) })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsx("div", { ref: B, id: "monaco", hidden: !T }),
    /* @__PURE__ */ i.jsx(
      "textarea",
      {
        id: "source",
        hidden: T,
        "aria-label": "Solution",
        spellCheck: !1,
        value: Y,
        maxLength: 5e4,
        onChange: (y) => H(y.target.value)
      }
    )
  ] });
}
function Qh({
  name: r,
  self: m,
  winner: g,
  sample: f
}) {
  return /* @__PURE__ */ i.jsxs("details", { children: [
    /* @__PURE__ */ i.jsxs("summary", { children: [
      r,
      m ? " (you)" : ""
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-2 flex-wrap py-2", children: [
      /* @__PURE__ */ i.jsx("img", { width: 36, src: "assets/byte.svg", alt: "" }),
      /* @__PURE__ */ i.jsx("strong", { children: r }),
      /* @__PURE__ */ i.jsxs("span", { children: [
        f ? "Sample badges" : "Match badges",
        " ·",
        " ",
        g ? "Round winner" : "Contender"
      ] })
    ] })
  ] });
}
function Vh({ count: r }) {
  return /* @__PURE__ */ i.jsxs(
    "div",
    {
      className: "hint-tickets",
      "aria-label": `${r} of 3 hint tickets left`,
      children: [
        [0, 1, 2].map((m) => /* @__PURE__ */ i.jsx(
          "span",
          {
            className: m < r ? "ticket active" : "ticket punched",
            "aria-hidden": "true",
            children: m < r ? "●" : "×"
          },
          m
        )),
        /* @__PURE__ */ i.jsxs("small", { children: [
          r,
          "/3 tickets"
        ] })
      ]
    }
  );
}
function Zh({
  seconds: r,
  overtime: m
}) {
  const g = String(Math.floor(r / 60)).padStart(2, "0"), f = String(r % 60).padStart(2, "0");
  return /* @__PURE__ */ i.jsxs("div", { className: "flip-board", "aria-label": `Time left ${g}:${f}`, children: [
    m && /* @__PURE__ */ i.jsx("span", { className: "flip-ot", children: "OT" }),
    /* @__PURE__ */ i.jsxs("div", { className: "flip-digits", "aria-hidden": "true", children: [
      /* @__PURE__ */ i.jsx("span", { className: "flip-card", children: g[0] }),
      /* @__PURE__ */ i.jsx("span", { className: "flip-card", children: g[1] }),
      /* @__PURE__ */ i.jsx("span", { className: "flip-sep", children: ":" }),
      /* @__PURE__ */ i.jsx("span", { className: "flip-card", children: f[0] }),
      /* @__PURE__ */ i.jsx("span", { className: "flip-card", children: f[1] })
    ] })
  ] });
}
function Kh({ accent: r }) {
  return /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ i.jsx("rect", { x: "2", y: "2", width: "18", height: "7", rx: "1", fill: "currentColor" }),
    /* @__PURE__ */ i.jsx("rect", { x: "4", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
    /* @__PURE__ */ i.jsx("rect", { x: "9", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
    /* @__PURE__ */ i.jsx(
      "rect",
      {
        x: "14",
        y: "4",
        width: "4",
        height: "2",
        fill: r ? "var(--signal)" : "var(--peach)"
      }
    ),
    /* @__PURE__ */ i.jsx(
      "rect",
      {
        x: "19",
        y: "5",
        width: "3",
        height: "3",
        fill: r ? "var(--signal)" : "var(--primary-color)"
      }
    )
  ] });
}
function Jh({
  room: r,
  request: m,
  update: g,
  compact: f
}) {
  const [S, M] = R.useState(""), [Y, H] = R.useState(""), [D, G] = R.useState(!1), [C, d] = R.useState(!1), T = r.rounds.length - 1, w = r.rounds.findLastIndex(
    (L) => L.some((Q) => Q.seat >= 0)
  ), [B, K] = R.useState(null);
  R.useEffect(() => K(null), [T, r.code]);
  const at = B ?? w, y = r.rounds[at]?.find((L) => L.seat >= 0), P = Math.max(0, Math.ceil(((y?.end || 0) - r.now) / 1e3)), nt = y && !y.finished && T === at, tt = y?.tickets ?? [3, 3], st = y && y.seat >= 0 ? y.seat : 0, zt = tt[st] ?? 3;
  async function k(L) {
    if (!D) {
      G(!0);
      try {
        g(
          await m({
            action: "chat",
            room: r.code,
            round: at,
            help: L,
            text: L ? "Could I get a hint?" : S
          })
        ), L || M((Q) => Q === S ? "" : Q), H("");
      } catch (Q) {
        H(String(Q));
      } finally {
        G(!1);
      }
    }
  }
  const q = y ? Math.max(4, ...y.scores) : 4, rt = (L) => y ? y.winner === y.players[L] ? 92 : Math.min(
    88,
    Math.max(8, Math.round(y.scores[L] / q * 84) + 8)
  ) : 8, X = y && /* @__PURE__ */ i.jsxs("div", { className: "chat-drawer-body", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "chat-drawer-head", children: [
      /* @__PURE__ */ i.jsx("h3", { children: nt ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ i.jsx(
        "button",
        {
          type: "button",
          className: "icon-btn",
          "aria-label": "Close chat drawer",
          onClick: () => d(!1),
          children: "✕"
        }
      )
    ] }),
    /* @__PURE__ */ i.jsxs("p", { className: "chat-subtitle", children: [
      r.sample ? "Simulated chat · " : "",
      nt ? "Ask for a nudge without leaving your code. Tickets punch only when your rival replies." : "Compare approaches, complexity and edge cases here."
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "messages max-h-52 overflow-auto", role: "log", children: [
      y.messages.length === 0 && /* @__PURE__ */ i.jsx("p", { className: "empty-chat", children: "No messages yet. Ask for a hint to start." }),
      y.messages.map((L, Q) => /* @__PURE__ */ i.jsxs("p", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: L.from }),
        " ",
        L.help ? " · Hint request · " : " · ",
        L.text
      ] }, Q))
    ] }),
    /* @__PURE__ */ i.jsxs(
      "form",
      {
        onSubmit: (L) => {
          L.preventDefault(), S.trim() && k(!1);
        },
        children: [
          /* @__PURE__ */ i.jsx(
            "input",
            {
              "aria-label": "Message opponent",
              placeholder: nt ? "Share an approach…" : "Discuss your solution…",
              maxLength: 320,
              value: S,
              onChange: (L) => M(L.target.value)
            }
          ),
          /* @__PURE__ */ i.jsxs("div", { className: "tools", children: [
            /* @__PURE__ */ i.jsx("button", { className: "action", disabled: D || !S.trim(), children: "Send" }),
            nt && /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                className: "action",
                disabled: D || zt <= 0,
                onClick: (L) => {
                  L.detail < 2 && k(!0);
                },
                children: zt <= 0 ? "No tickets left" : "Ask for help"
              }
            )
          ] })
        ]
      }
    ),
    Y && /* @__PURE__ */ i.jsx("p", { role: "alert", children: Y })
  ] });
  return f && y ? /* @__PURE__ */ i.jsxs("div", { className: "match-compact-strip", children: [
    /* @__PURE__ */ i.jsx("div", { className: "match-trains", "aria-label": "Match progress", children: y.players.map((L, Q) => /* @__PURE__ */ i.jsxs("div", { className: "train-lane", children: [
      /* @__PURE__ */ i.jsxs("span", { className: "train-label", children: [
        L,
        y.seat === Q ? " (you)" : "",
        " · ",
        y.scores[Q],
        " ·",
        " ",
        tt[Q] ?? 3,
        "/3"
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "train-track", children: /* @__PURE__ */ i.jsx(
        "span",
        {
          className: "train-runner",
          style: { left: rt(Q) + "%" },
          children: /* @__PURE__ */ i.jsx(Kh, { accent: y.seat === Q })
        }
      ) })
    ] }, L)) }),
    /* @__PURE__ */ i.jsxs("div", { className: "match-strip-actions", children: [
      nt && /* @__PURE__ */ i.jsx(Zh, { seconds: P, overtime: y.overtime }),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          className: "action secondary",
          "aria-expanded": C,
          onClick: () => d((L) => !L),
          children: [
            "Hint chat (",
            y.messages.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ i.jsx("a", { href: r.size > 2 ? "#tournaments" : "#battles", children: r.size > 2 ? "Bracket →" : "Room →" })
    ] }),
    C && /* @__PURE__ */ i.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: X })
  ] }) : /* @__PURE__ */ i.jsxs("div", { className: "match", children: [
    !f && /* @__PURE__ */ i.jsx(
      xu,
      {
        label: (r.size > 2 ? "Tournament" : "1v1 battle") + " · " + (r.sample ? "Guest preview · Simulated opponent" : "Local room"),
        title: r.title || "Battle room"
      }
    ),
    /* @__PURE__ */ i.jsxs("div", { className: "matchHead my-3 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ i.jsxs("strong", { children: [
        r.sample ? "Sample · " : "Room ",
        /* @__PURE__ */ i.jsx("code", { children: r.code })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "tools", children: [
        y && /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: "action secondary",
            "aria-expanded": C,
            onClick: () => d((L) => !L),
            children: [
              nt ? "Hint chat" : "Discussion",
              " (",
              y.messages.length,
              ")"
            ]
          }
        ),
        !f && /* @__PURE__ */ i.jsx("button", { className: "action", onClick: () => g(null), children: "Leave view" })
      ] })
    ] }),
    y ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      r.finished && /* @__PURE__ */ i.jsxs("div", { className: "match-end-banner", children: [
        /* @__PURE__ */ i.jsx("h2", { children: r.champion ? r.champion + " wins!" : "Draw" }),
        /* @__PURE__ */ i.jsx("p", { children: "Final scores, unused tickets, and discussion below." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "battle-platforms", "aria-label": "Match platforms", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "Platform 1" }),
          /* @__PURE__ */ i.jsx(
            Qh,
            {
              name: y.players[0],
              sample: !!r.sample,
              self: y.seat === 0,
              winner: y.winner === y.players[0]
            }
          ),
          /* @__PURE__ */ i.jsx(Vh, { count: tt[0] ?? 3 }),
          /* @__PURE__ */ i.jsxs("div", { className: "platform-score", children: [
            y.scores[0],
            " ",
            r.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            y.tries[0],
            " ",
            y.tries[0] === 1 ? "try" : "tries"
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "platform-center", children: [
          /* @__PURE__ */ i.jsx(
            Zh,
            {
              seconds: nt ? P : 0,
              overtime: y.overtime
            }
          ),
          /* @__PURE__ */ i.jsx("small", { children: nt ? "Match clock" : "Finished" })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "Platform 2" }),
          /* @__PURE__ */ i.jsx(
            Qh,
            {
              name: y.players[1],
              sample: !!r.sample,
              self: y.seat === 1,
              winner: y.winner === y.players[1]
            }
          ),
          /* @__PURE__ */ i.jsx(Vh, { count: tt[1] ?? 3 }),
          /* @__PURE__ */ i.jsxs("div", { className: "platform-score", children: [
            y.scores[1],
            " ",
            r.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            y.tries[1],
            " ",
            y.tries[1] === 1 ? "try" : "tries"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "match-trains", "aria-label": "Race progress", children: y.players.map((L, Q) => /* @__PURE__ */ i.jsxs("div", { className: "train-lane", children: [
        /* @__PURE__ */ i.jsxs("span", { className: "train-label", children: [
          L,
          y.seat === Q ? " (you)" : "",
          " · ",
          y.scores[Q],
          " ",
          r.sample ? "pts" : "passed"
        ] }),
        /* @__PURE__ */ i.jsx("div", { className: "train-track", children: /* @__PURE__ */ i.jsx(
          "span",
          {
            className: "train-runner",
            style: { left: rt(Q) + "%" },
            children: /* @__PURE__ */ i.jsx(Kh, { accent: y.seat === Q })
          }
        ) })
      ] }, L)) }),
      r.size > 2 && !f && r.rounds.map((L, Q) => /* @__PURE__ */ i.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ i.jsxs("h3", { children: [
          "Round ",
          Q + 1,
          " / ",
          Math.log2(r.size),
          " ·",
          " ",
          L.length === 1 ? "Final" : L.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        L.map((bt, et) => /* @__PURE__ */ i.jsxs("p", { children: [
          bt.players.join(" vs "),
          " ·",
          " ",
          bt.winner ? bt.winner + (L.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          bt.seat >= 0 && /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "action",
              onClick: () => K(Q),
              "aria-pressed": at === Q,
              children: "View round"
            }
          )
        ] }, et))
      ] }, Q)),
      nt && !f && /* @__PURE__ */ i.jsx("a", { className: "action primary", href: "#problem/" + y.slug, children: "Solve problem →" }),
      C ? /* @__PURE__ */ i.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: X }) : /* @__PURE__ */ i.jsx("section", { className: "panel match-chat-inline", children: X })
    ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsxs("h2", { children: [
        "Waiting for players · ",
        r.players.length,
        "/",
        r.size
      ] }),
      /* @__PURE__ */ i.jsx("p", { children: "Share the code with another local player. The timer starts when everyone joins." }),
      /* @__PURE__ */ i.jsx("p", { children: r.players.join("  /  ") })
    ] })
  ] });
}
function $y({
  tournament: r,
  request: m,
  catalog: g,
  stats: f,
  join: S,
  recent: M
}) {
  const [Y, H] = R.useState(""), [D, G] = R.useState(!1);
  async function C(T) {
    G(!0), H("");
    try {
      S(await m({ action: "event", series: T }));
    } catch (w) {
      H(String(w));
    } finally {
      G(!1);
    }
  }
  async function d(T) {
    T.preventDefault();
    const w = Object.fromEntries(new FormData(T.currentTarget));
    G(!0), H("");
    try {
      S(
        await m(
          w.room ? { action: "join", room: String(w.room).trim().toUpperCase() } : {
            ...w,
            action: "create",
            size: Number(w.size),
            minutes: Number(w.minutes)
          }
        )
      );
    } catch (B) {
      H(String(B));
    } finally {
      G(!1);
    }
  }
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      xu,
      {
        label: (r ? "Knockout series" : "Head to head") + " · " + f.name,
        title: r ? "Tournaments" : "1v1 battles"
      }
    ),
    f.sample && /* @__PURE__ */ i.jsx("div", { className: "sample-note", children: "Guest mode · Simulated opponents, chat and results" }),
    /* @__PURE__ */ i.jsx("p", { children: r ? "Run a four- or eight-player bracket. Each round brings a new problem." : "Same problem. Same clock. Ask your opponent for a hint whenever you need one." }),
    !r && /* @__PURE__ */ i.jsxs("ol", { className: "how-steps", "aria-label": "How it works", children: [
      /* @__PURE__ */ i.jsxs("li", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: "1. Create or join" }),
        /* @__PURE__ */ i.jsx("span", { children: "Start a room or enter a friend's code." })
      ] }),
      /* @__PURE__ */ i.jsxs("li", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: "2. Solve" }),
        /* @__PURE__ */ i.jsx("span", { children: "Race on the same problem and clock." })
      ] }),
      /* @__PURE__ */ i.jsxs("li", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: "3. Trade hints" }),
        /* @__PURE__ */ i.jsx("span", { children: "Ask for a nudge mid-match and compare after." })
      ] })
    ] }),
    !r && /* @__PURE__ */ i.jsx(
      "button",
      {
        className: "action primary",
        disabled: D,
        onClick: () => C("quick"),
        children: f.sample ? "Play a sample match →" : "Find an opponent →"
      }
    ),
    r && /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ i.jsx("h2", { children: "Open events" }),
      /* @__PURE__ */ i.jsxs("p", { children: [
        f.sample ? "Play a simulated bracket." : "Join the next open bracket.",
        " ",
        f.sample ? "Sample events start with Mirror Check." : "The opening problem rotates each week or month.",
        " ",
        "Rounds last 15 minutes. Four players play two rounds, eight play three."
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "tools", children: [
        /* @__PURE__ */ i.jsx(
          "button",
          {
            className: "action",
            disabled: D,
            onClick: () => C("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            className: "action",
            disabled: D,
            onClick: () => C("monthly"),
            children: "Monthly Masters · 8 players"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ i.jsxs("form", { className: "panel", onSubmit: d, children: [
        /* @__PURE__ */ i.jsx("h2", { children: r ? "Host a private cup" : "Challenge a friend" }),
        r ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsxs("label", { children: [
            "Event or college name",
            /* @__PURE__ */ i.jsx(
              "input",
              {
                name: "title",
                required: !0,
                maxLength: 50,
                placeholder: "Friday campus cup"
              }
            )
          ] }),
          /* @__PURE__ */ i.jsxs("label", { children: [
            "Players",
            /* @__PURE__ */ i.jsxs("select", { name: "size", children: [
              /* @__PURE__ */ i.jsx("option", { children: "4" }),
              /* @__PURE__ */ i.jsx("option", { children: "8" })
            ] })
          ] })
        ] }) : /* @__PURE__ */ i.jsx("input", { type: "hidden", name: "size", value: "2" }),
        /* @__PURE__ */ i.jsxs("label", { children: [
          "Opening problem",
          /* @__PURE__ */ i.jsx("select", { name: "slug", children: g.filter((T) => Object.hasOwn(zl, T.slug)).map((T) => /* @__PURE__ */ i.jsxs("option", { value: T.slug, children: [
            T.title,
            " · ",
            T.difficulty
          ] }, T.slug)) })
        ] }),
        /* @__PURE__ */ i.jsxs("label", { children: [
          "Round length",
          /* @__PURE__ */ i.jsx("select", { name: "minutes", defaultValue: "15", children: [5, 15, 30].map((T) => /* @__PURE__ */ i.jsxs("option", { value: T, children: [
            T,
            " minutes"
          ] }, T)) })
        ] }),
        /* @__PURE__ */ i.jsx("button", { className: "action primary", disabled: D, children: "Create room →" })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsxs("form", { className: "panel", onSubmit: d, children: [
          /* @__PURE__ */ i.jsx("h2", { children: "Join with a code" }),
          /* @__PURE__ */ i.jsxs("label", { children: [
            "Room code",
            /* @__PURE__ */ i.jsx(
              "input",
              {
                name: "room",
                required: !0,
                maxLength: 8,
                pattern: "[a-fA-F0-9]{8}",
                placeholder: "8 characters"
              }
            )
          ] }),
          /* @__PURE__ */ i.jsx("button", { className: "action", disabled: D, children: "Join room →" }),
          /* @__PURE__ */ i.jsx("p", { children: f.sample ? "Try CAFE2026 for a sample room. Opponents and results are simulated." : "Share your code with a signed-in player." })
        ] }),
        /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
          /* @__PURE__ */ i.jsx("h2", { children: "Match rules" }),
          /* @__PURE__ */ i.jsxs("p", { children: [
            f.sample ? "Save an attempt to preview a win. No code is graded." : "Any of the five languages. First full pass wins.",
            " ",
            "At timeout the most tests passed wins. Ties",
            " ",
            r ? "extend the round by two minutes." : "end in a draw."
          ] })
        ] })
      ] })
    ] }),
    Y && /* @__PURE__ */ i.jsx("p", { role: "alert", children: Y }),
    /* @__PURE__ */ i.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ i.jsxs("p", { children: [
      f.sample ? "Sample rooms" : "Your rooms",
      " · This session"
    ] }),
    M.some((T) => T.size > 2 === r) ? M.filter((T) => T.size > 2 === r).map((T) => /* @__PURE__ */ i.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: D,
        onClick: async () => {
          G(!0);
          try {
            S(await m({ action: "state", room: T.code }));
          } catch (w) {
            H(String(w));
          } finally {
            G(!1);
          }
        },
        children: [
          T.title || "Room",
          " · ",
          T.code,
          " ·",
          " ",
          T.finished ? T.champion || "Draw" : "Resume"
        ]
      },
      T.code
    )) : /* @__PURE__ */ i.jsx("p", { className: "empty-state", children: "No recent matches yet. Start a match above to see your history here." }),
    /* @__PURE__ */ i.jsx("h2", { children: f.sample ? "Sample standings" : "Standings" }),
    f.ranking.length ? f.ranking.map((T, w) => /* @__PURE__ */ i.jsxs("div", { className: "timeRow", children: [
      "#",
      w + 1,
      " ",
      T.name,
      /* @__PURE__ */ i.jsxs("span", { children: [
        T.wins,
        " wins"
      ] }),
      w === 0 ? "Champion" : ""
    ] }, w)) : /* @__PURE__ */ i.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const Kr = (r) => Math.floor(r / 60) + "m " + Math.floor(r % 60) + "s", Sn = (r) => new Date(r).toLocaleDateString("sv-SE"), Iy = (r, m) => m ? Math.round(100 * r / m) + "%" : "—", Jr = (r) => r.verdict === "ACCEPTED";
function Py({ stats: r, catalog: m }) {
  const g = r.attempts.filter((y) => y.verdict !== "SAVED"), f = new Set(g.filter(Jr).map((y) => y.slug)), S = new Set(g.map((y) => y.slug)), M = (y) => y.reduce((P, nt) => P + nt.seconds, 0), Y = /* @__PURE__ */ new Date(), H = /* @__PURE__ */ new Map();
  for (const y of g) H.set(Sn(y.at), (H.get(Sn(y.at)) || 0) + 1);
  let D = 0;
  for (H.has(Sn(Y)) || Y.setDate(Y.getDate() - 1); H.has(Sn(Y)); )
    D++, Y.setDate(Y.getDate() - 1);
  const G = m.reduce((y, P) => {
    const nt = zl[P.slug]?.topic || "Other";
    return (y[nt] ??= []).push(P), y;
  }, {}), C = Object.entries(G).map(([y, P]) => {
    const nt = g.filter((tt) => P.some((st) => st.slug === tt.slug));
    return {
      name: y,
      items: P,
      attempts: nt,
      rate: nt.filter(Jr).length / (nt.length || 1)
    };
  }), d = C.filter((y) => y.attempts.length && y.rate < 1).sort((y, P) => y.rate - P.rate)[0], T = /* @__PURE__ */ new Date(), w = Array.from(
    { length: 14 },
    (y, P) => Sn(
      new Date(T.getFullYear(), T.getMonth(), T.getDate() - 13 + P)
    )
  ), B = (y) => Iy(y.filter(Jr).length, y.length), K = (y) => B(
    g.filter((P) => w.slice(y, y + 7).includes(Sn(P.at)))
  ), at = [
    ["Solved", f.size + " / " + m.length],
    ["Success rate", B(g)],
    [
      "Avg. per problem",
      S.size ? Kr(M(g) / S.size) : "—"
    ],
    ["Active streak", D + (D === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(xu, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ i.jsxs("p", { children: [
      g.length ? g.length + (g.length === 1 ? " graded submission · " : " graded submissions · ") + Kr(M(g)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      r.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: at.map(([y, P]) => /* @__PURE__ */ i.jsxs("div", { children: [
      y,
      /* @__PURE__ */ i.jsx("strong", { children: P })
    ] }, y)) }),
    /* @__PURE__ */ i.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ i.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ i.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ i.jsx("div", { className: "bars", children: w.map((y) => /* @__PURE__ */ i.jsxs("div", { title: y + " · " + (H.get(y) || 0), children: [
          /* @__PURE__ */ i.jsx("small", { children: H.get(y) || "" }),
          /* @__PURE__ */ i.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (H.get(y) || 0) / Math.max(1, ...H.values())
                )
              }
            }
          ),
          /* @__PURE__ */ i.jsx("small", { children: y.slice(-2) })
        ] }, y)) }),
        /* @__PURE__ */ i.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          K(0),
          " → latest 7 days",
          " ",
          K(7)
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ i.jsx("h2", { children: "Topic accuracy" }),
        C.map((y) => /* @__PURE__ */ i.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ i.jsx("span", { children: y.name }),
          /* @__PURE__ */ i.jsx("progress", { max: 1, value: y.rate }),
          B(y.attempts)
        ] }, y.name)),
        d && /* @__PURE__ */ i.jsxs(
          "a",
          {
            href: "#problem/" + (d.items.find((y) => !f.has(y.slug)) || d.items[0]).slug,
            children: [
              "Review ",
              d.name,
              " →"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsx("h2", { children: "Achievements" }),
    /* @__PURE__ */ i.jsx("a", { href: "#profile", children: "Badge collection →" }),
    /* @__PURE__ */ i.jsx("p", { children: [
      f.size && "First solve",
      D >= 3 && "Three-day streak",
      r.wins && "Match winner",
      r.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ i.jsx("h2", { children: "Time by problem" }),
    m.map((y) => /* @__PURE__ */ i.jsxs("a", { className: "timeRow", href: "#problem/" + y.slug, children: [
      y.title,
      /* @__PURE__ */ i.jsx("span", { children: f.has(y.slug) ? "Solved" : S.has(y.slug) ? "Attempted" : "Unsolved" }),
      Kr(M(g.filter((P) => P.slug === y.slug)))
    ] }, y.slug)),
    /* @__PURE__ */ i.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const t1 = (r) => r.verdict === "ACCEPTED";
function e1(r, m, g = zl) {
  const f = /* @__PURE__ */ new Map();
  for (const S of r) {
    const M = g[S.slug]?.topic || "Other", Y = f.get(M) ?? [];
    Y.push(S.slug), f.set(M, Y);
  }
  return Array.from(f.entries()).map(([S, M]) => ({
    topic: S,
    total: M.length,
    done: M.filter((Y) => m.has(Y)).length,
    earned: M.length > 0 && M.every((Y) => m.has(Y))
  }));
}
function l1(r, m, g) {
  const f = document.createElement("canvas");
  f.width = 640, f.height = 360;
  const S = f.getContext("2d");
  if (!S) return;
  S.fillStyle = "#090f18", S.fillRect(0, 0, 640, 360), S.strokeStyle = "#ff452d", S.lineWidth = 4, S.strokeRect(14, 14, 612, 332), S.fillStyle = "#ff715c", S.font = "bold 16px monospace", S.fillText("CODEKAR · TRAIN PASS", 38, 56), S.fillStyle = "#fff5e5", S.font = "bold 36px sans-serif", S.fillText(r, 38, 112), S.fillStyle = "#ffae77", S.font = "18px monospace", S.fillText(m, 38, 148), S.fillStyle = "#b3becc", S.font = "14px monospace", S.fillText("TOPIC STAMPS", 38, 198), g.forEach((Y, H) => {
    const D = H % 4, G = Math.floor(H / 4), C = 38 + D * 144, d = 216 + G * 56;
    S.strokeStyle = Y.earned ? "#ff452d" : "#304054", S.lineWidth = 2, S.strokeRect(C, d, 134, 42), S.fillStyle = Y.earned ? "#ffae77" : "#6c7a8d", S.font = "bold 12px monospace", S.fillText(Y.topic.slice(0, 14), C + 10, d + 25);
  });
  const M = document.createElement("a");
  M.download = "codekar-train-pass.png", M.href = f.toDataURL("image/png"), M.click();
}
function a1({ stats: r, catalog: m }) {
  const g = r.custom || {}, [f, S] = R.useState(r.sample && g.name || r.name), [M, Y] = R.useState(r.sample && g.icon || "byte"), H = new Set(r.attempts.filter(t1).map((w) => w.slug)), D = e1(m, H), G = r.ranking.findIndex((w) => w.name === r.name), C = r.sample ? `Sample rank: #${G >= 0 ? G + 1 : "—"}` : G >= 0 ? `Rank #${G + 1}` : "Sample rank: Unranked", d = f.trim() || "Guest", T = [
    ["terminal", "First commit", "Submit a solution", r.attempts.length],
    ["mountain", "Summit", "Solve three problems", H.size >= 3],
    ["byte", "Duelist", "Win a match", r.wins],
    ["disk", "Cup holder", "Win a tournament", r.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      m.length && H.size === m.length
    ]
  ];
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("div", { className: "kicker", children: r.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ i.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ i.jsx("img", { src: "assets/" + M + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("h1", { children: d }),
        /* @__PURE__ */ i.jsxs("span", { children: [
          H.size,
          " solved · ",
          r.wins,
          " wins · ",
          r.cups,
          " ",
          r.cups === 1 ? "cup" : "cups"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("section", { className: "train-pass panel my-4", "aria-label": "Train pass", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
        /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "Train Pass" }),
          /* @__PURE__ */ i.jsx("h2", { children: d }),
          /* @__PURE__ */ i.jsx("p", { className: "pass-rank", children: C })
        ] }),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "action primary",
            onClick: () => l1(d, C, D),
            children: "Download PNG"
          }
        )
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "stamp-grid", children: D.map((w) => /* @__PURE__ */ i.jsxs(
        "div",
        {
          className: w.earned ? "stamp earned" : "stamp locked",
          children: [
            /* @__PURE__ */ i.jsx("strong", { children: w.topic }),
            /* @__PURE__ */ i.jsxs("small", { children: [
              w.done,
              "/",
              w.total,
              " ",
              w.earned ? "Stamped" : "Locked"
            ] })
          ]
        },
        w.topic
      )) }),
      /* @__PURE__ */ i.jsx("small", { className: "pass-note", children: "Stamps unlock when every problem in a topic is solved. No email is included." })
    ] }),
    r.sample && /* @__PURE__ */ i.jsxs("div", { className: "tools my-4", children: [
      /* @__PURE__ */ i.jsxs("label", { children: [
        "Display name",
        " ",
        /* @__PURE__ */ i.jsx(
          "input",
          {
            maxLength: 22,
            value: f,
            onChange: (w) => {
              S(w.target.value), g.name = w.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((w) => /* @__PURE__ */ i.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + w,
          "aria-pressed": w === M,
          onClick: () => {
            Y(w), g.icon = w;
          },
          children: /* @__PURE__ */ i.jsx("img", { alt: "", width: "26", src: "assets/" + w + ".svg" })
        },
        w
      ))
    ] }),
    /* @__PURE__ */ i.jsxs("details", { className: "panel my-4", children: [
      /* @__PURE__ */ i.jsx("summary", { children: "Public card preview" }),
      /* @__PURE__ */ i.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ i.jsx("img", { src: "assets/" + M + ".svg", alt: "", width: 48 }),
        /* @__PURE__ */ i.jsx("strong", { children: d })
      ] }),
      /* @__PURE__ */ i.jsxs("p", { children: [
        r.sample ? "Sample badges · " : "",
        T.filter((w) => w[3]).map((w) => w[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ i.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ i.jsxs("h2", { children: [
      "Badge collection · ",
      T.filter((w) => w[3]).length,
      "/",
      T.length
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "awards", children: T.map(([w, B, K, at]) => /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ i.jsx("img", { src: "assets/" + w + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ i.jsx("h3", { children: B }),
      /* @__PURE__ */ i.jsx("p", { children: K }),
      /* @__PURE__ */ i.jsx("strong", { children: at ? "Unlocked" : "Locked" })
    ] }, B)) }),
    /* @__PURE__ */ i.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function kh(r, { code: m, title: g, size: f, champion: S, finished: M }) {
  return [
    { code: m, title: g, size: f, champion: S, finished: M },
    ...r.filter((Y) => Y.code !== m)
  ].slice(0, 12);
}
const n1 = [
  "home",
  "login",
  "signup",
  "guest",
  "problems",
  "history",
  "battles",
  "dashboard",
  "tournaments",
  "profile"
];
function u1(r) {
  const m = r.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(m) ? m : n1.find((g) => g === m) ?? "home";
}
let ic = "";
const ua = [
  {
    slug: "two-sum",
    title: "Two Sum",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given an integer array and a target, return the zero-based indices of two distinct entries that sum to the target. There is exactly one solution.",
    examples: `Input: nums = [2, 7, 11, 15], target = 9
Output: [0, 1]`,
    constraints: "2 <= nums.length <= 10^4; -10^9 <= nums[i], target <= 10^9"
  },
  {
    slug: "peak-profit",
    title: "Peak Profit",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given daily prices in chronological order, return the largest profit from one buy followed by one later sell, or 0 if no profit is possible.",
    examples: `Input: prices = [7, 1, 5, 3, 6, 4]
Output: 5 (buy at 1, sell at 6)`,
    constraints: "1 <= prices.length <= 10^5; 0 <= prices[i] <= 10^4"
  },
  {
    slug: "max-streak",
    title: "Max Streak",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the largest possible sum of a non-empty contiguous subarray.",
    examples: `Input: nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
Output: 6 ([4, -1, 2, 1])`,
    constraints: "1 <= nums.length <= 10^5; -10^4 <= nums[i] <= 10^4"
  },
  {
    slug: "trap-rain",
    title: "Trap Rain",
    difficulty: "HARD",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given non-negative bar heights of width 1, return the total units of rainwater that can settle between the bars.",
    examples: `Input: heights = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]
Output: 6`,
    constraints: "1 <= heights.length <= 2 * 10^4; 0 <= heights[i] <= 10^5"
  },
  {
    slug: "mirror-check",
    title: "Mirror Check",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return true if a nonempty lowercase word reads the same forwards and backwards.",
    examples: `Input: word = "level"
Output: true`,
    constraints: "1 <= word.length <= 10^4; lowercase ASCII letters"
  },
  {
    slug: "minimum-window",
    title: "Minimum Window",
    difficulty: "HARD",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: 'Return the shortest substring of text containing every character of pattern with multiplicity. Choose the earliest match on ties, or "" if impossible.',
    examples: `Input: text = "ADOBECODEBANC", pattern = "ABC"
Output: "BANC"`,
    constraints: "1 <= text.length, pattern.length <= 10^5; ASCII letters"
  },
  {
    slug: "unique-span",
    title: "Unique Span",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the length of the longest contiguous substring that contains no repeated characters.",
    examples: `Input: text = "abcabcbb"
Output: 3 ("abc")`,
    constraints: "0 <= text.length <= 5 * 10^4"
  },
  {
    slug: "first-unique",
    title: "First Unique",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the zero-based index of the first character in a lowercase word that appears exactly once, or -1 if every character repeats.",
    examples: `Input: word = "codekar"
Output: 0`,
    constraints: "1 <= word.length <= 10^5; lowercase ASCII letters"
  },
  {
    slug: "anagram-pair",
    title: "Anagram Pair",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return true if two lowercase strings contain the exact same characters with identical frequencies.",
    examples: `Input: first = "listen", second = "silent"
Output: true`,
    constraints: "0 <= first.length, second.length <= 5 * 10^4"
  },
  {
    slug: "majority-vote",
    title: "Majority Vote",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the integer that appears strictly more than half the time in a non-empty array.",
    examples: `Input: nums = [3, 2, 3]
Output: 3`,
    constraints: "1 <= nums.length <= 5 * 10^4; majority element always exists"
  },
  {
    slug: "pair-diff",
    title: "Pair Diff",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Count the number of index pairs (i, j) with i < j such that |nums[i] - nums[j]| equals k.",
    examples: `Input: nums = [1, 2, 2, 1], k = 1
Output: 4`,
    constraints: "1 <= nums.length <= 10^4; 0 <= k <= 10^4"
  },
  {
    slug: "bracket-balance",
    title: "Bracket Balance",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return true if a string of (), [], and {} brackets opens and closes in valid nested order.",
    examples: `Input: text = "()[]{}"
Output: true`,
    constraints: "1 <= text.length <= 10^4; characters in ()[]{}"
  },
  {
    slug: "postfix-eval",
    title: "Postfix Eval",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Evaluate a space-separated Reverse Polish Notation expression with integers and +, -, *, / (truncating division toward zero).",
    examples: `Input: expr = "2 1 + 3 *"
Output: 9`,
    constraints: "1 <= tokens <= 10^4; valid expression, no division by zero"
  },
  {
    slug: "binary-locate",
    title: "Binary Locate",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given a strictly ascending integer array and a target, return the zero-based index of target or -1 if absent.",
    examples: `Input: nums = [-1, 0, 3, 5, 9, 12], target = 9
Output: 4`,
    constraints: "1 <= nums.length <= 10^4; strictly sorted ascending"
  },
  {
    slug: "insert-slot",
    title: "Insert Slot",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given a strictly ascending integer array and a target, return the index where target is found or would be inserted to preserve order.",
    examples: `Input: nums = [1, 3, 5, 6], target = 2
Output: 1`,
    constraints: "1 <= nums.length <= 10^4; strictly sorted ascending"
  },
  {
    slug: "list-sum",
    title: "List Sum",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the sum of all node values in a singly-linked list. Each node is null or [value, next].",
    examples: `Input: head = [1, [2, [3, [4, null]]]]
Output: 10`,
    constraints: "0 <= nodes <= 10^4; -10^4 <= val <= 10^4"
  },
  {
    slug: "list-middle",
    title: "List Middle",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the value of the middle node of a non-empty singly-linked list [value, next]. For even length, return the second middle node.",
    examples: `Input: head = [1, [2, [3, [4, null]]]]
Output: 3`,
    constraints: "1 <= nodes <= 10^4"
  },
  {
    slug: "tree-depth",
    title: "Tree Depth",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the maximum number of nodes along any root-to-leaf path. A tree is null or [value, left, right].",
    examples: `Input: tree = [1, [2], [3, [4]]]
Output: 3`,
    constraints: "0 <= nodes <= 10^4"
  },
  {
    slug: "tree-sum",
    title: "Tree Sum",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the sum of all node values in a binary tree. A tree is null or [value, left, right].",
    examples: `Input: tree = [1, [2], [3, [4]]]
Output: 10`,
    constraints: "0 <= nodes <= 10^4; -10^4 <= val <= 10^4"
  },
  {
    slug: "tree-max",
    title: "Tree Max",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the largest node value in a non-empty binary tree [value, left, right].",
    examples: `Input: tree = [1, [9], [3, [4]]]
Output: 9`,
    constraints: "1 <= nodes <= 10^4; -10^5 <= val <= 10^5"
  },
  {
    slug: "coin-change",
    title: "Coin Change",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Find the fewest coins needed to reach an amount using positive denominations with unlimited reuse, or -1 if impossible.",
    examples: `Input: coins = [1, 2, 5], amount = 11
Output: 3 (5 + 5 + 1)`,
    constraints: "1 <= coins.length <= 12; 0 <= amount <= 10^4"
  },
  {
    slug: "step-ways",
    title: "Step Ways",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "You can climb 1 or 2 steps at a time. Return the number of distinct ways to reach step n.",
    examples: `Input: steps = 4
Output: 5`,
    constraints: "1 <= steps <= 45"
  },
  {
    slug: "robber-line",
    title: "Robber Line",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Choose a subset of non-negative house values with no two adjacent houses selected, maximizing the total sum.",
    examples: `Input: houses = [2, 7, 9, 3, 1]
Output: 12 (2 + 9 + 1)`,
    constraints: "1 <= houses.length <= 100; 0 <= houses[i] <= 400"
  },
  {
    slug: "jump-reach",
    title: "Jump Reach",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Each entry gives the maximum forward jump from that index. Starting at index 0, return whether you can reach the final index.",
    examples: `Input: jumps = [2, 3, 1, 1, 4]
Output: true`,
    constraints: "1 <= jumps.length <= 10^4; 0 <= jumps[i] <= 10^5"
  },
  {
    slug: "edit-steps",
    title: "Edit Steps",
    difficulty: "HARD",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the minimum number of single-character insertions, deletions, or replacements needed to transform source into target.",
    examples: `Input: source = "horse", target = "ros"
Output: 3`,
    constraints: "0 <= source.length, target.length <= 500"
  }
];
let jn = [];
function d0() {
  ic = "Guest", m1(), Wr("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), Wr("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function Wr(r, m, g, f = !1) {
  jn.unshift({
    id: jn.length + 1,
    problemSlug: r,
    language: m,
    code: g,
    verdict: f ? "SAMPLE" : "GUEST",
    createdAt: f ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const i1 = async () => ua, c1 = (r) => ua.some((m) => m.slug === r);
async function m0(r) {
  const m = ua.find((g) => g.slug === r);
  if (!m) throw Error("This problem is unavailable in guest mode.");
  return m;
}
async function h0(r, m, g, f = "GUEST") {
  await m0(r), Wr(r, m, g), jn[0].verdict = f;
}
const s1 = async () => jn.slice(), r1 = async (r) => jn.find((m) => m.id === r), f1 = () => {
}, o1 = async () => {
};
function $r() {
  ic = "", jn = [], lc.clear(), Al = null;
}
let Al;
const lc = /* @__PURE__ */ new Map(), d1 = [
  "Store earlier values in a map and look up the complement.",
  "Compare characters from opposite ends.",
  "Build answers from amount zero up.",
  "Shrink the window once every required character is present.",
  "Mark visited vertices before adding their neighbors.",
  "Take the larger subtree depth and add one.",
  "Track the lowest price seen so far as you scan forward.",
  "Each step count is the sum of the previous two.",
  "Push opening brackets on a stack and match on close.",
  "Count character frequencies first, then scan left to right.",
  "XOR or sum all indices 0..n against the array values.",
  "Keep a candidate and cancel out differing values.",
  "Halve the search interval by comparing the midpoint to target.",
  "Count the 26 letter frequencies in both strings.",
  "Reset the running sum when it drops below the current value.",
  "At each house, choose between skipping or adding to two steps back.",
  "Track the farthest index reachable as you walk left to right.",
  "Advance the left pointer past the previous occurrence of a repeat.",
  "Slide a fixed window of size k by adding the next and dropping the oldest.",
  "Partition or sort descending to pick index k - 1.",
  "Run BFS or union-find from each unvisited vertex.",
  "In DFS, seeing an already-visited neighbor other than parent means a cycle.",
  "Add the root value to the sums of its left and right subtrees.",
  "Use a 2D DP table over prefixes of source and target.",
  "Water above each bar is bounded by the shorter of the left and right peaks."
];
function m1() {
  lc.clear();
  const r = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1].map((m, g) => ({
    slug: ua[m].slug,
    seconds: 180 + g * 34,
    at: Date.now() - (13 - g) * 864e5,
    verdict: m === 3 || g % 4 === 0 ? "WRONG_ANSWER" : "ACCEPTED"
  }));
  Al = {
    custom: {},
    sample: !0,
    name: "Guest",
    wins: 5,
    cups: 1,
    attempts: r,
    ranking: [{ name: "Akira", wins: 12 }, { name: "Mika", wins: 9 }, { name: "Guest", wins: 5 }, { name: "Kai", wins: 3 }]
  };
}
function v0(r, m, g) {
  r.rounds.push(Array.from({ length: m.length / 2 }, (f, S) => {
    const M = m.slice(S * 2, S * 2 + 2);
    return {
      players: M,
      seat: S ? -1 : 0,
      slug: g,
      end: Date.now() + r.duration,
      scores: S ? [4, 2] : [0, 2],
      tries: S ? [2, 1] : [0, 1],
      tickets: [3, 3],
      pendingHint: [!1, !1],
      winner: S ? M[0] : null,
      finished: !!S,
      messages: S ? [] : [{ from: M[1], text: "Need a hint? Just ask." }]
    };
  }));
}
function Fh(r, m) {
  const g = r.rounds.at(-1), f = g[0];
  if (f.finished = !0, f.winner = f.players[m ? 0 : 1], m && g.length > 1) {
    const S = (ua.findIndex((M) => M.slug === f.slug) + 1) % ua.length;
    v0(r, g.map((M) => M.winner), ua[S].slug);
  } else
    r.finished = !0, r.champion = m ? "Guest" : f.winner, m && (Al.wins++, r.size > 2 && Al.cups++, Al.ranking.find((S) => S.name === "Guest").wins++, Al.ranking.sort((S, M) => M.wins - S.wins));
}
function h1(r) {
  if (r.action === "stats") return { ...structuredClone(Al), custom: Al.custom };
  let m = lc.get(r.room);
  if (r.action === "join" && !m && r.room !== "CAFE2026") throw Error("Use CAFE2026 for a sample room.");
  if (["create", "event"].includes(r.action) || r.action === "join" && !m) {
    const g = r.size || (r.series === "monthly" ? 8 : r.series === "weekly" ? 4 : 2), f = ["Guest", "Akira", "Mika", "Kai", "Ren", "Aya", "Rio", "Yuki"].slice(0, g), S = r.room || crypto.randomUUID().slice(0, 8).toUpperCase();
    m = {
      sample: !0,
      size: g,
      code: S,
      players: f,
      title: r.title || (g === 2 ? "Rooftop duel" : "Midnight cup"),
      rounds: [],
      duration: (r.minutes || 15) * 6e4
    }, v0(m, f, r.slug || "mirror-check"), lc.set(S, m);
  }
  if (m && !m.finished && Date.now() >= m.rounds.at(-1)[0].end && Fh(m, !1), r.action === "attempt") {
    const g = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (m) {
      const f = m.rounds.at(-1)[0];
      if (m.finished || r.round !== m.rounds.length - 1 || r.slug !== f.slug) throw Error("Round ended. Open the bracket.");
      f.tries[0]++, f.scores[0] = 4, Fh(m, !0);
    }
    return Al.attempts.push({ slug: r.slug, at: Date.now(), seconds: r.seconds, verdict: "SAVED" }), g;
  }
  if (!m) throw Error("Guest room expired.");
  if (r.action === "chat") {
    const g = m.rounds[r.round][0];
    if (g.tickets ??= [3, 3], r.help) {
      if (g.tickets[0] <= 0) throw Error("No hint tickets left.");
      g.tickets[0] = Math.max(0, g.tickets[0] - 1);
    }
    g.messages.push({ from: "Guest", text: r.text, help: r.help }, {
      from: g.players[1],
      text: r.help ? d1[ua.findIndex((f) => f.slug === g.slug)] : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...m, now: Date.now() });
}
const v1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: h1,
  checkExpiry: f1,
  clearSession: $r,
  history: s1,
  listProblems: i1,
  logout: o1,
  problem: m0,
  startGuest: d0,
  submission: r1,
  submit: h0,
  get username() {
    return ic;
  },
  validSlug: c1
}, Symbol.toStringTag, { value: "Module" }));
function g1(r) {
  return window.addEventListener("hashchange", r), () => window.removeEventListener("hashchange", r);
}
const Wi = () => u1(location.hash), Wh = {
  home: "Practice & compete",
  login: "Log in",
  signup: "Create account",
  dashboard: "Progress",
  profile: "Profile",
  battles: "Battles",
  tournaments: "Tournaments",
  problems: "Practice",
  history: "My submissions",
  studio: "Editor"
};
function y1() {
  const r = R.useSyncExternalStore(g1, Wi), m = r.startsWith("problem/") ? "studio" : r, [g, f] = R.useState(!1), [S, M] = R.useState(0), Y = { paused: g, toggle: () => f((nt) => !nt) }, [H, D] = R.useState("visitor"), [G, C] = R.useState(""), [d, T] = R.useState(!1), w = R.useRef("problems"), B = R.useRef(null), K = m === "signup" || m === "login", at = !K && m !== "home";
  R.useEffect(() => {
    H === "visitor" && at && r === Wi() && (d0(), D("guest")), (m === "guest" || K && H === "account") && location.replace("#problems"), document.title = (Wh[m] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), B.current?.focus({ preventScroll: !0 });
  }, [r, m, at, K, H]), R.useEffect(() => {
    const nt = () => {
      w.current = ["login", "signup", "guest", "home"].includes(Wi()) ? "problems" : Wi(), T(!1), C("Your session expired. Log in again to continue."), D("visitor"), location.replace("#login");
    }, tt = () => T(!0);
    return window.addEventListener("signed-out", nt), window.addEventListener("session-warning", tt), window.addEventListener("pageshow", Oa), document.addEventListener("visibilitychange", Oa), () => {
      window.removeEventListener("signed-out", nt), window.removeEventListener("session-warning", tt), window.removeEventListener("pageshow", Oa), document.removeEventListener("visibilitychange", Oa);
    };
  }, []);
  const y = H === "guest";
  function P() {
    y && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (y ? $r() : (s0().catch(() => {
    }), nc()), D("visitor"), C(""), T(!1), w.current = "problems", location.replace(y ? "#home" : "#login"));
  }
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (nt) => {
          nt.preventDefault(), B.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ i.jsx(
      Ly,
      {
        page: m,
        session: {
          username: y ? ic : ac,
          guest: y,
          onLogout: P
        }
      }
    ),
    /* @__PURE__ */ i.jsxs("main", { ref: B, id: "main", tabIndex: -1, children: [
      d && /* @__PURE__ */ i.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      m === "home" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
        /* @__PURE__ */ i.jsx(Hy, { motion: Y }),
        /* @__PURE__ */ i.jsx(Sy, { paused: g })
      ] }),
      K && /* @__PURE__ */ i.jsx(
        By,
        {
          motion: Y,
          signup: m === "signup",
          notice: G,
          done: (nt) => {
            if (nt) {
              C("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            $r(), D("account"), C(""), location.hash = w.current, w.current = "problems";
          }
        },
        m
      ),
      H !== "visitor" && /* @__PURE__ */ i.jsx(
        p1,
        {
          sample: y,
          route: r,
          page: m,
          onCelebrate: () => M((nt) => nt + 1)
        },
        H
      )
    ] }),
    /* @__PURE__ */ i.jsx(qy, { trigger: S, paused: g }),
    /* @__PURE__ */ i.jsx(Gy, { route: r, label: Wh[m] ?? "Practice" })
  ] });
}
function p1({
  sample: r,
  route: m,
  page: g,
  onCelebrate: f
}) {
  const S = r ? v1 : Uy, [M, Y] = R.useState(null), [H, D] = R.useState([]), [G, C] = R.useState(""), [d, T] = R.useState(""), [w, B] = R.useState(0), [K, at] = R.useState(), y = R.useRef(!0), P = R.useRef(/* @__PURE__ */ new Set()), nt = R.useRef(!0), tt = R.useRef(null);
  R.useEffect(
    () => () => {
      nt.current = !1;
    },
    []
  );
  const st = async (et) => {
    const ft = await S.arena(et, "");
    if (!nt.current) throw Error("Session ended.");
    return ft;
  };
  function zt(et) {
    const ft = et?.rounds.at(-1)?.find((U) => U.seat >= 0), A = tt.current?.rounds.at(-1)?.find((U) => U.seat >= 0);
    et && ft?.finished && ft.winner === S.username && (tt.current?.code !== et.code || !A?.finished) && f(), tt.current = et, Y(et), C(""), et && D((U) => kh(U, et));
  }
  R.useEffect(() => {
    if (!M) return;
    let et = !0, ft;
    async function A() {
      try {
        const U = await st({ action: "state", room: M.code });
        et && zt(U);
      } catch (U) {
        et && (C(String(U)), ft = window.setTimeout(A, 3e3));
      }
    }
    return ft = window.setTimeout(A, M.finished ? 2500 : 1e3), () => {
      et = !1, clearTimeout(ft);
    };
  }, [M]), R.useEffect(() => {
    let et = !0;
    T(""), at(void 0);
    async function ft() {
      if (g === "studio") {
        const [A, U] = await Promise.all([
          S.problem(m.slice(8)),
          S.listProblems().catch(() => [])
        ]);
        et && at({ route: m, item: A, catalog: U });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        g
      )) {
        const [A, U] = await Promise.all([
          S.listProblems(),
          Promise.resolve().then(() => S.arena({ action: "stats" }, "")).catch((Z) => {
            if (g !== "problems") throw Z;
          })
        ]);
        et && (y.current = !!U, at({ route: m, catalog: A, stats: U }));
      }
    }
    return ft().catch((A) => {
      et && T(String(A));
    }), () => {
      et = !1;
    };
  }, [g, m, w, S]);
  const k = M?.rounds.at(-1)?.find((et) => et.seat >= 0);
  async function q(et, ft, A) {
    const U = m.slice(8), Z = M && k && !k.finished && k.slug === U;
    if (Object.hasOwn(zl, U) && (y.current || Z)) {
      const ut = await S.arena(
        {
          action: "attempt",
          slug: U,
          code: et,
          language: ft,
          seconds: A,
          ...Z ? { room: M.code, round: M.rounds.length - 1 } : {}
        },
        ""
      );
      if (!nt.current) throw Error("Session ended.");
      if (r && await h0(U, ft, et, "UNGRADED"), Z)
        try {
          const it = await st({ action: "state", room: M.code });
          Y(
            (gt) => gt?.code === it.code && gt.now <= it.now ? it : gt
          ), D((gt) => kh(gt, it));
        } catch {
          C("Waiting for a room update…");
        }
      return r ? Z ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded." : (ut.verdict === "ACCEPTED" && f(), ut.verdict.replaceAll("_", " ") + " · " + ut.passed + "/" + ut.total + " tests passed.");
    }
    return await S.submit(U, ft, et), P.current.add(U), "Saved without grading.";
  }
  if (g === "history")
    return /* @__PURE__ */ i.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ i.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ i.jsx(xu, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ i.jsx("p", { children: r ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ i.jsx(o0, { api: S })
    ] });
  if (["home", "login", "signup", "guest"].includes(g)) return null;
  if (d)
    return /* @__PURE__ */ i.jsxs("p", { className: "page", role: "alert", children: [
      d,
      " ",
      /* @__PURE__ */ i.jsx("button", { className: "action", onClick: () => B(w + 1), children: "Retry" })
    ] });
  if (!K || K.route !== m)
    return /* @__PURE__ */ i.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: rt, stats: X, item: L } = K, Q = { request: st, update: zt };
  if (L)
    return /* @__PURE__ */ i.jsx("section", { id: "studio", className: "page", children: /* @__PURE__ */ i.jsx(
      Fy,
      {
        item: L,
        catalog: rt,
        api: S,
        guest: r,
        user: S.username,
        submit: q,
        children: M && k?.slug === L.slug && /* @__PURE__ */ i.jsx(Jh, { room: M, compact: !0, ...Q })
      },
      m
    ) });
  if (g === "problems")
    return /* @__PURE__ */ i.jsxs("section", { className: "page", id: "library", children: [
      /* @__PURE__ */ i.jsx(xu, { label: "Problem library", title: "Practice" }),
      /* @__PURE__ */ i.jsx(
        Xy,
        {
          guest: r,
          ready: !!X,
          rows: rt.map((et) => {
            const ft = X?.attempts.filter((A) => A.slug === et.slug);
            return {
              ...et,
              topic: zl[et.slug]?.topic || "Other",
              status: ft ? ft.some((A) => A.verdict === "ACCEPTED") ? "Solved" : ft.length || P.current.has(et.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!X) return null;
  const bt = g === "tournaments";
  return /* @__PURE__ */ i.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ i.jsx("div", { id: "connection", role: "status", children: G }),
    g === "dashboard" ? /* @__PURE__ */ i.jsx(Py, { stats: X, catalog: rt }) : g === "profile" ? /* @__PURE__ */ i.jsx(a1, { stats: X, catalog: rt }) : M && M.size > 2 === bt ? /* @__PURE__ */ i.jsx(Jh, { room: M, ...Q }) : /* @__PURE__ */ i.jsx(
      $y,
      {
        request: st,
        recent: H,
        tournament: bt,
        stats: X,
        catalog: rt,
        join: (et) => {
          zt(et), location.hash = et.size > 2 ? "tournaments" : "battles";
        }
      },
      g
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : xy.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ i.jsx(y1, {}));
