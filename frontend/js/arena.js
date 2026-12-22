var qr = { exports: {} }, gu = {};
var Mh;
function oy() {
  if (Mh) return gu;
  Mh = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), h = /* @__PURE__ */ Symbol.for("react.fragment");
  function y(f, N, _) {
    var q = null;
    if (_ !== void 0 && (q = "" + _), N.key !== void 0 && (q = "" + N.key), "key" in N) {
      _ = {};
      for (var H in N)
        H !== "key" && (_[H] = N[H]);
    } else _ = N;
    return N = _.ref, {
      $$typeof: r,
      type: f,
      key: q,
      ref: N !== void 0 ? N : null,
      props: _
    };
  }
  return gu.Fragment = h, gu.jsx = y, gu.jsxs = y, gu;
}
var Ah;
function dy() {
  return Ah || (Ah = 1, qr.exports = oy()), qr.exports;
}
var i = dy(), Gr = { exports: {} }, vt = {};
var zh;
function my() {
  if (zh) return vt;
  zh = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), h = /* @__PURE__ */ Symbol.for("react.portal"), y = /* @__PURE__ */ Symbol.for("react.fragment"), f = /* @__PURE__ */ Symbol.for("react.strict_mode"), N = /* @__PURE__ */ Symbol.for("react.profiler"), _ = /* @__PURE__ */ Symbol.for("react.consumer"), q = /* @__PURE__ */ Symbol.for("react.context"), H = /* @__PURE__ */ Symbol.for("react.forward_ref"), D = /* @__PURE__ */ Symbol.for("react.suspense"), U = /* @__PURE__ */ Symbol.for("react.memo"), O = /* @__PURE__ */ Symbol.for("react.lazy"), m = /* @__PURE__ */ Symbol.for("react.activity"), T = /* @__PURE__ */ Symbol.for("react.view_transition"), X = Symbol.iterator;
  function B(d) {
    return d === null || typeof d != "object" ? null : (d = X && d[X] || d["@@iterator"], typeof d == "function" ? d : null);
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
  }, ut = Object.assign, g = {};
  function P(d, C, $) {
    this.props = d, this.context = C, this.refs = g, this.updater = $ || K;
  }
  P.prototype.isReactComponent = {}, P.prototype.setState = function(d, C) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, C, "setState");
  }, P.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function at() {
  }
  at.prototype = P.prototype;
  function tt(d, C, $) {
    this.props = d, this.context = C, this.refs = g, this.updater = $ || K;
  }
  var st = tt.prototype = new at();
  st.constructor = tt, ut(st, P.prototype), st.isPureReactComponent = !0;
  var zt = Array.isArray;
  function k() {
  }
  var L = { H: null, A: null, T: null, S: null }, rt = Object.prototype.hasOwnProperty;
  function G(d, C, $) {
    var lt = $.ref;
    return {
      $$typeof: r,
      type: d,
      key: C,
      ref: lt !== void 0 ? lt : null,
      props: $
    };
  }
  function Y(d, C) {
    return G(d.type, C, d.props);
  }
  function Q(d) {
    return typeof d == "object" && d !== null && d.$$typeof === r;
  }
  function bt(d) {
    var C = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function($) {
      return C[$];
    });
  }
  var et = /\/+/g;
  function ft(d, C) {
    return typeof d == "object" && d !== null && d.key != null ? bt("" + d.key) : C.toString(36);
  }
  function M(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(k, k) : (d.status = "pending", d.then(
          function(C) {
            d.status === "pending" && (d.status = "fulfilled", d.value = C);
          },
          function(C) {
            d.status === "pending" && (d.status = "rejected", d.reason = C);
          }
        )), d.status) {
          case "fulfilled":
            return d.value;
          case "rejected":
            throw d.reason;
        }
    }
    throw d;
  }
  function R(d, C, $, lt, Tt) {
    var Ot = typeof d;
    (Ot === "undefined" || Ot === "boolean") && (d = null);
    var Nt = !1;
    if (d === null) Nt = !0;
    else
      switch (Ot) {
        case "bigint":
        case "string":
        case "number":
          Nt = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case r:
            case h:
              Nt = !0;
              break;
            case O:
              return Nt = d._init, R(
                Nt(d._payload),
                C,
                $,
                lt,
                Tt
              );
          }
      }
    if (Nt)
      return Tt = Tt(d), Nt = lt === "" ? "." + ft(d, 0) : lt, zt(Tt) ? ($ = "", Nt != null && ($ = Nt.replace(et, "$&/") + "/"), R(Tt, C, $, "", function(de) {
        return de;
      })) : Tt != null && (Q(Tt) && (Tt = Y(
        Tt,
        $ + (Tt.key == null || d && d.key === Tt.key ? "" : ("" + Tt.key).replace(
          et,
          "$&/"
        ) + "/") + Nt
      )), C.push(Tt)), 1;
    Nt = 0;
    var W = lt === "" ? "." : lt + ":";
    if (zt(d))
      for (var dt = 0; dt < d.length; dt++)
        lt = d[dt], Ot = W + ft(lt, dt), Nt += R(
          lt,
          C,
          $,
          Ot,
          Tt
        );
    else if (dt = B(d), typeof dt == "function")
      for (d = dt.call(d), dt = 0; !(lt = d.next()).done; )
        lt = lt.value, Ot = W + ft(lt, dt++), Nt += R(
          lt,
          C,
          $,
          Ot,
          Tt
        );
    else if (Ot === "object") {
      if (typeof d.then == "function")
        return R(
          M(d),
          C,
          $,
          lt,
          Tt
        );
      throw C = String(d), Error(
        "Objects are not valid as a React child (found: " + (C === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : C) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Nt;
  }
  function Z(d, C, $) {
    if (d == null) return d;
    var lt = [], Tt = 0;
    return R(d, lt, "", "", function(Ot) {
      return C.call($, Ot, Tt++);
    }), lt;
  }
  function nt(d) {
    if (d._status === -1) {
      var C = d._result, $ = C();
      $.then(
        function(lt) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = lt, $.status === void 0 && ($.status = "fulfilled", $.value = lt));
        },
        function(lt) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = lt, $.status === void 0 && ($.status = "rejected", $.reason = lt));
        }
      ), d._status === -1 && (d._status = 0, d._result = $);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var it = typeof reportError == "function" ? reportError : function(d) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var C = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
        error: d
      });
      if (!window.dispatchEvent(C)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", d);
      return;
    }
    console.error(d);
  };
  function gt(d) {
    var C = L.T, $ = {};
    $.types = C !== null ? C.types : null, L.T = $;
    try {
      var lt = d(), Tt = L.S;
      Tt !== null && Tt($, lt), typeof lt == "object" && lt !== null && typeof lt.then == "function" && lt.then(k, it);
    } catch (Ot) {
      it(Ot);
    } finally {
      C !== null && $.types !== null && (C.types = $.types), L.T = C;
    }
  }
  function ot(d) {
    var C = L.T;
    if (C !== null) {
      var $ = C.types;
      $ === null ? C.types = [d] : $.indexOf(d) === -1 && $.push(d);
    } else gt(ot.bind(null, d));
  }
  var Et = {
    map: Z,
    forEach: function(d, C, $) {
      Z(
        d,
        function() {
          C.apply(this, arguments);
        },
        $
      );
    },
    count: function(d) {
      var C = 0;
      return Z(d, function() {
        C++;
      }), C;
    },
    toArray: function(d) {
      return Z(d, function(C) {
        return C;
      }) || [];
    },
    only: function(d) {
      if (!Q(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return vt.Activity = m, vt.Children = Et, vt.Component = P, vt.Fragment = y, vt.Profiler = N, vt.PureComponent = tt, vt.StrictMode = f, vt.Suspense = D, vt.ViewTransition = T, vt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = L, vt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return L.H.useMemoCache(d);
    }
  }, vt.addTransitionType = ot, vt.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, vt.cacheSignal = function() {
    return null;
  }, vt.cloneElement = function(d, C, $) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var lt = ut({}, d.props), Tt = d.key;
    if (C != null)
      for (Ot in C.key !== void 0 && (Tt = "" + C.key), C)
        !rt.call(C, Ot) || Ot === "key" || Ot === "__self" || Ot === "__source" || Ot === "ref" && C.ref === void 0 || (lt[Ot] = C[Ot]);
    var Ot = arguments.length - 2;
    if (Ot === 1) lt.children = $;
    else if (1 < Ot) {
      for (var Nt = Array(Ot), W = 0; W < Ot; W++)
        Nt[W] = arguments[W + 2];
      lt.children = Nt;
    }
    return G(d.type, Tt, lt);
  }, vt.createContext = function(d) {
    return d = {
      $$typeof: q,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: _,
      _context: d
    }, d;
  }, vt.createElement = function(d, C, $) {
    var lt, Tt = {}, Ot = null;
    if (C != null)
      for (lt in C.key !== void 0 && (Ot = "" + C.key), C)
        rt.call(C, lt) && lt !== "key" && lt !== "__self" && lt !== "__source" && (Tt[lt] = C[lt]);
    var Nt = arguments.length - 2;
    if (Nt === 1) Tt.children = $;
    else if (1 < Nt) {
      for (var W = Array(Nt), dt = 0; dt < Nt; dt++)
        W[dt] = arguments[dt + 2];
      Tt.children = W;
    }
    if (d && d.defaultProps)
      for (lt in Nt = d.defaultProps, Nt)
        Tt[lt] === void 0 && (Tt[lt] = Nt[lt]);
    return G(d, Ot, Tt);
  }, vt.createRef = function() {
    return { current: null };
  }, vt.forwardRef = function(d) {
    return { $$typeof: H, render: d };
  }, vt.isValidElement = Q, vt.lazy = function(d) {
    return {
      $$typeof: O,
      _payload: { _status: -1, _result: d },
      _init: nt
    };
  }, vt.memo = function(d, C) {
    return {
      $$typeof: U,
      type: d,
      compare: C === void 0 ? null : C
    };
  }, vt.startTransition = gt, vt.unstable_useCacheRefresh = function() {
    return L.H.useCacheRefresh();
  }, vt.use = function(d) {
    return L.H.use(d);
  }, vt.useActionState = function(d, C, $) {
    return L.H.useActionState(d, C, $);
  }, vt.useCallback = function(d, C) {
    return L.H.useCallback(d, C);
  }, vt.useContext = function(d) {
    return L.H.useContext(d);
  }, vt.useDebugValue = function() {
  }, vt.useDeferredValue = function(d, C) {
    return L.H.useDeferredValue(d, C);
  }, vt.useEffect = function(d, C) {
    return L.H.useEffect(d, C);
  }, vt.useEffectEvent = function(d) {
    return L.H.useEffectEvent(d);
  }, vt.useId = function() {
    return L.H.useId();
  }, vt.useImperativeHandle = function(d, C, $) {
    return L.H.useImperativeHandle(d, C, $);
  }, vt.useInsertionEffect = function(d, C) {
    return L.H.useInsertionEffect(d, C);
  }, vt.useLayoutEffect = function(d, C) {
    return L.H.useLayoutEffect(d, C);
  }, vt.useMemo = function(d, C) {
    return L.H.useMemo(d, C);
  }, vt.useOptimistic = function(d, C) {
    return L.H.useOptimistic(d, C);
  }, vt.useReducer = function(d, C, $) {
    return L.H.useReducer(d, C, $);
  }, vt.useRef = function(d) {
    return L.H.useRef(d);
  }, vt.useState = function(d) {
    return L.H.useState(d);
  }, vt.useSyncExternalStore = function(d, C, $) {
    return L.H.useSyncExternalStore(
      d,
      C,
      $
    );
  }, vt.useTransition = function() {
    return L.H.useTransition();
  }, vt.version = "19.3.1", vt;
}
var Oh;
function Ir() {
  return Oh || (Oh = 1, Gr.exports = my()), Gr.exports;
}
var w = Ir(), Xr = { exports: {} }, yu = {}, Qr = { exports: {} }, Vr = {};
var Ch;
function hy() {
  return Ch || (Ch = 1, (function(r) {
    function h(M, R) {
      var Z = M.length;
      M.push(R);
      t: for (; 0 < Z; ) {
        var nt = Z - 1 >>> 1, it = M[nt];
        if (0 < N(it, R))
          M[nt] = R, M[Z] = it, Z = nt;
        else break t;
      }
    }
    function y(M) {
      return M.length === 0 ? null : M[0];
    }
    function f(M) {
      if (M.length === 0) return null;
      var R = M[0], Z = M.pop();
      if (Z !== R) {
        M[0] = Z;
        t: for (var nt = 0, it = M.length, gt = it >>> 1; nt < gt; ) {
          var ot = 2 * (nt + 1) - 1, Et = M[ot], d = ot + 1, C = M[d];
          if (0 > N(Et, Z))
            d < it && 0 > N(C, Et) ? (M[nt] = C, M[d] = Z, nt = d) : (M[nt] = Et, M[ot] = Z, nt = ot);
          else if (d < it && 0 > N(C, Z))
            M[nt] = C, M[d] = Z, nt = d;
          else break t;
        }
      }
      return R;
    }
    function N(M, R) {
      var Z = M.sortIndex - R.sortIndex;
      return Z !== 0 ? Z : M.id - R.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var _ = performance;
      r.unstable_now = function() {
        return _.now();
      };
    } else {
      var q = Date, H = q.now();
      r.unstable_now = function() {
        return q.now() - H;
      };
    }
    var D = [], U = [], O = 1, m = null, T = 3, X = !1, B = !1, K = !1, ut = !1, g = typeof setTimeout == "function" ? setTimeout : null, P = typeof clearTimeout == "function" ? clearTimeout : null, at = typeof setImmediate < "u" ? setImmediate : null;
    function tt(M) {
      for (var R = y(U); R !== null; ) {
        if (R.callback === null) f(U);
        else if (R.startTime <= M)
          f(U), R.sortIndex = R.expirationTime, h(D, R);
        else break;
        R = y(U);
      }
    }
    function st(M) {
      if (K = !1, tt(M), !B)
        if (y(D) !== null)
          B = !0, zt || (zt = !0, Q());
        else {
          var R = y(U);
          R !== null && ft(st, R.startTime - M);
        }
    }
    var zt = !1, k = -1, L = 5, rt = -1;
    function G() {
      return ut ? !0 : !(r.unstable_now() - rt < L);
    }
    function Y() {
      if (ut = !1, zt) {
        var M = r.unstable_now();
        rt = M;
        var R = !0;
        try {
          t: {
            B = !1, K && (K = !1, P(k), k = -1), X = !0;
            var Z = T;
            try {
              e: {
                for (tt(M), m = y(D); m !== null && !(m.expirationTime > M && G()); ) {
                  var nt = m.callback;
                  if (typeof nt == "function") {
                    m.callback = null, T = m.priorityLevel;
                    var it = nt(
                      m.expirationTime <= M
                    );
                    if (M = r.unstable_now(), typeof it == "function") {
                      m.callback = it, tt(M), R = !0;
                      break e;
                    }
                    m === y(D) && f(D), tt(M);
                  } else f(D);
                  m = y(D);
                }
                if (m !== null) R = !0;
                else {
                  var gt = y(U);
                  gt !== null && ft(
                    st,
                    gt.startTime - M
                  ), R = !1;
                }
              }
              break t;
            } finally {
              m = null, T = Z, X = !1;
            }
            R = void 0;
          }
        } finally {
          R ? Q() : zt = !1;
        }
      }
    }
    var Q;
    if (typeof at == "function")
      Q = function() {
        at(Y);
      };
    else if (typeof MessageChannel < "u") {
      var bt = new MessageChannel(), et = bt.port2;
      bt.port1.onmessage = Y, Q = function() {
        et.postMessage(null);
      };
    } else
      Q = function() {
        g(Y, 0);
      };
    function ft(M, R) {
      k = g(function() {
        M(r.unstable_now());
      }, R);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(M) {
      M.callback = null;
    }, r.unstable_forceFrameRate = function(M) {
      0 > M || 125 < M ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : L = 0 < M ? Math.floor(1e3 / M) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return T;
    }, r.unstable_next = function(M) {
      switch (T) {
        case 1:
        case 2:
        case 3:
          var R = 3;
          break;
        default:
          R = T;
      }
      var Z = T;
      T = R;
      try {
        return M();
      } finally {
        T = Z;
      }
    }, r.unstable_requestPaint = function() {
      ut = !0;
    }, r.unstable_runWithPriority = function(M, R) {
      switch (M) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          M = 3;
      }
      var Z = T;
      T = M;
      try {
        return R();
      } finally {
        T = Z;
      }
    }, r.unstable_scheduleCallback = function(M, R, Z) {
      var nt = r.unstable_now();
      switch (typeof Z == "object" && Z !== null ? (Z = Z.delay, Z = typeof Z == "number" && 0 < Z ? nt + Z : nt) : Z = nt, M) {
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
      return it = Z + it, M = {
        id: O++,
        callback: R,
        priorityLevel: M,
        startTime: Z,
        expirationTime: it,
        sortIndex: -1
      }, Z > nt ? (M.sortIndex = Z, h(U, M), y(D) === null && M === y(U) && (K ? (P(k), k = -1) : K = !0, ft(st, Z - nt))) : (M.sortIndex = it, h(D, M), B || X || (B = !0, zt || (zt = !0, Q()))), M;
    }, r.unstable_shouldYield = G, r.unstable_wrapCallback = function(M) {
      var R = T;
      return function() {
        var Z = T;
        T = R;
        try {
          return M.apply(this, arguments);
        } finally {
          T = Z;
        }
      };
    };
  })(Vr)), Vr;
}
var _h;
function vy() {
  return _h || (_h = 1, Qr.exports = hy()), Qr.exports;
}
var Zr = { exports: {} }, oe = {};
var Dh;
function gy() {
  if (Dh) return oe;
  Dh = 1;
  var r = Ir();
  function h(O) {
    var m = "https://react.dev/errors/" + O;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var T = 2; T < arguments.length; T++)
        m += "&args[]=" + encodeURIComponent(arguments[T]);
    }
    return "Minified React error #" + O + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function y() {
  }
  var f = {
    d: {
      f: y,
      r: function() {
        throw Error(h(522));
      },
      D: y,
      C: y,
      L: y,
      m: y,
      X: y,
      S: y,
      M: y
    },
    p: 0,
    findDOMNode: null
  }, N = /* @__PURE__ */ Symbol.for("react.portal"), _ = /* @__PURE__ */ Symbol.for("react.recoverable"), q = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function H(O, m, T) {
    var X = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: N,
      key: X == null ? null : X === q ? q : "" + X,
      children: O,
      containerInfo: m,
      implementation: T
    };
  }
  var D = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function U(O, m) {
    if (O === "font") return "";
    if (typeof m == "string")
      return m === "use-credentials" ? m : "";
  }
  return oe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, oe.browser = function(O) {
    return { $$typeof: _, _reason: O };
  }, oe.createPortal = function(O, m) {
    var T = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11)
      throw Error(h(299));
    return H(O, m, null, T);
  }, oe.flushSync = function(O) {
    var m = D.T, T = f.p;
    try {
      if (D.T = null, f.p = 2, O) return O();
    } finally {
      D.T = m, f.p = T, f.d.f();
    }
  }, oe.preconnect = function(O, m) {
    typeof O == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, f.d.C(O, m));
  }, oe.prefetchDNS = function(O) {
    typeof O == "string" && f.d.D(O);
  }, oe.preinit = function(O, m) {
    if (typeof O == "string" && m && typeof m.as == "string") {
      var T = m.as, X = U(T, m.crossOrigin), B = typeof m.integrity == "string" ? m.integrity : void 0, K = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
      T === "style" ? f.d.S(
        O,
        typeof m.precedence == "string" ? m.precedence : void 0,
        {
          crossOrigin: X,
          integrity: B,
          fetchPriority: K
        }
      ) : T === "script" && f.d.X(O, {
        crossOrigin: X,
        integrity: B,
        fetchPriority: K,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0
      });
    }
  }, oe.preinitModule = function(O, m) {
    if (typeof O == "string")
      if (typeof m == "object" && m !== null) {
        if (m.as == null || m.as === "script") {
          var T = U(
            m.as,
            m.crossOrigin
          );
          f.d.M(O, {
            crossOrigin: T,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
            nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
          });
        }
      } else m == null && f.d.M(O);
  }, oe.preload = function(O, m) {
    if (typeof O == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
      var T = m.as, X = U(T, m.crossOrigin);
      f.d.L(O, T, {
        crossOrigin: X,
        integrity: typeof m.integrity == "string" ? m.integrity : void 0,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0,
        type: typeof m.type == "string" ? m.type : void 0,
        fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
        referrerPolicy: typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
        imageSrcSet: typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
        imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
        media: typeof m.media == "string" ? m.media : void 0
      });
    }
  }, oe.preloadModule = function(O, m) {
    if (typeof O == "string")
      if (m) {
        var T = U(m.as, m.crossOrigin);
        f.d.m(O, {
          as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
          crossOrigin: T,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
        });
      } else f.d.m(O);
  }, oe.requestFormReset = function(O) {
    f.d.r(O);
  }, oe.unstable_batchedUpdates = function(O, m) {
    return O(m);
  }, oe.useFormState = function(O, m, T) {
    return D.H.useFormState(O, m, T);
  }, oe.useFormStatus = function() {
    return D.H.useHostTransitionStatus();
  }, oe.version = "19.3.1", oe;
}
var wh;
function Wh() {
  if (wh) return Zr.exports;
  wh = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (h) {
        console.error(h);
      }
  }
  return r(), Zr.exports = gy(), Zr.exports;
}
var Rh;
function yy() {
  if (Rh) return yu;
  Rh = 1;
  var r = vy(), h = Ir(), y = Wh();
  function f(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function N(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function _(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function q(t) {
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
    if (_(t) !== t)
      throw Error(f(188));
  }
  function U(t) {
    var e = t.alternate;
    if (!e) {
      if (e = _(t), e === null) throw Error(f(188));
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
  function O(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = O(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function m(t, e, l, a, n, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && m(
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
  function X(t) {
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
  function ut(t) {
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
  var g = null, P = null;
  function at(t, e, l) {
    return t === l ? !0 : t === e ? (g = t, !0) : !1;
  }
  function tt(t, e, l) {
    return t === l ? (P = t, !1) : t === e ? (P !== null && (g = t), !0) : !1;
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
  var k = Object.assign, L = /* @__PURE__ */ Symbol.for("react.element"), rt = /* @__PURE__ */ Symbol.for("react.transitional.element"), G = /* @__PURE__ */ Symbol.for("react.portal"), Y = /* @__PURE__ */ Symbol.for("react.fragment"), Q = /* @__PURE__ */ Symbol.for("react.strict_mode"), bt = /* @__PURE__ */ Symbol.for("react.profiler"), et = /* @__PURE__ */ Symbol.for("react.consumer"), ft = /* @__PURE__ */ Symbol.for("react.context"), M = /* @__PURE__ */ Symbol.for("react.forward_ref"), R = /* @__PURE__ */ Symbol.for("react.suspense"), Z = /* @__PURE__ */ Symbol.for("react.suspense_list"), nt = /* @__PURE__ */ Symbol.for("react.memo"), it = /* @__PURE__ */ Symbol.for("react.lazy"), gt = /* @__PURE__ */ Symbol.for("react.activity"), ot = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Et = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), d = /* @__PURE__ */ Symbol.for("react.view_transition"), C = /* @__PURE__ */ Symbol.for("react.recoverable"), $ = Symbol.iterator;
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
      case Y:
        return "Fragment";
      case bt:
        return "Profiler";
      case Q:
        return "StrictMode";
      case R:
        return "Suspense";
      case Z:
        return "SuspenseList";
      case gt:
        return "Activity";
      case d:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case G:
          return "Portal";
        case ft:
          return t.displayName || "Context";
        case et:
          return (t._context.displayName || "Context") + ".Consumer";
        case M:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case nt:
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
  var Nt = Array.isArray, W = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, dt = y.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, de = {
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
  function Ol(t) {
    var e = t.memoizedState;
    e !== null && (pn._currentValue = e.memoizedState, Bt(Yt, t)), e = He.current;
    var l = Hm(e, t.type);
    e !== l && (Bt(F, t), Bt(He, l));
  }
  function ju(t) {
    F.current === t && (It(He), It(F)), Yt.current === t && (It(Yt), pn._currentValue = de);
  }
  var cc, tf;
  function Cl(t) {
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
              var z = function() {
                throw Error();
              };
              if (Object.defineProperty(z.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(z, []);
                } catch (V) {
                  var p = V;
                }
                Reflect.construct(t, [], z);
              } else {
                try {
                  z.call();
                } catch (V) {
                  p = V;
                }
                z = !1;
                try {
                  var j = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), z = !0, new t();
                } finally {
                  z && (j !== void 0 ? Object.defineProperty(t.prototype, "props", j) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (V) {
                p = V;
              }
              (z = t()) && typeof z.catch == "function" && z.catch(function() {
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
                  var E = `
` + o[a].replace(" at new ", " at ");
                  return t.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", t.displayName)), E;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      sc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? Cl(l) : "";
  }
  function v0(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Cl(t.type);
      case 16:
        return Cl("Lazy");
      case 13:
        return t.child !== e && e !== null ? Cl("Suspense Fallback") : Cl("Suspense");
      case 19:
        return Cl("SuspenseList");
      case 0:
      case 15:
        return rc(t.type, !1);
      case 11:
        return rc(t.type.render, !1);
      case 1:
        return rc(t.type, !0);
      case 31:
        return Cl("Activity");
      case 30:
        return Cl("ViewTransition");
      default:
        return "";
    }
  }
  function ef(t) {
    try {
      var e = "", l = null;
      do
        e += v0(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var fc = Object.prototype.hasOwnProperty, oc = r.unstable_scheduleCallback, dc = r.unstable_cancelCallback, g0 = r.unstable_shouldYield, y0 = r.unstable_requestPaint, Ne = r.unstable_now, p0 = r.unstable_getCurrentPriorityLevel, lf = r.unstable_ImmediatePriority, af = r.unstable_UserBlockingPriority, Eu = r.unstable_NormalPriority, b0 = r.unstable_LowPriority, nf = r.unstable_IdlePriority, x0 = r.log, S0 = r.unstable_setDisableYieldValue, En = null, Me = null;
  function _l(t) {
    if (typeof x0 == "function" && S0(t), Me && typeof Me.setStrictMode == "function")
      try {
        Me.setStrictMode(En, t);
      } catch {
      }
  }
  var Ae = Math.clz32 ? Math.clz32 : T0, j0 = Math.log, E0 = Math.LN2;
  function T0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (j0(t) / E0 | 0) | 0;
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
  function N0(t, e) {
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
  function M0(t, e, l, a, n, u) {
    var c = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var s = t.entanglements, o = t.expirationTimes, x = t.hiddenUpdates;
    for (l = c & ~l; 0 < l; ) {
      var E = 31 - Ae(l), z = 1 << E;
      s[E] = 0, o[E] = -1;
      var p = x[E];
      if (p !== null)
        for (x[E] = null, E = 0; E < p.length; E++) {
          var j = p[E];
          j !== null && (j.lane &= -536870913);
        }
      l &= ~z;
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
  var dl = Math.random().toString(36).slice(2), ue = "__reactFiber$" + dl, be = "__reactProps$" + dl, _a = "__reactContainer$" + dl, mf = "__reactEvents$" + dl, A0 = "__reactListeners$" + dl, z0 = "__reactHandles$" + dl, hf = "__reactResources$" + dl, Mn = "__reactMarker$" + dl, zu = "__reactLoad$" + dl;
  function Ou(t) {
    delete t[ue], delete t[be], delete t[A0], delete t[z0];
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
  var O0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), pf = {}, bf = {};
  function C0(t) {
    return fc.call(bf, t) ? !0 : fc.call(pf, t) ? !1 : O0.test(t) ? bf[t] = !0 : (pf[t] = !0, !1);
  }
  var _t = !1;
  function xf() {
    var t = _t;
    return _t = !1, t;
  }
  function Cu(t, e, l) {
    if (C0(e))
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
  function _0(t, e, l) {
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
      t._valueTracker = _0(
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
  var D0 = /[\n"\\]/g;
  function Ye(t) {
    return t.replace(
      D0,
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
  var w0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Mf(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || w0.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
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
  var R0 = /* @__PURE__ */ new Map([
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
  ]), U0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Du(t) {
    return U0.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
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
  var Dl = null, Tc = null, wu = null;
  function Cf() {
    if (wu) return wu;
    var t, e = Tc, l = e.length, a, n = "value" in Dl ? Dl.value : Dl.textContent, u = n.length;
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
  var wl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Hu = ve(wl), Cn = k({}, wl, { view: 0, detail: 0 }), H0 = ve(Cn), Nc, Mc, _n, Bu = k({}, Cn, {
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
  }), Df = ve(Bu), B0 = k({}, Bu, { dataTransfer: 0 }), Y0 = ve(B0), L0 = k({}, Cn, { relatedTarget: 0 }), Ac = ve(L0), q0 = k({}, wl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), G0 = ve(q0), X0 = k({}, wl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Q0 = ve(X0), V0 = k({}, wl, { data: 0 }), wf = ve(V0), Z0 = {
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
  }, K0 = {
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
  }, J0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function k0(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = J0[t]) ? !!e[t] : !1;
  }
  function zc() {
    return k0;
  }
  var F0 = k({}, Cn, {
    key: function(t) {
      if (t.key) {
        var e = Z0[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Ru(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? K0[t.keyCode] || "Unidentified" : "";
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
  }), W0 = ve(F0), $0 = k({}, Bu, {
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
  }), Rf = ve($0), I0 = k({}, wl, { submitter: 0 }), P0 = ve(I0), tv = k({}, Cn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: zc
  }), ev = ve(tv), lv = k({}, wl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), av = ve(lv), nv = k({}, Bu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), uv = ve(nv), iv = k({}, wl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), cv = ve(iv), sv = [9, 13, 27, 32], Oc = hl && "CompositionEvent" in window, Dn = null;
  hl && "documentMode" in document && (Dn = document.documentMode);
  var rv = hl && "TextEvent" in window && !Dn, Uf = hl && (!Oc || Dn && 8 < Dn && 11 >= Dn), Hf = " ", Bf = !1;
  function Yf(t, e) {
    switch (t) {
      case "keyup":
        return sv.indexOf(e.keyCode) !== -1;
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
  function fv(t, e) {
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
  function ov(t, e) {
    if (La)
      return t === "compositionend" || !Oc && Yf(t, e) ? (t = Cf(), wu = Tc = Dl = null, La = !1, t) : null;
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
  var dv = {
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
    return e === "input" ? !!dv[t.type] : e === "textarea";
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
  function mv(t) {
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
      ), Of(mv, e);
    }
  }
  function hv(t, e, l) {
    t === "focusin" ? (Zf(), wn = e, Rn = l, wn.attachEvent("onpropertychange", Kf)) : t === "focusout" && Zf();
  }
  function vv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Yu(Rn);
  }
  function gv(t, e) {
    if (t === "click") return Yu(e);
  }
  function yv(t, e) {
    if (t === "input" || t === "change")
      return Yu(e);
  }
  function pv(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Oe = typeof Object.is == "function" ? Object.is : pv;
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
  var bv = hl && "documentMode" in document && 11 >= document.documentMode, qa = null, Rc = null, Hn = null, Uc = !1;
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
  var Pf = fa("animationend"), to = fa("animationiteration"), eo = fa("animationstart"), xv = fa("transitionrun"), Sv = fa("transitionstart"), jv = fa("transitioncancel"), lo = fa("transitionend"), ao = /* @__PURE__ */ new Map(), Bc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Bc.push("scrollEnd");
  function ke(t, e) {
    ao.set(t, e), sa(e, [t]);
  }
  var Ev = 0;
  function vl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Ie.identifierPrefix;
    var l = Ev++;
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
  function Tv(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xe(t, e, l, a) {
    return new Tv(t, e, l, a);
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
      c = Ig(
        t,
        l,
        He.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case gt:
          return t = xe(31, l, e, n), t.elementType = gt, t.lanes = u, t;
        case Y:
          return da(l.children, n, u, e);
        case Q:
          c = 8, n |= 24;
          break;
        case bt:
          return t = xe(12, l, e, n | 2), t.elementType = bt, t.lanes = u, t;
        case R:
          return t = xe(13, l, e, n), t.elementType = R, t.lanes = u, t;
        case Z:
          return t = xe(19, l, e, n), t.elementType = Z, t.lanes = u, t;
        case ot:
        case d:
          return t = n | 32, t = xe(30, l, e, t), t.elementType = d, t.lanes = u, t.stateNode = {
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
              case M:
                c = 11;
                break t;
              case nt:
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
  var Va = [], Za = 0, Vu = null, Bn = 0, Ge = [], Xe = 0, Rl = null, el = 1, ll = "";
  function pl(t, e) {
    Va[Za++] = Bn, Va[Za++] = Vu, Vu = t, Bn = e;
  }
  function ro(t, e, l) {
    Ge[Xe++] = el, Ge[Xe++] = ll, Ge[Xe++] = Rl, Rl = t;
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
    for (; t === Rl; )
      Rl = Ge[--Xe], Ge[Xe] = null, ll = Ge[--Xe], Ge[Xe] = null, el = Ge[--Xe], Ge[Xe] = null;
  }
  function fo(t, e) {
    Ge[Xe++] = el, Ge[Xe++] = ll, Ge[Xe++] = Rl, el = e.id, ll = e.overflow, Rl = t;
  }
  var le = null, Gt = null, xt = !1, Ul = null, Qe = !1, Vc = Error(f(519));
  function Hl(t) {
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
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || wm(e.textContent, l) ? (a.popover != null && (jt("beforetoggle", e), jt("toggle", e)), a.onScroll != null && jt("scroll", e), a.onScrollEnd != null && jt("scrollend", e), a.onClick != null && (e.onclick = tl), e = !0) : e = !1, e || Hl(t, !0);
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
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || xr(t.type, t.memoizedProps)), l = !l), l && Gt && Hl(t), Ku(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Gt = Im(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Gt = Im(t);
    } else
      e === 27 ? (e = Gt, Il(t.type) ? (t = Or, Or = null, Gt = t) : Gt = e) : Gt = le ? Ze(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ma() {
    Gt = le = null, xt = !1;
  }
  function Zc() {
    var t = Ul;
    return t !== null && (Ee === null ? Ee = t : Ee.push.apply(
      Ee,
      t
    ), Ul = null), t;
  }
  function Yn(t) {
    Ul === null ? Ul = [t] : Ul.push(t);
  }
  var Kc = he(null), ha = null, bl = null;
  function Bl(t, e, l) {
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
  var Nv = typeof AbortController < "u" ? AbortController : function() {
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
  }, Mv = r.unstable_scheduleCallback, Av = r.unstable_NormalPriority, kt = {
    $$typeof: ft,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function kc() {
    return {
      controller: new Nv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ln(t) {
    t.refCount--, t.refCount === 0 && Mv(Av, function() {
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
  function zv(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Gn = null, Fc = 0, ya = 0, Ja = null;
  function Ov(t, e) {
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
  function Cv(t, e) {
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
    if (sm = Ne(), typeof e == "object" && e !== null && typeof e.then == "function" && Ov(t, e), qn !== null)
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
  function Yl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function ti(t, e) {
    throw e.$$typeof === L ? Error(f(525)) : (t = Object.prototype.toString.call(e), Error(
      f(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function jo(t) {
    function e(b, v) {
      if (t) {
        var S = b.deletions;
        S === null ? (b.deletions = [v], b.flags |= 16) : S.push(v);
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
    function u(b, v, S) {
      return b.index = S, t ? (S = b.alternate, S !== null ? (S = S.index, S < v ? (b.flags |= 2, v) : S) : (b.flags |= 134217730, v)) : (b.flags |= 1048576, v);
    }
    function c(b) {
      return t && b.alternate === null && (b.flags |= 134217730), b;
    }
    function s(b, v, S, A) {
      return v === null || v.tag !== 6 ? (v = Gc(S, b.mode, A), v.return = b, v) : (v = n(v, S), v.return = b, v);
    }
    function o(b, v, S, A) {
      var J = S.type;
      return J === Y ? (b = E(
        b,
        v,
        S.props.children,
        A,
        S.key
      ), Yl(b, S), b) : v !== null && (v.elementType === J || typeof J == "object" && J !== null && J.$$typeof === it && ba(J) === v.type) ? (v = n(v, S.props), Yl(v, S), v.return = b, v) : (v = Qu(
        S.type,
        S.key,
        S.props,
        null,
        b.mode,
        A
      ), Yl(v, S), v.return = b, v);
    }
    function x(b, v, S, A) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== S.containerInfo || v.stateNode.implementation !== S.implementation ? (v = Xc(S, b.mode, A), v.return = b, v) : (v = n(v, S.children || []), v.return = b, v);
    }
    function E(b, v, S, A, J) {
      return v === null || v.tag !== 7 ? (v = da(
        S,
        b.mode,
        A,
        J
      ), v.return = b, v) : (v = n(v, S), v.return = b, v);
    }
    function z(b, v, S) {
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return v = Gc(
          "" + v,
          b.mode,
          S
        ), v.return = b, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case rt:
            return S = Qu(
              v.type,
              v.key,
              v.props,
              null,
              b.mode,
              S
            ), Yl(S, v), S.return = b, S;
          case G:
            return v = Xc(
              v,
              b.mode,
              S
            ), v.return = b, v;
          case it:
            return v = ba(v), z(b, v, S);
        }
        if (Nt(v) || lt(v))
          return v = da(
            v,
            b.mode,
            S,
            null
          ), v.return = b, v;
        if (typeof v.then == "function")
          return z(b, Pu(v), S);
        if (v.$$typeof === ft)
          return z(
            b,
            Fu(b, v),
            S
          );
        ti(b, v);
      }
      return null;
    }
    function p(b, v, S, A) {
      var J = v !== null ? v.key : null;
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return J !== null ? null : s(b, v, "" + S, A);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case rt:
            return S.key === J ? o(b, v, S, A) : null;
          case G:
            return S.key === J ? x(b, v, S, A) : null;
          case it:
            return S = ba(S), p(b, v, S, A);
        }
        if (Nt(S) || lt(S))
          return J !== null ? null : E(b, v, S, A, null);
        if (typeof S.then == "function")
          return p(
            b,
            v,
            Pu(S),
            A
          );
        if (S.$$typeof === ft)
          return p(
            b,
            v,
            Fu(b, S),
            A
          );
        ti(b, S);
      }
      return null;
    }
    function j(b, v, S, A, J) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return b = b.get(S) || null, s(v, b, "" + A, J);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case rt:
            return b = b.get(
              A.key === null ? S : A.key
            ) || null, o(v, b, A, J);
          case G:
            return b = b.get(
              A.key === null ? S : A.key
            ) || null, x(v, b, A, J);
          case it:
            return A = ba(A), j(
              b,
              v,
              S,
              A,
              J
            );
        }
        if (Nt(A) || lt(A))
          return b = b.get(S) || null, E(v, b, A, J, null);
        if (typeof A.then == "function")
          return j(
            b,
            v,
            S,
            Pu(A),
            J
          );
        if (A.$$typeof === ft)
          return j(
            b,
            v,
            S,
            Fu(v, A),
            J
          );
        ti(v, A);
      }
      return null;
    }
    function V(b, v, S, A) {
      for (var J = null, At = null, ct = v, mt = v = 0, $t = null; ct !== null && mt < S.length; mt++) {
        ct.index > mt ? ($t = ct, ct = null) : $t = ct.sibling;
        var Ct = p(
          b,
          ct,
          S[mt],
          A
        );
        if (Ct === null) {
          ct === null && (ct = $t);
          break;
        }
        t && ct && Ct.alternate === null && e(b, ct), v = u(Ct, v, mt), At === null ? J = Ct : At.sibling = Ct, At = Ct, ct = $t;
      }
      if (mt === S.length)
        return l(b, ct), xt && pl(b, mt), J;
      if (ct === null) {
        for (; mt < S.length; mt++)
          ct = z(b, S[mt], A), ct !== null && (v = u(
            ct,
            v,
            mt
          ), At === null ? J = ct : At.sibling = ct, At = ct);
        return xt && pl(b, mt), J;
      }
      for (ct = a(ct); mt < S.length; mt++)
        $t = j(
          ct,
          b,
          mt,
          S[mt],
          A
        ), $t !== null && (t && (Ct = $t.alternate, Ct !== null && ct.delete(Ct.key === null ? mt : Ct.key)), v = u(
          $t,
          v,
          mt
        ), At === null ? J = $t : At.sibling = $t, At = $t);
      return t && ct.forEach(function(aa) {
        return e(b, aa);
      }), xt && pl(b, mt), J;
    }
    function I(b, v, S, A) {
      if (S == null) throw Error(f(151));
      for (var J = null, At = null, ct = v, mt = v = 0, $t = null, Ct = S.next(); ct !== null && !Ct.done; mt++, Ct = S.next()) {
        ct.index > mt ? ($t = ct, ct = null) : $t = ct.sibling;
        var aa = p(b, ct, Ct.value, A);
        if (aa === null) {
          ct === null && (ct = $t);
          break;
        }
        t && ct && aa.alternate === null && e(b, ct), v = u(aa, v, mt), At === null ? J = aa : At.sibling = aa, At = aa, ct = $t;
      }
      if (Ct.done)
        return l(b, ct), xt && pl(b, mt), J;
      if (ct === null) {
        for (; !Ct.done; mt++, Ct = S.next())
          Ct = z(b, Ct.value, A), Ct !== null && (v = u(Ct, v, mt), At === null ? J = Ct : At.sibling = Ct, At = Ct);
        return xt && pl(b, mt), J;
      }
      for (ct = a(ct); !Ct.done; mt++, Ct = S.next())
        Ct = j(ct, b, mt, Ct.value, A), Ct !== null && (t && ($t = Ct.alternate, $t !== null && ct.delete(
          $t.key === null ? mt : $t.key
        )), v = u(Ct, v, mt), At === null ? J = Ct : At.sibling = Ct, At = Ct);
      return t && ct.forEach(function(fy) {
        return e(b, fy);
      }), xt && pl(b, mt), J;
    }
    function pt(b, v, S, A) {
      if (typeof S == "object" && S !== null && S.type === Y && S.key === null && S.props.ref === void 0 && (S = S.props.children), typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case rt:
            t: {
              for (var J = S.key; v !== null; ) {
                if (v.key === J) {
                  if (J = S.type, J === Y) {
                    if (v.tag === 7) {
                      l(
                        b,
                        v.sibling
                      ), A = n(
                        v,
                        S.props.children
                      ), Yl(A, S), A.return = b, b = A;
                      break t;
                    }
                  } else if (v.elementType === J || typeof J == "object" && J !== null && J.$$typeof === it && ba(J) === v.type) {
                    l(
                      b,
                      v.sibling
                    ), A = n(v, S.props), Yl(A, S), A.return = b, b = A;
                    break t;
                  }
                  l(b, v);
                  break;
                } else e(b, v);
                v = v.sibling;
              }
              S.type === Y ? (A = da(
                S.props.children,
                b.mode,
                A,
                S.key
              ), Yl(A, S), A.return = b, b = A) : (A = Qu(
                S.type,
                S.key,
                S.props,
                null,
                b.mode,
                A
              ), Yl(A, S), A.return = b, b = A);
            }
            return c(b);
          case G:
            t: {
              for (J = S.key; v !== null; ) {
                if (v.key === J)
                  if (v.tag === 4 && v.stateNode.containerInfo === S.containerInfo && v.stateNode.implementation === S.implementation) {
                    l(
                      b,
                      v.sibling
                    ), A = n(v, S.children || []), A.return = b, b = A;
                    break t;
                  } else {
                    l(b, v);
                    break;
                  }
                else e(b, v);
                v = v.sibling;
              }
              A = Xc(S, b.mode, A), A.return = b, b = A;
            }
            return c(b);
          case it:
            return S = ba(S), pt(
              b,
              v,
              S,
              A
            );
        }
        if (Nt(S))
          return V(
            b,
            v,
            S,
            A
          );
        if (lt(S)) {
          if (J = lt(S), typeof J != "function") throw Error(f(150));
          return S = J.call(S), I(
            b,
            v,
            S,
            A
          );
        }
        if (typeof S.then == "function")
          return pt(
            b,
            v,
            Pu(S),
            A
          );
        if (S.$$typeof === ft)
          return pt(
            b,
            v,
            Fu(b, S),
            A
          );
        ti(b, S);
      }
      return typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint" ? (S = "" + S, v !== null && v.tag === 6 ? (l(b, v.sibling), A = n(v, S), A.return = b, b = A) : (l(b, v), A = Gc(S, b.mode, A), A.return = b, b = A), c(b)) : l(b, v);
    }
    return function(b, v, S, A) {
      try {
        Xn = 0;
        var J = pt(
          b,
          v,
          S,
          A
        );
        return Fa = null, J;
      } catch (ct) {
        if (ct === ka || ct === $u) throw ct;
        var At = xe(29, ct, null, b.mode);
        return At.lanes = A, At.return = b, At;
      }
    };
  }
  var Sa = jo(!0), Eo = jo(!1), Ll = !1;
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
  function ql(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Gl(t, e, l) {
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
    Ll = !1;
    var u = n.firstBaseUpdate, c = n.lastBaseUpdate, s = n.shared.pending;
    if (s !== null) {
      n.shared.pending = null;
      var o = s, x = o.next;
      o.next = null, c === null ? u = x : c.next = x, c = o;
      var E = t.alternate;
      E !== null && (E = E.updateQueue, s = E.lastBaseUpdate, s !== c && (s === null ? E.firstBaseUpdate = x : s.next = x, E.lastBaseUpdate = o));
    }
    if (u !== null) {
      var z = n.baseState;
      c = 0, E = x = o = null, s = u;
      do {
        var p = s.lane & -536870913, j = p !== s.lane;
        if (j ? (Mt & p) === p : (a & p) === p) {
          p !== 0 && p === ya && (es = !0), E !== null && (E = E.next = {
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
                  z = V.call(pt, z, p);
                  break t;
                }
                z = V;
                break t;
              case 3:
                V.flags = V.flags & -65537 | 128;
              case 0:
                if (V = I.payload, p = typeof V == "function" ? V.call(pt, z, p) : V, p == null) break t;
                z = k({}, z, p);
                break t;
              case 2:
                Ll = !0;
            }
          }
          p = s.callback, p !== null && (t.flags |= 64, j && (t.flags |= 8192), j = n.callbacks, j === null ? n.callbacks = [p] : j.push(p));
        } else
          j = {
            lane: p,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, E === null ? (x = E = j, o = z) : E = E.next = j, c |= p;
        if (s = s.next, s === null) {
          if (s = n.shared.pending, s === null)
            break;
          j = s, s = j.next, j.next = null, n.lastBaseUpdate = j, n.shared.pending = null;
        }
      } while (!0);
      E === null && (o = z), n.baseState = o, n.firstBaseUpdate = x, n.lastBaseUpdate = E, u === null && (n.shared.lanes = 0), kl |= c, t.lanes = c, t.memoizedState = z;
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
  var Xl = he(null), ei = he(0);
  function Mo(t, e) {
    t = Nl, Bt(ei, t), Bt(Xl, e), Nl = t | e.baseLanes;
  }
  function ls() {
    Bt(ei, Nl), Bt(Xl, Xl.current);
  }
  function as() {
    Nl = ei.current, It(Xl), It(ei);
  }
  var ce = he(null), me = null;
  function Ql(t) {
    var e = t.alternate;
    Bt(se, se.current & 1), Bt(ce, t), me === null && (e === null || Xl.current !== null || e.memoizedState !== null) && (me = t);
  }
  function ns(t) {
    Bt(se, se.current), Bt(ce, t), me === null && (me = t);
  }
  function Ao(t) {
    t.tag === 22 ? (Bt(se, se.current), Bt(ce, t), me === null && (me = t)) : Vl();
  }
  function Vl() {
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
  var Sl = 0, yt = null, Lt = null, Ft = null, ai = !1, Wa = !1, ja = !1, ni = 0, Jn = 0, $a = null, _v = 0;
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
      W.H = Lv, u = e(l, a);
    } while (Wa);
    return u;
  }
  function Dv() {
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
      if (t.$$typeof === C) return;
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
      var s = c = null, o = null, x = e, E = !1;
      do {
        var z = x.lane & -536870913;
        if (z !== x.lane ? (Mt & z) === z : (Sl & z) === z) {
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
            }), z === ya && (E = !0);
          else if ((Sl & p) === p) {
            x = x.next, p === ya && (E = !0);
            continue;
          } else
            z = {
              lane: 0,
              revertLane: x.revertLane,
              gesture: null,
              action: x.action,
              hasEagerState: x.hasEagerState,
              eagerState: x.eagerState,
              next: null
            }, o === null ? (s = o = z, c = u) : o = o.next = z, yt.lanes |= p, kl |= p;
          z = x.action, ja && l(u, z), u = x.hasEagerState ? x.eagerState : l(u, z);
        } else
          p = {
            lane: z,
            revertLane: x.revertLane,
            gesture: x.gesture,
            action: x.action,
            hasEagerState: x.hasEagerState,
            eagerState: x.eagerState,
            next: null
          }, o === null ? (s = o = p, c = u) : o = o.next = p, yt.lanes |= z, kl |= z;
        x = x.next;
      } while (x !== null && x !== e);
      if (o === null ? c = u : o.next = s, !Oe(u, t.memoizedState) && (Wt = !0, E && (l = Ja, l !== null)))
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
        _l(!0);
        try {
          l();
        } finally {
          _l(!1);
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
  function wv(t, e, l, a, n) {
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
            Hl(a);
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
    }, a.queue = n, l = wv.bind(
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
      Rv.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function Rv(t, e) {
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
  function Uv(t) {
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
    return Uv({ ref: e, nextImpl: t }), function() {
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
      _l(!0);
      try {
        t();
      } finally {
        _l(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function ps(t, e, l) {
    return l === void 0 || (Sl & 1073741824) !== 0 && (Mt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = fm(), yt.lanes |= t, kl |= t, l);
  }
  function ed(t, e, l, a) {
    return Oe(l, e) ? l : Xl.current !== null ? (t = ps(t, l, a), Oe(t, e) || (Wt = !0), t) : (Sl & 106) === 0 || (Sl & 1073741824) !== 0 && (Mt & 261930) === 0 ? (Wt = !0, t.memoizedState = l) : (t = fm(), yt.lanes |= t, kl |= t, e);
  }
  function ld(t, e, l, a, n) {
    var u = dt.p;
    dt.p = u !== 0 && 8 > u ? u : 8;
    var c = W.T, s = {};
    s.types = c !== null ? c.types : null, W.T = s, Ss(t, !1, e, l);
    try {
      var o = n(), x = W.S;
      if (x !== null && x(s, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var E = Cv(
          o,
          a
        );
        Fn(
          t,
          e,
          E,
          Re(t)
        );
      } else
        Fn(
          t,
          e,
          a,
          Re(t)
        );
    } catch (z) {
      Fn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: z },
        Re()
      );
    } finally {
      dt.p = u, c !== null && s.types !== null && (c.types = s.types), W.T = c;
    }
  }
  function Hv() {
  }
  function bs(t, e, l, a) {
    if (t.tag !== 5) throw Error(f(476));
    var n = ad(t).queue;
    ld(
      t,
      n,
      e,
      de,
      l === null ? Hv : function() {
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
  function Bv(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Re();
          t = ql(l);
          var a = Gl(e, t, l);
          a !== null && (Te(a, e, l), Qn(a, e, l)), e = { cache: kc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Yv(t, e, l) {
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
        _l(!0);
        try {
          t();
        } finally {
          _l(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = ge();
      if (l !== void 0) {
        var n = l(e);
        if (ja) {
          _l(!0);
          try {
            l(e);
          } finally {
            _l(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = Yv.bind(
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
        l = _v++, e = "_" + e + "r_" + l.toString(32) + "_";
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
      return ge().memoizedState = Bv.bind(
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
  }, Lv = {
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
      var a = Re(), n = ql(a);
      n.payload = e, l != null && (n.callback = l), e = Gl(t, n, a), e !== null && (Te(e, t, a), Qn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = Re(), n = ql(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Gl(t, n, a), e !== null && (Te(e, t, a), Qn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Re(), a = ql(l);
      a.tag = 2, e != null && (a.callback = e), e = Gl(t, a, l), e !== null && (Te(e, t, l), Qn(e, t, l));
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
    return l = ql(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      di(t, e);
    }, l;
  }
  function pd(t) {
    return t = ql(t), t.tag = 3, t;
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
      yd(e, l, a), typeof n != "function" && (Fl === null ? Fl = /* @__PURE__ */ new Set([this]) : Fl.add(this));
      var s = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: s !== null ? s : ""
      });
    });
  }
  function qv(t, e, l, a, n) {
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
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Fl === null || !Fl.has(u))))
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
      u !== null ? (Wu(e, u.cachePool), Mo(e, u), Vl(), e.memoizedState = null) : (t !== null && Wu(e, null), ls(), Vl());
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
  function Gv(t, e, l) {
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
          treeContext: Rl !== null ? { id: el, overflow: ll } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = co(t), l.return = e, e.child = l, le = e, Gt = null)) : t = null, t === null) throw Hl(e);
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
        if (Xl.current === null) {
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
        t = u.treeContext, Gt = Ze(c.nextSibling), le = e, xt = !0, Ul = null, Qe = !1, t !== null && fo(e, t), e = mi(e, a), e.flags |= 134221824;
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
      var x = u.context, E = l.contextType;
      c = Qa, typeof E == "object" && E !== null && (c = ie(E));
      var z = l.getDerivedStateFromProps;
      E = typeof z == "function" || typeof u.getSnapshotBeforeUpdate == "function", s = e.pendingProps !== s, E || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s || x !== c) && md(
        e,
        u,
        a,
        c
      ), Ll = !1;
      var p = e.memoizedState;
      u.state = p, Zn(e, a, u, n), Vn(), x = e.memoizedState, s || p !== x || Ll ? (typeof z == "function" && (js(
        e,
        l,
        z,
        a
      ), x = e.memoizedState), (o = Ll || dd(
        e,
        l,
        o,
        a,
        p,
        x,
        c
      )) ? (E || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = x), u.props = a, u.state = x, u.context = c, a = o) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Pc(t, e), c = e.memoizedProps, E = Ea(l, c), u.props = E, z = e.pendingProps, p = u.context, x = l.contextType, o = Qa, typeof x == "object" && x !== null && (o = ie(x)), s = l.getDerivedStateFromProps, (x = typeof s == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c !== z || p !== o) && md(
        e,
        u,
        a,
        o
      ), Ll = !1, p = e.memoizedState, u.state = p, Zn(e, a, u, n), Vn();
      var j = e.memoizedState;
      c !== z || p !== j || Ll || t !== null && t.dependencies !== null && ku(t.dependencies) ? (typeof s == "function" && (js(
        e,
        l,
        s,
        a
      ), j = e.memoizedState), (E = Ll || dd(
        e,
        l,
        E,
        a,
        p,
        j,
        o
      ) || t !== null && t.dependencies !== null && ku(t.dependencies)) ? (x || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, j, o), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        j,
        o
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = j), u.props = a, u.state = j, u.context = o, a = E) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && p === t.memoizedState || (e.flags |= 1024), a = !1);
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
        if (n ? Ql(e) : Vl(), (t = Gt) ? (t = $m(
          t,
          Qe
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Rl !== null ? { id: el, overflow: ll } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = co(t), l.return = e, e.child = l, le = e, Gt = null)) : t = null, t === null) throw Hl(e);
        return zr(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Vl(), n = e.mode, u = hi(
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
      ), e.memoizedState = As, Wn(null, a)) : (Ql(e), Cs(e, u));
    }
    var s = t.memoizedState;
    if (s !== null) {
      var o = s.dehydrated;
      if (o !== null)
        return Xv(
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
    return n ? (Vl(), n = a.fallback, u = e.mode, s = t.child, o = s.sibling, a = yl(s, {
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
    ), e.memoizedState = As, Wn(t.child, a)) : (Ql(e), l = t.child, t = l.sibling, l = yl(l, {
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
  function Xv(t, e, l, a, n, u, c, s) {
    if (l)
      return e.flags & 256 ? (Ql(e), e.flags &= -257, vi(
        t,
        e,
        s
      )) : e.memoizedState !== null ? (Vl(), e.child = t.child, e.flags |= 128, null) : (Vl(), u = n.fallback, c = e.mode, n = hi(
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
    if (Ql(e), zr(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (n = Error(f(419)), n.stack = "", n.digest = a, Yn({ value: n, source: null, stack: null })), vi(
        t,
        e,
        s
      );
    }
    if (Wt || va(t, e, s, !1), a = (s & t.childLanes) !== 0, Wt || a) {
      if (Xl.current !== null)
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
    return Ar(u) ? (e.flags |= 192, e.child = t.child, null) : (t = c.treeContext, Gt = Ze(u.nextSibling), le = e, xt = !0, Ul = null, Qe = !1, t !== null && fo(e, t), e = Cs(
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
    return Bl(e, e.type, a.value), te(t, e, a.children, l), e.child;
  }
  function El(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), kl |= e.lanes, (l & e.childLanes) === 0)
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
  function Qv(t, e, l) {
    switch (e.tag) {
      case 3:
        Be(e, e.stateNode.containerInfo), Bl(e, kt, t.memoizedState.cache), ma();
        break;
      case 27:
      case 5:
        Ol(e);
        break;
      case 4:
        Be(e, e.stateNode.containerInfo);
        break;
      case 10:
        Bl(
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
            return Ql(e), e.flags |= 128, null;
          a = va(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? Od(t, e, l) : (Ql(e), t = El(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Ql(e);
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
        Bl(e, kt, t.memoizedState.cache);
    }
    return El(t, e, l);
  }
  function wd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Wt = !0;
      else {
        if (!ws(t, l) && (e.flags & 128) === 0)
          return Wt = !1, Qv(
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
              if (n === M) {
                e.tag = 11, e = xd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === nt) {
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
          if (a = c.cache, Bl(e, kt, a), a !== u.cache && Jc(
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
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Gt = Ze(t.firstChild), le = e, xt = !0, Ul = null, Qe = !0, l = Eo(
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
        return Ol(e), t === null && xt && (a = e.stateNode = th(
          e.type,
          e.pendingProps,
          ht.current
        ), le = e, Qe = !0, n = Gt, Il(e.type) ? (Or = n, Gt = Ze(a.firstChild)) : Gt = n), te(
          t,
          e,
          e.pendingProps.children,
          l
        ), Pa(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && xt && ((n = a = Gt) && (a = Bg(
          a,
          e.type,
          e.pendingProps,
          Qe
        ), a !== null ? (e.stateNode = a, le = e, Gt = Ze(a.firstChild), Qe = !1, n = !0) : n = !1), n || Hl(e)), Ol(e), n = e.type, u = e.pendingProps, c = t !== null ? t.memoizedProps : null, a = u.children, xr(n, u) ? a = null : c !== null && xr(n, c) && (e.flags |= 32), e.memoizedState !== null && (n = cs(
          t,
          e,
          Dv,
          null,
          null,
          l
        ), pn._currentValue = n), Pa(t, e), te(t, e, a, l), e.child;
      case 6:
        return t === null && xt && ((t = l = Gt) && (l = Yg(
          l,
          e.pendingProps,
          Qe
        ), l !== null ? (e.stateNode = l, le = e, Gt = null, t = !0) : t = !1), t || Hl(e)), null;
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
        return Gv(t, e, l);
      case 22:
        return Ed(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return ga(e), a = ie(kt), t === null ? (n = Wc(), n === null && (n = qt, u = kc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, Ic(e), Bl(e, kt, n)) : ((t.lanes & l) !== 0 && (Pc(t, e), Zn(e, null, null, l), Vn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Bl(e, kt, a)) : (a = u.cache, Bl(e, kt, a), a !== n.cache && Jc(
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
  function Vv(t, e, l) {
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
            t[ue] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || wm(t.nodeValue, l)), t || Hl(e, !0);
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
  function Zv(t, e) {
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
  function Zl(t, e, l) {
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
              } catch (E) {
                Ut(
                  n,
                  o,
                  E
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (E) {
      Ut(e, e.return, E);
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
              m(
                t.child,
                !1,
                Ug,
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
    for (var e = t.return; e !== null && (Hs(e) && Hg(t.stateNode, e.stateNode), !Us(e)); )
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
      yg(a, t.type, l, e), a[be] = e;
    } catch (n) {
      Ut(t, t.return, n);
    }
  }
  function Ld(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Il(t.type) || t.tag === 4;
  }
  function Ls(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Ld(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Il(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function qs(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = tl)), pi(t, a), _t = !0;
    else if (n !== 4 && (n === 27 && (pi(t, a), a = null, Il(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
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
    else if (n !== 4 && (n === 27 && (pi(t, a), a = null, Il(t.type) && (l = t.stateNode)), t = t.child, t !== null))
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
          var x = u[Se], E = Er(o);
          (x.view || E.view) && (s = !0);
          var z;
          if (z = (t.flags & 4) === 0)
            if (E.clip) z = !0;
            else {
              z = x.rect;
              var p = E.rect;
              z = z.y !== p.y || z.x !== p.x || z.height !== p.height || z.width !== p.width;
            }
          z && (t.flags |= 4), E.abs ? E = !x.abs : (x = x.rect, E = E.rect, E = x.height !== E.height || x.width !== E.width), E && (t.flags |= 32);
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
  function Kv(t, e, l) {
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
            var s = 0, o = -1, x = -1, E = 0, z = 0, p = t, j = null;
            e: for (; ; ) {
              for (var V; p !== a || u !== 0 && p.nodeType !== 3 || (o = s + u), p !== c || n !== 0 && p.nodeType !== 3 || (x = s + n), p.nodeType === 3 && (s += p.nodeValue.length), (V = p.firstChild) !== null; )
                j = p, p = V;
              for (; ; ) {
                if (p === t) break e;
                if (j === a && ++E === u && (o = s), j === c && ++z === n && (x = s), (V = p.nextSibling) !== null) break;
                p = j, j = p.parentNode;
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
        sl(t, l), a & 4 && Pd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = ng.bind(
          null,
          l
        ), Lg(t, l))));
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
        Il(l.type) && (Qt = l.stateNode, je = !1), Fe(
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
        Zl(2, l, e), wt || Zl(4, l, e), Fe(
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
  function Jv(t) {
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
    var l = Jv(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = ug.bind(null, t, a);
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
              if (Il(o.type)) {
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
        ye(e, t, l), pe(t), n & 4 && (Zl(3, t, t.return), In(3, t), Zl(5, t, t.return));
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
          } catch (E) {
            Ut(t, t.return, E);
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
          } catch (E) {
            Ut(t, t.return, E);
          }
        }
        break;
      case 3:
        if (_t = !1, qi = null, u = We, We = ru(e.containerInfo), ye(e, t, l), We = u, pe(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            xn(e.containerInfo);
          } catch (E) {
            Ut(t, t.return, E);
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
        ae = s || u, il = x || u, wt = o || c, ye(e, t, l), wt = o, il = x, ae = s, pe(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || c || ae || wt || (e = c || wt, l = ae, a = wt, ae = u || ae, wt = e, Kl(t, 2), ae = l, wt = a), !u && il || ks(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Ni(t, l))));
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
            var E = Ls(t);
            bi(
              t,
              E,
              x,
              c
            );
            break;
          case 3:
          case 4:
            var z = l.stateNode.containerInfo, p = Ls(t);
            qs(
              t,
              p,
              z,
              c
            );
            break;
          default:
            throw Error(f(161));
        }
      } catch (j) {
        Ut(t, t.return, j);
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
  function Kl(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Zl(4, l, l.return), Kl(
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
          ), Kl(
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
          re(l, l.return), l.tag !== 5 && l.tag !== 27 || Pn(l), Kl(
            l,
            a
          );
          break;
        case 6:
          Pn(l);
          break;
        case 26:
          re(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || wt || n.parentNode.removeChild(n), Kl(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Kl(
            l,
            a
          );
          break;
        case 30:
          re(l, l.return), Kl(
            l,
            a
          );
          break;
        case 7:
          re(l, l.return);
        default:
          Kl(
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
            } catch (E) {
              Ut(a, a.return, E);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var o = a.stateNode;
            try {
              var x = n.shared.hiddenCallbacks;
              if (x !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < x.length; n++)
                  To(x[n], o);
            } catch (E) {
              Ut(a, a.return, E);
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
          var E = c.stateNode;
          c.memoizedState !== null ? E._visibility & 2 ? ln(
            u,
            c,
            s,
            o,
            n
          ) : eu(
            u,
            c
          ) : (E._visibility |= 2, ln(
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
        ), t.flags & Ta && (t.memoizedState !== null ? Pg(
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
        lu(t), t.flags & 2048 && Zl(9, t, t.return);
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
          Zl(8, e, e.return), Mi(e);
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
          Zl(8, l, e);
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
  var kv = {
    getCacheForType: function(t) {
      var e = ie(kt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return ie(kt).controller.signal;
    }
  }, Fv = typeof WeakMap == "function" ? WeakMap : Map, Dt = 0, qt = null, St = null, Mt = 0, Rt = 0, De = null, Jl = !1, an = !1, Is = !1, Nl = 0, Kt = 0, kl = 0, Ma = 0, Ai = 0, we = 0, nn = 0, au = null, Ee = null, Ps = !1, zi = 0, sm = 0, Oi = 1 / 0, Ci = null, Fl = null, Vt = 0, Ie = null, Aa = null, rl = 0, tr = 0, er = null, rm = null, un = null, cn = null, sn = null, nu = 0, _i = null;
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
    (t === qt && (Rt === 2 || Rt === 9) || t.cancelPendingCommit !== null) && (fn(t, 0), Wl(
      t,
      Mt,
      we,
      !1
    )), Nn(t, l), ((Dt & 2) === 0 || t !== qt) && (t === qt && ((Dt & 2) === 0 && (Ma |= l), Kt === 4 && Wl(
      t,
      Mt,
      we,
      !1
    )), fl(t));
  }
  function om(t, e, l) {
    if ((Dt & 6) !== 0) throw Error(f(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Tn(t, e), n = a ? Iv(t, e) : ar(t, e, !0), u = a;
    do {
      if (n === 0) {
        an && !a && Wl(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !Wv(l)) {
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
          fn(t, 0), Wl(t, e, 0, !0);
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
              Wl(
                a,
                e,
                we,
                !Jl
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
            if (Wl(
              a,
              e,
              we,
              !Jl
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
                Jl,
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
            Jl,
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
  function dm(t, e, l, a, n, u, c, s, o, x, E, z, p, j) {
    t.timeoutHandle = -1;
    var V = e.subtreeFlags, I = (u & 335544064) === u;
    if (z = null, (I || V & 8192 || (V & 16785408) === 16785408) && (z = {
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
      z
    ), I && (V = z, I = t.containerInfo, I = (I.nodeType === 9 ? I : I.ownerDocument).__reactViewTransition, I != null && (V.count++, V.waitingForViewTransition = !0, V = du.bind(V), I.finished.then(V, V))), V = (u & 62914560) === u ? zi - Ne() : (u & 4194048) === u ? sm - Ne() : 0, V = ty(
      z,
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
          E,
          z,
          null,
          p,
          j
        )
      ), Wl(t, u, c, !x);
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
      E,
      z
    );
  }
  function Wv(t) {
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
  function Wl(t, e, l, a) {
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
    return l !== -1 && (t.timeoutHandle = -1, xg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), rl = 0, lr(), qt = t, St = l = yl(t.current, null), Mt = e, Rt = 0, De = null, Jl = !1, an = Tn(t, e), Is = !1, nn = we = Ai = Ma = kl = Kt = 0, Ee = au = null, Ps = !1, Nl = uf(t, e), qu(), l;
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
    return W.A = kv, t;
  }
  function wi() {
    Kt = 4, Jl || (Mt & 4194048) !== Mt && ce.current !== null || (an = !0), (kl & 134217727) === 0 && (Ma & 134217727) === 0 || qt === null || Wl(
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
        $v(), c = Kt;
        break;
      } catch (E) {
        mm(t, E);
      }
    while (!0);
    return e && t.shellSuspendCounter++, bl = ha = null, Dt = a, W.H = n, W.A = u, St === null && (qt = null, Mt = 0, qu()), c;
  }
  function $v() {
    for (; St !== null; ) ym(St);
  }
  function Iv(t, e) {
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
        Pv();
        break;
      } catch (E) {
        mm(t, E);
      }
    while (!0);
    return bl = ha = null, W.H = a, W.A = n, Dt = l, St !== null ? 0 : (qt = null, Mt = 0, qu(), Kt);
  }
  function Pv() {
    for (; St !== null && !g0(); )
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
      if (qv(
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
    e.flags & 32768 ? (xt || a === 1 ? t = !0 : an || (Mt & 536870912) !== 0 ? t = !1 : (Jl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ce.current, a !== null && a.tag === 13 && (a.flags |= 16384))), bm(e, t)) : Ri(e);
  }
  function Ri(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        bm(
          e,
          Jl
        );
        return;
      }
      t = e.return;
      var l = Vv(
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
      var l = Zv(t.alternate, t);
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
  function xm(t, e, l, a, n, u, c, s, o, x, E, z) {
    t.cancelPendingCommit = null;
    do
      Ui();
    while (Vt !== 0);
    if ((Dt & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      t === qt && (St = qt = null, Mt = 0), Aa = e, Ie = t, rl = l, er = n, rm = a, tg(
        t,
        e,
        l,
        c,
        s,
        o,
        z
      );
    }
  }
  function tg(t, e, l, a, n, u, c) {
    var s = e.lanes | e.childLanes;
    if (tr = s, s |= Yc, M0(
      t,
      l,
      s,
      a,
      n,
      u
    ), cn = null, (l & 335544064) === l ? (sn = zv(t), a = 10262) : (sn = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, ig(Eu, function() {
      return cr(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), xi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = W.T, W.T = null, n = dt.p, dt.p = 2, u = Dt, Dt |= 4;
      try {
        Kv(t, e, l);
      } finally {
        Dt = u, dt.p = n, W.T = a;
      }
    }
    Vt = 1, xi ? un = Mg(
      c,
      t.containerInfo,
      sn,
      nr,
      ur,
      lg,
      ir,
      cr,
      eg
    ) : (nr(), ur(), ir());
  }
  function eg(t) {
    if (Vt !== 0) {
      var e = Ie.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function lg() {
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
              var x = o.start, E = o.end;
              if (E === void 0 && (E = x), "selectionStart" in s)
                s.selectionStart = x, s.selectionEnd = Math.min(
                  E,
                  s.value.length
                );
              else {
                var z = s.ownerDocument || document, p = z && z.defaultView || window;
                if (p.getSelection) {
                  var j = p.getSelection(), V = s.textContent.length, I = Math.min(o.start, V), pt = o.end === void 0 ? I : Math.min(o.end, V);
                  !j.extend && I > pt && (c = pt, pt = I, I = c);
                  var b = kf(
                    s,
                    I
                  ), v = kf(
                    s,
                    pt
                  );
                  if (b && v && (j.rangeCount !== 1 || j.anchorNode !== b.node || j.anchorOffset !== b.offset || j.focusNode !== v.node || j.focusOffset !== v.offset)) {
                    var S = z.createRange();
                    S.setStart(b.node, b.offset), j.removeAllRanges(), I > pt ? (j.addRange(S), j.extend(v.node, v.offset)) : (S.setEnd(v.node, v.offset), j.addRange(S));
                  }
                }
              }
            }
            for (z = [], j = s; j = j.parentNode; )
              j.nodeType === 1 && z.push({
                element: j,
                left: j.scrollLeft,
                top: j.scrollTop
              });
            for (typeof s.focus == "function" && s.focus(), s = 0; s < z.length; s++) {
              var A = z[s];
              A.element.scrollLeft = A.left, A.element.scrollTop = A.top;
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
      un = null, y0();
      var e = Ie, l = Aa, a = rl, n = rm, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Vt = 5 : (Vt = 0, Aa = Ie = null, Sm(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Fl = null), vc(a), l = l.stateNode, Me && typeof Me.onCommitFiberRoot == "function")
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
    e = qe(l, e), e = Ts(t.stateNode, e, 2), t = Gl(t, e, 2), t !== null && (Nn(t, 2), fl(t));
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
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Fl === null || !Fl.has(a))) {
            t = qe(l, t), l = pd(2), a = Gl(e, l, 2), a !== null && (bd(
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
      a = t.pingCache = new Fv();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (Is = !0, n.add(l), t = ag.bind(null, t, e, l), e.then(t, t));
  }
  function ag(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, qt === t && (Mt & l) === l && ((Kt === 4 || Kt === 3 && (Mt & 62914560) === Mt && 300 > Ne() - zi) && (Dt & 2) === 0 ? fn(t, 0) : Ai |= l, nn === Mt && (nn = 0)), fl(t);
  }
  function Em(t, e) {
    e === 0 && (e = cf()), t = oa(t, e), t !== null && (Nn(t, e), fl(t));
  }
  function ng(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), Em(t, l);
  }
  function ug(t, e) {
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
  function ig(t, e) {
    return oc(t, e);
  }
  var dn = null, mn = null, rr = !1, Hi = !1, fr = !1, $l = 0;
  function fl(t) {
    t !== mn && t.next === null && (mn === null ? dn = mn = t : mn = mn.next = t), Hi = !0, rr || (rr = !0, sg());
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
  function cg() {
    Tm();
  }
  function Tm() {
    Hi = rr = !1;
    var t = 0;
    $l !== 0 && bg() && (t = $l);
    for (var e = Ne(), l = null, a = dn; a !== null; ) {
      var n = a.next, u = Nm(a, e);
      u === 0 ? (a.next = null, l === null ? dn = n : l.next = n, n === null && (mn = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Hi = !0)), a = n;
    }
    Vt !== 0 && Vt !== 5 || uu(t), $l !== 0 && ($l = 0);
  }
  function Nm(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var c = 31 - Ae(u), s = 1 << c, o = n[c];
      o === -1 ? ((s & l) === 0 || (s & a) !== 0) && (n[c] = N0(s, e)) : o <= e && (t.expiredLanes |= s), u &= ~s;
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
  function sg() {
    Sg(function() {
      (Dt & 6) !== 0 ? oc(
        lf,
        cg
      ) : Tm();
    });
  }
  function or() {
    if ($l === 0) {
      var t = ya;
      t === 0 && (t = Tu, Tu <<= 1, (Tu & 261888) === 0 && (Tu = 256)), $l = t;
    }
    return $l;
  }
  function zm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Du(t);
  }
  function rg(t, e, l, a, n) {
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
                if ($l !== 0) {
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
    var mr = Bc[dr], fg = mr.toLowerCase(), og = mr[0].toUpperCase() + mr.slice(1);
    ke(
      fg,
      "on" + og
    );
  }
  ke(Pf, "onAnimationEnd"), ke(to, "onAnimationIteration"), ke(eo, "onAnimationStart"), ke("dblclick", "onDoubleClick"), ke("focusin", "onFocus"), ke("focusout", "onBlur"), ke(xv, "onTransitionRun"), ke(Sv, "onTransitionStart"), ke(jv, "onTransitionCancel"), ke(lo, "onTransitionEnd"), Ra("onMouseEnter", ["mouseout", "mouseover"]), Ra("onMouseLeave", ["mouseout", "mouseover"]), Ra("onPointerEnter", ["pointerout", "pointerover"]), Ra("onPointerLeave", ["pointerout", "pointerover"]), sa(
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
  ), dg = new Set(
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
            } catch (E) {
              Lu(E);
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
            } catch (E) {
              Lu(E);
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
        l !== "selectionchange" && (dg.has(l) || hr(l, !1, t), hr(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Bi] || (e[Bi] = !0, hr("selectionchange", !1, e));
    }
  }
  function Cm(t, e, l, a) {
    switch (bh(e)) {
      case 2:
        var n = ny;
        break;
      case 8:
        n = uy;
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
      var x = u, E = Sc(l), z = [];
      t: {
        var p = ao.get(t);
        if (p !== void 0) {
          var j = Hu, V = t;
          switch (t) {
            case "keypress":
              if (Ru(l) === 0) break t;
            case "keydown":
            case "keyup":
              j = W0;
              break;
            case "focusin":
              V = "focus", j = Ac;
              break;
            case "focusout":
              V = "blur", j = Ac;
              break;
            case "beforeblur":
            case "afterblur":
              j = Ac;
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
              j = Df;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              j = Y0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              j = ev;
              break;
            case Pf:
            case to:
            case eo:
              j = G0;
              break;
            case lo:
              j = av;
              break;
            case "scroll":
            case "scrollend":
              j = H0;
              break;
            case "wheel":
              j = uv;
              break;
            case "copy":
            case "cut":
            case "paste":
              j = Q0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              j = Rf;
              break;
            case "submit":
              j = P0;
              break;
            case "toggle":
            case "beforetoggle":
              j = cv;
          }
          var I = (e & 4) !== 0, pt = !I && (t === "scroll" || t === "scrollend"), b = I ? p !== null ? p + "Capture" : null : p;
          I = [];
          for (var v = x, S; v !== null; ) {
            var A = v;
            if (S = A.stateNode, A = A.tag, A !== 5 && A !== 26 && A !== 27 || S === null || b === null || (A = zn(v, b), A != null && I.push(
              cu(v, A, S)
            )), pt) break;
            v = v.return;
          }
          0 < I.length && (p = new j(
            p,
            V,
            null,
            l,
            E
          ), z.push({ event: p, listeners: I }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (j = t === "mouseover" || t === "pointerover", p = t === "mouseout" || t === "pointerout", j && l !== xc && (V = l.relatedTarget || l.fromElement) && (ca(V) || V[_a]))
            break t;
          (p || j) && (V = E.window === E ? E : (j = E.ownerDocument) ? j.defaultView || j.parentWindow : window, p ? (j = l.relatedTarget || l.toElement, p = x, j = j ? ca(j) : null, j !== null && (pt = _(j), I = j.tag, j !== pt || I !== 5 && I !== 27 && I !== 6) && (j = null)) : (p = null, j = x), p !== j && (I = Df, A = "onMouseLeave", b = "onMouseEnter", v = "mouse", (t === "pointerout" || t === "pointerover") && (I = Rf, A = "onPointerLeave", b = "onPointerEnter", v = "pointer"), pt = p == null ? V : An(p), S = j == null ? V : An(j), V = new I(
            A,
            v + "leave",
            p,
            l,
            E
          ), V.target = pt, V.relatedTarget = S, A = null, ca(E) === x && (I = new I(
            b,
            v + "enter",
            j,
            l,
            E
          ), I.target = S, I.relatedTarget = pt, A = I), pt = A, I = p && j ? zt(
            p,
            j,
            mg
          ) : null, p !== null && _m(
            z,
            V,
            p,
            I,
            !1
          ), j !== null && pt !== null && _m(
            z,
            pt,
            j,
            I,
            !0
          )));
        }
        t: {
          if (p = x ? An(x) : window, j = p.nodeName && p.nodeName.toLowerCase(), j === "select" || j === "input" && p.type === "file")
            var J = Xf;
          else if (qf(p))
            if (Qf)
              J = yv;
            else {
              J = vv;
              var At = hv;
            }
          else
            j = p.nodeName, !j || j.toLowerCase() !== "input" || p.type !== "checkbox" && p.type !== "radio" ? x && bc(x.elementType) && (J = Xf) : J = gv;
          if (J && (J = J(t, x))) {
            Gf(
              z,
              J,
              l,
              E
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
            Uc = !1, $f(z, l, E);
            break;
          case "selectionchange":
            if (bv) break;
          case "keydown":
          case "keyup":
            $f(z, l, E);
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
        mt && (Uf && l.locale !== "ko" && (La || mt !== "onCompositionStart" ? mt === "onCompositionEnd" && La && (ct = Cf()) : (Dl = E, Tc = "value" in Dl ? Dl.value : Dl.textContent, La = !0)), At = Yi(x, mt), 0 < At.length && (mt = new wf(
          mt,
          t,
          null,
          l,
          E
        ), z.push({ event: mt, listeners: At }), ct ? mt.data = ct : (ct = Lf(l), ct !== null && (mt.data = ct)))), (ct = rv ? fv(t, l) : ov(t, l)) && (mt = Yi(x, "onBeforeInput"), 0 < mt.length && (At = new wf(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          E
        ), z.push({
          event: At,
          listeners: mt
        }), At.data = ct)), rg(
          z,
          t,
          x,
          l,
          E
        );
      }
      Om(z, e);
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
  function mg(t) {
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
  var hg = /\r\n?/g, vg = /\u0000|\uFFFD/g;
  function Dm(t) {
    return (typeof t == "string" ? t : "" + t).replace(hg, `
`).replace(vg, "");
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
          l = R0.get(l) || l, Cu(t, l, a);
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
            var E = l[a];
            if (E != null)
              switch (a) {
                case "name":
                  n = E;
                  break;
                case "type":
                  c = E;
                  break;
                case "checked":
                  o = E;
                  break;
                case "defaultChecked":
                  x = E;
                  break;
                case "value":
                  u = E;
                  break;
                case "defaultValue":
                  s = E;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (E != null)
                    throw Error(f(137, e));
                  break;
                default:
                  Ht(t, e, a, E, l, null);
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
          for (E in l)
            l.hasOwnProperty(E) && (a = l[E], a !== void 0 && yr(
              t,
              e,
              E,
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
  var gg = {};
  function yg(t, e, l, a) {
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
        var n = null, u = null, c = null, s = null, o = null, x = null, E = null;
        for (j in l) {
          var z = l[j];
          if (l.hasOwnProperty(j) && z != null)
            switch (j) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = z;
              default:
                a.hasOwnProperty(j) || Ht(t, e, j, null, a, z);
            }
        }
        for (var p in a) {
          var j = a[p];
          if (z = l[p], a.hasOwnProperty(p) && (j != null || z != null))
            switch (p) {
              case "type":
                j !== z && (_t = !0), u = j;
                break;
              case "name":
                j !== z && (_t = !0), n = j;
                break;
              case "checked":
                j !== z && (_t = !0), x = j;
                break;
              case "defaultChecked":
                j !== z && (_t = !0), E = j;
                break;
              case "value":
                j !== z && (_t = !0), c = j;
                break;
              case "defaultValue":
                j !== z && (_t = !0), s = j;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (j != null)
                  throw Error(f(137, e));
                break;
              default:
                j !== z && Ht(
                  t,
                  e,
                  p,
                  j,
                  a,
                  z
                );
            }
        }
        yc(
          t,
          c,
          s,
          o,
          x,
          E,
          u,
          n
        );
        return;
      case "select":
        j = c = s = p = null;
        for (u in l)
          if (o = l[u], l.hasOwnProperty(u) && o != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                j = o;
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
        e = s, l = c, a = j, p != null ? Ua(t, !!l, p, !1) : !!a != !!l && (e != null ? Ua(t, !!l, e, !0) : Ua(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        j = p = null;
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
                n !== u && (_t = !0), j = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(f(91));
                break;
              default:
                n !== u && Ht(t, e, c, n, a, u);
            }
        Tf(t, p, j);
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
          p = a[o], j = l[o], a.hasOwnProperty(o) && p !== j && (p != null || j != null) && (o === "selected" ? (p !== j && (_t = !0), t.selected = p && typeof p != "function" && typeof p != "symbol") : Ht(
            t,
            e,
            o,
            p,
            a,
            j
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
          if (p = a[x], j = l[x], a.hasOwnProperty(x) && p !== j && (p != null || j != null))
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
                  j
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
          for (E in a)
            p = a[E], j = l[E], !a.hasOwnProperty(E) || p === j || p === void 0 && j === void 0 || yr(
              t,
              e,
              E,
              p,
              a,
              j
            );
          return;
        }
    }
    for (var b in l)
      p = l[b], l.hasOwnProperty(b) && p != null && !a.hasOwnProperty(b) && Ht(t, e, b, null, a, p);
    for (z in a)
      p = a[z], j = l[z], !a.hasOwnProperty(z) || p === j || p == null && j == null || Ht(t, e, z, p, a, j);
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
  function pg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, c = n.initiatorType, s = n.duration;
        if (u && s && Rm(c)) {
          for (c = 0, s = n.responseEnd, a += 1; a < l.length; a++) {
            var o = l[a], x = o.startTime;
            if (x > s) break;
            var E = o.transferSize, z = o.initiatorType;
            E && Rm(z) && (o = o.responseEnd, c += E * (o < s ? 1 : (s - x) / (o - x)));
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
  function bg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Sr ? !1 : (Sr = t, !0) : (Sr = null, !1);
  }
  var jr = typeof setTimeout == "function" ? setTimeout : void 0, xg = typeof clearTimeout == "function" ? clearTimeout : void 0, Ym = typeof Promise == "function" ? Promise : void 0, Lm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : jr, Sg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ym < "u" ? function(t) {
    return Ym.resolve(null).then(t).catch(jg);
  } : jr;
  function jg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Il(t) {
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
  function Eg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Er(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return Eg(e, l, t);
  }
  function Tg(t) {
    return t.documentElement.clientHeight;
  }
  function Ng(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Mg(t, e, l, a, n, u, c, s, o) {
    var x = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var E = x.startViewTransition({
        update: function() {
          var p = x.defaultView, j = p.navigation && p.navigation.transition, V = x.fonts.status;
          a();
          var I = [];
          if (V === "loaded" && (Tg(x), x.fonts.status === "loading" && I.push(x.fonts.ready)), V = I.length, t !== null)
            for (var pt = t.suspenseyImages, b = 0, v = 0; v < pt.length; v++) {
              var S = pt[v];
              if (!S.complete) {
                var A = S.getBoundingClientRect();
                if (0 < A.bottom && 0 < A.right && A.top < p.innerHeight && A.left < p.innerWidth) {
                  if (b += fh(S), b > Gi) {
                    I.length = V;
                    break;
                  }
                  S = new Promise(
                    Ng.bind(S)
                  ), I.push(S);
                }
              }
            }
          if (0 < I.length)
            return p = Promise.race([
              Promise.all(I),
              new Promise(function(J) {
                return setTimeout(J, 500);
              })
            ]).then(n, n), (j ? Promise.allSettled([j.finished, p]) : p).then(u, u);
          if (n(), j)
            return j.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      x.__reactViewTransition = E;
      var z = [];
      return E.ready.then(
        function() {
          for (var p = x.documentElement.getAnimations({
            subtree: !0
          }), j = 0; j < p.length; j++) {
            var V = p[j], I = V.effect, pt = I.pseudoElement;
            if (pt != null && pt.startsWith("::view-transition")) {
              z.push(V), V = I.getKeyframes();
              for (var b = pt = void 0, v = !0, S = 0; S < V.length; S++) {
                var A = V[S], J = A.width;
                if (pt === void 0) pt = J;
                else if (pt !== J) {
                  v = !1;
                  break;
                }
                if (J = A.height, b === void 0) b = J;
                else if (b !== J) {
                  v = !1;
                  break;
                }
                delete A.width, delete A.height, A.transform === "none" && delete A.transform;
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
          x.__reactViewTransition === E && (x.__reactViewTransition = null);
          try {
            typeof p == "object" && p !== null && p.name === "InvalidStateError" && (p.message === "View transition was skipped because document visibility state is hidden." || p.message === "Skipping view transition because document visibility state has become hidden." || p.message === "Skipping view transition because viewport size changed." || p.message === "Transition was aborted because of invalid state") && (p = null), p !== null && o(p);
          } finally {
            a(), n(), c();
          }
        }
      ), E.finished.finally(function() {
        for (var p = 0; p < z.length; p++)
          z[p].cancel();
        x.__reactViewTransition === E && (x.__reactViewTransition = null), s();
      }), E;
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
        }), m(
          this._fragmentFiber.child,
          !1,
          Ag,
          t,
          s,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function Ag(t, e, l, a) {
    return ut(t).addEventListener(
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
      n = hn(n.optionsOrUseCapture), m(
        this._fragmentFiber.child,
        !1,
        zg,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function zg(t, e, l, a) {
    return ut(t).removeEventListener(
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
    e = ut(e);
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
    m(
      this._fragmentFiber.child,
      !0,
      Jm,
      t,
      void 0,
      void 0
    );
  };
  function Jm(t, e) {
    return t.tag === 6 ? !1 : (t = ut(t), qg(t, e));
  }
  Ue.prototype.focusLast = function(t) {
    var e = [];
    m(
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
    t !== null && (t = ut(t), t = su(t).activeElement, t !== null && m(
      this._fragmentFiber.child,
      !1,
      Og,
      t,
      void 0,
      void 0
    ));
  };
  function Og(t, e) {
    return t.tag === 6 ? !1 : (t = ut(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Ue.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), m(
      this._fragmentFiber.child,
      !1,
      Cg,
      t,
      void 0,
      void 0
    );
  };
  function Cg(t, e) {
    return t.tag === 6 || (t = ut(t), e.observe(t)), !1;
  }
  Ue.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), m(
        this._fragmentFiber.child,
        !1,
        _g,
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
  function _g(t, e) {
    return t.tag === 6 || (t = ut(t), e.unobserve(t)), !1;
  }
  var Pe = [], Nr = !1;
  function Dg(t, e, l) {
    Pe.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Nr || (Nr = !0, Gg(function() {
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
    return m(
      this._fragmentFiber.child,
      !1,
      wg,
      t,
      void 0,
      void 0
    ), t;
  };
  function wg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = ut(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Ue.prototype.getRootNode = function(t) {
    var e = T(
      this._fragmentFiber
    );
    return e === null ? this : ut(e).getRootNode(t);
  }, Ue.prototype.compareDocumentPosition = function(t) {
    var e = T(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    m(
      this._fragmentFiber.child,
      !1,
      Tr,
      l,
      void 0,
      void 0
    );
    var a = ut(e);
    if (l.length === 0) {
      if (l = a, X(this._fragmentFiber)) {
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = B(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = ut(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = ut(l[0]), n = ut(l[l.length - 1]);
    var u = X(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = e.compareDocumentPosition(t), s = n.compareDocumentPosition(t), o = c & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s = a && u && c & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && n === t || o || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Rg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Rg(t, e, l, a, n) {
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
    ), e === null ? e = !1 : (m(
      e,
      !0,
      at,
      u,
      l
    ), u = g, g = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = zt(
      a,
      u,
      st
    ), e === null ? e = !1 : (m(
      e,
      !0,
      tt,
      u,
      a
    ), u = g, P = g = null, e = u !== null)), e) : !1;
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
    m(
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
        t = ut(a), km(t, l);
        return;
      }
      if (a = ut(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = ut(n), km(n, l)) : ut(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function Ug(t, e) {
    return t = ut(t), Fm(t, e), !1;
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
  function Hg(t, e) {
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
      typeof u.rootMargin == "string" ? Dg(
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
  function Bg(t, e, l, a) {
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
  function Yg(t, e, l) {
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
  function Lg(t, e) {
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
  function qg(t, e) {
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
  function Gg(t) {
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
      l.hasOwnProperty(a) && n != null && Ht(t, e, a, null, gg, n);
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
    f: Xg,
    r: Qg,
    D: Vg,
    C: Zg,
    L: Kg,
    m: Jg,
    X: Fg,
    S: kg,
    M: Wg
  };
  function Xg() {
    var t = Ml.f(), e = Di();
    return t || e;
  }
  function Qg(t) {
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
  function Vg(t) {
    Ml.D(t), ah("dns-prefetch", t, null);
  }
  function Zg(t, e) {
    Ml.C(t, e), ah("preconnect", t, e);
  }
  function Kg(t, e, l) {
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
  function Jg(t, e) {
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
  function kg(t, e, l) {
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
          ee(o), fe(o, "link", t), o._p = new Promise(function(x, E) {
            o.onload = x, o.onerror = E;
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
  function Fg(t, e) {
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
  function Wg(t, e) {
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
          }, Ke.set(t, u)), $g(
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
  function $g(t, e, l, a) {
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
  function Ig(t, e, l) {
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
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += fh(e), t.suspenseyImages.push(e)), t = ey.bind(t), e.decode().then(t, t));
  }
  function Pg(t, e, l, a) {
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
  function ty(t, e) {
    return t.stylesheets && t.count === 0 && Qi(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Qi(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Gi === 0 && (Gi = 62500 * pg());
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
  function ey() {
    this.imgCount--, dh(this);
  }
  var Xi = null;
  function Qi(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Xi = /* @__PURE__ */ new Map(), e.forEach(ly, t), Xi = null, du.call(t));
  }
  function ly(t, e) {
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
  function ay(t, e, l, a, n, u, c, s, o) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = mc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = mc(0), this.hiddenUpdates = mc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function mh(t, e, l, a, n, u, c, s, o, x, E, z) {
    return t = new ay(
      t,
      e,
      l,
      c,
      o,
      x,
      E,
      z,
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
    n = hh(n), a.context === null ? a.context = n : a.pendingContext = n, a = ql(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Gl(t, a, e), l !== null && (Te(l, t, e), Qn(l, t, e));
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
  function ny(t, e, l, a) {
    var n = W.T;
    W.T = null;
    var u = dt.p;
    try {
      dt.p = 2, Ur(t, e, l, a);
    } finally {
      dt.p = u, W.T = n;
    }
  }
  function uy(t, e, l, a) {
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
      else if (cy(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (xh(t, a), e & 4 && -1 < iy.indexOf(t)) {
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
      var e = _(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = q(e), t !== null) return t;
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
        switch (p0()) {
          case lf:
            return 2;
          case af:
            return 8;
          case Eu:
          case b0:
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
  var Yr = !1, Pl = null, ta = null, ea = null, mu = /* @__PURE__ */ new Map(), hu = /* @__PURE__ */ new Map(), la = [], iy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function xh(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Pl = null;
        break;
      case "dragenter":
      case "dragleave":
        ta = null;
        break;
      case "mouseover":
      case "mouseout":
        ea = null;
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
  function cy(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return Pl = vu(
          Pl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return ta = vu(
          ta,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return ea = vu(
          ea,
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
      var l = _(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = q(l), e !== null) {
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
  function sy() {
    Yr = !1, Pl !== null && Zi(Pl) && (Pl = null), ta !== null && Zi(ta) && (ta = null), ea !== null && Zi(ea) && (ea = null), mu.forEach(jh), hu.forEach(jh);
  }
  function Ki(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Yr || (Yr = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      sy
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
    Pl !== null && Ki(Pl, t), ta !== null && Ki(ta, t), ea !== null && Ki(ea, t), mu.forEach(e), hu.forEach(e);
    for (var l = 0; l < la.length; l++) {
      var a = la[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < la.length && (l = la[0], l.blockedOn === null); )
      Sh(l), l.blockedOn === null && la.shift();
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
      for (var l = 0; l < la.length && e !== 0 && e < la[l].priority; l++) ;
      la.splice(l, 0, t), l === 0 && Sh(t);
    }
  };
  var Nh = h.version;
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
    return t = U(e), t = t !== null ? O(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var ry = {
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
          ry
        ), Me = Fi;
      } catch {
      }
  }
  return yu.createRoot = function(t, e) {
    if (!N(t)) throw Error(f(299));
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
    if (!N(t)) throw Error(f(299));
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
    ), e.context = hh(null), l = e.current, a = Re(), a = hc(a), n = ql(a), n.callback = null, Gl(l, n, a), l = a, e.current.lanes = l, Nn(e, l), fl(e), t[_a] = e.current, vr(t), new ki(e);
  }, yu.version = "19.3.1", yu;
}
var Uh;
function py() {
  if (Uh) return Xr.exports;
  Uh = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (h) {
        console.error(h);
      }
  }
  return r(), Xr.exports = yy(), Xr.exports;
}
var by = py();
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
function xy({ paused: r }) {
  const h = w.useRef(null), y = w.useRef(null), [f, N] = w.useState(!1), [_, q] = w.useState(0);
  w.useEffect(() => {
    const D = new IntersectionObserver(
      (U) => {
        for (const O of U)
          O.isIntersecting && (O.target.classList.add("seen"), O.target === y.current && N(!0), D.unobserve(O.target));
      },
      { threshold: 0.15 }
    );
    return h.current?.querySelectorAll("section").forEach((U) => D.observe(U)), () => D.disconnect();
  }, []), w.useEffect(() => {
    const D = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (r || D) {
      q(pu.length);
      return;
    }
    if (!f) return;
    let U = 0;
    const O = window.setInterval(() => {
      U = Math.min(pu.length, U + 4), q(U), U >= pu.length && clearInterval(O);
    }, 32);
    return () => clearInterval(O);
  }, [f, r]);
  const H = _ >= pu.length;
  return /* @__PURE__ */ i.jsx("section", { className: "guide", ref: h, "data-paused": r, children: /* @__PURE__ */ i.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ i.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((D) => /* @__PURE__ */ i.jsx("li", { children: D }, D)) }),
    /* @__PURE__ */ i.jsxs("section", { ref: y, className: "story-section", children: [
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
                pu.slice(0, _),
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
      ].map(([D, U]) => /* @__PURE__ */ i.jsxs("details", { children: [
        /* @__PURE__ */ i.jsx("summary", { children: D }),
        /* @__PURE__ */ i.jsx("p", { children: U })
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
function Sy(r, h, y) {
  const f = r.getContext("2d"), N = matchMedia("(prefers-reduced-motion: reduce)");
  let _ = !1, q = !1, H, D, U = 0;
  const O = [0, 1].map((L) => Array.from({ length: L ? 86 : 245 }, () => [Math.random() * 1910, Math.random() * 1e3, Math.random()]));
  function m(L, rt) {
    const G = rt === 1;
    f.strokeStyle = G ? "#aadfff55" : "#86bfff33", f.lineWidth = G ? 1.7 : 1, f.beginPath();
    for (const [Y, Q, bt] of O[rt]) {
      const et = (Q + L * ((G ? 750 : 330) + bt * 130)) % 1e3, ft = Y - et * 0.21, M = (G ? 25 : 10) + bt * 9;
      f.moveTo(ft, et), f.lineTo(ft - M * 0.21, et + M);
    }
    if (f.stroke(), f.lineWidth = 1, !!G)
      for (let Y = 0; Y < 16; Y++) {
        const Q = (L * 2.8 + Y * 0.731) % 1;
        if (Q > 0.56) continue;
        const bt = 154 + Y * 67 % 352, et = 854 - (bt - 154) * 0.035;
        for (const ft of [-1, 1]) B(bt + ft * Q * 12, et - 65 * Q * (0.56 - Q), 3, 2, "#c1eaff99");
      }
  }
  function T(L) {
    for (let rt = 0; rt < 26; rt++) {
      const G = 26 + rt % 5 * 7, Y = L * 1.6 + rt * 3, Q = (rt * 173 + L * G) % 980, bt = (rt * 719 + L * G * 1.5) % 1760 + Math.sin(Y) * 13 - 44, et = 2 + Math.abs(Math.cos(Y)) * 6;
      B(bt, Q, et, 4, "#ea7586bb"), B(bt + 2, Q - 2, et * 0.6, 3, "#ffced3");
    }
  }
  let X = -1;
  function B(L, rt, G, Y, Q) {
    f.fillStyle = Q, f.fillRect(Math.round(L), Math.round(rt), Math.round(G), Math.round(Y));
  }
  function K(L, rt, G, Y) {
    const Q = f.createRadialGradient(L, rt, 0, L, rt, G);
    Q.addColorStop(0, Y), Q.addColorStop(1, "transparent"), f.fillStyle = Q, f.fillRect(L - G, rt - G, G * 2, G * 2);
  }
  function ut(L, rt, G, Y, Q) {
    const bt = Math.floor(L * 12) % 6, et = Math.max(0, 1 - Math.abs(Q - Math.round(Q)) * 6), ft = et * (2 - et) * 6, M = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][bt], R = "#080e21", Z = "#8296b9", nt = "#253755";
    f.save(), f.translate(rt, G), f.scale(Y / 34, Y / 34), B(-6, -1, 12, 1, "#0008"), f.translate(0, -ft - (bt % 3 === 0 ? 1 : 0));
    function it(gt, ot, Et, d, C) {
      const $ = Math.max(Math.abs(Et - gt), Math.abs(d - ot));
      for (let lt = 0; lt <= $; lt++) B(gt + (Et - gt) * lt / $, ot + (d - ot) * lt / $, 3, 3, C);
    }
    for (const gt of [0, 2]) {
      const ot = M[gt], Et = Math.round(ot / 2) + 1, d = gt ? R : nt;
      it(-2, -8, Et, -6, d), it(Et, -6, ot, M[gt + 1] - 3, d), B(ot, M[gt + 1] - 1, 4, 1, Z);
    }
    it(-2, -9, 1, -13, R), it(1, -12, -6, -10, nt), B(-3, -9, 6, 2, "#c23322"), B(0, -18, 7, 6, R), B(1, -19, 5, 1, Z), B(1, -16, 6, 2, "#f4a55c"), B(4, -16, 2, 1, "white"), B(-1, -13, 6, 2, "#ff492a");
    for (let gt = 0; gt < 13; gt++) {
      const ot = -13 - gt * 0.21 + Math.sin(L * 10 - gt * 0.6) * gt * 0.11;
      B(-gt, ot, 1, 2, gt < 7 ? "#ff5531" : "#dc2814");
    }
    it(2, -11, 5, -9, nt), B(6, -11, 2, 3, R), f.restore();
  }
  function g(L, rt) {
    const G = (L + 8) % 24, Y = Math.floor((L + 8) / 24);
    h && G >= 6 && X !== Y && (X = Y, y(Y));
    const Q = 3.04 - G * 0.19;
    if (Q < -1.65) return;
    const bt = (R) => 590 + 940 / Math.max(0.77, R), et = (R) => 710 + (R - 590) * 0.051, ft = (R) => (R - 590) * 0.205;
    function M(R, Z, nt, it, gt) {
      f.fillStyle = gt, f.beginPath(), f.moveTo(R, et(R) - ft(R) * nt), f.lineTo(Z, et(Z) - ft(Z) * nt), f.lineTo(Z, et(Z) - ft(Z) * it), f.lineTo(R, et(R) - ft(R) * it), f.closePath(), f.fill();
    }
    f.save(), f.beginPath(), f.rect(590, 440, 903, 330), f.clip(), f.globalAlpha = Math.min(1, G / 2);
    for (let R = 8; R >= 0; R--) {
      const Z = Q + R * 0.31, nt = bt(Z), it = bt(Z + 0.305);
      if (it >= 1493) continue;
      const gt = (ot) => it + (nt - it) * ot;
      M(it, nt, 1, 0, rt ? "#acb9be" : "#475568"), M(it, nt, 1, 0.97, "#bec7ce"), M(it, nt, 0.94, 0.88, "#253040"), M(it, nt, 0.25, 0.18, "#ec4931"), M(it, nt, 0.1, 0, "#142331");
      for (let ot = 0; ot < 9; ot++) {
        const Et = gt((ot + 0.14) / 9), d = gt((ot + 0.92) / 9);
        ot % 3 === 0 && M(Et, d, 0.86, 0.12, "#273648"), M(Et, d, 0.78, 0.41, "#0c1625"), M(Et + 1, d - 1, 0.75, 0.44, rt ? "#485c74" : ot % 2 ? "#ffda98" : "#ffba77"), M(Et, d, 0.56, 0.53, "#533c4477"), M((Et + d) / 2, (Et + d) / 2 + 1, 0.77, 0.42, "#242733"), !rt && ot % 3 === 1 && M(Et + 2, d - 2, 0.53, 0.44, "#6c4540");
      }
      if (R === 0) {
        const ot = ft(nt), Et = ot * 0.72, d = et(nt) - ot;
        B(nt, d, Et, ot, "#253340"), B(nt + 2, d + 3, Et - 4, ot * 0.69, "#080f1c"), B(nt + Et * 0.21, d + ot * 0.065, Et * 0.58, ot * 0.067, "#fa603f"), B(nt, d + ot * 0.73, Et, ot * 0.09, "#fa4425");
        for (const C of [0.07, 0.57])
          B(nt + C * Et, d + ot * 0.2, Et * 0.36, ot * 0.37, "#18283b"), B(nt + C * Et, d + ot * 0.7, Et * 0.24, ot * 0.09, "#fff1cf"), K(nt + (C + 0.12) * Et, d + ot * 0.75, Et * 0.38, "#ff9556cc");
      }
    }
    if (h) {
      const R = 4.25 - G * 0.31, Z = bt(Q + R * 0.31);
      R > 0 && Z < 1470 && ut(L, Z, et(Z) - ft(Z), ft(Z), R);
    }
    f.restore();
  }
  function P(L, rt) {
    if (rt) return;
    const G = 520 + (L + 6) % 27 * 34, Y = 205 - (G - 520) * 0.157;
    if (!(G >= 1220)) {
      f.save(), f.globalAlpha = Math.max(0, Math.min(1, (G - 520) / 130, (1220 - G) / 80));
      for (let Q = 0; Q < 12; Q++) B(G - 9 - Q * 5, Y + 2 + Q * 0.8, 5, 1, "#d2e5ff" + (85 - Q * 6).toString(16).padStart(2, "0"));
      B(G - 10, Y, 21, 3, "#111e32"), B(G - 9, Y - 4, 3, 5, "#111e32"), B(G - 3, Y - 3, 5, 9, "#111e32"), B(G + 9, Y, 3, 2, "#ffeed5"), L % 1.8 < 0.24 && (B(G - 10, Y - 5, 3, 3, "#ff5037"), K(G - 9, Y - 4, 12, "#ff5037bb")), f.restore();
    }
  }
  function at(L) {
    const rt = document.documentElement.dataset.theme === "light";
    f.clearRect(0, 0, 1672, 941), h && P(L, rt), rt || m(L, 0), g(L, rt);
    for (let G = 0; G < 17; G++) {
      const Y = 739 + Math.sin(G * 0.27 - L * 3) * G * 0.42;
      B(208 - G * 2, Y, 2, 12 - G * 0.6, rt ? "#cc2716" : "#b92114"), B(208 - G * 2, Y, 2, 2, "#ff4627");
    }
    if (rt) {
      T(L);
      for (let G = 0; G < 5; G++) {
        const Y = (L * 38 + 710 + G * 25) % 1800, Q = 145 + Math.abs(G - 2) * 12, bt = Math.sin(L * 6 + G) * 6;
        f.strokeStyle = "#2f4567", f.lineWidth = 2, f.beginPath(), f.moveTo(Y - 8, Q + bt), f.lineTo(Y, Q), f.lineTo(Y + 8, Q + bt), f.stroke(), f.lineWidth = 1;
      }
    } else {
      f.globalAlpha = 0.68 + 0.23 * Math.sin(L * 2.4) + 0.08 * Math.sin(L * 13), K(1474, 350, 124, "#ff301642");
      for (let G = 0; G < 10; G++) {
        const Y = 745 + G * 76, Q = 741 + (Y - 745) * 0.082;
        f.globalAlpha = 0.25 + 0.2 * Math.sin(L * 3 + G * 1.7), B(Y, Q, 7, 5, "#ffc496"), B(Y - 2, Q + 8, 11, 2, "#ff835c");
      }
      f.globalAlpha = 0.45 + 0.3 * Math.cos(L * 2.3), K(307, 627, 32, "#ff472f"), K(1233, 29, 18, "#ff4828"), f.globalAlpha = 1, m(L, 1);
    }
  }
  function tt(L) {
    L - D >= 30 && (U += Math.min(L - D, 90) / 1e3 * (h ? 1 : 0.5), D = L, at(U)), H = requestAnimationFrame(tt);
  }
  function st() {
    cancelAnimationFrame(H);
    const L = _ || N.matches || !q || document.hidden;
    at(U), D = performance.now(), L || (H = requestAnimationFrame(tt));
  }
  const zt = new IntersectionObserver(([L]) => {
    q = L.isIntersecting, st();
  });
  zt.observe(r);
  const k = new MutationObserver(st);
  return k.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", st), N.addEventListener("change", st), st(), { pause(L) {
    _ = L, st();
  }, dispose() {
    cancelAnimationFrame(H), zt.disconnect(), k.disconnect(), document.removeEventListener("visibilitychange", st), N.removeEventListener("change", st);
  } };
}
var jy = Wh();
function kr(r) {
  const h = (r % 24 + 24) % 24;
  return h >= 5 && h < 8 ? "sunrise" : h >= 8 && h < 17 ? "day" : h >= 17 && h < 19 ? "sunset" : "night";
}
function $h(r) {
  try {
    return localStorage.getItem("codekar:" + r);
  } catch {
    return null;
  }
}
const $i = kr((/* @__PURE__ */ new Date()).getHours()), Pi = $h("theme");
let bu = Pi === "light" ? "light" : Pi === "dark" || $i === "night" ? "dark" : "light", Ih = Pi === "light" ? $i === "night" ? "day" : $i : Pi === "dark" ? "night" : $i;
const Fr = /* @__PURE__ */ new Set();
function Ph(r) {
  return Fr.add(r), () => Fr.delete(r);
}
function t0() {
  return w.useSyncExternalStore(Ph, () => bu);
}
function Ey() {
  return w.useSyncExternalStore(Ph, () => Ih);
}
function Ty() {
  const r = t0(), h = Ey(), [y, f] = w.useState(() => $h("dissolve") !== "false"), N = w.useRef(!1);
  w.useLayoutEffect(() => {
    document.documentElement.dataset.theme = r, document.documentElement.dataset.phase = h;
    try {
      localStorage.setItem("codekar:dissolve", String(y));
    } catch {
    }
  }, [r, h, y]);
  async function _(q) {
    if (N.current) return;
    const H = () => {
      bu = bu === "light" ? "dark" : "light", Ih = bu === "dark" ? "night" : kr((/* @__PURE__ */ new Date()).getHours()) === "night" ? "day" : kr((/* @__PURE__ */ new Date()).getHours());
      try {
        localStorage.setItem("codekar:theme", bu);
      } catch {
      }
      Fr.forEach((O) => O());
    };
    if (!y || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      H();
      return;
    }
    N.current = !0;
    const D = Ny(q.getBoundingClientRect()), U = document.startViewTransition(() => jy.flushSync(H));
    try {
      await U.ready, document.documentElement.animate(D, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await U.finished;
      } finally {
        N.current = !1;
      }
    }
  }
  return [r, _, y, f];
}
function Ny(r) {
  const h = innerWidth, y = innerHeight, f = Math.max(18, Math.ceil(Math.max(h, y) / 52)), N = r.left + r.width / 2, _ = r.top + r.height / 2, q = Math.hypot(Math.max(N, h - N), Math.max(_, y - _)), H = 26, D = Array.from(
    { length: Math.ceil(y / f) },
    (U, O) => Array.from({ length: Math.ceil(h / f) }, (m, T) => {
      const X = Math.hypot(
        (T + 0.5) * f - N,
        (O + 0.5) * f - _
      );
      return Math.min(1, 0.74 * X / q + 0.26 * Math.random());
    })
  );
  return Array.from({ length: H + 1 }, (U, O) => {
    let m = "M0 0Z";
    return D.forEach((T, X) => {
      let B = -1;
      for (let K = 0; K <= T.length; K++)
        K < T.length && T[K] <= O / H ? B < 0 && (B = K) : B >= 0 && (m += "M" + B * f + " " + X * f + "H" + K * f + "v" + f + "H" + B * f + "Z", B = -1);
    }), { clipPath: 'path("' + m + '")', easing: "steps(1, end)" };
  });
}
const Bh = [
  ["two-sum", "Two Sum", "Easy"],
  ["coin-change", "Coin Change", "Medium"],
  ["minimum-window", "Minimum Window", "Hard"],
  ["mirror-check", "Mirror Check", "Easy"]
];
function e0({
  home: r,
  paused: h,
  toggle: y
}) {
  const f = t0(), N = w.useRef(null), _ = w.useRef(null), [q, H] = w.useState(0), [D, U, O] = Bh[q % Bh.length];
  w.useEffect(() => {
    const T = Sy(N.current, r, H);
    return _.current = T, () => {
      T.dispose(), _.current = null;
    };
  }, [r]), w.useEffect(() => _.current?.pause(h), [h]);
  const m = h ? "Play animation" : "Pause animation";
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
      /* @__PURE__ */ i.jsx("canvas", { ref: N, id: "world", width: "1672", height: "941" })
    ] }),
    r && /* @__PURE__ */ i.jsx("a", { href: "#problem/" + D, className: "departure", children: /* @__PURE__ */ i.jsxs("span", { children: [
      "Next stop: ",
      U,
      " · ",
      O
    ] }, q) }),
    /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": m,
        title: m,
        onClick: y,
        children: h ? "▶" : "Ⅱ"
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
function My({ paused: r }) {
  const [h, y] = w.useState(0), [f, N] = w.useState(!1);
  return w.useEffect(() => {
    if (r) return;
    const _ = matchMedia("(prefers-reduced-motion: reduce)");
    let q;
    const H = window.setInterval(() => {
      document.hidden || _.matches || (N(!0), q = window.setTimeout(() => {
        _.matches || y((D) => (D + 1) % Yh.length), N(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(H), clearTimeout(q), N(!1);
    };
  }, [r]), /* @__PURE__ */ i.jsx("b", { id: "motivation", style: { opacity: f ? 0 : 1 }, children: Yh[h] });
}
let Ca = "", ac = "", Pr = 0, l0, a0;
function n0() {
  Ca && (nc(), window.dispatchEvent(new Event("signed-out")));
}
function Oa() {
  Ca && Date.now() >= Pr && n0();
}
function Ay(r) {
  try {
    const h = r.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: y } = JSON.parse(atob(h));
    if (Number.isSafeInteger(y) && y * 1e3 > Date.now()) return y * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function nc() {
  clearTimeout(l0), clearTimeout(a0), Pr = 0, Ca = "", ac = "";
}
async function zl(r, h, y = !0, f = "") {
  y && Oa();
  const N = Ca, _ = { Accept: "application/json, text/plain" };
  if (y) {
    if (!N) throw Error("Log in to continue.");
    _.Authorization = "Bearer " + N;
  }
  f && (_["X-Demo"] = f), h && (_["Content-Type"] = "application/json");
  let q;
  try {
    q = await fetch("/api/" + r, {
      method: h ? "POST" : "GET",
      body: JSON.stringify(h),
      headers: _,
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(r === "arena" && h?.action === "attempt" ? 32e3 : 15e3)
    });
  } catch {
    throw Error(r === "arena" ? "Local arena unavailable." : h && y ? "Could not confirm submission. Check My submissions before retrying." : "Could not reach CodeKar. Check your connection and try again.");
  }
  if (y && N !== Ca) throw Error("Session changed.");
  if (!q.ok)
    throw y && q.status === 401 && n0(), Error({
      400: "Check the fields and try again.",
      401: y ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[q.status] || "The server could not complete this request.");
  if (r === "auth/logout") return;
  if (h && r !== "auth/login" && r !== "arena") {
    if (q.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
    return;
  }
  if (!q.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
  let H;
  try {
    H = await q.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (y && N !== Ca) throw Error("Session changed.");
  return H;
}
async function zy(r, h) {
  const y = await zl("arena", r, !h, h);
  if (y.error) throw Error(y.error);
  return y;
}
async function u0(r, h, y = () => !0) {
  const f = await zl("auth/login", { username: r, password: h }, !1);
  if (typeof f?.token != "string" || typeof f.username != "string" || !f.username)
    throw Error("Incomplete login response.");
  if (!y()) return;
  const N = Ay(f.token);
  nc(), Pr = N;
  const _ = N - Date.now();
  l0 = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, _ - 12e4)), a0 = setTimeout(Oa, _ + 10), Ca = f.token, ac = f.username;
}
const i0 = (r) => zl("auth/register", r, !1), c0 = () => zl("auth/logout", {});
function uc(r) {
  if (!r) throw Error("Unexpected data from CodeKar. Try again.");
}
const s0 = (r) => Number.isSafeInteger(r) && r > 0, r0 = (r) => Su(r?.slug) && typeof r.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(r.difficulty);
async function Oy() {
  const r = await zl("problems");
  return uc(Array.isArray(r) && r.every(r0)), r;
}
async function Cy() {
  const r = await zl("users/me/submissions");
  return uc(Array.isArray(r) && r.every((h) => s0(h?.id) && typeof h.language == "string" && typeof h.verdict == "string")), r;
}
async function _y(r) {
  if (!s0(r)) throw Error("Invalid submission.");
  const h = await zl("submissions/" + r);
  return uc(h?.id === r && Su(h.problemSlug) && typeof h.code == "string"), h;
}
function Su(r) {
  return typeof r == "string" && /^[a-z0-9-]{1,220}$/i.test(r);
}
async function Dy(r) {
  if (!Su(r)) throw Error("Invalid problem link.");
  const h = await zl("problems/" + r);
  return uc(r0(h) && h.slug === r && typeof h.statement == "string"), h;
}
async function wy(r, h, y) {
  if (!Su(r)) throw Error("Invalid problem.");
  await zl("problems/" + r + "/submissions", { language: h, code: y });
}
const Ry = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: zy,
  checkExpiry: Oa,
  clearSession: nc,
  history: Cy,
  listProblems: Oy,
  login: u0,
  logout: c0,
  problem: Dy,
  register: i0,
  submission: _y,
  submit: wy,
  get username() {
    return ac;
  },
  validSlug: Su
}, Symbol.toStringTag, { value: "Module" })), Ii = document.documentElement.dataset.preview === "true";
function Uy({ motion: r }) {
  return /* @__PURE__ */ i.jsxs("section", { className: r.paused ? "hero still" : "hero", children: [
    /* @__PURE__ */ i.jsx(e0, { home: !0, ...r }),
    /* @__PURE__ */ i.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ i.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ i.jsx(My, { paused: r.paused })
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
function Hy({
  signup: r,
  motion: h,
  notice: y,
  done: f
}) {
  const [N, _] = w.useState(!1), [q, H] = w.useState(!1), [D, U] = w.useState(y), O = w.useRef(!0);
  w.useEffect(
    () => () => {
      O.current = !1;
    },
    []
  );
  async function m(T) {
    if (T.preventDefault(), N || Ii) return;
    const X = Object.fromEntries(new FormData(T.currentTarget)), B = String(X.password);
    if (!B.trim() || B.length < 8 || B.length > 24 || new TextEncoder().encode(B).length > 72) {
      U(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), T.currentTarget.querySelector("#password")?.focus();
      return;
    }
    _(!0), U("");
    try {
      r ? await i0(X) : await u0(X.username, B, () => O.current), O.current && f(r);
    } catch (K) {
      O.current && U(String(K));
    } finally {
      O.current && _(!1);
    }
  }
  return /* @__PURE__ */ i.jsxs("section", { id: "auth", children: [
    /* @__PURE__ */ i.jsx(e0, { home: !1, ...h }),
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
      /* @__PURE__ */ i.jsxs("form", { onSubmit: m, method: "post", id: "credentials", children: [
        /* @__PURE__ */ i.jsxs("fieldset", { disabled: Ii || N, children: [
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
                type: q ? "text" : "password",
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
                onClick: () => H(!q),
                "aria-label": q ? "Hide password" : "Show password",
                children: q ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ i.jsx("button", { className: "action primary", id: "authenticate", children: N ? "Please wait…" : r ? "Create account" : "Log in" })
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
const By = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function Yy({
  page: r,
  session: h
}) {
  const [y, f] = w.useState(
    null
  ), [N, _, q, H] = Ty(), D = w.useRef(null), U = w.useRef(null), O = w.useRef(null), m = w.useRef(null), [T, X] = w.useState({
    x: 0,
    visible: !1
  }), { username: B, guest: K, onLogout: ut } = h, g = y === "profile" || y === "settings", P = r === "studio" ? "problems" : r, at = () => f(null);
  return w.useEffect(at, [r, B]), w.useLayoutEffect(() => {
    const tt = U.current;
    if (!tt) return;
    const st = () => {
      const k = tt.querySelector(
        'a[aria-current="page"]'
      );
      if (!k || tt.offsetParent === null) {
        X((rt) => rt.visible ? { x: 0, visible: !1 } : rt);
        return;
      }
      const L = Math.round(k.offsetLeft + k.offsetWidth / 2);
      X({ x: L, visible: !0 });
    };
    st();
    const zt = new ResizeObserver(st);
    return zt.observe(tt), () => zt.disconnect();
  }, [P]), w.useEffect(() => {
    if (!y) return;
    function tt(k) {
      D.current?.contains(k.target) || at();
    }
    function st(k) {
      k.key === "Escape" && (at(), (y === "mobile" ? O : m).current?.focus());
    }
    const zt = matchMedia("(max-width: 1020px)");
    return zt.addEventListener("change", at), document.addEventListener("pointerdown", tt), document.addEventListener("focusin", tt), document.addEventListener("keydown", st), () => {
      zt.removeEventListener("change", at), document.removeEventListener("pointerdown", tt), document.removeEventListener("focusin", tt), document.removeEventListener("keydown", st);
    };
  }, [y]), /* @__PURE__ */ i.jsx("header", { className: "shell", children: /* @__PURE__ */ i.jsxs(
    "nav",
    {
      ref: D,
      "aria-label": "Main",
      onClick: (tt) => {
        tt.target instanceof Element && tt.target.closest("a") && at();
      },
      children: [
        /* @__PURE__ */ i.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ i.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            ref: O,
            className: "nav-icon mobile-toggle",
            "aria-label": "Navigation menu",
            "aria-controls": "destinations",
            "aria-expanded": y === "mobile",
            onClick: () => f(y === "mobile" ? null : "mobile"),
            children: /* @__PURE__ */ i.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx(
              "path",
              {
                d: y === "mobile" ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"
              }
            ) })
          }
        ),
        /* @__PURE__ */ i.jsxs(
          "div",
          {
            id: "destinations",
            ref: U,
            className: "links",
            "data-open": y === "mobile",
            children: [
              By.map(([tt, st]) => /* @__PURE__ */ i.jsx(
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
              "aria-label": "Switch to " + (N === "dark" ? "light" : "dark") + " mode",
              onClick: (tt) => {
                at(), _(tt.currentTarget);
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
              ref: m,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (B || "signed out"),
              "aria-expanded": g,
              "aria-controls": "profile-panel",
              onClick: () => f(g ? null : "profile"),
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
          /* @__PURE__ */ i.jsxs("div", { id: "profile-panel", hidden: !g, children: [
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
                "aria-expanded": y === "settings",
                onClick: () => f(y === "settings" ? "profile" : "settings"),
                children: [
                  "Settings",
                  " ",
                  /* @__PURE__ */ i.jsx("span", { "aria-hidden": "true", children: y === "settings" ? "−" : "+" })
                ]
              }
            ),
            /* @__PURE__ */ i.jsxs("div", { id: "preferences", hidden: y !== "settings", children: [
              /* @__PURE__ */ i.jsxs("label", { children: [
                /* @__PURE__ */ i.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: q,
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
                  at(), ut();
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
function Ly({
  trigger: r,
  paused: h
}) {
  const y = w.useRef(null);
  return w.useEffect(() => {
    if (!r || h) return;
    const f = matchMedia("(prefers-reduced-motion: reduce)");
    if (f.matches) return;
    const N = y.current;
    if (!N) return;
    const _ = N.getContext("2d");
    if (!_) return;
    const q = () => {
      N.width = window.innerWidth, N.height = window.innerHeight;
    };
    q(), window.addEventListener("resize", q);
    const H = [], D = 5;
    for (let T = 0; T < D; T++) {
      const X = N.width * (0.2 + 0.6 * Math.random()), B = N.height * (0.18 + 0.35 * Math.random()), K = Lh[T % Lh.length];
      for (let ut = 0; ut < 24; ut++) {
        const g = Math.PI * 2 * ut / 24 + (Math.random() - 0.5) * 0.2, P = 2.2 + Math.random() * 4.2;
        H.push({
          x: X,
          y: B,
          vx: Math.cos(g) * P,
          vy: Math.sin(g) * P - 1,
          color: K,
          life: 1 + T * 0.14
        });
      }
    }
    let U = 0, O = performance.now();
    function m(T) {
      if (h || f.matches) {
        _.clearRect(0, 0, N.width, N.height);
        return;
      }
      const X = Math.min(0.05, (T - O) / 1e3);
      O = T, _.clearRect(0, 0, N.width, N.height);
      let B = !1;
      for (const K of H) {
        if (K.life > 1) {
          K.life -= X, B = !0;
          continue;
        }
        K.life <= 0 || (B = !0, K.x += K.vx * 60 * X, K.y += K.vy * 60 * X, K.vy += 4.5 * X, K.life -= X * 0.72, _.globalAlpha = Math.max(0, Math.min(1, K.life)), _.fillStyle = K.color, _.fillRect(Math.round(K.x / 3) * 3, Math.round(K.y / 3) * 3, 4, 4));
      }
      _.globalAlpha = 1, B ? U = requestAnimationFrame(m) : _.clearRect(0, 0, N.width, N.height);
    }
    return U = requestAnimationFrame(m), () => {
      cancelAnimationFrame(U), window.removeEventListener("resize", q), _.clearRect(0, 0, N.width, N.height);
    };
  }, [r, h]), !r || h ? null : /* @__PURE__ */ i.jsx(
    "canvas",
    {
      ref: y,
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
function xu({ label: r, title: h }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ i.jsx("div", { className: "kicker", children: r }),
    /* @__PURE__ */ i.jsx("h1", { children: h })
  ] });
}
function qy({
  rows: r,
  guest: h,
  ready: y
}) {
  const [f, N] = w.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [_, q] = w.useState("Number"), H = w.useRef(null), D = r.map((m, T) => ({ ...m, n: T + 1 })).filter(
    (m) => m.title.toLowerCase().includes(f.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
      (T) => !f[T] || m[T] === f[T]
    )
  ), U = ["EASY", "MEDIUM", "HARD"];
  _ === "Title" && D.sort((m, T) => m.title.localeCompare(T.title)), _ === "Difficulty" && D.sort(
    (m, T) => U.indexOf(m.difficulty) - U.indexOf(T.difficulty)
  );
  const O = (m) => /* @__PURE__ */ i.jsx(i.Fragment, { children: ["topic", "difficulty", "status"].map((T) => /* @__PURE__ */ i.jsxs("fieldset", { disabled: T === "status" && !y, children: [
    /* @__PURE__ */ i.jsx("legend", { className: "capitalize font-bold", children: T }),
    ["", ...new Set(r.map((X) => X[T]))].map((X) => /* @__PURE__ */ i.jsxs("label", { className: "flex items-center gap-2 py-1", children: [
      /* @__PURE__ */ i.jsx(
        "input",
        {
          type: "radio",
          name: m + T,
          checked: f[T] === X,
          onChange: () => N({ ...f, [T]: X })
        }
      ),
      X || "All"
    ] }, X))
  ] }, T)) });
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("p", { children: h ? "Guest mode · Sample progress and ungraded attempts" : y ? "Local grading · Five languages" : "Local grading offline · You can still save solutions" }),
    y && /* @__PURE__ */ i.jsxs("p", { className: "my-4", children: [
      r.filter((m) => m.status === "Solved").length,
      " / ",
      r.length,
      " ",
      "solved · ",
      r.filter((m) => m.status === "Attempted").length,
      " ",
      "attempted"
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "grid gap-6 lg:grid-cols-[14rem_1fr]", children: [
      /* @__PURE__ */ i.jsx("aside", { className: "panel hidden lg:block self-start", children: O("desktop") }),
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
              onChange: (m) => N({ ...f, query: m.target.value })
            }
          ),
          /* @__PURE__ */ i.jsx(
            "select",
            {
              "aria-label": "Sort by",
              value: _,
              onChange: (m) => q(m.target.value),
              children: ["Number", "Title", "Difficulty"].map((m) => /* @__PURE__ */ i.jsx("option", { children: m }, m))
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
          O("drawer")
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "my-4 flex items-center gap-2 flex-wrap", role: "status", children: [
          D.length,
          " of ",
          r.length,
          " problems",
          Object.entries(f).map(
            ([m, T]) => T && /* @__PURE__ */ i.jsxs(
              "button",
              {
                className: "action break-all",
                onClick: () => N({ ...f, [m]: "" }),
                children: [
                  T,
                  " ×"
                ]
              },
              m
            )
          ),
          Object.values(f).some(Boolean) && /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "action",
              onClick: () => N({ query: "", topic: "", difficulty: "", status: "" }),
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
          /* @__PURE__ */ i.jsx("tbody", { children: D.map((m) => /* @__PURE__ */ i.jsxs("tr", { children: [
            /* @__PURE__ */ i.jsx("td", { "aria-label": m.status, title: m.status, children: m.status === "Solved" ? "✓" : m.status === "Attempted" ? "◐" : "○" }),
            /* @__PURE__ */ i.jsx("td", { children: m.n }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              /* @__PURE__ */ i.jsx("a", { href: "#problem/" + m.slug, children: m.title }),
              /* @__PURE__ */ i.jsx("small", { className: "block md:hidden", children: m.topic })
            ] }),
            /* @__PURE__ */ i.jsx("td", { className: "hidden md:table-cell", children: m.topic }),
            /* @__PURE__ */ i.jsx("td", { children: /* @__PURE__ */ i.jsx("span", { className: m.difficulty, children: m.difficulty }) })
          ] }, m.slug)) })
        ] }),
        !D.length && /* @__PURE__ */ i.jsx("p", { children: r.length ? "No matches. Try another title or clear filters." : "No problems published yet." })
      ] })
    ] })
  ] });
}
const Gy = (r, h, y) => "codekar:draft:" + JSON.stringify([r, h, y]), tc = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, ec = /* @__PURE__ */ new Map();
function qh(r, h) {
  if (ec.has(r)) return ec.get(r);
  try {
    return localStorage.getItem(r) ?? h;
  } catch {
    return h;
  }
}
function Xy(r, h) {
  ec.set(r, h);
  try {
    return localStorage.setItem(r, h), ec.delete(r), !0;
  } catch {
    return !1;
  }
}
function f0({ api: r, slug: h }) {
  const [y, f] = w.useState(""), [N, _] = w.useState(""), [q, H] = w.useState(""), [D, U] = w.useState(), [O, m] = w.useState(), [T, X] = w.useState(""), [B, K] = w.useState(0);
  if (w.useEffect(() => {
    let g = !0;
    async function P() {
      const at = (await r.history()).slice().sort((st, zt) => zt.id - st.id), tt = [];
      for (let st = 0; st < at.length; st += 4) {
        if (!g) return;
        const zt = await Promise.all(
          at.slice(st, st + 4).map(async (k) => k.problemSlug && k.code !== void 0 ? k : { ...k, ...await r.submission(k.id) })
        );
        tt.push(...zt.filter((k) => !h || k.problemSlug === h)), g && tt.length && m([...tt]);
      }
      g && m(tt);
    }
    return P().catch((at) => {
      g && X(at.message);
    }), () => {
      g = !1;
    };
  }, [r, h, B]), T)
    return /* @__PURE__ */ i.jsxs("p", { role: "alert", children: [
      T,
      " ",
      /* @__PURE__ */ i.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            X(""), K(B + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!O) return /* @__PURE__ */ i.jsx("p", { role: "status", children: "Loading submissions…" });
  const ut = O.filter(
    (g) => (!y || g.language === y) && (!N || g.verdict === N) && g.problemSlug?.replaceAll("-", " ").toLowerCase().includes(q.trim().toLowerCase())
  );
  return /* @__PURE__ */ i.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !h && /* @__PURE__ */ i.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: q,
          onChange: (g) => H(g.target.value)
        }
      ),
      /* @__PURE__ */ i.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: y,
          onChange: (g) => f(g.target.value),
          children: [
            /* @__PURE__ */ i.jsx("option", { value: "", children: "All languages" }),
            [...new Set(O.map((g) => g.language))].map((g) => /* @__PURE__ */ i.jsx("option", { value: g, children: tc[g]?.[0] || g }, g))
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: N,
          onChange: (g) => _(g.target.value),
          children: [
            /* @__PURE__ */ i.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(O.map((g) => g.verdict))].map((g) => /* @__PURE__ */ i.jsx("option", { children: g }, g))
          ]
        }
      )
    ] }),
    ut.length ? /* @__PURE__ */ i.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ i.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ i.jsx("thead", { children: /* @__PURE__ */ i.jsxs("tr", { children: [
        /* @__PURE__ */ i.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ i.jsx("th", { children: "Language" }),
        /* @__PURE__ */ i.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ i.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ i.jsx("tbody", { children: ut.map((g) => /* @__PURE__ */ i.jsxs(w.Fragment, { children: [
        /* @__PURE__ */ i.jsxs("tr", { children: [
          /* @__PURE__ */ i.jsx("td", { children: /* @__PURE__ */ i.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": g.id === D,
              onClick: () => U(D === g.id ? void 0 : g.id),
              children: [
                "#",
                g.id,
                " ",
                g.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ i.jsx("td", { children: tc[g.language]?.[0] || g.language }),
          /* @__PURE__ */ i.jsx("td", { children: g.verdict }),
          /* @__PURE__ */ i.jsx("td", { children: g.createdAt ? new Date(g.createdAt).toLocaleString() : "—" })
        ] }),
        g.id === D && /* @__PURE__ */ i.jsx("tr", { children: /* @__PURE__ */ i.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ i.jsx("a", { href: "#problem/" + g.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ i.jsx("pre", { children: g.code })
        ] }) })
      ] }, g.id)) })
    ] }) }) : /* @__PURE__ */ i.jsxs("p", { className: "empty-state", children: [
      O.length ? "No matching submissions. Clear your filters to see all attempts." : "No submissions yet. Pick a problem to submit your first solution.",
      " ",
      /* @__PURE__ */ i.jsx("a", { href: "#problems", children: "Browse problems →" })
    ] })
  ] });
}
const na = {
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
}, Qy = {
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
}, Vy = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", tree: "Node*", list: "ListNode*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", tree: "Node*", list: "ListNode*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", tree: "Node", list: "ListNode" }
};
function Gh(r, h) {
  const { args: y } = na[r];
  if (h === "JS") return "function solve(" + y + `) {
    
}`;
  if (h === "PYTHON") return "def solve(" + y + `):
    pass`;
  const [f, ...N] = Qy[r], _ = h === "JAVA", q = h === "C", H = Vy[h], D = y.split(", ").map((U, O) => {
    const m = N[O];
    return q && m === "array" ? "int *" + U + ", int length" : (H[m] || m) + " " + U;
  }).join(", ");
  return (_ ? "public static " : "") + (H[f] || f) + " solve(" + D + `) {
    
}`;
}
let Xh;
function Zy() {
  return Xh ??= new Promise((r, h) => {
    const y = document.createElement("link");
    y.rel = "stylesheet", y.href = "assets/monaco.css", y.onload = () => r(), y.onerror = () => {
      Xh = void 0, y.remove(), h(Error("Styles unavailable"));
    }, document.head.append(y);
  });
}
function Ky(r) {
  const h = Math.floor(r / 60), y = r % 60;
  return String(h).padStart(2, "0") + ":" + String(y).padStart(2, "0");
}
function Jy({
  item: r,
  catalog: h = [],
  user: y,
  guest: f,
  api: N,
  children: _,
  submit: q
}) {
  const { slug: H } = r, [D, U] = w.useState(!1), [O, m] = w.useState(
    "code"
  ), [T, X] = w.useState(44), [B, K] = w.useState(62), [ut, g] = w.useState(!1), [P, at] = w.useState("JS"), [tt, st] = w.useState(
    "cases"
  ), [zt, k] = w.useState(0), [L, rt] = w.useState(null), [G, Y] = w.useState(""), [Q, bt] = w.useState(!1), [et, ft] = w.useState(0), [M, R] = w.useState(null), Z = w.useRef(null), nt = w.useRef(0), it = Gy(f ? "guest" : "account:" + y, H, P), gt = () => Object.hasOwn(na, H) ? Gh(H, P) : "", [ot, Et] = w.useState(() => qh(it, gt())), [d, C] = w.useState(
    f ? "Preview: code isn't graded here. Drafts stay in this browser." : "Drafts stay in this browser."
  ), $ = w.useRef(ot), lt = w.useRef(null);
  w.useEffect(() => {
    const F = Object.hasOwn(na, H) ? Gh(H, P) : "", ht = qh(it, F);
    $.current = ht, Et(ht), lt.current?.(ht);
  }, [it, H, P]), w.useEffect(() => {
    Z.current?.focus({ preventScroll: !0 });
    let F = Date.now();
    const ht = () => {
      F = Date.now();
    }, Yt = ["keydown", "pointerdown", "wheel", "input"];
    Yt.forEach((Pt) => document.addEventListener(Pt, ht));
    const Be = setInterval(() => {
      !document.hidden && Date.now() - F < 6e4 && (nt.current++, ft((Pt) => Pt + 1));
    }, 1e3);
    return () => {
      clearInterval(Be), Yt.forEach((Pt) => document.removeEventListener(Pt, ht));
    };
  }, []), w.useEffect(() => {
    if (!ut) return;
    const F = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar"
    );
    F.forEach((Yt) => Yt.inert = !0);
    const ht = (Yt) => {
      Yt.key === "Escape" && !Yt.defaultPrevented && g(!1);
    };
    return document.addEventListener("keydown", ht), () => {
      document.removeEventListener("keydown", ht), F.forEach((Yt) => Yt.inert = !1);
    };
  }, [ut]);
  const Tt = (F) => X(Math.max(26, Math.min(62, Math.round(F)))), Ot = (F) => K(Math.max(32, Math.min(78, Math.round(F)))), Nt = na[H], W = Nt?.example || "", [dt, de] = W.includes(" → ") ? W.split(" → ") : [W, ""], ol = h.findIndex((F) => F.slug === H), Je = ol > 0 ? h[ol - 1] : null, he = ol >= 0 && ol < h.length - 1 ? h[ol + 1] : null;
  function It(F) {
    $.current = F, Et(F), C(
      Xy(it, F) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  async function Bt() {
    if (!ot.trim() || ot.length > 5e4)
      return st("results"), m("result"), C("Enter 1–50,000 characters.");
    const F = tt === "custom" && G.trim() ? G.trim() : dt;
    if (tt === "custom" && G.trim())
      try {
        JSON.parse(G);
      } catch {
        return st("results"), m("result"), C("Custom input must be valid JSON.");
      }
    if (st("results"), m("result"), f) {
      R({
        status: "preview",
        input: F || "—",
        output: "Preview: code isn't graded here",
        expected: de || "—"
      }), C("Preview: code isn't graded here.");
      return;
    }
    bt(!0), C("Running…");
    const ht = performance.now();
    try {
      const Yt = await q(ot, P, nt.current), Be = Math.max(1, Math.round(performance.now() - ht));
      nt.current = 0;
      const Pt = Yt.toUpperCase().includes("ACCEPTED"), Ol = Yt.match(/(\d+)\s*\/\s*(\d+)/);
      R({
        status: Pt ? "pass" : "fail",
        input: F || "—",
        output: Yt,
        expected: de || "All tests pass",
        runtimeMs: Be,
        passedCount: Ol ? Number(Ol[1]) : void 0,
        totalCount: Ol ? Number(Ol[2]) : void 0
      }), C(Yt);
    } catch (Yt) {
      R({
        status: "fail",
        input: F || "—",
        output: String(Yt),
        expected: de || "—"
      }), C(String(Yt));
    } finally {
      bt(!1);
    }
  }
  async function He() {
    if (!ot.trim() || ot.length > 5e4)
      return st("results"), m("result"), C("Enter 1–50,000 characters.");
    bt(!0), st("results"), m("result"), C("Submitting…");
    const F = performance.now();
    try {
      const ht = await q(ot, P, nt.current), Yt = Math.max(1, Math.round(performance.now() - F));
      if (nt.current = 0, U(!1), f)
        R({
          status: "preview",
          input: dt || "—",
          output: "Preview: code isn't graded here",
          expected: de || "—"
        });
      else {
        const Be = ht.toUpperCase().includes("ACCEPTED"), Pt = ht.match(/(\d+)\s*\/\s*(\d+)/);
        R({
          status: Be ? "pass" : "fail",
          input: dt || "—",
          output: ht,
          expected: de || "All tests pass",
          runtimeMs: Yt,
          passedCount: Pt ? Number(Pt[1]) : void 0,
          totalCount: Pt ? Number(Pt[2]) : void 0
        });
      }
      C(
        ht + ($.current !== ot ? " Submitted the previous draft." : "")
      );
    } catch (ht) {
      C(String(ht));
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
      /* @__PURE__ */ i.jsx("div", { className: "studio-timer", "aria-label": "Session timer", children: /* @__PURE__ */ i.jsx("span", { children: Ky(et) }) })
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
        "aria-selected": O === F,
        onClick: () => m(F),
        children: ht
      },
      F
    )) }),
    /* @__PURE__ */ i.jsxs(
      "div",
      {
        id: "split",
        "data-mobile-tab": O,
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
                onClick: () => U(!!ht),
                children: F
              },
              F
            )) }),
            /* @__PURE__ */ i.jsx("h1", { ref: Z, tabIndex: -1, id: "title", children: r.title }),
            D ? /* @__PURE__ */ i.jsx(f0, { api: N, slug: H }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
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
            /* @__PURE__ */ i.jsx("div", { id: "match", children: _ })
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
            /* @__PURE__ */ i.jsx("section", { id: "editor", className: "panel" + (ut ? " full" : ""), children: /* @__PURE__ */ i.jsx(
              ky,
              {
                lang: P,
                language: at,
                slug: H,
                full: ut,
                expand: g,
                busy: Q,
                code: ot,
                edit: It,
                initial: gt,
                current: $,
                sync: lt,
                notify: C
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
                    value: G,
                    onChange: (F) => Y(F.target.value)
                  }
                )
              ] }) : /* @__PURE__ */ i.jsxs("div", { className: "case-box", children: [
                M && /* @__PURE__ */ i.jsxs("div", { className: "result-head", children: [
                  /* @__PURE__ */ i.jsx("span", { className: "verdict-pill " + M.status, children: M.status === "pass" ? "Passed" : M.status === "fail" ? "Needs fix" : "Preview" }),
                  M.runtimeMs !== void 0 && /* @__PURE__ */ i.jsxs("span", { className: "runtime-pill", children: [
                    "Runtime: ",
                    M.runtimeMs,
                    " ms"
                  ] })
                ] }),
                /* @__PURE__ */ i.jsx("p", { id: "result", role: "status", children: d }),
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
                !f && M?.totalCount !== void 0 && M.totalCount > 0 && /* @__PURE__ */ i.jsxs(
                  "div",
                  {
                    className: "signal-track",
                    "aria-label": `Test signals: ${M.passedCount ?? 0} of ${M.totalCount} passed`,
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
                        { length: M.totalCount },
                        (F, ht) => {
                          const Yt = ht < (M.passedCount ?? 0);
                          return /* @__PURE__ */ i.jsx(
                            "button",
                            {
                              type: "button",
                              className: Yt ? "signal-lamp pass" : "signal-lamp fail",
                              "aria-pressed": L === ht,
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
                !f && L !== null && M && /* @__PURE__ */ i.jsxs("div", { className: "case-grid signal-detail", children: [
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsxs("span", { className: "kicker", children: [
                      "Test ",
                      L + 1,
                      " · Input"
                    ] }),
                    /* @__PURE__ */ i.jsx("pre", { children: M.input })
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Your output" }),
                    /* @__PURE__ */ i.jsx("pre", { children: M.output })
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ i.jsx("pre", { children: M.expected })
                  ] })
                ] }),
                M && /* @__PURE__ */ i.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ i.jsx("pre", { children: M.input })
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Your output" }),
                    /* @__PURE__ */ i.jsx("pre", { children: M.output })
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ i.jsx("pre", { children: M.expected })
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
function ky({
  lang: r,
  language: h,
  slug: y,
  full: f,
  expand: N,
  busy: _,
  code: q,
  edit: H,
  initial: D,
  current: U,
  sync: O,
  notify: m
}) {
  const [T, X] = w.useState(!1), B = w.useRef(null), K = w.useRef(null);
  w.useEffect(() => {
    let g = !0, P;
    const at = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        at
      ),
      Zy(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([tt]) => {
      if (!g) return;
      const st = tt.mount(
        B.current,
        U.current,
        r,
        H,
        () => K.current?.click()
      );
      O.current = st.set, P = st.dispose, X(!0);
    }).catch(() => {
      g && m("Basic editor active. Download and submit still work.");
    }), () => {
      g = !1, P?.();
    };
  }, []);
  const ut = tc[r][1];
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsxs("div", { className: "tools editor-toolbar", children: [
      /* @__PURE__ */ i.jsx(
        "select",
        {
          id: "lang",
          disabled: _,
          "aria-label": "Programming language",
          value: r,
          onChange: (g) => h(g.target.value),
          children: Object.entries(tc).map(([g, P]) => /* @__PURE__ */ i.jsx("option", { value: g, children: P[0] }, g))
        }
      ),
      /* @__PURE__ */ i.jsxs("span", { id: "filename", children: [
        "solution.",
        ut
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
                await navigator.clipboard.writeText(q), m("Code copied.");
              } catch {
                m("Clipboard unavailable. Copy manually.");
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
              confirm("Replace this draft with starter code?") && (H(D()), O.current?.(D()));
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
              const g = document.createElement("a");
              g.download = y + "." + ut, g.href = URL.createObjectURL(
                new Blob([q], { type: "text/plain" })
              ), g.click(), setTimeout(() => URL.revokeObjectURL(g.href), 1e4);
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
            onClick: () => N(!f),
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
        value: q,
        maxLength: 5e4,
        onChange: (g) => H(g.target.value)
      }
    )
  ] });
}
function Qh({
  name: r,
  self: h,
  winner: y,
  sample: f
}) {
  return /* @__PURE__ */ i.jsxs("details", { children: [
    /* @__PURE__ */ i.jsxs("summary", { children: [
      r,
      h ? " (you)" : ""
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-2 flex-wrap py-2", children: [
      /* @__PURE__ */ i.jsx("img", { width: 36, src: "assets/byte.svg", alt: "" }),
      /* @__PURE__ */ i.jsx("strong", { children: r }),
      /* @__PURE__ */ i.jsxs("span", { children: [
        f ? "Sample badges" : "Match badges",
        " ·",
        " ",
        y ? "Round winner" : "Contender"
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
        [0, 1, 2].map((h) => /* @__PURE__ */ i.jsx(
          "span",
          {
            className: h < r ? "ticket active" : "ticket punched",
            "aria-hidden": "true",
            children: h < r ? "●" : "×"
          },
          h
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
  overtime: h
}) {
  const y = String(Math.floor(r / 60)).padStart(2, "0"), f = String(r % 60).padStart(2, "0");
  return /* @__PURE__ */ i.jsxs("div", { className: "flip-board", "aria-label": `Time left ${y}:${f}`, children: [
    h && /* @__PURE__ */ i.jsx("span", { className: "flip-ot", children: "OT" }),
    /* @__PURE__ */ i.jsxs("div", { className: "flip-digits", "aria-hidden": "true", children: [
      /* @__PURE__ */ i.jsx("span", { className: "flip-card", children: y[0] }),
      /* @__PURE__ */ i.jsx("span", { className: "flip-card", children: y[1] }),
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
  request: h,
  update: y,
  compact: f
}) {
  const [N, _] = w.useState(""), [q, H] = w.useState(""), [D, U] = w.useState(!1), [O, m] = w.useState(!1), T = r.rounds.length - 1, X = r.rounds.findLastIndex(
    (Y) => Y.some((Q) => Q.seat >= 0)
  ), [B, K] = w.useState(null);
  w.useEffect(() => K(null), [T, r.code]);
  const ut = B ?? X, g = r.rounds[ut]?.find((Y) => Y.seat >= 0), P = Math.max(0, Math.ceil(((g?.end || 0) - r.now) / 1e3)), at = g && !g.finished && T === ut, tt = g?.tickets ?? [3, 3], st = g && g.seat >= 0 ? g.seat : 0, zt = tt[st] ?? 3;
  async function k(Y) {
    if (!D) {
      U(!0);
      try {
        y(
          await h({
            action: "chat",
            room: r.code,
            round: ut,
            help: Y,
            text: Y ? "Could I get a hint?" : N
          })
        ), Y || _((Q) => Q === N ? "" : Q), H("");
      } catch (Q) {
        H(String(Q));
      } finally {
        U(!1);
      }
    }
  }
  const L = g ? Math.max(4, ...g.scores) : 4, rt = (Y) => g ? g.winner === g.players[Y] ? 92 : Math.min(
    88,
    Math.max(8, Math.round(g.scores[Y] / L * 84) + 8)
  ) : 8, G = g && /* @__PURE__ */ i.jsxs("div", { className: "chat-drawer-body", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "chat-drawer-head", children: [
      /* @__PURE__ */ i.jsx("h3", { children: at ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ i.jsx(
        "button",
        {
          type: "button",
          className: "icon-btn",
          "aria-label": "Close chat drawer",
          onClick: () => m(!1),
          children: "✕"
        }
      )
    ] }),
    /* @__PURE__ */ i.jsxs("p", { className: "chat-subtitle", children: [
      r.sample ? "Simulated chat · " : "",
      at ? "Ask for a nudge without leaving your code. Tickets punch only when your rival replies." : "Compare approaches, complexity and edge cases here."
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "messages max-h-52 overflow-auto", role: "log", children: [
      g.messages.length === 0 && /* @__PURE__ */ i.jsx("p", { className: "empty-chat", children: "No messages yet. Ask for a hint to start." }),
      g.messages.map((Y, Q) => /* @__PURE__ */ i.jsxs("p", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: Y.from }),
        " ",
        Y.help ? " · Hint request · " : " · ",
        Y.text
      ] }, Q))
    ] }),
    /* @__PURE__ */ i.jsxs(
      "form",
      {
        onSubmit: (Y) => {
          Y.preventDefault(), N.trim() && k(!1);
        },
        children: [
          /* @__PURE__ */ i.jsx(
            "input",
            {
              "aria-label": "Message opponent",
              placeholder: at ? "Share an approach…" : "Discuss your solution…",
              maxLength: 320,
              value: N,
              onChange: (Y) => _(Y.target.value)
            }
          ),
          /* @__PURE__ */ i.jsxs("div", { className: "tools", children: [
            /* @__PURE__ */ i.jsx("button", { className: "action", disabled: D || !N.trim(), children: "Send" }),
            at && /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                className: "action",
                disabled: D || zt <= 0,
                onClick: (Y) => {
                  Y.detail < 2 && k(!0);
                },
                children: zt <= 0 ? "No tickets left" : "Ask for help"
              }
            )
          ] })
        ]
      }
    ),
    q && /* @__PURE__ */ i.jsx("p", { role: "alert", children: q })
  ] });
  return f && g ? /* @__PURE__ */ i.jsxs("div", { className: "match-compact-strip", children: [
    /* @__PURE__ */ i.jsx("div", { className: "match-trains", "aria-label": "Match progress", children: g.players.map((Y, Q) => /* @__PURE__ */ i.jsxs("div", { className: "train-lane", children: [
      /* @__PURE__ */ i.jsxs("span", { className: "train-label", children: [
        Y,
        g.seat === Q ? " (you)" : "",
        " · ",
        g.scores[Q],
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
          children: /* @__PURE__ */ i.jsx(Kh, { accent: g.seat === Q })
        }
      ) })
    ] }, Y)) }),
    /* @__PURE__ */ i.jsxs("div", { className: "match-strip-actions", children: [
      at && /* @__PURE__ */ i.jsx(Zh, { seconds: P, overtime: g.overtime }),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          className: "action secondary",
          "aria-expanded": O,
          onClick: () => m((Y) => !Y),
          children: [
            "Hint chat (",
            g.messages.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ i.jsx("a", { href: r.size > 2 ? "#tournaments" : "#battles", children: r.size > 2 ? "Bracket →" : "Room →" })
    ] }),
    O && /* @__PURE__ */ i.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: G })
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
        g && /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: "action secondary",
            "aria-expanded": O,
            onClick: () => m((Y) => !Y),
            children: [
              at ? "Hint chat" : "Discussion",
              " (",
              g.messages.length,
              ")"
            ]
          }
        ),
        !f && /* @__PURE__ */ i.jsx("button", { className: "action", onClick: () => y(null), children: "Leave view" })
      ] })
    ] }),
    g ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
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
              name: g.players[0],
              sample: !!r.sample,
              self: g.seat === 0,
              winner: g.winner === g.players[0]
            }
          ),
          /* @__PURE__ */ i.jsx(Vh, { count: tt[0] ?? 3 }),
          /* @__PURE__ */ i.jsxs("div", { className: "platform-score", children: [
            g.scores[0],
            " ",
            r.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            g.tries[0],
            " ",
            g.tries[0] === 1 ? "try" : "tries"
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "platform-center", children: [
          /* @__PURE__ */ i.jsx(
            Zh,
            {
              seconds: at ? P : 0,
              overtime: g.overtime
            }
          ),
          /* @__PURE__ */ i.jsx("small", { children: at ? "Match clock" : "Finished" })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "Platform 2" }),
          /* @__PURE__ */ i.jsx(
            Qh,
            {
              name: g.players[1],
              sample: !!r.sample,
              self: g.seat === 1,
              winner: g.winner === g.players[1]
            }
          ),
          /* @__PURE__ */ i.jsx(Vh, { count: tt[1] ?? 3 }),
          /* @__PURE__ */ i.jsxs("div", { className: "platform-score", children: [
            g.scores[1],
            " ",
            r.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            g.tries[1],
            " ",
            g.tries[1] === 1 ? "try" : "tries"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "match-trains", "aria-label": "Race progress", children: g.players.map((Y, Q) => /* @__PURE__ */ i.jsxs("div", { className: "train-lane", children: [
        /* @__PURE__ */ i.jsxs("span", { className: "train-label", children: [
          Y,
          g.seat === Q ? " (you)" : "",
          " · ",
          g.scores[Q],
          " ",
          r.sample ? "pts" : "passed"
        ] }),
        /* @__PURE__ */ i.jsx("div", { className: "train-track", children: /* @__PURE__ */ i.jsx(
          "span",
          {
            className: "train-runner",
            style: { left: rt(Q) + "%" },
            children: /* @__PURE__ */ i.jsx(Kh, { accent: g.seat === Q })
          }
        ) })
      ] }, Y)) }),
      r.size > 2 && !f && r.rounds.map((Y, Q) => /* @__PURE__ */ i.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ i.jsxs("h3", { children: [
          "Round ",
          Q + 1,
          " / ",
          Math.log2(r.size),
          " ·",
          " ",
          Y.length === 1 ? "Final" : Y.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        Y.map((bt, et) => /* @__PURE__ */ i.jsxs("p", { children: [
          bt.players.join(" vs "),
          " ·",
          " ",
          bt.winner ? bt.winner + (Y.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          bt.seat >= 0 && /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "action",
              onClick: () => K(Q),
              "aria-pressed": ut === Q,
              children: "View round"
            }
          )
        ] }, et))
      ] }, Q)),
      at && !f && /* @__PURE__ */ i.jsx("a", { className: "action primary", href: "#problem/" + g.slug, children: "Solve problem →" }),
      O ? /* @__PURE__ */ i.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: G }) : /* @__PURE__ */ i.jsx("section", { className: "panel match-chat-inline", children: G })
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
function Fy({
  tournament: r,
  request: h,
  catalog: y,
  stats: f,
  join: N,
  recent: _
}) {
  const [q, H] = w.useState(""), [D, U] = w.useState(!1);
  async function O(T) {
    U(!0), H("");
    try {
      N(await h({ action: "event", series: T }));
    } catch (X) {
      H(String(X));
    } finally {
      U(!1);
    }
  }
  async function m(T) {
    T.preventDefault();
    const X = Object.fromEntries(new FormData(T.currentTarget));
    U(!0), H("");
    try {
      N(
        await h(
          X.room ? { action: "join", room: String(X.room).trim().toUpperCase() } : {
            ...X,
            action: "create",
            size: Number(X.size),
            minutes: Number(X.minutes)
          }
        )
      );
    } catch (B) {
      H(String(B));
    } finally {
      U(!1);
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
        onClick: () => O("quick"),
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
            onClick: () => O("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            className: "action",
            disabled: D,
            onClick: () => O("monthly"),
            children: "Monthly Masters · 8 players"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ i.jsxs("form", { className: "panel", onSubmit: m, children: [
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
          /* @__PURE__ */ i.jsx("select", { name: "slug", children: y.filter((T) => Object.hasOwn(na, T.slug)).map((T) => /* @__PURE__ */ i.jsxs("option", { value: T.slug, children: [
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
        /* @__PURE__ */ i.jsxs("form", { className: "panel", onSubmit: m, children: [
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
    q && /* @__PURE__ */ i.jsx("p", { role: "alert", children: q }),
    /* @__PURE__ */ i.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ i.jsxs("p", { children: [
      f.sample ? "Sample rooms" : "Your rooms",
      " · This session"
    ] }),
    _.some((T) => T.size > 2 === r) ? _.filter((T) => T.size > 2 === r).map((T) => /* @__PURE__ */ i.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: D,
        onClick: async () => {
          U(!0);
          try {
            N(await h({ action: "state", room: T.code }));
          } catch (X) {
            H(String(X));
          } finally {
            U(!1);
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
    f.ranking.length ? f.ranking.map((T, X) => /* @__PURE__ */ i.jsxs("div", { className: "timeRow", children: [
      "#",
      X + 1,
      " ",
      T.name,
      /* @__PURE__ */ i.jsxs("span", { children: [
        T.wins,
        " wins"
      ] }),
      X === 0 ? "Champion" : ""
    ] }, X)) : /* @__PURE__ */ i.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const Kr = (r) => Math.floor(r / 60) + "m " + Math.floor(r % 60) + "s", Sn = (r) => new Date(r).toLocaleDateString("sv-SE"), Wy = (r, h) => h ? Math.round(100 * r / h) + "%" : "—", Jr = (r) => r.verdict === "ACCEPTED";
function $y({ stats: r, catalog: h }) {
  const y = r.attempts.filter((g) => g.verdict !== "SAVED"), f = new Set(y.filter(Jr).map((g) => g.slug)), N = new Set(y.map((g) => g.slug)), _ = (g) => g.reduce((P, at) => P + at.seconds, 0), q = /* @__PURE__ */ new Date(), H = /* @__PURE__ */ new Map();
  for (const g of y) H.set(Sn(g.at), (H.get(Sn(g.at)) || 0) + 1);
  let D = 0;
  for (H.has(Sn(q)) || q.setDate(q.getDate() - 1); H.has(Sn(q)); )
    D++, q.setDate(q.getDate() - 1);
  const U = h.reduce((g, P) => {
    const at = na[P.slug]?.topic || "Other";
    return (g[at] ??= []).push(P), g;
  }, {}), O = Object.entries(U).map(([g, P]) => {
    const at = y.filter((tt) => P.some((st) => st.slug === tt.slug));
    return {
      name: g,
      items: P,
      attempts: at,
      rate: at.filter(Jr).length / (at.length || 1)
    };
  }), m = O.filter((g) => g.attempts.length && g.rate < 1).sort((g, P) => g.rate - P.rate)[0], T = /* @__PURE__ */ new Date(), X = Array.from(
    { length: 14 },
    (g, P) => Sn(
      new Date(T.getFullYear(), T.getMonth(), T.getDate() - 13 + P)
    )
  ), B = (g) => Wy(g.filter(Jr).length, g.length), K = (g) => B(
    y.filter((P) => X.slice(g, g + 7).includes(Sn(P.at)))
  ), ut = [
    ["Solved", f.size + " / " + h.length],
    ["Success rate", B(y)],
    [
      "Avg. per problem",
      N.size ? Kr(_(y) / N.size) : "—"
    ],
    ["Active streak", D + (D === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(xu, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ i.jsxs("p", { children: [
      y.length ? y.length + (y.length === 1 ? " graded submission · " : " graded submissions · ") + Kr(_(y)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      r.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: ut.map(([g, P]) => /* @__PURE__ */ i.jsxs("div", { children: [
      g,
      /* @__PURE__ */ i.jsx("strong", { children: P })
    ] }, g)) }),
    /* @__PURE__ */ i.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ i.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ i.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ i.jsx("div", { className: "bars", children: X.map((g) => /* @__PURE__ */ i.jsxs("div", { title: g + " · " + (H.get(g) || 0), children: [
          /* @__PURE__ */ i.jsx("small", { children: H.get(g) || "" }),
          /* @__PURE__ */ i.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (H.get(g) || 0) / Math.max(1, ...H.values())
                )
              }
            }
          ),
          /* @__PURE__ */ i.jsx("small", { children: g.slice(-2) })
        ] }, g)) }),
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
        O.map((g) => /* @__PURE__ */ i.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ i.jsx("span", { children: g.name }),
          /* @__PURE__ */ i.jsx("progress", { max: 1, value: g.rate }),
          B(g.attempts)
        ] }, g.name)),
        m && /* @__PURE__ */ i.jsxs(
          "a",
          {
            href: "#problem/" + (m.items.find((g) => !f.has(g.slug)) || m.items[0]).slug,
            children: [
              "Review ",
              m.name,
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
    h.map((g) => /* @__PURE__ */ i.jsxs("a", { className: "timeRow", href: "#problem/" + g.slug, children: [
      g.title,
      /* @__PURE__ */ i.jsx("span", { children: f.has(g.slug) ? "Solved" : N.has(g.slug) ? "Attempted" : "Unsolved" }),
      Kr(_(y.filter((P) => P.slug === g.slug)))
    ] }, g.slug)),
    /* @__PURE__ */ i.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const Iy = (r) => r.verdict === "ACCEPTED";
function Py({ stats: r, catalog: h }) {
  const y = r.custom || {}, [f, N] = w.useState(r.sample && y.name || r.name), [_, q] = w.useState(r.sample && y.icon || "byte"), H = new Set(r.attempts.filter(Iy).map((U) => U.slug)), D = [
    ["terminal", "First commit", "Submit a solution", r.attempts.length],
    ["mountain", "Summit", "Solve three problems", H.size >= 3],
    ["byte", "Duelist", "Win a match", r.wins],
    ["disk", "Cup holder", "Win a tournament", r.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      h.length && H.size === h.length
    ]
  ];
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("div", { className: "kicker", children: r.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ i.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ i.jsx("img", { src: "assets/" + _ + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("h1", { children: f.trim() || "Guest" }),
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
    r.sample && /* @__PURE__ */ i.jsxs("div", { className: "tools my-4", children: [
      /* @__PURE__ */ i.jsxs("label", { children: [
        "Display name",
        " ",
        /* @__PURE__ */ i.jsx(
          "input",
          {
            maxLength: 22,
            value: f,
            onChange: (U) => {
              N(U.target.value), y.name = U.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((U) => /* @__PURE__ */ i.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + U,
          "aria-pressed": U === _,
          onClick: () => {
            q(U), y.icon = U;
          },
          children: /* @__PURE__ */ i.jsx("img", { alt: "", width: "26", src: "assets/" + U + ".svg" })
        },
        U
      ))
    ] }),
    /* @__PURE__ */ i.jsxs("details", { className: "panel my-4", children: [
      /* @__PURE__ */ i.jsx("summary", { children: "Public card preview" }),
      /* @__PURE__ */ i.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ i.jsx("img", { src: "assets/" + _ + ".svg", alt: "", width: 48 }),
        /* @__PURE__ */ i.jsx("strong", { children: f.trim() || "Guest" })
      ] }),
      /* @__PURE__ */ i.jsxs("p", { children: [
        r.sample ? "Sample badges · " : "",
        D.filter((U) => U[3]).map((U) => U[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ i.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ i.jsxs("h2", { children: [
      "Badge collection · ",
      D.filter((U) => U[3]).length,
      "/",
      D.length
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "awards", children: D.map(([U, O, m, T]) => /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ i.jsx("img", { src: "assets/" + U + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ i.jsx("h3", { children: O }),
      /* @__PURE__ */ i.jsx("p", { children: m }),
      /* @__PURE__ */ i.jsx("strong", { children: T ? "Unlocked" : "Locked" })
    ] }, O)) }),
    /* @__PURE__ */ i.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function kh(r, { code: h, title: y, size: f, champion: N, finished: _ }) {
  return [
    { code: h, title: y, size: f, champion: N, finished: _ },
    ...r.filter((q) => q.code !== h)
  ].slice(0, 12);
}
const t1 = [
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
function e1(r) {
  const h = r.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(h) ? h : t1.find((y) => y === h) ?? "home";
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
function o0() {
  ic = "Guest", r1(), Wr("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), Wr("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function Wr(r, h, y, f = !1) {
  jn.unshift({
    id: jn.length + 1,
    problemSlug: r,
    language: h,
    code: y,
    verdict: f ? "SAMPLE" : "GUEST",
    createdAt: f ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const l1 = async () => ua, a1 = (r) => ua.some((h) => h.slug === r);
async function d0(r) {
  const h = ua.find((y) => y.slug === r);
  if (!h) throw Error("This problem is unavailable in guest mode.");
  return h;
}
async function m0(r, h, y, f = "GUEST") {
  await d0(r), Wr(r, h, y), jn[0].verdict = f;
}
const n1 = async () => jn.slice(), u1 = async (r) => jn.find((h) => h.id === r), i1 = () => {
}, c1 = async () => {
};
function $r() {
  ic = "", jn = [], lc.clear(), Al = null;
}
let Al;
const lc = /* @__PURE__ */ new Map(), s1 = [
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
function r1() {
  lc.clear();
  const r = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1].map((h, y) => ({
    slug: ua[h].slug,
    seconds: 180 + y * 34,
    at: Date.now() - (13 - y) * 864e5,
    verdict: h === 3 || y % 4 === 0 ? "WRONG_ANSWER" : "ACCEPTED"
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
function h0(r, h, y) {
  r.rounds.push(Array.from({ length: h.length / 2 }, (f, N) => {
    const _ = h.slice(N * 2, N * 2 + 2);
    return {
      players: _,
      seat: N ? -1 : 0,
      slug: y,
      end: Date.now() + r.duration,
      scores: N ? [4, 2] : [0, 2],
      tries: N ? [2, 1] : [0, 1],
      tickets: [3, 3],
      pendingHint: [!1, !1],
      winner: N ? _[0] : null,
      finished: !!N,
      messages: N ? [] : [{ from: _[1], text: "Need a hint? Just ask." }]
    };
  }));
}
function Fh(r, h) {
  const y = r.rounds.at(-1), f = y[0];
  if (f.finished = !0, f.winner = f.players[h ? 0 : 1], h && y.length > 1) {
    const N = (ua.findIndex((_) => _.slug === f.slug) + 1) % ua.length;
    h0(r, y.map((_) => _.winner), ua[N].slug);
  } else
    r.finished = !0, r.champion = h ? "Guest" : f.winner, h && (Al.wins++, r.size > 2 && Al.cups++, Al.ranking.find((N) => N.name === "Guest").wins++, Al.ranking.sort((N, _) => _.wins - N.wins));
}
function f1(r) {
  if (r.action === "stats") return { ...structuredClone(Al), custom: Al.custom };
  let h = lc.get(r.room);
  if (r.action === "join" && !h && r.room !== "CAFE2026") throw Error("Use CAFE2026 for a sample room.");
  if (["create", "event"].includes(r.action) || r.action === "join" && !h) {
    const y = r.size || (r.series === "monthly" ? 8 : r.series === "weekly" ? 4 : 2), f = ["Guest", "Akira", "Mika", "Kai", "Ren", "Aya", "Rio", "Yuki"].slice(0, y), N = r.room || crypto.randomUUID().slice(0, 8).toUpperCase();
    h = {
      sample: !0,
      size: y,
      code: N,
      players: f,
      title: r.title || (y === 2 ? "Rooftop duel" : "Midnight cup"),
      rounds: [],
      duration: (r.minutes || 15) * 6e4
    }, h0(h, f, r.slug || "mirror-check"), lc.set(N, h);
  }
  if (h && !h.finished && Date.now() >= h.rounds.at(-1)[0].end && Fh(h, !1), r.action === "attempt") {
    const y = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (h) {
      const f = h.rounds.at(-1)[0];
      if (h.finished || r.round !== h.rounds.length - 1 || r.slug !== f.slug) throw Error("Round ended. Open the bracket.");
      f.tries[0]++, f.scores[0] = 4, Fh(h, !0);
    }
    return Al.attempts.push({ slug: r.slug, at: Date.now(), seconds: r.seconds, verdict: "SAVED" }), y;
  }
  if (!h) throw Error("Guest room expired.");
  if (r.action === "chat") {
    const y = h.rounds[r.round][0];
    if (y.tickets ??= [3, 3], r.help) {
      if (y.tickets[0] <= 0) throw Error("No hint tickets left.");
      y.tickets[0] = Math.max(0, y.tickets[0] - 1);
    }
    y.messages.push({ from: "Guest", text: r.text, help: r.help }, {
      from: y.players[1],
      text: r.help ? s1[ua.findIndex((f) => f.slug === y.slug)] : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...h, now: Date.now() });
}
const o1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: f1,
  checkExpiry: i1,
  clearSession: $r,
  history: n1,
  listProblems: l1,
  logout: c1,
  problem: d0,
  startGuest: o0,
  submission: u1,
  submit: m0,
  get username() {
    return ic;
  },
  validSlug: a1
}, Symbol.toStringTag, { value: "Module" }));
function d1(r) {
  return window.addEventListener("hashchange", r), () => window.removeEventListener("hashchange", r);
}
const Wi = () => e1(location.hash), m1 = {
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
function h1() {
  const r = w.useSyncExternalStore(d1, Wi), h = r.startsWith("problem/") ? "studio" : r, [y, f] = w.useState(!1), [N, _] = w.useState(0), q = { paused: y, toggle: () => f((at) => !at) }, [H, D] = w.useState("visitor"), [U, O] = w.useState(""), [m, T] = w.useState(!1), X = w.useRef("problems"), B = w.useRef(null), K = h === "signup" || h === "login", ut = !K && h !== "home";
  w.useEffect(() => {
    H === "visitor" && ut && r === Wi() && (o0(), D("guest")), (h === "guest" || K && H === "account") && location.replace("#problems"), document.title = (m1[h] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), B.current?.focus({ preventScroll: !0 });
  }, [r, h, ut, K, H]), w.useEffect(() => {
    const at = () => {
      X.current = ["login", "signup", "guest", "home"].includes(Wi()) ? "problems" : Wi(), T(!1), O("Your session expired. Log in again to continue."), D("visitor"), location.replace("#login");
    }, tt = () => T(!0);
    return window.addEventListener("signed-out", at), window.addEventListener("session-warning", tt), window.addEventListener("pageshow", Oa), document.addEventListener("visibilitychange", Oa), () => {
      window.removeEventListener("signed-out", at), window.removeEventListener("session-warning", tt), window.removeEventListener("pageshow", Oa), document.removeEventListener("visibilitychange", Oa);
    };
  }, []);
  const g = H === "guest";
  function P() {
    g && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (g ? $r() : (c0().catch(() => {
    }), nc()), D("visitor"), O(""), T(!1), X.current = "problems", location.replace(g ? "#home" : "#login"));
  }
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (at) => {
          at.preventDefault(), B.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ i.jsx(
      Yy,
      {
        page: h,
        session: {
          username: g ? ic : ac,
          guest: g,
          onLogout: P
        }
      }
    ),
    /* @__PURE__ */ i.jsxs("main", { ref: B, id: "main", tabIndex: -1, children: [
      m && /* @__PURE__ */ i.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      h === "home" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
        /* @__PURE__ */ i.jsx(Uy, { motion: q }),
        /* @__PURE__ */ i.jsx(xy, { paused: y })
      ] }),
      K && /* @__PURE__ */ i.jsx(
        Hy,
        {
          motion: q,
          signup: h === "signup",
          notice: U,
          done: (at) => {
            if (at) {
              O("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            $r(), D("account"), O(""), location.hash = X.current, X.current = "problems";
          }
        },
        h
      ),
      H !== "visitor" && /* @__PURE__ */ i.jsx(
        v1,
        {
          sample: g,
          route: r,
          page: h,
          onCelebrate: () => _((at) => at + 1)
        },
        H
      )
    ] }),
    /* @__PURE__ */ i.jsx(Ly, { trigger: N, paused: y })
  ] });
}
function v1({
  sample: r,
  route: h,
  page: y,
  onCelebrate: f
}) {
  const N = r ? o1 : Ry, [_, q] = w.useState(null), [H, D] = w.useState([]), [U, O] = w.useState(""), [m, T] = w.useState(""), [X, B] = w.useState(0), [K, ut] = w.useState(), g = w.useRef(!0), P = w.useRef(/* @__PURE__ */ new Set()), at = w.useRef(!0), tt = w.useRef(null);
  w.useEffect(
    () => () => {
      at.current = !1;
    },
    []
  );
  const st = async (et) => {
    const ft = await N.arena(et, "");
    if (!at.current) throw Error("Session ended.");
    return ft;
  };
  function zt(et) {
    const ft = et?.rounds.at(-1)?.find((R) => R.seat >= 0), M = tt.current?.rounds.at(-1)?.find((R) => R.seat >= 0);
    et && ft?.finished && ft.winner === N.username && (tt.current?.code !== et.code || !M?.finished) && f(), tt.current = et, q(et), O(""), et && D((R) => kh(R, et));
  }
  w.useEffect(() => {
    if (!_) return;
    let et = !0, ft;
    async function M() {
      try {
        const R = await st({ action: "state", room: _.code });
        et && zt(R);
      } catch (R) {
        et && (O(String(R)), ft = window.setTimeout(M, 3e3));
      }
    }
    return ft = window.setTimeout(M, _.finished ? 2500 : 1e3), () => {
      et = !1, clearTimeout(ft);
    };
  }, [_]), w.useEffect(() => {
    let et = !0;
    T(""), ut(void 0);
    async function ft() {
      if (y === "studio") {
        const [M, R] = await Promise.all([
          N.problem(h.slice(8)),
          N.listProblems().catch(() => [])
        ]);
        et && ut({ route: h, item: M, catalog: R });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        y
      )) {
        const [M, R] = await Promise.all([
          N.listProblems(),
          Promise.resolve().then(() => N.arena({ action: "stats" }, "")).catch((Z) => {
            if (y !== "problems") throw Z;
          })
        ]);
        et && (g.current = !!R, ut({ route: h, catalog: M, stats: R }));
      }
    }
    return ft().catch((M) => {
      et && T(String(M));
    }), () => {
      et = !1;
    };
  }, [y, h, X, N]);
  const k = _?.rounds.at(-1)?.find((et) => et.seat >= 0);
  async function L(et, ft, M) {
    const R = h.slice(8), Z = _ && k && !k.finished && k.slug === R;
    if (Object.hasOwn(na, R) && (g.current || Z)) {
      const nt = await N.arena(
        {
          action: "attempt",
          slug: R,
          code: et,
          language: ft,
          seconds: M,
          ...Z ? { room: _.code, round: _.rounds.length - 1 } : {}
        },
        ""
      );
      if (!at.current) throw Error("Session ended.");
      if (r && await m0(R, ft, et, "UNGRADED"), Z)
        try {
          const it = await st({ action: "state", room: _.code });
          q(
            (gt) => gt?.code === it.code && gt.now <= it.now ? it : gt
          ), D((gt) => kh(gt, it));
        } catch {
          O("Waiting for a room update…");
        }
      return r ? Z ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded." : (nt.verdict === "ACCEPTED" && f(), nt.verdict.replaceAll("_", " ") + " · " + nt.passed + "/" + nt.total + " tests passed.");
    }
    return await N.submit(R, ft, et), P.current.add(R), "Saved without grading.";
  }
  if (y === "history")
    return /* @__PURE__ */ i.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ i.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ i.jsx(xu, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ i.jsx("p", { children: r ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ i.jsx(f0, { api: N })
    ] });
  if (["home", "login", "signup", "guest"].includes(y)) return null;
  if (m)
    return /* @__PURE__ */ i.jsxs("p", { className: "page", role: "alert", children: [
      m,
      " ",
      /* @__PURE__ */ i.jsx("button", { className: "action", onClick: () => B(X + 1), children: "Retry" })
    ] });
  if (!K || K.route !== h)
    return /* @__PURE__ */ i.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: rt, stats: G, item: Y } = K, Q = { request: st, update: zt };
  if (Y)
    return /* @__PURE__ */ i.jsx("section", { id: "studio", className: "page", children: /* @__PURE__ */ i.jsx(
      Jy,
      {
        item: Y,
        catalog: rt,
        api: N,
        guest: r,
        user: N.username,
        submit: L,
        children: _ && k?.slug === Y.slug && /* @__PURE__ */ i.jsx(Jh, { room: _, compact: !0, ...Q })
      },
      h
    ) });
  if (y === "problems")
    return /* @__PURE__ */ i.jsxs("section", { className: "page", id: "library", children: [
      /* @__PURE__ */ i.jsx(xu, { label: "Problem library", title: "Practice" }),
      /* @__PURE__ */ i.jsx(
        qy,
        {
          guest: r,
          ready: !!G,
          rows: rt.map((et) => {
            const ft = G?.attempts.filter((M) => M.slug === et.slug);
            return {
              ...et,
              topic: na[et.slug]?.topic || "Other",
              status: ft ? ft.some((M) => M.verdict === "ACCEPTED") ? "Solved" : ft.length || P.current.has(et.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!G) return null;
  const bt = y === "tournaments";
  return /* @__PURE__ */ i.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ i.jsx("div", { id: "connection", role: "status", children: U }),
    y === "dashboard" ? /* @__PURE__ */ i.jsx($y, { stats: G, catalog: rt }) : y === "profile" ? /* @__PURE__ */ i.jsx(Py, { stats: G, catalog: rt }) : _ && _.size > 2 === bt ? /* @__PURE__ */ i.jsx(Jh, { room: _, ...Q }) : /* @__PURE__ */ i.jsx(
      Fy,
      {
        request: st,
        recent: H,
        tournament: bt,
        stats: G,
        catalog: rt,
        join: (et) => {
          zt(et), location.hash = et.size > 2 ? "tournaments" : "battles";
        }
      },
      y
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : by.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ i.jsx(h1, {}));
