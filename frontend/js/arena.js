var Gr = { exports: {} }, gi = {};
var Oh;
function vy() {
  if (Oh) return gi;
  Oh = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), d = /* @__PURE__ */ Symbol.for("react.fragment");
  function g(o, j, M) {
    var L = null;
    if (M !== void 0 && (L = "" + M), j.key !== void 0 && (L = "" + j.key), "key" in j) {
      M = {};
      for (var Y in j)
        Y !== "key" && (M[Y] = j[Y]);
    } else M = j;
    return j = M.ref, {
      $$typeof: s,
      type: o,
      key: L,
      ref: j !== void 0 ? j : null,
      props: M
    };
  }
  return gi.Fragment = d, gi.jsx = g, gi.jsxs = g, gi;
}
var Ah;
function gy() {
  return Ah || (Ah = 1, Gr.exports = vy()), Gr.exports;
}
var u = gy(), Xr = { exports: {} }, gt = {};
var zh;
function yy() {
  if (zh) return gt;
  zh = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), d = /* @__PURE__ */ Symbol.for("react.portal"), g = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), j = /* @__PURE__ */ Symbol.for("react.profiler"), M = /* @__PURE__ */ Symbol.for("react.consumer"), L = /* @__PURE__ */ Symbol.for("react.context"), Y = /* @__PURE__ */ Symbol.for("react.forward_ref"), U = /* @__PURE__ */ Symbol.for("react.suspense"), Q = /* @__PURE__ */ Symbol.for("react.memo"), _ = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.activity"), O = /* @__PURE__ */ Symbol.for("react.view_transition"), H = Symbol.iterator;
  function B(m) {
    return m === null || typeof m != "object" ? null : (m = H && m[H] || m["@@iterator"], typeof m == "function" ? m : null);
  }
  var J = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, P = Object.assign, v = {};
  function lt(m, w, nt) {
    this.props = m, this.context = w, this.refs = v, this.updater = nt || J;
  }
  lt.prototype.isReactComponent = {}, lt.prototype.setState = function(m, w) {
    if (typeof m != "object" && typeof m != "function" && m != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, m, w, "setState");
  }, lt.prototype.forceUpdate = function(m) {
    this.updater.enqueueForceUpdate(this, m, "forceUpdate");
  };
  function tt() {
  }
  tt.prototype = lt.prototype;
  function F(m, w, nt) {
    this.props = m, this.context = w, this.refs = v, this.updater = nt || J;
  }
  var ut = F.prototype = new tt();
  ut.constructor = F, P(ut, lt.prototype), ut.isPureReactComponent = !0;
  var xt = Array.isArray;
  function W() {
  }
  var G = { H: null, A: null, T: null, S: null }, ft = Object.prototype.hasOwnProperty;
  function X(m, w, nt) {
    var ct = nt.ref;
    return {
      $$typeof: s,
      type: m,
      key: w,
      ref: ct !== void 0 ? ct : null,
      props: nt
    };
  }
  function q(m, w) {
    return X(m.type, w, m.props);
  }
  function b(m) {
    return typeof m == "object" && m !== null && m.$$typeof === s;
  }
  function k(m) {
    var w = { "=": "=0", ":": "=2" };
    return "$" + m.replace(/[=:]/g, function(nt) {
      return w[nt];
    });
  }
  var V = /\/+/g;
  function I(m, w) {
    return typeof m == "object" && m !== null && m.key != null ? k("" + m.key) : w.toString(36);
  }
  function A(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (typeof m.status == "string" ? m.then(W, W) : (m.status = "pending", m.then(
          function(w) {
            m.status === "pending" && (m.status = "fulfilled", m.value = w);
          },
          function(w) {
            m.status === "pending" && (m.status = "rejected", m.reason = w);
          }
        )), m.status) {
          case "fulfilled":
            return m.value;
          case "rejected":
            throw m.reason;
        }
    }
    throw m;
  }
  function D(m, w, nt, ct, Tt) {
    var zt = typeof m;
    (zt === "undefined" || zt === "boolean") && (m = null);
    var Mt = !1;
    if (m === null) Mt = !0;
    else
      switch (zt) {
        case "bigint":
        case "string":
        case "number":
          Mt = !0;
          break;
        case "object":
          switch (m.$$typeof) {
            case s:
            case d:
              Mt = !0;
              break;
            case _:
              return Mt = m._init, D(
                Mt(m._payload),
                w,
                nt,
                ct,
                Tt
              );
          }
      }
    if (Mt)
      return Tt = Tt(m), Mt = ct === "" ? "." + I(m, 0) : ct, xt(Tt) ? (nt = "", Mt != null && (nt = Mt.replace(V, "$&/") + "/"), D(Tt, w, nt, "", function(de) {
        return de;
      })) : Tt != null && (b(Tt) && (Tt = q(
        Tt,
        nt + (Tt.key == null || m && m.key === Tt.key ? "" : ("" + Tt.key).replace(
          V,
          "$&/"
        ) + "/") + Mt
      )), w.push(Tt)), 1;
    Mt = 0;
    var at = ct === "" ? "." : ct + ":";
    if (xt(m))
      for (var mt = 0; mt < m.length; mt++)
        ct = m[mt], zt = at + I(ct, mt), Mt += D(
          ct,
          w,
          nt,
          zt,
          Tt
        );
    else if (mt = B(m), typeof mt == "function")
      for (m = mt.call(m), mt = 0; !(ct = m.next()).done; )
        ct = ct.value, zt = at + I(ct, mt++), Mt += D(
          ct,
          w,
          nt,
          zt,
          Tt
        );
    else if (zt === "object") {
      if (typeof m.then == "function")
        return D(
          A(m),
          w,
          nt,
          ct,
          Tt
        );
      throw w = String(m), Error(
        "Objects are not valid as a React child (found: " + (w === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : w) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Mt;
  }
  function K(m, w, nt) {
    if (m == null) return m;
    var ct = [], Tt = 0;
    return D(m, ct, "", "", function(zt) {
      return w.call(nt, zt, Tt++);
    }), ct;
  }
  function st(m) {
    if (m._status === -1) {
      var w = m._result, nt = w();
      nt.then(
        function(ct) {
          (m._status === 0 || m._status === -1) && (m._status = 1, m._result = ct, nt.status === void 0 && (nt.status = "fulfilled", nt.value = ct));
        },
        function(ct) {
          (m._status === 0 || m._status === -1) && (m._status = 2, m._result = ct, nt.status === void 0 && (nt.status = "rejected", nt.reason = ct));
        }
      ), m._status === -1 && (m._status = 0, m._result = nt);
    }
    if (m._status === 1) return m._result.default;
    throw m._result;
  }
  var rt = typeof reportError == "function" ? reportError : function(m) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var w = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof m == "object" && m !== null && typeof m.message == "string" ? String(m.message) : String(m),
        error: m
      });
      if (!window.dispatchEvent(w)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", m);
      return;
    }
    console.error(m);
  };
  function yt(m) {
    var w = G.T, nt = {};
    nt.types = w !== null ? w.types : null, G.T = nt;
    try {
      var ct = m(), Tt = G.S;
      Tt !== null && Tt(nt, ct), typeof ct == "object" && ct !== null && typeof ct.then == "function" && ct.then(W, rt);
    } catch (zt) {
      rt(zt);
    } finally {
      w !== null && nt.types !== null && (w.types = nt.types), G.T = w;
    }
  }
  function dt(m) {
    var w = G.T;
    if (w !== null) {
      var nt = w.types;
      nt === null ? w.types = [m] : nt.indexOf(m) === -1 && nt.push(m);
    } else yt(dt.bind(null, m));
  }
  var Et = {
    map: K,
    forEach: function(m, w, nt) {
      K(
        m,
        function() {
          w.apply(this, arguments);
        },
        nt
      );
    },
    count: function(m) {
      var w = 0;
      return K(m, function() {
        w++;
      }), w;
    },
    toArray: function(m) {
      return K(m, function(w) {
        return w;
      }) || [];
    },
    only: function(m) {
      if (!b(m))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return m;
    }
  };
  return gt.Activity = p, gt.Children = Et, gt.Component = lt, gt.Fragment = g, gt.Profiler = j, gt.PureComponent = F, gt.StrictMode = o, gt.Suspense = U, gt.ViewTransition = O, gt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = G, gt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(m) {
      return G.H.useMemoCache(m);
    }
  }, gt.addTransitionType = dt, gt.cache = function(m) {
    return function() {
      return m.apply(null, arguments);
    };
  }, gt.cacheSignal = function() {
    return null;
  }, gt.cloneElement = function(m, w, nt) {
    if (m == null)
      throw Error(
        "The argument must be a React element, but you passed " + m + "."
      );
    var ct = P({}, m.props), Tt = m.key;
    if (w != null)
      for (zt in w.key !== void 0 && (Tt = "" + w.key), w)
        !ft.call(w, zt) || zt === "key" || zt === "__self" || zt === "__source" || zt === "ref" && w.ref === void 0 || (ct[zt] = w[zt]);
    var zt = arguments.length - 2;
    if (zt === 1) ct.children = nt;
    else if (1 < zt) {
      for (var Mt = Array(zt), at = 0; at < zt; at++)
        Mt[at] = arguments[at + 2];
      ct.children = Mt;
    }
    return X(m.type, Tt, ct);
  }, gt.createContext = function(m) {
    return m = {
      $$typeof: L,
      _currentValue: m,
      _currentValue2: m,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, m.Provider = m, m.Consumer = {
      $$typeof: M,
      _context: m
    }, m;
  }, gt.createElement = function(m, w, nt) {
    var ct, Tt = {}, zt = null;
    if (w != null)
      for (ct in w.key !== void 0 && (zt = "" + w.key), w)
        ft.call(w, ct) && ct !== "key" && ct !== "__self" && ct !== "__source" && (Tt[ct] = w[ct]);
    var Mt = arguments.length - 2;
    if (Mt === 1) Tt.children = nt;
    else if (1 < Mt) {
      for (var at = Array(Mt), mt = 0; mt < Mt; mt++)
        at[mt] = arguments[mt + 2];
      Tt.children = at;
    }
    if (m && m.defaultProps)
      for (ct in Mt = m.defaultProps, Mt)
        Tt[ct] === void 0 && (Tt[ct] = Mt[ct]);
    return X(m, zt, Tt);
  }, gt.createRef = function() {
    return { current: null };
  }, gt.forwardRef = function(m) {
    return { $$typeof: Y, render: m };
  }, gt.isValidElement = b, gt.lazy = function(m) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: m },
      _init: st
    };
  }, gt.memo = function(m, w) {
    return {
      $$typeof: Q,
      type: m,
      compare: w === void 0 ? null : w
    };
  }, gt.startTransition = yt, gt.unstable_useCacheRefresh = function() {
    return G.H.useCacheRefresh();
  }, gt.use = function(m) {
    return G.H.use(m);
  }, gt.useActionState = function(m, w, nt) {
    return G.H.useActionState(m, w, nt);
  }, gt.useCallback = function(m, w) {
    return G.H.useCallback(m, w);
  }, gt.useContext = function(m) {
    return G.H.useContext(m);
  }, gt.useDebugValue = function() {
  }, gt.useDeferredValue = function(m, w) {
    return G.H.useDeferredValue(m, w);
  }, gt.useEffect = function(m, w) {
    return G.H.useEffect(m, w);
  }, gt.useEffectEvent = function(m) {
    return G.H.useEffectEvent(m);
  }, gt.useId = function() {
    return G.H.useId();
  }, gt.useImperativeHandle = function(m, w, nt) {
    return G.H.useImperativeHandle(m, w, nt);
  }, gt.useInsertionEffect = function(m, w) {
    return G.H.useInsertionEffect(m, w);
  }, gt.useLayoutEffect = function(m, w) {
    return G.H.useLayoutEffect(m, w);
  }, gt.useMemo = function(m, w) {
    return G.H.useMemo(m, w);
  }, gt.useOptimistic = function(m, w) {
    return G.H.useOptimistic(m, w);
  }, gt.useReducer = function(m, w, nt) {
    return G.H.useReducer(m, w, nt);
  }, gt.useRef = function(m) {
    return G.H.useRef(m);
  }, gt.useState = function(m) {
    return G.H.useState(m);
  }, gt.useSyncExternalStore = function(m, w, nt) {
    return G.H.useSyncExternalStore(
      m,
      w,
      nt
    );
  }, gt.useTransition = function() {
    return G.H.useTransition();
  }, gt.version = "19.3.1", gt;
}
var Ch;
function Pr() {
  return Ch || (Ch = 1, Xr.exports = yy()), Xr.exports;
}
var R = Pr(), Qr = { exports: {} }, yi = {}, Vr = { exports: {} }, Zr = {};
var _h;
function py() {
  return _h || (_h = 1, (function(s) {
    function d(A, D) {
      var K = A.length;
      A.push(D);
      t: for (; 0 < K; ) {
        var st = K - 1 >>> 1, rt = A[st];
        if (0 < j(rt, D))
          A[st] = D, A[K] = rt, K = st;
        else break t;
      }
    }
    function g(A) {
      return A.length === 0 ? null : A[0];
    }
    function o(A) {
      if (A.length === 0) return null;
      var D = A[0], K = A.pop();
      if (K !== D) {
        A[0] = K;
        t: for (var st = 0, rt = A.length, yt = rt >>> 1; st < yt; ) {
          var dt = 2 * (st + 1) - 1, Et = A[dt], m = dt + 1, w = A[m];
          if (0 > j(Et, K))
            m < rt && 0 > j(w, Et) ? (A[st] = w, A[m] = K, st = m) : (A[st] = Et, A[dt] = K, st = dt);
          else if (m < rt && 0 > j(w, K))
            A[st] = w, A[m] = K, st = m;
          else break t;
        }
      }
      return D;
    }
    function j(A, D) {
      var K = A.sortIndex - D.sortIndex;
      return K !== 0 ? K : A.id - D.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var M = performance;
      s.unstable_now = function() {
        return M.now();
      };
    } else {
      var L = Date, Y = L.now();
      s.unstable_now = function() {
        return L.now() - Y;
      };
    }
    var U = [], Q = [], _ = 1, p = null, O = 3, H = !1, B = !1, J = !1, P = !1, v = typeof setTimeout == "function" ? setTimeout : null, lt = typeof clearTimeout == "function" ? clearTimeout : null, tt = typeof setImmediate < "u" ? setImmediate : null;
    function F(A) {
      for (var D = g(Q); D !== null; ) {
        if (D.callback === null) o(Q);
        else if (D.startTime <= A)
          o(Q), D.sortIndex = D.expirationTime, d(U, D);
        else break;
        D = g(Q);
      }
    }
    function ut(A) {
      if (J = !1, F(A), !B)
        if (g(U) !== null)
          B = !0, xt || (xt = !0, b());
        else {
          var D = g(Q);
          D !== null && I(ut, D.startTime - A);
        }
    }
    var xt = !1, W = -1, G = 5, ft = -1;
    function X() {
      return P ? !0 : !(s.unstable_now() - ft < G);
    }
    function q() {
      if (P = !1, xt) {
        var A = s.unstable_now();
        ft = A;
        var D = !0;
        try {
          t: {
            B = !1, J && (J = !1, lt(W), W = -1), H = !0;
            var K = O;
            try {
              e: {
                for (F(A), p = g(U); p !== null && !(p.expirationTime > A && X()); ) {
                  var st = p.callback;
                  if (typeof st == "function") {
                    p.callback = null, O = p.priorityLevel;
                    var rt = st(
                      p.expirationTime <= A
                    );
                    if (A = s.unstable_now(), typeof rt == "function") {
                      p.callback = rt, F(A), D = !0;
                      break e;
                    }
                    p === g(U) && o(U), F(A);
                  } else o(U);
                  p = g(U);
                }
                if (p !== null) D = !0;
                else {
                  var yt = g(Q);
                  yt !== null && I(
                    ut,
                    yt.startTime - A
                  ), D = !1;
                }
              }
              break t;
            } finally {
              p = null, O = K, H = !1;
            }
            D = void 0;
          }
        } finally {
          D ? b() : xt = !1;
        }
      }
    }
    var b;
    if (typeof tt == "function")
      b = function() {
        tt(q);
      };
    else if (typeof MessageChannel < "u") {
      var k = new MessageChannel(), V = k.port2;
      k.port1.onmessage = q, b = function() {
        V.postMessage(null);
      };
    } else
      b = function() {
        v(q, 0);
      };
    function I(A, D) {
      W = v(function() {
        A(s.unstable_now());
      }, D);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, s.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : G = 0 < A ? Math.floor(1e3 / A) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return O;
    }, s.unstable_next = function(A) {
      switch (O) {
        case 1:
        case 2:
        case 3:
          var D = 3;
          break;
        default:
          D = O;
      }
      var K = O;
      O = D;
      try {
        return A();
      } finally {
        O = K;
      }
    }, s.unstable_requestPaint = function() {
      P = !0;
    }, s.unstable_runWithPriority = function(A, D) {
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
      var K = O;
      O = A;
      try {
        return D();
      } finally {
        O = K;
      }
    }, s.unstable_scheduleCallback = function(A, D, K) {
      var st = s.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? st + K : st) : K = st, A) {
        case 1:
          var rt = -1;
          break;
        case 2:
          rt = 250;
          break;
        case 5:
          rt = 1073741823;
          break;
        case 4:
          rt = 1e4;
          break;
        default:
          rt = 5e3;
      }
      return rt = K + rt, A = {
        id: _++,
        callback: D,
        priorityLevel: A,
        startTime: K,
        expirationTime: rt,
        sortIndex: -1
      }, K > st ? (A.sortIndex = K, d(Q, A), g(U) === null && A === g(Q) && (J ? (lt(W), W = -1) : J = !0, I(ut, K - st))) : (A.sortIndex = rt, d(U, A), B || H || (B = !0, xt || (xt = !0, b()))), A;
    }, s.unstable_shouldYield = X, s.unstable_wrapCallback = function(A) {
      var D = O;
      return function() {
        var K = O;
        O = D;
        try {
          return A.apply(this, arguments);
        } finally {
          O = K;
        }
      };
    };
  })(Zr)), Zr;
}
var wh;
function by() {
  return wh || (wh = 1, Vr.exports = py()), Vr.exports;
}
var Kr = { exports: {} }, fe = {};
var Dh;
function xy() {
  if (Dh) return fe;
  Dh = 1;
  var s = Pr();
  function d(_) {
    var p = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var O = 2; O < arguments.length; O++)
        p += "&args[]=" + encodeURIComponent(arguments[O]);
    }
    return "Minified React error #" + _ + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function g() {
  }
  var o = {
    d: {
      f: g,
      r: function() {
        throw Error(d(522));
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
  }, j = /* @__PURE__ */ Symbol.for("react.portal"), M = /* @__PURE__ */ Symbol.for("react.recoverable"), L = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function Y(_, p, O) {
    var H = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: j,
      key: H == null ? null : H === L ? L : "" + H,
      children: _,
      containerInfo: p,
      implementation: O
    };
  }
  var U = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Q(_, p) {
    if (_ === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, fe.browser = function(_) {
    return { $$typeof: M, _reason: _ };
  }, fe.createPortal = function(_, p) {
    var O = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(d(299));
    return Y(_, p, null, O);
  }, fe.flushSync = function(_) {
    var p = U.T, O = o.p;
    try {
      if (U.T = null, o.p = 2, _) return _();
    } finally {
      U.T = p, o.p = O, o.d.f();
    }
  }, fe.preconnect = function(_, p) {
    typeof _ == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, o.d.C(_, p));
  }, fe.prefetchDNS = function(_) {
    typeof _ == "string" && o.d.D(_);
  }, fe.preinit = function(_, p) {
    if (typeof _ == "string" && p && typeof p.as == "string") {
      var O = p.as, H = Q(O, p.crossOrigin), B = typeof p.integrity == "string" ? p.integrity : void 0, J = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      O === "style" ? o.d.S(
        _,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: H,
          integrity: B,
          fetchPriority: J
        }
      ) : O === "script" && o.d.X(_, {
        crossOrigin: H,
        integrity: B,
        fetchPriority: J,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, fe.preinitModule = function(_, p) {
    if (typeof _ == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var O = Q(
            p.as,
            p.crossOrigin
          );
          o.d.M(_, {
            crossOrigin: O,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && o.d.M(_);
  }, fe.preload = function(_, p) {
    if (typeof _ == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var O = p.as, H = Q(O, p.crossOrigin);
      o.d.L(_, O, {
        crossOrigin: H,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, fe.preloadModule = function(_, p) {
    if (typeof _ == "string")
      if (p) {
        var O = Q(p.as, p.crossOrigin);
        o.d.m(_, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: O,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else o.d.m(_);
  }, fe.requestFormReset = function(_) {
    o.d.r(_);
  }, fe.unstable_batchedUpdates = function(_, p) {
    return _(p);
  }, fe.useFormState = function(_, p, O) {
    return U.H.useFormState(_, p, O);
  }, fe.useFormStatus = function() {
    return U.H.useHostTransitionStatus();
  }, fe.version = "19.3.1", fe;
}
var Rh;
function tv() {
  if (Rh) return Kr.exports;
  Rh = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (d) {
        console.error(d);
      }
  }
  return s(), Kr.exports = xy(), Kr.exports;
}
var Uh;
function Sy() {
  if (Uh) return yi;
  Uh = 1;
  var s = by(), d = Pr(), g = tv();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function j(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function M(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function L(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function Y(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function U(t) {
    if (M(t) !== t)
      throw Error(o(188));
  }
  function Q(t) {
    var e = t.alternate;
    if (!e) {
      if (e = M(t), e === null) throw Error(o(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ; ) {
      var n = l.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i; ) {
          if (i === l) return U(n), t;
          if (i === a) return U(n), e;
          i = i.sibling;
        }
        throw Error(o(188));
      }
      if (l.return !== a.return) l = n, a = i;
      else {
        for (var c = !1, r = n.child; r; ) {
          if (r === l) {
            c = !0, l = n, a = i;
            break;
          }
          if (r === a) {
            c = !0, a = n, l = i;
            break;
          }
          r = r.sibling;
        }
        if (!c) {
          for (r = i.child; r; ) {
            if (r === l) {
              c = !0, l = i, a = n;
              break;
            }
            if (r === a) {
              c = !0, a = i, l = n;
              break;
            }
            r = r.sibling;
          }
          if (!c) throw Error(o(189));
        }
      }
      if (l.alternate !== a) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
    return l.stateNode.current === l ? t : e;
  }
  function _(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = _(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function p(t, e, l, a, n, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && p(
        t.child,
        e,
        l,
        a,
        n,
        i
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function O(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function H(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function B(t) {
    var e = [null, null], l = O(t);
    return l === null || J(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function J(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && J(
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
  function P(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var v = null, lt = null;
  function tt(t, e, l) {
    return t === l ? !0 : t === e ? (v = t, !0) : !1;
  }
  function F(t, e, l) {
    return t === l ? (lt = t, !1) : t === e ? (lt !== null && (v = t), !0) : !1;
  }
  function ut(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function xt(t, e, l) {
    for (var a = 0, n = t; n; n = l(n)) a++;
    n = 0;
    for (var i = e; i; i = l(i)) n++;
    for (; 0 < a - n; ) t = l(t), a--;
    for (; 0 < n - a; ) e = l(e), n--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var W = Object.assign, G = /* @__PURE__ */ Symbol.for("react.element"), ft = /* @__PURE__ */ Symbol.for("react.transitional.element"), X = /* @__PURE__ */ Symbol.for("react.portal"), q = /* @__PURE__ */ Symbol.for("react.fragment"), b = /* @__PURE__ */ Symbol.for("react.strict_mode"), k = /* @__PURE__ */ Symbol.for("react.profiler"), V = /* @__PURE__ */ Symbol.for("react.consumer"), I = /* @__PURE__ */ Symbol.for("react.context"), A = /* @__PURE__ */ Symbol.for("react.forward_ref"), D = /* @__PURE__ */ Symbol.for("react.suspense"), K = /* @__PURE__ */ Symbol.for("react.suspense_list"), st = /* @__PURE__ */ Symbol.for("react.memo"), rt = /* @__PURE__ */ Symbol.for("react.lazy"), yt = /* @__PURE__ */ Symbol.for("react.activity"), dt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Et = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), m = /* @__PURE__ */ Symbol.for("react.view_transition"), w = /* @__PURE__ */ Symbol.for("react.recoverable"), nt = Symbol.iterator;
  function ct(t) {
    return t === null || typeof t != "object" ? null : (t = nt && t[nt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Tt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function zt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Tt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case q:
        return "Fragment";
      case k:
        return "Profiler";
      case b:
        return "StrictMode";
      case D:
        return "Suspense";
      case K:
        return "SuspenseList";
      case yt:
        return "Activity";
      case m:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case X:
          return "Portal";
        case I:
          return t.displayName || "Context";
        case V:
          return (t._context.displayName || "Context") + ".Consumer";
        case A:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case st:
          return e = t.displayName || null, e !== null ? e : zt(t.type) || "Memo";
        case rt:
          e = t._payload, t = t._init;
          try {
            return zt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Mt = Array.isArray, at = d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, mt = g.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, de = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, fl = [], Je = -1;
  function he(t) {
    return { current: t };
  }
  function It(t) {
    0 > Je || (t.current = fl[Je], fl[Je] = null, Je--);
  }
  function Bt(t, e) {
    Je++, fl[Je] = t.current, t.current = e;
  }
  var He = he(null), et = he(null), vt = he(null), Lt = he(null);
  function Be(t, e) {
    switch (Bt(vt, e), Bt(et, t), Bt(He, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Hm(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Hm(e), t = Bm(e, t);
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
    It(He), It(et), It(vt);
  }
  function Cl(t) {
    var e = t.memoizedState;
    e !== null && (pn._currentValue = e.memoizedState, Bt(Lt, t)), e = He.current;
    var l = Bm(e, t.type);
    e !== l && (Bt(et, t), Bt(He, l));
  }
  function Ni(t) {
    et.current === t && (It(He), It(et)), Lt.current === t && (It(Lt), pn._currentValue = de);
  }
  var sc, eo;
  function _l(t) {
    if (sc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        sc = e && e[1] || "", eo = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + sc + t + eo;
  }
  var rc = !1;
  function oc(t, e) {
    if (!t || rc) return "";
    rc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var C = function() {
                throw Error();
              };
              if (Object.defineProperty(C.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(C, []);
                } catch (Z) {
                  var y = Z;
                }
                Reflect.construct(t, [], C);
              } else {
                try {
                  C.call();
                } catch (Z) {
                  y = Z;
                }
                C = !1;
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
                  }), C = !0, new t();
                } finally {
                  C && (E !== void 0 ? Object.defineProperty(t.prototype, "props", E) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (Z) {
                y = Z;
              }
              (C = t()) && typeof C.catch == "function" && C.catch(function() {
              });
            }
          } catch (Z) {
            if (Z && y && typeof Z.stack == "string")
              return [Z.stack, y.stack];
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
      var i = a.DetermineComponentFrameRoot(), c = i[0], r = i[1];
      if (c && r) {
        var f = c.split(`
`), S = r.split(`
`);
        for (n = a = 0; a < f.length && !f[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < S.length && !S[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === f.length || n === S.length)
          for (a = f.length - 1, n = S.length - 1; 1 <= a && 0 <= n && f[a] !== S[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (f[a] !== S[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || f[a] !== S[n]) {
                  var T = `
` + f[a].replace(" at new ", " at ");
                  return t.displayName && T.includes("<anonymous>") && (T = T.replace("<anonymous>", t.displayName)), T;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      rc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? _l(l) : "";
  }
  function bv(t, e) {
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
        return oc(t.type, !1);
      case 11:
        return oc(t.type.render, !1);
      case 1:
        return oc(t.type, !0);
      case 31:
        return _l("Activity");
      case 30:
        return _l("ViewTransition");
      default:
        return "";
    }
  }
  function lo(t) {
    try {
      var e = "", l = null;
      do
        e += bv(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var fc = Object.prototype.hasOwnProperty, dc = s.unstable_scheduleCallback, mc = s.unstable_cancelCallback, xv = s.unstable_shouldYield, Sv = s.unstable_requestPaint, Te = s.unstable_now, jv = s.unstable_getCurrentPriorityLevel, ao = s.unstable_ImmediatePriority, no = s.unstable_UserBlockingPriority, Ei = s.unstable_NormalPriority, Nv = s.unstable_LowPriority, io = s.unstable_IdlePriority, Ev = s.log, Tv = s.unstable_setDisableYieldValue, Nn = null, Me = null;
  function wl(t) {
    if (typeof Ev == "function" && Tv(t), Me && typeof Me.setStrictMode == "function")
      try {
        Me.setStrictMode(Nn, t);
      } catch {
      }
  }
  var Oe = Math.clz32 ? Math.clz32 : Av, Mv = Math.log, Ov = Math.LN2;
  function Av(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Mv(t) / Ov | 0) | 0;
  }
  var Ti = 256, Mi = 262144, Oi = 4194304;
  function ua(t) {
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
  function Ai(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = t.suspendedLanes, c = t.pingedLanes;
    t = t.warmLanes;
    var r = a & 134217727;
    return r !== 0 ? (a = r & ~i, a !== 0 ? n = ua(a) : (c &= r, c !== 0 ? n = ua(c) : l || (l = r & ~t, l !== 0 && (n = ua(l))))) : (r = a & ~i, r !== 0 ? n = ua(r) : c !== 0 ? n = ua(c) : l || (l = a & ~t, l !== 0 && (n = ua(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & i) === 0 && (i = n & -n, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function En(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function uo(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - Oe(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function zv(t, e) {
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
  function co() {
    var t = Oi;
    return Oi <<= 1, (Oi & 62914560) === 0 && (Oi = 4194304), t;
  }
  function hc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Tn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Cv(t, e, l, a, n, i) {
    var c = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var r = t.entanglements, f = t.expirationTimes, S = t.hiddenUpdates;
    for (l = c & ~l; 0 < l; ) {
      var T = 31 - Oe(l), C = 1 << T;
      r[T] = 0, f[T] = -1;
      var y = S[T];
      if (y !== null)
        for (S[T] = null, T = 0; T < y.length; T++) {
          var E = y[T];
          E !== null && (E.lane &= -536870913);
        }
      l &= ~C;
    }
    a !== 0 && so(t, a, 0), i !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(c & ~e));
  }
  function so(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Oe(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function ro(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - Oe(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function oo(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : vc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function vc(t) {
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
  function gc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function fo() {
    var t = mt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : xh(t.type));
  }
  function mo(t, e) {
    var l = mt.p;
    try {
      return mt.p = t, e();
    } finally {
      mt.p = l;
    }
  }
  var dl = Math.random().toString(36).slice(2), ie = "__reactFiber$" + dl, be = "__reactProps$" + dl, _a = "__reactContainer$" + dl, ho = "__reactEvents$" + dl, _v = "__reactListeners$" + dl, wv = "__reactHandles$" + dl, vo = "__reactResources$" + dl, Mn = "__reactMarker$" + dl, zi = "__reactLoad$" + dl;
  function Ci(t) {
    delete t[ie], delete t[be], delete t[_v], delete t[wv];
  }
  function ca(t) {
    var e;
    if (e = t[ie]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[_a] || l[ie]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = th(t); t !== null; ) {
            if (l = t[ie]) return l;
            t = th(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function wa(t) {
    if (t = t[ie] || t[_a]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function On(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function Da(t) {
    var e = t[vo];
    return e || (e = t[vo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ee(t) {
    t[Mn] = !0;
  }
  function go(t) {
    t[zi] = void 0;
  }
  var yo = /* @__PURE__ */ new Set(), po = {};
  function sa(t, e) {
    Ra(t, e), Ra(t + "Capture", e);
  }
  function Ra(t, e) {
    for (po[t] = e, t = 0; t < e.length; t++)
      yo.add(e[t]);
  }
  var Dv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), bo = {}, xo = {};
  function Rv(t) {
    return fc.call(xo, t) ? !0 : fc.call(bo, t) ? !1 : Dv.test(t) ? xo[t] = !0 : (bo[t] = !0, !1);
  }
  var _t = !1;
  function So() {
    var t = _t;
    return _t = !1, t;
  }
  function _i(t, e, l) {
    if (Rv(e))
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
  function wi(t, e, l) {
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
  function Ae(t) {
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
  function jo(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Uv(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, i = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(c) {
          l = "" + c, i.call(this, c);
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
  function yc(t) {
    if (!t._valueTracker) {
      var e = jo(t) ? "checked" : "value";
      t._valueTracker = Uv(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function No(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = jo(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var Hv = /[\n"\\]/g;
  function Le(t) {
    return t.replace(
      Hv,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function pc(t, e, l, a, n, i, c, r) {
    t.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"), e != null ? c === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ae(e)) : t.value !== "" + Ae(e) && (t.value = "" + Ae(e)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"), e != null ? c === "number" && t.value == e ? bc(t, Ae(t.value)) : bc(t, Ae(e)) : l != null ? bc(t, Ae(l)) : a != null && t.removeAttribute("value"), n == null && i != null && (t.defaultChecked = !!i), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? t.name = "" + Ae(r) : t.removeAttribute("name");
  }
  function Eo(t, e, l, a, n, i, c, r) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        yc(t);
        return;
      }
      l = l != null ? "" + Ae(l) : "", e = e != null ? "" + Ae(e) : l, r || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = r ? t.checked : !!a, t.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c), yc(t);
  }
  function bc(t, e) {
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
      for (l = "" + Ae(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function To(t, e, l) {
    if (e != null && (e = "" + Ae(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ae(l) : "";
  }
  function Mo(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (Mt(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = Ae(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), yc(t);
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
  var Bv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Oo(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || Bv.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Ao(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", _t = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (Oo(t, n, a), _t = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && Oo(t, i, e[i]);
  }
  function xc(t) {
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
  var Lv = /* @__PURE__ */ new Map([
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
  ]), Yv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Di(t) {
    return Yv.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function tl() {
  }
  var Sc = null;
  function jc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ba = null, La = null;
  function zo(t) {
    var e = wa(t);
    if (e && (t = e.stateNode)) {
      var l = t[be] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (pc(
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
              'input[name="' + Le(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[be] || null;
                if (!n) throw Error(o(90));
                pc(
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
              a = l[e], a.form === t.form && No(a);
          }
          break t;
        case "textarea":
          To(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ua(t, !!l.multiple, e, !1);
      }
    }
  }
  var Nc = !1;
  function Co(t, e, l) {
    if (Nc) return t(e, l);
    Nc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (Nc = !1, (Ba !== null || La !== null) && (Du(), Ba && (e = Ba, t = La, La = Ba = null, zo(e), t)))
        for (e = 0; e < t.length; e++) zo(t[e]);
    }
  }
  function An(t, e) {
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
        o(231, e, typeof l)
      );
    return l;
  }
  var hl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ec = !1;
  if (hl)
    try {
      var zn = {};
      Object.defineProperty(zn, "passive", {
        get: function() {
          Ec = !0;
        }
      }), window.addEventListener("test", zn, zn), window.removeEventListener("test", zn, zn);
    } catch {
      Ec = !1;
    }
  var Dl = null, Tc = null, Ri = null;
  function _o() {
    if (Ri) return Ri;
    var t, e = Tc, l = e.length, a, n = "value" in Dl ? Dl.value : Dl.textContent, i = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var c = l - t;
    for (a = 1; a <= c && e[l - a] === n[i - a]; a++) ;
    return Ri = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Ui(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Hi() {
    return !0;
  }
  function wo() {
    return !1;
  }
  function ve(t) {
    function e(l, a, n, i, c) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = c, this.currentTarget = null;
      for (var r in t)
        t.hasOwnProperty(r) && (l = t[r], this[r] = l ? l(i) : i[r]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Hi : wo, this.isPropagationStopped = wo, this;
    }
    return W(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Hi);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Hi);
      },
      persist: function() {
      },
      isPersistent: Hi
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
  }, Bi = ve(Rl), Cn = W({}, Rl, { view: 0, detail: 0 }), qv = ve(Cn), Mc, Oc, _n, Li = W({}, Cn, {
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
      return "movementX" in t ? t.movementX : (t !== _n && (_n && t.type === "mousemove" ? (Mc = t.screenX - _n.screenX, Oc = t.screenY - _n.screenY) : Oc = Mc = 0, _n = t), Mc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Oc;
    }
  }), Do = ve(Li), Gv = W({}, Li, { dataTransfer: 0 }), Xv = ve(Gv), Qv = W({}, Cn, { relatedTarget: 0 }), Ac = ve(Qv), Vv = W({}, Rl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Zv = ve(Vv), Kv = W({}, Rl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Jv = ve(Kv), kv = W({}, Rl, { data: 0 }), Ro = ve(kv), Fv = {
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
  }, Wv = {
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
  }, $v = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Iv(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = $v[t]) ? !!e[t] : !1;
  }
  function zc() {
    return Iv;
  }
  var Pv = W({}, Cn, {
    key: function(t) {
      if (t.key) {
        var e = Fv[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Ui(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Wv[t.keyCode] || "Unidentified" : "";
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
      return t.type === "keypress" ? Ui(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Ui(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), t0 = ve(Pv), e0 = W({}, Li, {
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
  }), Uo = ve(e0), l0 = W({}, Rl, { submitter: 0 }), a0 = ve(l0), n0 = W({}, Cn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: zc
  }), i0 = ve(n0), u0 = W({}, Rl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), c0 = ve(u0), s0 = W({}, Li, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), r0 = ve(s0), o0 = W({}, Rl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), f0 = ve(o0), d0 = [9, 13, 27, 32], Cc = hl && "CompositionEvent" in window, wn = null;
  hl && "documentMode" in document && (wn = document.documentMode);
  var m0 = hl && "TextEvent" in window && !wn, Ho = hl && (!Cc || wn && 8 < wn && 11 >= wn), Bo = " ", Lo = !1;
  function Yo(t, e) {
    switch (t) {
      case "keyup":
        return d0.indexOf(e.keyCode) !== -1;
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
  function qo(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ya = !1;
  function h0(t, e) {
    switch (t) {
      case "compositionend":
        return qo(e);
      case "keypress":
        return e.which !== 32 ? null : (Lo = !0, Bo);
      case "textInput":
        return t = e.data, t === Bo && Lo ? null : t;
      default:
        return null;
    }
  }
  function v0(t, e) {
    if (Ya)
      return t === "compositionend" || !Cc && Yo(t, e) ? (t = _o(), Ri = Tc = Dl = null, Ya = !1, t) : null;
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
        return Ho && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var g0 = {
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
  function Go(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!g0[t.type] : e === "textarea";
  }
  function Xo(t, e, l, a) {
    Ba ? La ? La.push(a) : La = [a] : Ba = a, e = Yu(e, "onChange"), 0 < e.length && (l = new Bi(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var Dn = null, Rn = null;
  function y0(t) {
    Cm(t, 0);
  }
  function Yi(t) {
    var e = On(t);
    if (No(e)) return t;
  }
  function Qo(t, e) {
    if (t === "change") return e;
  }
  var Vo = !1;
  if (hl) {
    var _c;
    if (hl) {
      var wc = "oninput" in document;
      if (!wc) {
        var Zo = document.createElement("div");
        Zo.setAttribute("oninput", "return;"), wc = typeof Zo.oninput == "function";
      }
      _c = wc;
    } else _c = !1;
    Vo = _c && (!document.documentMode || 9 < document.documentMode);
  }
  function Ko() {
    Dn && (Dn.detachEvent("onpropertychange", Jo), Rn = Dn = null);
  }
  function Jo(t) {
    if (t.propertyName === "value" && Yi(Rn)) {
      var e = [];
      Xo(
        e,
        Rn,
        t,
        jc(t)
      ), Co(y0, e);
    }
  }
  function p0(t, e, l) {
    t === "focusin" ? (Ko(), Dn = e, Rn = l, Dn.attachEvent("onpropertychange", Jo)) : t === "focusout" && Ko();
  }
  function b0(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Yi(Rn);
  }
  function x0(t, e) {
    if (t === "click") return Yi(e);
  }
  function S0(t, e) {
    if (t === "input" || t === "change")
      return Yi(e);
  }
  function j0(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var ze = typeof Object.is == "function" ? Object.is : j0;
  function Un(t, e) {
    if (ze(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!fc.call(e, n) || !ze(t[n], e[n]))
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
  function ko(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Fo(t, e) {
    var l = ko(t);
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
      l = ko(l);
    }
  }
  function Wo(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Wo(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function $o(t) {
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
  function Rc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var N0 = hl && "documentMode" in document && 11 >= document.documentMode, qa = null, Uc = null, Hn = null, Hc = !1;
  function Io(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Hc || qa == null || qa !== Dc(a) || (a = qa, "selectionStart" in a && Rc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Hn && Un(Hn, a) || (Hn = a, a = Yu(Uc, "onSelect"), 0 < a.length && (e = new Bi(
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
  }, Bc = {}, Po = {};
  hl && (Po = document.createElement("div").style, "AnimationEvent" in window || (delete Ga.animationend.animation, delete Ga.animationiteration.animation, delete Ga.animationstart.animation), "TransitionEvent" in window || delete Ga.transitionend.transition);
  function oa(t) {
    if (Bc[t]) return Bc[t];
    if (!Ga[t]) return t;
    var e = Ga[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Po)
        return Bc[t] = e[l];
    return t;
  }
  var tf = oa("animationend"), ef = oa("animationiteration"), lf = oa("animationstart"), E0 = oa("transitionrun"), T0 = oa("transitionstart"), M0 = oa("transitioncancel"), af = oa("transitionend"), nf = /* @__PURE__ */ new Map(), Lc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Lc.push("scrollEnd");
  function ke(t, e) {
    nf.set(t, e), sa(e, [t]);
  }
  var O0 = 0;
  function vl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Ie.identifierPrefix;
    var l = O0++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function uf(t) {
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
    return t = uf(t), e = uf(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var qi = typeof reportError == "function" ? reportError : function(t) {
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
  }, Ye = [], Xa = 0, Yc = 0;
  function Gi() {
    for (var t = Xa, e = Yc = Xa = 0; e < t; ) {
      var l = Ye[e];
      Ye[e++] = null;
      var a = Ye[e];
      Ye[e++] = null;
      var n = Ye[e];
      Ye[e++] = null;
      var i = Ye[e];
      if (Ye[e++] = null, a !== null && n !== null) {
        var c = a.pending;
        c === null ? n.next = n : (n.next = c.next, c.next = n), a.pending = n;
      }
      i !== 0 && cf(l, n, i);
    }
  }
  function Xi(t, e, l, a) {
    Ye[Xa++] = t, Ye[Xa++] = e, Ye[Xa++] = l, Ye[Xa++] = a, Yc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function qc(t, e, l, a) {
    return Xi(t, e, l, a), Qi(t);
  }
  function fa(t, e) {
    return Xi(t, null, null, e), Qi(t);
  }
  function cf(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = t.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (n = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, n && e !== null && (n = 31 - Oe(l), t = i.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), i) : null;
  }
  function Qi(t) {
    if (50 < ni)
      throw ni = 0, wu = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Qa = {};
  function A0(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xe(t, e, l, a) {
    return new A0(t, e, l, a);
  }
  function Gc(t) {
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
  function sf(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Vi(t, e, l, a, n, i) {
    var c = 0;
    if (a = t, typeof a == "function") Gc(a) && (c = 1);
    else if (typeof a == "string")
      c = ly(
        t,
        l,
        He.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case yt:
          return t = xe(31, l, e, n), t.elementType = yt, t.lanes = i, t;
        case q:
          return da(l.children, n, i, e);
        case b:
          c = 8, n |= 24;
          break;
        case k:
          return t = xe(12, l, e, n | 2), t.elementType = k, t.lanes = i, t;
        case D:
          return t = xe(13, l, e, n), t.elementType = D, t.lanes = i, t;
        case K:
          return t = xe(19, l, e, n), t.elementType = K, t.lanes = i, t;
        case dt:
        case m:
          return t = n | 32, t = xe(30, l, e, t), t.elementType = m, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case I:
                c = 10;
                break t;
              case V:
                c = 9;
                break t;
              case A:
                c = 11;
                break t;
              case st:
                c = 14;
                break t;
              case rt:
                c = 16, a = null;
                break t;
            }
          c = 29, l = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = xe(c, l, e, n), e.elementType = t, e.type = a, e.lanes = i, e;
  }
  function da(t, e, l, a) {
    return t = xe(7, t, a, e), t.lanes = l, t;
  }
  function Xc(t, e, l) {
    return t = xe(6, t, null, e), t.lanes = l, t;
  }
  function rf(t) {
    var e = xe(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Qc(t, e, l) {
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
  var of = /* @__PURE__ */ new WeakMap();
  function qe(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = of.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: lo(e)
      }, of.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: lo(e)
    };
  }
  var Va = [], Za = 0, Zi = null, Bn = 0, Ge = [], Xe = 0, Ul = null, el = 1, ll = "";
  function pl(t, e) {
    Va[Za++] = Bn, Va[Za++] = Zi, Zi = t, Bn = e;
  }
  function ff(t, e, l) {
    Ge[Xe++] = el, Ge[Xe++] = ll, Ge[Xe++] = Ul, Ul = t;
    var a = el;
    t = ll;
    var n = 32 - Oe(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - Oe(e) + n;
    if (30 < i) {
      var c = n - n % 5;
      i = (a & (1 << c) - 1).toString(32), a >>= c, n -= c, el = 1 << 32 - Oe(e) + n | l << n | a, ll = i + t;
    } else
      el = 1 << i | l << n | a, ll = t;
  }
  function Ki(t) {
    t.return !== null && (pl(t, 1), ff(t, 1, 0));
  }
  function Vc(t) {
    for (; t === Zi; )
      Zi = Va[--Za], Va[Za] = null, Bn = Va[--Za], Va[Za] = null;
    for (; t === Ul; )
      Ul = Ge[--Xe], Ge[Xe] = null, ll = Ge[--Xe], Ge[Xe] = null, el = Ge[--Xe], Ge[Xe] = null;
  }
  function df(t, e) {
    Ge[Xe++] = el, Ge[Xe++] = ll, Ge[Xe++] = Ul, el = e.id, ll = e.overflow, Ul = t;
  }
  var le = null, Gt = null, St = !1, Hl = null, Qe = !1, Zc = Error(o(519));
  function Bl(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ln(qe(e, t)), Zc;
  }
  function mf(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[ie] = t, e[be] = a, l) {
      case "dialog":
        Nt("cancel", e), Nt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Nt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ui.length; l++)
          Nt(ui[l], e);
        break;
      case "source":
        Nt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Nt("error", e), Nt("load", e);
        break;
      case "details":
        Nt("toggle", e);
        break;
      case "input":
        Nt("invalid", e), Eo(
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
        Nt("invalid", e);
        break;
      case "textarea":
        Nt("invalid", e), Mo(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || Rm(e.textContent, l) ? (a.popover != null && (Nt("beforetoggle", e), Nt("toggle", e)), a.onScroll != null && Nt("scroll", e), a.onScrollEnd != null && Nt("scrollend", e), a.onClick != null && (e.onclick = tl), e = !0) : e = !1, e || Bl(t, !0);
  }
  function Ji(t) {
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
    if (!St) return Ji(t), St = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Sr(t.type, t.memoizedProps)), l = !l), l && Gt && Bl(t), Ji(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Gt = Pm(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Gt = Pm(t);
    } else
      e === 27 ? (e = Gt, Pl(t.type) ? (t = Cr, Cr = null, Gt = t) : Gt = e) : Gt = le ? Ze(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ma() {
    Gt = le = null, St = !1;
  }
  function Kc() {
    var t = Hl;
    return t !== null && (Ne === null ? Ne = t : Ne.push.apply(
      Ne,
      t
    ), Hl = null), t;
  }
  function Ln(t) {
    Hl === null ? Hl = [t] : Hl.push(t);
  }
  var Jc = he(null), ha = null, bl = null;
  function Ll(t, e, l) {
    Bt(Jc, e._currentValue), e._currentValue = l;
  }
  function xl(t) {
    t._currentValue = Jc.current, It(Jc);
  }
  function ki(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function kc(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var c = n.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var r = i;
          i = n;
          for (var f = 0; f < e.length; f++)
            if (r.context === e[f]) {
              i.lanes |= l, r = i.alternate, r !== null && (r.lanes |= l), ki(
                i.return,
                l,
                t
              ), a || (c = null);
              break t;
            }
          i = r.next;
        }
      } else if (n.tag === 18) {
        if (c = n.return, c === null) throw Error(o(341));
        c.lanes |= l, i = c.alternate, i !== null && (i.lanes |= l), ki(c, l, t), c = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, c = n.alternate, c !== null && (c.lanes |= l), ki(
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
    for (var n = e, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var c = n.alternate;
        if (c === null) throw Error(o(387));
        if (c = c.memoizedProps, c !== null) {
          var r = n.type;
          ze(n.pendingProps.value, c.value) || (t !== null ? t.push(r) : t = [r]);
        }
      } else if (n === Lt.current) {
        if (c = n.alternate, c === null) throw Error(o(387));
        c.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(pn) : t = [pn]);
      }
      n = n.return;
    }
    return t !== null && kc(
      e,
      t,
      l,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Fi(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!ze(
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
  function ue(t) {
    return hf(ha, t);
  }
  function Wi(t, e) {
    return ha === null && ga(t), hf(t, e);
  }
  function hf(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, bl === null) {
      if (t === null) throw Error(o(308));
      bl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else bl = bl.next = e;
    return l;
  }
  var z0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, C0 = s.unstable_scheduleCallback, _0 = s.unstable_NormalPriority, kt = {
    $$typeof: I,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Fc() {
    return {
      controller: new z0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Yn(t) {
    t.refCount--, t.refCount === 0 && C0(_0, function() {
      t.controller.abort();
    });
  }
  function vf(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var qn = null;
  function w0(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Gn = null, Wc = 0, ya = 0, Ja = null;
  function D0(t, e) {
    if (Gn === null) {
      var l = Gn = [];
      Wc = 0, ya = dr(), Ja = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Wc++, e.then(gf, gf), e;
  }
  function gf() {
    if (--Wc === 0 && (qn = null, Gn !== null)) {
      Ja !== null && (Ja.status = "fulfilled");
      var t = Gn;
      Gn = null, ya = 0, Ja = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function R0(t, e) {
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
  var yf = at.S;
  at.S = function(t, e) {
    if (rm = Te(), typeof e == "object" && e !== null && typeof e.then == "function" && D0(t, e), qn !== null)
      for (var l = dn; l !== null; )
        vf(l, qn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = dn; a !== null; )
        vf(a, l), a = a.next;
      if (ya !== 0) {
        a = qn, a === null && (a = qn = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    yf !== null && yf(t, e);
  };
  var pa = he(null);
  function $c() {
    var t = pa.current;
    return t !== null ? t : qt.pooledCache;
  }
  function $i(t, e) {
    e === null ? Bt(pa, pa.current) : Bt(pa, e.pool);
  }
  function pf() {
    var t = $c();
    return t === null ? null : { parent: kt._currentValue, pool: t };
  }
  var ka = Error(o(460)), Ic = Error(o(474)), Ii = Error(o(542)), Pi = { then: function() {
  } };
  function bf(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function xf(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(tl, tl), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, jf(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
      default:
        if (typeof e.status == "string") e.then(tl, tl);
        else {
          if (t = qt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(o(482));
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
            throw t = e.reason, jf(t), t;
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
  function Sf() {
    if (xa === null) throw Error(o(459));
    var t = xa;
    return xa = null, t;
  }
  function jf(t) {
    if (t === ka || t === Ii)
      throw Error(o(483));
  }
  var Fa = null, Xn = 0;
  function tu(t) {
    var e = Xn;
    return Xn += 1, Fa === null && (Fa = []), xf(Fa, t, e);
  }
  function Yl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function eu(t, e) {
    throw e.$$typeof === G ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Nf(t) {
    function e(x, h) {
      if (t) {
        var N = x.deletions;
        N === null ? (x.deletions = [h], x.flags |= 16) : N.push(h);
      }
    }
    function l(x, h) {
      if (!t) return null;
      for (; h !== null; )
        e(x, h), h = h.sibling;
      return null;
    }
    function a(x) {
      for (var h = /* @__PURE__ */ new Map(); x !== null; )
        x.key === null ? h.set(x.index, x) : h.set(x.key, x), x = x.sibling;
      return h;
    }
    function n(x, h) {
      return x = yl(x, h), x.index = 0, x.sibling = null, x;
    }
    function i(x, h, N) {
      return x.index = N, t ? (N = x.alternate, N !== null ? (N = N.index, N < h ? (x.flags |= 2, h) : N) : (x.flags |= 134217730, h)) : (x.flags |= 1048576, h);
    }
    function c(x) {
      return t && x.alternate === null && (x.flags |= 134217730), x;
    }
    function r(x, h, N, z) {
      return h === null || h.tag !== 6 ? (h = Xc(N, x.mode, z), h.return = x, h) : (h = n(h, N), h.return = x, h);
    }
    function f(x, h, N, z) {
      var $ = N.type;
      return $ === q ? (x = T(
        x,
        h,
        N.props.children,
        z,
        N.key
      ), Yl(x, N), x) : h !== null && (h.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === rt && ba($) === h.type) ? (h = n(h, N.props), Yl(h, N), h.return = x, h) : (h = Vi(
        N.type,
        N.key,
        N.props,
        null,
        x.mode,
        z
      ), Yl(h, N), h.return = x, h);
    }
    function S(x, h, N, z) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== N.containerInfo || h.stateNode.implementation !== N.implementation ? (h = Qc(N, x.mode, z), h.return = x, h) : (h = n(h, N.children || []), h.return = x, h);
    }
    function T(x, h, N, z, $) {
      return h === null || h.tag !== 7 ? (h = da(
        N,
        x.mode,
        z,
        $
      ), h.return = x, h) : (h = n(h, N), h.return = x, h);
    }
    function C(x, h, N) {
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return h = Xc(
          "" + h,
          x.mode,
          N
        ), h.return = x, h;
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case ft:
            return N = Vi(
              h.type,
              h.key,
              h.props,
              null,
              x.mode,
              N
            ), Yl(N, h), N.return = x, N;
          case X:
            return h = Qc(
              h,
              x.mode,
              N
            ), h.return = x, h;
          case rt:
            return h = ba(h), C(x, h, N);
        }
        if (Mt(h) || ct(h))
          return h = da(
            h,
            x.mode,
            N,
            null
          ), h.return = x, h;
        if (typeof h.then == "function")
          return C(x, tu(h), N);
        if (h.$$typeof === I)
          return C(
            x,
            Wi(x, h),
            N
          );
        eu(x, h);
      }
      return null;
    }
    function y(x, h, N, z) {
      var $ = h !== null ? h.key : null;
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return $ !== null ? null : r(x, h, "" + N, z);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case ft:
            return N.key === $ ? f(x, h, N, z) : null;
          case X:
            return N.key === $ ? S(x, h, N, z) : null;
          case rt:
            return N = ba(N), y(x, h, N, z);
        }
        if (Mt(N) || ct(N))
          return $ !== null ? null : T(x, h, N, z, null);
        if (typeof N.then == "function")
          return y(
            x,
            h,
            tu(N),
            z
          );
        if (N.$$typeof === I)
          return y(
            x,
            h,
            Wi(x, N),
            z
          );
        eu(x, N);
      }
      return null;
    }
    function E(x, h, N, z, $) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return x = x.get(N) || null, r(h, x, "" + z, $);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case ft:
            return x = x.get(
              z.key === null ? N : z.key
            ) || null, f(h, x, z, $);
          case X:
            return x = x.get(
              z.key === null ? N : z.key
            ) || null, S(h, x, z, $);
          case rt:
            return z = ba(z), E(
              x,
              h,
              N,
              z,
              $
            );
        }
        if (Mt(z) || ct(z))
          return x = x.get(N) || null, T(h, x, z, $, null);
        if (typeof z.then == "function")
          return E(
            x,
            h,
            N,
            tu(z),
            $
          );
        if (z.$$typeof === I)
          return E(
            x,
            h,
            N,
            Wi(h, z),
            $
          );
        eu(h, z);
      }
      return null;
    }
    function Z(x, h, N, z) {
      for (var $ = null, At = null, ot = h, ht = h = 0, $t = null; ot !== null && ht < N.length; ht++) {
        ot.index > ht ? ($t = ot, ot = null) : $t = ot.sibling;
        var Ct = y(
          x,
          ot,
          N[ht],
          z
        );
        if (Ct === null) {
          ot === null && (ot = $t);
          break;
        }
        t && ot && Ct.alternate === null && e(x, ot), h = i(Ct, h, ht), At === null ? $ = Ct : At.sibling = Ct, At = Ct, ot = $t;
      }
      if (ht === N.length)
        return l(x, ot), St && pl(x, ht), $;
      if (ot === null) {
        for (; ht < N.length; ht++)
          ot = C(x, N[ht], z), ot !== null && (h = i(
            ot,
            h,
            ht
          ), At === null ? $ = ot : At.sibling = ot, At = ot);
        return St && pl(x, ht), $;
      }
      for (ot = a(ot); ht < N.length; ht++)
        $t = E(
          ot,
          x,
          ht,
          N[ht],
          z
        ), $t !== null && (t && (Ct = $t.alternate, Ct !== null && ot.delete(Ct.key === null ? ht : Ct.key)), h = i(
          $t,
          h,
          ht
        ), At === null ? $ = $t : At.sibling = $t, At = $t);
      return t && ot.forEach(function(na) {
        return e(x, na);
      }), St && pl(x, ht), $;
    }
    function it(x, h, N, z) {
      if (N == null) throw Error(o(151));
      for (var $ = null, At = null, ot = h, ht = h = 0, $t = null, Ct = N.next(); ot !== null && !Ct.done; ht++, Ct = N.next()) {
        ot.index > ht ? ($t = ot, ot = null) : $t = ot.sibling;
        var na = y(x, ot, Ct.value, z);
        if (na === null) {
          ot === null && (ot = $t);
          break;
        }
        t && ot && na.alternate === null && e(x, ot), h = i(na, h, ht), At === null ? $ = na : At.sibling = na, At = na, ot = $t;
      }
      if (Ct.done)
        return l(x, ot), St && pl(x, ht), $;
      if (ot === null) {
        for (; !Ct.done; ht++, Ct = N.next())
          Ct = C(x, Ct.value, z), Ct !== null && (h = i(Ct, h, ht), At === null ? $ = Ct : At.sibling = Ct, At = Ct);
        return St && pl(x, ht), $;
      }
      for (ot = a(ot); !Ct.done; ht++, Ct = N.next())
        Ct = E(ot, x, ht, Ct.value, z), Ct !== null && (t && ($t = Ct.alternate, $t !== null && ot.delete(
          $t.key === null ? ht : $t.key
        )), h = i(Ct, h, ht), At === null ? $ = Ct : At.sibling = Ct, At = Ct);
      return t && ot.forEach(function(hy) {
        return e(x, hy);
      }), St && pl(x, ht), $;
    }
    function bt(x, h, N, z) {
      if (typeof N == "object" && N !== null && N.type === q && N.key === null && N.props.ref === void 0 && (N = N.props.children), typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case ft:
            t: {
              for (var $ = N.key; h !== null; ) {
                if (h.key === $) {
                  if ($ = N.type, $ === q) {
                    if (h.tag === 7) {
                      l(
                        x,
                        h.sibling
                      ), z = n(
                        h,
                        N.props.children
                      ), Yl(z, N), z.return = x, x = z;
                      break t;
                    }
                  } else if (h.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === rt && ba($) === h.type) {
                    l(
                      x,
                      h.sibling
                    ), z = n(h, N.props), Yl(z, N), z.return = x, x = z;
                    break t;
                  }
                  l(x, h);
                  break;
                } else e(x, h);
                h = h.sibling;
              }
              N.type === q ? (z = da(
                N.props.children,
                x.mode,
                z,
                N.key
              ), Yl(z, N), z.return = x, x = z) : (z = Vi(
                N.type,
                N.key,
                N.props,
                null,
                x.mode,
                z
              ), Yl(z, N), z.return = x, x = z);
            }
            return c(x);
          case X:
            t: {
              for ($ = N.key; h !== null; ) {
                if (h.key === $)
                  if (h.tag === 4 && h.stateNode.containerInfo === N.containerInfo && h.stateNode.implementation === N.implementation) {
                    l(
                      x,
                      h.sibling
                    ), z = n(h, N.children || []), z.return = x, x = z;
                    break t;
                  } else {
                    l(x, h);
                    break;
                  }
                else e(x, h);
                h = h.sibling;
              }
              z = Qc(N, x.mode, z), z.return = x, x = z;
            }
            return c(x);
          case rt:
            return N = ba(N), bt(
              x,
              h,
              N,
              z
            );
        }
        if (Mt(N))
          return Z(
            x,
            h,
            N,
            z
          );
        if (ct(N)) {
          if ($ = ct(N), typeof $ != "function") throw Error(o(150));
          return N = $.call(N), it(
            x,
            h,
            N,
            z
          );
        }
        if (typeof N.then == "function")
          return bt(
            x,
            h,
            tu(N),
            z
          );
        if (N.$$typeof === I)
          return bt(
            x,
            h,
            Wi(x, N),
            z
          );
        eu(x, N);
      }
      return typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint" ? (N = "" + N, h !== null && h.tag === 6 ? (l(x, h.sibling), z = n(h, N), z.return = x, x = z) : (l(x, h), z = Xc(N, x.mode, z), z.return = x, x = z), c(x)) : l(x, h);
    }
    return function(x, h, N, z) {
      try {
        Xn = 0;
        var $ = bt(
          x,
          h,
          N,
          z
        );
        return Fa = null, $;
      } catch (ot) {
        if (ot === ka || ot === Ii) throw ot;
        var At = xe(29, ot, null, x.mode);
        return At.lanes = z, At.return = x, At;
      }
    };
  }
  var Sa = Nf(!0), Ef = Nf(!1), ql = !1;
  function Pc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ts(t, e) {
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
    if (a = a.shared, (wt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Qi(t), cf(t, null, l), e;
    }
    return Xi(t, a, e, l), Qi(t);
  }
  function Qn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, ro(t, l);
    }
  }
  function es(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var c = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? n = i = c : i = i.next = c, l = l.next;
        } while (l !== null);
        i === null ? n = i = e : i = i.next = e;
      } else n = i = e;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var ls = !1;
  function Vn() {
    if (ls) {
      var t = Ja;
      if (t !== null) throw t;
    }
  }
  function Zn(t, e, l, a) {
    ls = !1;
    var n = t.updateQueue;
    ql = !1;
    var i = n.firstBaseUpdate, c = n.lastBaseUpdate, r = n.shared.pending;
    if (r !== null) {
      n.shared.pending = null;
      var f = r, S = f.next;
      f.next = null, c === null ? i = S : c.next = S, c = f;
      var T = t.alternate;
      T !== null && (T = T.updateQueue, r = T.lastBaseUpdate, r !== c && (r === null ? T.firstBaseUpdate = S : r.next = S, T.lastBaseUpdate = f));
    }
    if (i !== null) {
      var C = n.baseState;
      c = 0, T = S = f = null, r = i;
      do {
        var y = r.lane & -536870913, E = y !== r.lane;
        if (E ? (Ot & y) === y : (a & y) === y) {
          y !== 0 && y === ya && (ls = !0), T !== null && (T = T.next = {
            lane: 0,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null
          });
          t: {
            var Z = t, it = r;
            y = e;
            var bt = l;
            switch (it.tag) {
              case 1:
                if (Z = it.payload, typeof Z == "function") {
                  C = Z.call(bt, C, y);
                  break t;
                }
                C = Z;
                break t;
              case 3:
                Z.flags = Z.flags & -65537 | 128;
              case 0:
                if (Z = it.payload, y = typeof Z == "function" ? Z.call(bt, C, y) : Z, y == null) break t;
                C = W({}, C, y);
                break t;
              case 2:
                ql = !0;
            }
          }
          y = r.callback, y !== null && (t.flags |= 64, E && (t.flags |= 8192), E = n.callbacks, E === null ? n.callbacks = [y] : E.push(y));
        } else
          E = {
            lane: y,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null
          }, T === null ? (S = T = E, f = C) : T = T.next = E, c |= y;
        if (r = r.next, r === null) {
          if (r = n.shared.pending, r === null)
            break;
          E = r, r = E.next, E.next = null, n.lastBaseUpdate = E, n.shared.pending = null;
        }
      } while (!0);
      T === null && (f = C), n.baseState = f, n.firstBaseUpdate = S, n.lastBaseUpdate = T, i === null && (n.shared.lanes = 0), Fl |= c, t.lanes = c, t.memoizedState = C;
    }
  }
  function Tf(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function Mf(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        Tf(l[t], e);
  }
  var Ql = he(null), lu = he(0);
  function Of(t, e) {
    t = Tl, Bt(lu, t), Bt(Ql, e), Tl = t | e.baseLanes;
  }
  function as() {
    Bt(lu, Tl), Bt(Ql, Ql.current);
  }
  function ns() {
    Tl = lu.current, It(Ql), It(lu);
  }
  var ce = he(null), me = null;
  function Vl(t) {
    var e = t.alternate;
    Bt(se, se.current & 1), Bt(ce, t), me === null && (e === null || Ql.current !== null || e.memoizedState !== null) && (me = t);
  }
  function is(t) {
    Bt(se, se.current), Bt(ce, t), me === null && (me = t);
  }
  function Af(t) {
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
  function au(t) {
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
  var Sl = 0, pt = null, Yt = null, Ft = null, nu = !1, Wa = !1, ja = !1, iu = 0, Jn = 0, $a = null, U0 = 0;
  function Zt() {
    throw Error(o(321));
  }
  function cs(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!ze(t[l], e[l])) return !1;
    return !0;
  }
  function ss(t, e, l, a, n, i) {
    return Sl = i, pt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, at.H = t === null || t.memoizedState === null ? fd : dd, ja = !1, i = l(a, n), ja = !1, Wa && (i = Cf(
      e,
      l,
      a,
      n
    )), zf(t), i;
  }
  function zf(t) {
    at.H = du;
    var e = Yt !== null && Yt.next !== null;
    if (Sl = 0, Ft = Yt = pt = null, nu = !1, Jn = 0, $a = null, e) throw Error(o(300));
    t === null || Wt || (t = t.dependencies, t !== null && Fi(t) && (Wt = !0));
  }
  function Cf(t, e, l, a) {
    pt = t;
    var n = 0;
    do {
      if (Wa && ($a = null), Jn = 0, Wa = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Ft = Yt = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      at.H = Q0, i = e(l, a);
    } while (Wa);
    return i;
  }
  function H0() {
    var t = at.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? kn(e) : e, t = t.useState()[0], (Yt !== null ? Yt.memoizedState : null) !== t && (pt.flags |= 1024), e;
  }
  function rs() {
    var t = iu !== 0;
    return iu = 0, t;
  }
  function os(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function fs(t) {
    if (nu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      nu = !1;
    }
    Sl = 0, Ft = Yt = pt = null, Wa = !1, Jn = iu = 0, $a = null;
  }
  function ge() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ft === null ? pt.memoizedState = Ft = t : Ft = Ft.next = t, Ft;
  }
  function Jt() {
    if (Yt === null) {
      var t = pt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Yt.next;
    var e = Ft === null ? pt.memoizedState : Ft.next;
    if (e !== null)
      Ft = e, Yt = t;
    else {
      if (t === null)
        throw pt.alternate === null ? Error(o(467)) : Error(o(310));
      Yt = t, t = {
        memoizedState: Yt.memoizedState,
        baseState: Yt.baseState,
        baseQueue: Yt.baseQueue,
        queue: Yt.queue,
        next: null
      }, Ft === null ? pt.memoizedState = Ft = t : Ft = Ft.next = t;
    }
    return Ft;
  }
  function uu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function kn(t) {
    var e = Jn;
    return Jn += 1, $a === null && ($a = []), t = xf($a, t, e), e = pt, (Ft === null ? e.memoizedState : Ft.next) === null && (e = e.alternate, at.H = e === null || e.memoizedState === null ? fd : dd), t;
  }
  function cu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return kn(t);
      if (t.$$typeof === w) return;
      if (t.$$typeof === I) return ue(t);
    }
    throw Error(o(438, String(t)));
  }
  function ds(t) {
    var e = null, l = pt.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = pt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = uu(), pt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = Et;
    return e.index++, l;
  }
  function jl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function su(t) {
    var e = Jt();
    return ms(e, Yt, t);
  }
  function ms(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var c = n.next;
        n.next = i.next, i.next = c;
      }
      e.baseQueue = n = i, a.pending = null;
    }
    if (i = t.baseState, n === null) t.memoizedState = i;
    else {
      e = n.next;
      var r = c = null, f = null, S = e, T = !1;
      do {
        var C = S.lane & -536870913;
        if (C !== S.lane ? (Ot & C) === C : (Sl & C) === C) {
          var y = S.revertLane;
          if (y === 0)
            f !== null && (f = f.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: S.action,
              hasEagerState: S.hasEagerState,
              eagerState: S.eagerState,
              next: null
            }), C === ya && (T = !0);
          else if ((Sl & y) === y) {
            S = S.next, y === ya && (T = !0);
            continue;
          } else
            C = {
              lane: 0,
              revertLane: S.revertLane,
              gesture: null,
              action: S.action,
              hasEagerState: S.hasEagerState,
              eagerState: S.eagerState,
              next: null
            }, f === null ? (r = f = C, c = i) : f = f.next = C, pt.lanes |= y, Fl |= y;
          C = S.action, ja && l(i, C), i = S.hasEagerState ? S.eagerState : l(i, C);
        } else
          y = {
            lane: C,
            revertLane: S.revertLane,
            gesture: S.gesture,
            action: S.action,
            hasEagerState: S.hasEagerState,
            eagerState: S.eagerState,
            next: null
          }, f === null ? (r = f = y, c = i) : f = f.next = y, pt.lanes |= C, Fl |= C;
        S = S.next;
      } while (S !== null && S !== e);
      if (f === null ? c = i : f.next = r, !ze(i, t.memoizedState) && (Wt = !0, T && (l = Ja, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = c, t.baseQueue = f, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function hs(t) {
    var e = Jt(), l = e.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, i = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var c = n = n.next;
      do
        i = t(i, c.action), c = c.next;
      while (c !== n);
      ze(i, e.memoizedState) || (Wt = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function _f(t, e, l) {
    var a = pt, n = Jt(), i = St;
    if (i) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = e();
    var c = !ze(
      (Yt || n).memoizedState,
      l
    );
    if (c && (n.memoizedState = l, Wt = !0), n = n.queue, ys(Rf.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || c || Ft !== null && (Ft.memoizedState.tag & 1) !== 0, Ia(
      t ? 9 : 8,
      { destroy: void 0 },
      Df.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, qt === null) throw Error(o(349));
      i || (Sl & 127) !== 0 || wf(a, e, l);
    }
    return l;
  }
  function wf(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = pt.updateQueue, e === null ? (e = uu(), pt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Df(t, e, l, a) {
    e.value = l, e.getSnapshot = a, Uf(e) && Hf(t);
  }
  function Rf(t, e, l) {
    return l(function() {
      Uf(e) && Hf(t);
    });
  }
  function Uf(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !ze(t, l);
    } catch {
      return !0;
    }
  }
  function Hf(t) {
    var e = fa(t, 2);
    e !== null && Ee(e, t, 2);
  }
  function vs(t) {
    var e = ge();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), ja) {
        wl(!0);
        try {
          l();
        } finally {
          wl(!1);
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
  function Bf(t, e, l, a) {
    return t.baseState = l, ms(
      t,
      Yt,
      typeof a == "function" ? a : jl
    );
  }
  function B0(t, e, l, a, n) {
    if (fu(t)) throw Error(o(485));
    if (t = e.action, t !== null) {
      var i = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          i.listeners.push(c);
        }
      };
      at.T !== null ? l(!0) : i.isTransition = !1, a(i), l = e.pending, l === null ? (i.next = e.pending = i, Lf(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function Lf(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var i = at.T, c = {};
      c.types = i !== null ? i.types : null, at.T = c;
      try {
        var r = l(n, a), f = at.S;
        f !== null && f(c, r), Yf(t, e, r);
      } catch (S) {
        gs(t, e, S);
      } finally {
        i !== null && c.types !== null && (i.types = c.types), at.T = i;
      }
    } else
      try {
        i = l(n, a), Yf(t, e, i);
      } catch (S) {
        gs(t, e, S);
      }
  }
  function Yf(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        qf(t, e, a);
      },
      function(a) {
        return gs(t, e, a);
      }
    ) : qf(t, e, l);
  }
  function qf(t, e, l) {
    e.status = "fulfilled", e.value = l, Gf(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Lf(t, l)));
  }
  function gs(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Gf(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Gf(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Xf(t, e) {
    return e;
  }
  function Qf(t, e) {
    if (St) {
      var l = qt.formState;
      if (l !== null) {
        t: {
          var a = pt;
          if (St) {
            if (Gt) {
              e: {
                for (var n = Gt, i = Qe; n.nodeType !== 8; ) {
                  if (!i) {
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
                i = n.data, n = i === "F!" || i === "F" ? n : null;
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
      lastRenderedReducer: Xf,
      lastRenderedState: e
    }, l.queue = a, l = sd.bind(
      null,
      pt,
      a
    ), a.dispatch = l, a = vs(!1), i = js.bind(
      null,
      pt,
      !1,
      a.queue
    ), a = ge(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = B0.bind(
      null,
      pt,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Vf(t) {
    var e = Jt();
    return Zf(e, Yt, t);
  }
  function Zf(t, e, l) {
    if (e = ms(
      t,
      e,
      Xf
    )[0], t = su(jl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = kn(e);
      } catch (c) {
        throw c === ka ? Ii : c;
      }
    else a = e;
    e = Jt();
    var n = e.queue, i = n.dispatch;
    return l !== e.memoizedState && (pt.flags |= 2048, Ia(
      9,
      { destroy: void 0 },
      L0.bind(null, n, l),
      null
    )), [a, i, t];
  }
  function L0(t, e) {
    t.action = e;
  }
  function Kf(t) {
    var e = Jt(), l = Yt;
    if (l !== null)
      return Zf(e, l, t);
    Jt(), e = e.memoizedState, l = Jt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function Ia(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = pt.updateQueue, e === null && (e = uu(), pt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Jf() {
    return Jt().memoizedState;
  }
  function ru(t, e, l, a) {
    var n = ge();
    pt.flags |= t, n.memoizedState = Ia(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function ou(t, e, l, a) {
    var n = Jt();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    Yt !== null && a !== null && cs(a, Yt.memoizedState.deps) ? n.memoizedState = Ia(e, i, l, a) : (pt.flags |= t, n.memoizedState = Ia(
      1 | e,
      i,
      l,
      a
    ));
  }
  function kf(t, e) {
    ru(8390656, 8, t, e);
  }
  function ys(t, e) {
    ou(2048, 8, t, e);
  }
  function Y0(t) {
    pt.flags |= 4;
    var e = pt.updateQueue;
    if (e === null)
      e = uu(), pt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Ff(t) {
    var e = Jt().memoizedState;
    return Y0({ ref: e, nextImpl: t }), function() {
      if ((wt & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Wf(t, e) {
    return ou(4, 2, t, e);
  }
  function $f(t, e) {
    return ou(4, 4, t, e);
  }
  function If(t, e) {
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
  function Pf(t, e, l) {
    l = l != null ? l.concat([t]) : null, ou(4, 4, If.bind(null, e, t), l);
  }
  function ps() {
  }
  function td(t, e) {
    var l = Jt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && cs(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function ed(t, e) {
    var l = Jt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && cs(e, a[1]))
      return a[0];
    if (a = t(), ja) {
      wl(!0);
      try {
        t();
      } finally {
        wl(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function bs(t, e, l) {
    return l === void 0 || (Sl & 1073741824) !== 0 && (Ot & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = fm(), pt.lanes |= t, Fl |= t, l);
  }
  function ld(t, e, l, a) {
    return ze(l, e) ? l : Ql.current !== null ? (t = bs(t, l, a), ze(t, e) || (Wt = !0), t) : (Sl & 106) === 0 || (Sl & 1073741824) !== 0 && (Ot & 261930) === 0 ? (Wt = !0, t.memoizedState = l) : (t = fm(), pt.lanes |= t, Fl |= t, e);
  }
  function ad(t, e, l, a, n) {
    var i = mt.p;
    mt.p = i !== 0 && 8 > i ? i : 8;
    var c = at.T, r = {};
    r.types = c !== null ? c.types : null, at.T = r, js(t, !1, e, l);
    try {
      var f = n(), S = at.S;
      if (S !== null && S(r, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var T = R0(
          f,
          a
        );
        Fn(
          t,
          e,
          T,
          Re(t)
        );
      } else
        Fn(
          t,
          e,
          a,
          Re(t)
        );
    } catch (C) {
      Fn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: C },
        Re()
      );
    } finally {
      mt.p = i, c !== null && r.types !== null && (c.types = r.types), at.T = c;
    }
  }
  function q0() {
  }
  function xs(t, e, l, a) {
    if (t.tag !== 5) throw Error(o(476));
    var n = nd(t).queue;
    ad(
      t,
      n,
      e,
      de,
      l === null ? q0 : function() {
        return id(t), l(a);
      }
    );
  }
  function nd(t) {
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
  function id(t) {
    var e = nd(t);
    e.next === null && (e = t.alternate.memoizedState), Fn(
      t,
      e.next.queue,
      {},
      Re()
    );
  }
  function Ss() {
    return ue(pn);
  }
  function ud() {
    return Jt().memoizedState;
  }
  function cd() {
    return Jt().memoizedState;
  }
  function G0(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Re();
          t = Gl(l);
          var a = Xl(e, t, l);
          a !== null && (Ee(a, e, l), Qn(a, e, l)), e = { cache: Fc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function X0(t, e, l) {
    var a = Re();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fu(t) ? rd(e, l) : (l = qc(t, e, l, a), l !== null && (Ee(l, t, a), od(l, e, a)));
  }
  function sd(t, e, l) {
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
    if (fu(t)) rd(e, n);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var c = e.lastRenderedState, r = i(c, l);
          if (n.hasEagerState = !0, n.eagerState = r, ze(r, c))
            return Xi(t, e, n, 0), qt === null && Gi(), !1;
        } catch {
        }
      if (l = qc(t, e, n, a), l !== null)
        return Ee(l, t, a), od(l, e, a), !0;
    }
    return !1;
  }
  function js(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: dr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fu(t)) {
      if (e) throw Error(o(479));
    } else
      e = qc(
        t,
        l,
        a,
        2
      ), e !== null && Ee(e, t, 2);
  }
  function fu(t) {
    var e = t.alternate;
    return t === pt || e !== null && e === pt;
  }
  function rd(t, e) {
    Wa = nu = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function od(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, ro(t, l);
    }
  }
  var du = {
    readContext: ue,
    use: cu,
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
    readContext: ue,
    use: cu,
    useCallback: function(t, e) {
      return ge().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: ue,
    useEffect: kf,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, ru(
        4194308,
        4,
        If.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return ru(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      ru(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = ge();
      e = e === void 0 ? null : e;
      var a = t();
      if (ja) {
        wl(!0);
        try {
          t();
        } finally {
          wl(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = ge();
      if (l !== void 0) {
        var n = l(e);
        if (ja) {
          wl(!0);
          try {
            l(e);
          } finally {
            wl(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = X0.bind(
        null,
        pt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = ge();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = vs(t);
      var e = t.queue, l = sd.bind(null, pt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: ps,
    useDeferredValue: function(t, e) {
      var l = ge();
      return bs(l, t, e);
    },
    useTransition: function() {
      var t = vs(!1);
      return t = ad.bind(
        null,
        pt,
        t.queue,
        !0,
        !1
      ), ge().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = pt, n = ge();
      if (St) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = e(), qt === null)
          throw Error(o(349));
        (Ot & 127) !== 0 || wf(a, e, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return n.queue = i, kf(Rf.bind(null, a, i, t), [
        t
      ]), a.flags |= 2048, Ia(
        9,
        { destroy: void 0 },
        Df.bind(
          null,
          a,
          i,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = ge(), e = qt.identifierPrefix;
      if (St) {
        var l = ll, a = el;
        l = (a & ~(1 << 32 - Oe(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = iu++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = U0++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Ss,
    useFormState: Qf,
    useActionState: Qf,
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
      return e.queue = l, e = js.bind(
        null,
        pt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: ds,
    useCacheRefresh: function() {
      return ge().memoizedState = G0.bind(
        null,
        pt
      );
    },
    useEffectEvent: function(t) {
      var e = ge(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((wt & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, dd = {
    readContext: ue,
    use: cu,
    useCallback: td,
    useContext: ue,
    useEffect: ys,
    useImperativeHandle: Pf,
    useInsertionEffect: Wf,
    useLayoutEffect: $f,
    useMemo: ed,
    useReducer: su,
    useRef: Jf,
    useState: function() {
      return su(jl);
    },
    useDebugValue: ps,
    useDeferredValue: function(t, e) {
      var l = Jt();
      return ld(
        l,
        Yt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = su(jl)[0], e = Jt().memoizedState;
      return [
        typeof t == "boolean" ? t : kn(t),
        e
      ];
    },
    useSyncExternalStore: _f,
    useId: ud,
    useHostTransitionStatus: Ss,
    useFormState: Vf,
    useActionState: Vf,
    useOptimistic: function(t, e) {
      var l = Jt();
      return Bf(l, Yt, t, e);
    },
    useMemoCache: ds,
    useCacheRefresh: cd,
    useEffectEvent: Ff
  }, Q0 = {
    readContext: ue,
    use: cu,
    useCallback: td,
    useContext: ue,
    useEffect: ys,
    useImperativeHandle: Pf,
    useInsertionEffect: Wf,
    useLayoutEffect: $f,
    useMemo: ed,
    useReducer: hs,
    useRef: Jf,
    useState: function() {
      return hs(jl);
    },
    useDebugValue: ps,
    useDeferredValue: function(t, e) {
      var l = Jt();
      return Yt === null ? bs(l, t, e) : ld(
        l,
        Yt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = hs(jl)[0], e = Jt().memoizedState;
      return [
        typeof t == "boolean" ? t : kn(t),
        e
      ];
    },
    useSyncExternalStore: _f,
    useId: ud,
    useHostTransitionStatus: Ss,
    useFormState: Kf,
    useActionState: Kf,
    useOptimistic: function(t, e) {
      var l = Jt();
      return Yt !== null ? Bf(l, Yt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: ds,
    useCacheRefresh: cd,
    useEffectEvent: Ff
  };
  function Ns(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : W({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Es = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = Re(), n = Gl(a);
      n.payload = e, l != null && (n.callback = l), e = Xl(t, n, a), e !== null && (Ee(e, t, a), Qn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = Re(), n = Gl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Xl(t, n, a), e !== null && (Ee(e, t, a), Qn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Re(), a = Gl(l);
      a.tag = 2, e != null && (a.callback = e), e = Xl(t, a, l), e !== null && (Ee(e, t, l), Qn(e, t, l));
    }
  };
  function md(t, e, l, a, n, i, c) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, i, c) : e.prototype && e.prototype.isPureReactComponent ? !Un(l, a) || !Un(n, i) : !0;
  }
  function hd(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && Es.enqueueReplaceState(e, e.state, null);
  }
  function Na(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = W({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function vd(t) {
    qi(t);
  }
  function gd(t) {
    console.error(t);
  }
  function yd(t) {
    qi(t);
  }
  function mu(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function pd(t, e, l) {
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
      mu(t, e);
    }, l;
  }
  function bd(t) {
    return t = Gl(t), t.tag = 3, t;
  }
  function xd(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      t.payload = function() {
        return n(i);
      }, t.callback = function() {
        pd(e, l, a);
      };
    }
    var c = l.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
      pd(e, l, a), typeof n != "function" && (Wl === null ? Wl = /* @__PURE__ */ new Set([this]) : Wl.add(this));
      var r = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: r !== null ? r : ""
      });
    });
  }
  function V0(t, e, l, a, n) {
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
            return me === null ? Ru() : l.alternate === null && Kt === 0 && (Kt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Pi ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), rr(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Pi ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), rr(t, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return rr(t, a, n), Ru(), !1;
    }
    if (St)
      return e = ce.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Zc && (t = Error(o(422), { cause: a }), Ln(qe(t, l)))) : (a !== Zc && (e = Error(o(423), {
        cause: a
      }), Ln(
        qe(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = qe(a, l), n = Ts(
        t.stateNode,
        a,
        n
      ), es(t, n), Kt !== 4 && (Kt = 2)), !1;
    var i = Error(o(520), { cause: a });
    if (i = qe(i, l), ai === null ? ai = [i] : ai.push(i), Kt !== 4 && (Kt = 2), e === null) return !0;
    a = qe(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = Ts(l.stateNode, a, t), es(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Wl === null || !Wl.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = bd(n), xd(
              n,
              t,
              l,
              a
            ), es(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Ms = Error(o(461)), Wt = !1;
  function te(t, e, l, a) {
    e.child = t === null ? Ef(e, null, l, a) : Sa(
      e,
      t.child,
      l,
      a
    );
  }
  function Sd(t, e, l, a, n) {
    l = l.render;
    var i = e.ref;
    if ("ref" in a) {
      var c = {};
      for (var r in a)
        r !== "ref" && (c[r] = a[r]);
    } else c = a;
    return ga(e), a = ss(
      t,
      e,
      l,
      c,
      i,
      n
    ), r = rs(), t !== null && !Wt ? (os(t, e, n), Nl(t, e, n)) : (St && r && Ki(e), e.flags |= 1, te(t, e, a, n), e.child);
  }
  function jd(t, e, l, a, n) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !Gc(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, Nd(
        t,
        e,
        i,
        a,
        n
      )) : (t = Vi(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !Rs(t, n)) {
      var c = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Un, l(c, a) && t.ref === e.ref)
        return Nl(t, e, n);
    }
    return e.flags |= 1, t = yl(i, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Nd(t, e, l, a, n) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (Un(i, a) && t.ref === e.ref)
        if (Wt = !1, e.pendingProps = a = i, Rs(t, n))
          (t.flags & 131072) !== 0 && (Wt = !0);
        else
          return e.lanes = t.lanes, Nl(t, e, n);
    }
    return Os(
      t,
      e,
      l,
      a,
      n
    );
  }
  function Ed(t, e, l, a) {
    var n = a.children, i = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, t !== null) {
          for (a = e.child = t.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~i;
        } else a = 0, e.child = null;
        return Td(
          t,
          e,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && $i(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? Of(e, i) : as(), Af(e);
      else
        return a = e.lanes = 536870912, Td(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? ($i(e, i.cachePool), Of(e, i), Zl(), e.memoizedState = null) : (t !== null && $i(e, null), as(), Zl());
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
    var i = $c();
    return i = i === null ? null : { parent: kt._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && $i(e, null), as(), Af(e), t !== null && va(t, e, a, !0), e.childLanes = n, null;
  }
  function hu(t, e) {
    return e = vu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Md(t, e, l) {
    return Sa(e, t.child, null, l), t = hu(e, e.pendingProps), t.flags |= 2, Ce(e), e.memoizedState = null, t;
  }
  function Z0(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (St) {
        if (a.mode === "hidden")
          return t = hu(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Wn(null, t);
        if (is(e), (t = Gt) ? (t = Im(
          t,
          Qe
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ul !== null ? { id: el, overflow: ll } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = rf(t), l.return = e, e.child = l, le = e, Gt = null)) : t = null, t === null) throw Bl(e);
        return e.lanes = 536870912, null;
      }
      return hu(e, a);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var c = i.dehydrated;
      if (is(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = Md(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Wt || va(t, e, l, !1), n = (l & t.childLanes) !== 0, Wt || n) {
        if (Ql.current === null) {
          if (a = qt, a !== null && (c = oo(a, l), c !== 0 && c !== i.retryLane))
            throw i.retryLane = c, fa(t, c), Ee(a, t, c), Ms;
          Ru();
        }
        e = Md(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, Gt = Ze(c.nextSibling), le = e, St = !0, Hl = null, Qe = !1, t !== null && df(e, t), e = hu(e, a), e.flags |= 134221824;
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
        throw Error(o(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Os(t, e, l, a, n) {
    return ga(e), l = ss(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = rs(), t !== null && !Wt ? (os(t, e, n), Nl(t, e, n)) : (St && a && Ki(e), e.flags |= 1, te(t, e, l, n), e.child);
  }
  function Od(t, e, l, a, n, i) {
    return ga(e), e.updateQueue = null, l = Cf(
      e,
      a,
      l,
      n
    ), zf(t), a = rs(), t !== null && !Wt ? (os(t, e, i), Nl(t, e, i)) : (St && a && Ki(e), e.flags |= 1, te(t, e, l, i), e.child);
  }
  function Ad(t, e, l, a, n) {
    if (ga(e), e.stateNode === null) {
      var i = Qa, c = l.contextType;
      typeof c == "object" && c !== null && (i = ue(c)), i = new l(a, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Es, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = a, i.state = e.memoizedState, i.refs = {}, Pc(e), c = l.contextType, i.context = typeof c == "object" && c !== null ? ue(c) : Qa, i.state = e.memoizedState, c = l.getDerivedStateFromProps, typeof c == "function" && (Ns(
        e,
        l,
        c,
        a
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (c = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), c !== i.state && Es.enqueueReplaceState(i, i.state, null), Zn(e, a, i, n), Vn(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      i = e.stateNode;
      var r = e.memoizedProps, f = Na(l, r);
      i.props = f;
      var S = i.context, T = l.contextType;
      c = Qa, typeof T == "object" && T !== null && (c = ue(T));
      var C = l.getDerivedStateFromProps;
      T = typeof C == "function" || typeof i.getSnapshotBeforeUpdate == "function", r = e.pendingProps !== r, T || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (r || S !== c) && hd(
        e,
        i,
        a,
        c
      ), ql = !1;
      var y = e.memoizedState;
      i.state = y, Zn(e, a, i, n), Vn(), S = e.memoizedState, r || y !== S || ql ? (typeof C == "function" && (Ns(
        e,
        l,
        C,
        a
      ), S = e.memoizedState), (f = ql || md(
        e,
        l,
        f,
        a,
        y,
        S,
        c
      )) ? (T || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = S), i.props = a, i.state = S, i.context = c, a = f) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      i = e.stateNode, ts(t, e), c = e.memoizedProps, T = Na(l, c), i.props = T, C = e.pendingProps, y = i.context, S = l.contextType, f = Qa, typeof S == "object" && S !== null && (f = ue(S)), r = l.getDerivedStateFromProps, (S = typeof r == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (c !== C || y !== f) && hd(
        e,
        i,
        a,
        f
      ), ql = !1, y = e.memoizedState, i.state = y, Zn(e, a, i, n), Vn();
      var E = e.memoizedState;
      c !== C || y !== E || ql || t !== null && t.dependencies !== null && Fi(t.dependencies) ? (typeof r == "function" && (Ns(
        e,
        l,
        r,
        a
      ), E = e.memoizedState), (T = ql || md(
        e,
        l,
        T,
        a,
        y,
        E,
        f
      ) || t !== null && t.dependencies !== null && Fi(t.dependencies)) ? (S || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, E, f), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        E,
        f
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || c === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = E), i.props = a, i.state = E, i.context = f, a = T) : (typeof i.componentDidUpdate != "function" || c === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return i = a, Pa(t, e), a = (e.flags & 128) !== 0, i || a ? (i = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && a ? (e.child = Sa(
      e,
      t.child,
      null,
      n
    ), e.child = Sa(
      e,
      null,
      l,
      n
    )) : te(t, e, l, n), e.memoizedState = i.state, t = e.child) : t = Nl(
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
    return { baseLanes: t, cachePool: pf() };
  }
  function Cs(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= De), t;
  }
  function Cd(t, e, l) {
    var a = e.pendingProps, n = !1, i = (e.flags & 128) !== 0, c;
    if ((c = i) || (c = t !== null && t.memoizedState === null ? !1 : (se.current & 2) !== 0), c && (n = !0, e.flags &= -129), c = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (St) {
        if (n ? Vl(e) : Zl(), (t = Gt) ? (t = Im(
          t,
          Qe
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ul !== null ? { id: el, overflow: ll } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = rf(t), l.return = e, e.child = l, le = e, Gt = null)) : t = null, t === null) throw Bl(e);
        return zr(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? (Zl(), n = e.mode, i = vu(
        { mode: "hidden", children: i },
        n
      ), a = da(
        a,
        n,
        l,
        null
      ), i.return = e, a.return = e, i.sibling = a, e.child = i, a = e.child, a.memoizedState = zs(l), a.childLanes = Cs(
        t,
        c,
        l
      ), e.memoizedState = As, Wn(null, a)) : (Vl(e), _s(e, i));
    }
    var r = t.memoizedState;
    if (r !== null) {
      var f = r.dehydrated;
      if (f !== null)
        return K0(
          t,
          e,
          i,
          c,
          a,
          f,
          r,
          l
        );
    }
    return n ? (Zl(), n = a.fallback, i = e.mode, r = t.child, f = r.sibling, a = yl(r, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = r.subtreeFlags & 1206910976, f !== null ? n = yl(f, n) : (n = da(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Wn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = zs(l) : (i = n.cachePool, i !== null ? (r = kt._currentValue, i = i.parent !== r ? { parent: r, pool: r } : i) : i = pf(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = Cs(
      t,
      c,
      l
    ), e.memoizedState = As, Wn(t.child, a)) : (Vl(e), l = t.child, t = l.sibling, l = yl(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (c = e.deletions, c === null ? (e.deletions = [t], e.flags |= 16) : c.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function _s(t, e) {
    return e = vu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function vu(t, e) {
    return t = xe(22, t, null, e), t.lanes = 0, t;
  }
  function gu(t, e, l) {
    return Sa(e, t.child, null, l), t = _s(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function K0(t, e, l, a, n, i, c, r) {
    if (l)
      return e.flags & 256 ? (Vl(e), e.flags &= -257, gu(
        t,
        e,
        r
      )) : e.memoizedState !== null ? (Zl(), e.child = t.child, e.flags |= 128, null) : (Zl(), i = n.fallback, c = e.mode, n = vu(
        { mode: "visible", children: n.children },
        c
      ), i = da(
        i,
        c,
        r,
        null
      ), i.flags |= 2, n.return = e, i.return = e, n.sibling = i, e.child = n, Sa(e, t.child, null, r), n = e.child, n.memoizedState = zs(r), n.childLanes = Cs(
        t,
        a,
        r
      ), e.memoizedState = As, Wn(null, n));
    if (Vl(e), zr(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var f = a.dgst;
      return a = f, a !== "" && (n = Error(o(419)), n.stack = "", n.digest = a, Ln({ value: n, source: null, stack: null })), gu(
        t,
        e,
        r
      );
    }
    if (Wt || va(t, e, r, !1), a = (r & t.childLanes) !== 0, Wt || a) {
      if (Ql.current !== null)
        return gu(
          t,
          e,
          r
        );
      if (a = qt, a !== null && (n = oo(
        a,
        r
      ), n !== 0 && n !== c.retryLane))
        throw c.retryLane = n, fa(t, n), Ee(a, t, n), Ms;
      return Ar(i) || Ru(), gu(
        t,
        e,
        r
      );
    }
    return Ar(i) ? (e.flags |= 192, e.child = t.child, null) : (t = c.treeContext, Gt = Ze(i.nextSibling), le = e, St = !0, Hl = null, Qe = !1, t !== null && df(e, t), e = _s(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function _d(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), ki(t.return, e, l);
  }
  function wd(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && au(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function yu(t, e, l, a, n, i) {
    var c = t.memoizedState;
    c === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: i
    } : (c.isBackwards = e, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = l, c.tailMode = n, c.treeForkCount = i);
  }
  function ws(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Ds(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var c = se.current;
    if (e.flags & 128)
      return Kn(e, c), null;
    var r = (c & 2) !== 0;
    if (r ? (c = c & 1 | 2, e.flags |= 128) : c &= 1, Kn(e, c), n === "backwards" && t !== null ? (ws(t), te(t, e, a, l), ws(t)) : te(t, e, a, l), a = St ? Bn : 0, !r && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && _d(t, l, e);
        else if (t.tag === 19)
          _d(t, l, e);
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
        l = wd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, ws(e)), yu(
          e,
          !0,
          n,
          null,
          i,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && au(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        yu(
          e,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        yu(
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
        l = wd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), yu(
          e,
          !1,
          n,
          l,
          i,
          a
        );
    }
    return e.child;
  }
  function Dd(t, e, l) {
    var a = e.pendingProps;
    return Ll(e, e.type, a.value), te(t, e, a.children, l), e.child;
  }
  function Nl(t, e, l) {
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
      throw Error(o(153));
    if (e.child !== null) {
      for (t = e.child, l = yl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = yl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Rs(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Fi(t)));
  }
  function J0(t, e, l) {
    switch (e.tag) {
      case 3:
        Be(e, e.stateNode.containerInfo), Ll(e, kt, t.memoizedState.cache), ma();
        break;
      case 27:
      case 5:
        Cl(e);
        break;
      case 4:
        Be(e, e.stateNode.containerInfo);
        break;
      case 10:
        Ll(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, is(e), null;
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
          return a || (l & n) !== 0 ? Cd(t, e, l) : (Vl(e), t = Nl(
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
        Ll(e, kt, t.memoizedState.cache);
    }
    return Nl(t, e, l);
  }
  function Rd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Wt = !0;
      else {
        if (!Rs(t, l) && (e.flags & 128) === 0)
          return Wt = !1, J0(
            t,
            e,
            l
          );
        Wt = (t.flags & 131072) !== 0;
      }
    else
      Wt = !1, St && (e.flags & 1048576) !== 0 && ff(e, Bn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = ba(e.elementType), e.type = t, typeof t == "function")
            Gc(t) ? (a = Na(t, a), e.tag = 1, e = Ad(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = Os(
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
                e.tag = 11, e = Sd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === st) {
                e.tag = 14, e = jd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === I) {
                e.tag = 10, e.type = t, e = Dd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = zt(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return Os(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = Na(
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
          ), t === null) throw Error(o(387));
          a = e.pendingProps;
          var i = e.memoizedState;
          n = i.element, ts(t, e), Zn(e, a, null, l);
          var c = e.memoizedState;
          if (a = c.cache, Ll(e, kt, a), a !== i.cache && kc(
            e,
            [kt],
            l,
            !0
          ), Vn(), a = c.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = zd(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = qe(
                Error(o(424)),
                e
              ), Ln(n), e = zd(
                t,
                e,
                a,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Gt = Ze(t.firstChild), le = e, St = !0, Hl = null, Qe = !0, l = Ef(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (ma(), a === n) {
              e = Nl(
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
        return Pa(t, e), t === null ? (l = ih(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : St || (e.stateNode = Lm(
          e.type,
          e.pendingProps,
          vt.current,
          e
        )) : e.memoizedState = ih(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Cl(e), t === null && St && (a = e.stateNode = eh(
          e.type,
          e.pendingProps,
          vt.current
        ), le = e, Qe = !0, n = Gt, Pl(e.type) ? (Cr = n, Gt = Ze(a.firstChild)) : Gt = n), te(
          t,
          e,
          e.pendingProps.children,
          l
        ), Pa(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && St && ((n = a = Gt) && (a = Gg(
          a,
          e.type,
          e.pendingProps,
          Qe
        ), a !== null ? (e.stateNode = a, le = e, Gt = Ze(a.firstChild), Qe = !1, n = !0) : n = !1), n || Bl(e)), Cl(e), n = e.type, i = e.pendingProps, c = t !== null ? t.memoizedProps : null, a = i.children, Sr(n, i) ? a = null : c !== null && Sr(n, c) && (e.flags |= 32), e.memoizedState !== null && (n = ss(
          t,
          e,
          H0,
          null,
          null,
          l
        ), pn._currentValue = n), Pa(t, e), te(t, e, a, l), e.child;
      case 6:
        return t === null && St && ((t = l = Gt) && (l = Xg(
          l,
          e.pendingProps,
          Qe
        ), l !== null ? (e.stateNode = l, le = e, Gt = null, t = !0) : t = !1), t || Bl(e)), null;
      case 13:
        return Cd(t, e, l);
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
        return Sd(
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
        return n = e.type._context, a = e.pendingProps.children, ga(e), n = ue(n), a = a(n), e.flags |= 1, te(t, e, a, l), e.child;
      case 14:
        return jd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return Nd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Ds(t, e, l);
      case 31:
        return Z0(t, e, l);
      case 22:
        return Ed(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return ga(e), a = ue(kt), t === null ? (n = $c(), n === null && (n = qt, i = Fc(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), e.memoizedState = { parent: a, cache: n }, Pc(e), Ll(e, kt, n)) : ((t.lanes & l) !== 0 && (ts(t, e), Zn(e, null, null, l), Vn()), n = t.memoizedState, i = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Ll(e, kt, a)) : (a = i.cache, Ll(e, kt, a), a !== n.cache && kc(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : St && Ki(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Pa(t, e), te(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function El(t) {
    t.flags |= 4;
  }
  function Us(t, e, l, a, n) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? rh(e, a) : rh(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (vm()) t.flags |= 8192;
        else
          throw xa = Pi, Ic;
    } else t.flags &= -16777217;
  }
  function Ud(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !oh(e))
      if (vm()) t.flags |= 8192;
      else
        throw xa = Pi, Ic;
  }
  function pu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? co() : 536870912, t.lanes |= e, nn |= e);
  }
  function $n(t, e) {
    if (!St)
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
  function k0(t, e, l) {
    var a = e.pendingProps;
    switch (Vc(e), e.tag) {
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
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), xl(kt), Pt(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Ka(e) ? El(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Kc())), Xt(e), null;
      case 26:
        var n = e.type, i = e.memoizedState;
        return t === null ? (El(e), i !== null ? (Xt(e), Ud(e, i)) : (Xt(e), Us(
          e,
          n,
          null,
          a,
          l
        ))) : i ? i !== t.memoizedState ? (El(e), Xt(e), Ud(e, i)) : (Xt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && El(e), Xt(e), Us(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (Ni(e), l = vt.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && El(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Xt(e), e.subtreeFlags &= -33554433, null;
          }
          t = He.current, Ka(e) ? mf(e) : (t = eh(n, a, l), e.stateNode = t, El(e));
        }
        return Xt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Ni(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && El(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Xt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = He.current, Ka(e))
            mf(e);
          else {
            var c = si(
              vt.current
            );
            switch (i) {
              case 1:
                i = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                i = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    i = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    i = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    i = c.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? i.multiple = !0 : a.size && (i.size = a.size);
                    break;
                  default:
                    i = typeof a.is == "string" ? c.createElement(n, { is: a.is }) : c.createElement(n);
                }
            }
            i[ie] = e, i[be] = a;
            t: for (c = e.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                i.appendChild(c.stateNode);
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
            e.stateNode = i;
            t: switch (oe(i, n, a), n) {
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
            a && El(e);
          }
        }
        return Xt(e), e.subtreeFlags &= -33554433, Us(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && El(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = vt.current, Ka(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = le, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[ie] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Rm(t.nodeValue, l)), t || Bl(e, !0);
          } else
            t = si(t).createTextNode(
              a
            ), t[ie] = e, e.stateNode = t;
        }
        return Xt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Ka(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[ie] = e;
            } else
              ma(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Xt(e), t = !1;
          } else
            l = Kc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Ce(e), e) : (Ce(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Xt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Ka(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(o(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[ie] = e;
            } else
              ma(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Xt(e), n = !1;
          } else
            n = Kc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (Ce(e), e) : (Ce(e), null);
        }
        return Ce(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), pu(e, e.updateQueue), Xt(e), null);
      case 4:
        return Pt(), t === null && gr(e.stateNode.containerInfo), e.flags |= 67108864, Xt(e), null;
      case 10:
        return xl(e.type), Xt(e), null;
      case 19:
        if (us(e), a = e.memoizedState, a === null) return Xt(e), null;
        if (n = (e.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) $n(a, !1);
          else {
            if (Kt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = au(t), i !== null) {
                  for (e.flags |= 128, $n(a, !1), t = i.updateQueue, e.updateQueue = t, pu(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    sf(l, t), l = l.sibling;
                  return Kn(
                    e,
                    se.current & 1 | 2
                  ), St && pl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Te() > Cu && (e.flags |= 128, n = !0, $n(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = au(i), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, pu(e, t), $n(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !St)
                return Xt(e), null;
            } else
              2 * Te() - a.renderingStartTime > Cu && l !== 536870912 && (e.flags |= 128, n = !0, $n(a, !1), e.lanes = 4194304);
          a.isBackwards ? (i.sibling = e.child, e.child = i) : (t = a.last, t !== null ? t.sibling = i : e.child = i, a.last = i);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Te(), t.sibling = null, i = se.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || St ? Kn(e, i) : (l = i, Bt(ce, e), Bt(se, l), me === null && (me = e)), St && pl(e, a.treeForkCount), t;
        }
        return Xt(e), null;
      case 22:
      case 23:
        return Ce(e), ns(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Xt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Xt(e), l = e.updateQueue, l !== null && pu(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && It(pa), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), xl(kt), Xt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Xt(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function F0(t, e) {
    switch (Vc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return xl(kt), Pt(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Ni(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Ce(e), e.alternate === null)
            throw Error(o(340));
          ma();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Ce(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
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
        return Ce(e), ns(), t !== null && It(pa), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return xl(kt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Hd(t, e) {
    switch (Vc(e), e.tag) {
      case 3:
        xl(kt), Pt();
        break;
      case 26:
      case 27:
      case 5:
        Ni(e);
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
        Ce(e), ns(), t !== null && It(pa);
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
            var i = l.create, c = l.inst;
            a = i(), c.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (r) {
      Ut(e, e.return, r);
    }
  }
  function Kl(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & t) === t) {
            var c = a.inst, r = c.destroy;
            if (r !== void 0) {
              c.destroy = void 0, n = e;
              var f = l, S = r;
              try {
                S();
              } catch (T) {
                Ut(
                  n,
                  f,
                  T
                );
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (T) {
      Ut(e, e.return, T);
    }
  }
  function Bd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Mf(e, l);
      } catch (a) {
        Ut(t, t.return, a);
      }
    }
  }
  function Ld(t, e, l) {
    l.props = Na(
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
            var n = t.stateNode, i = vl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = Zm(i)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var c = new Ue(t);
              p(
                t.child,
                !1,
                Yg,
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
    } catch (r) {
      Ut(t, e, r);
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
  function bu(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        $m(
          t.stateNode,
          e[l]
        );
  }
  function Yd(t) {
    for (var e = t.return; e !== null && (Bs(e) && $m(t.stateNode, e.stateNode), !Hs(e)); )
      e = e.return;
  }
  function Pn(t) {
    for (var e = t.return; e !== null && (Bs(e) && qg(t.stateNode, e.stateNode), !Hs(e)); )
      e = e.return;
  }
  function Hs(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Bs(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Ls(t) {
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
      Sg(a, t.type, l, e), a[be] = e;
    } catch (n) {
      Ut(t, t.return, n);
    }
  }
  function qd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Pl(t.type) || t.tag === 4;
  }
  function qs(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || qd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Pl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Gs(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = tl)), bu(t, a), _t = !0;
    else if (n !== 4 && (n === 27 && (bu(t, a), a = null, Pl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (Gs(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        Gs(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function xu(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), bu(t, a), _t = !0;
    else if (n !== 4 && (n === 27 && (bu(t, a), a = null, Pl(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (xu(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        xu(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function Gd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      oe(e, a, l), e[ie] = t, e[be] = l;
    } catch (i) {
      Ut(t, t.return, i);
    }
  }
  var Su = !1, _e = null;
  function Xd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Su = !0);
  }
  var nl = null;
  function Qd() {
    var t = nl;
    return nl = null, t;
  }
  var Se = 0;
  function tn(t, e, l, a, n) {
    return Se = 0, Vd(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function Vd(t, e, l, a, n) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (a !== null) {
          var r = Er(c);
          a.push(r), r.view && (i = !0);
        } else
          i || Er(c).view && (i = !0);
        Su = !0, Qm(
          c,
          Se === 0 ? e : e + "_" + Se,
          l
        ), Se++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Vd(
        t.child,
        e,
        l,
        a,
        n
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function il(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Vm(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || il(
        t.child,
        e
      )), t = t.sibling;
  }
  function ju(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (ju(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(o(544));
          var l = e.name;
          e = gl(e.default, e.share), e !== "none" && (tn(
            t,
            l,
            e,
            null,
            !1
          ) || il(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Xs(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = vl(a, l), i = gl(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? tn(t, n, i, null, !1) ? (ju(t), l.paired || e || rn(t, a.onEnter)) : il(t.child, !1) : ju(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Xs(t, e), t = t.sibling;
    else ju(t);
  }
  function Qs(t) {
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
                  var i = gl(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (tn(
                    t,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, n.paired = i, i.paired = n, rn(t, l.onShare)) : il(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Qs(t);
          }
          t = t.sibling;
        }
    }
  }
  function Vs(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = vl(e, t.stateNode), a = _e !== null ? _e.get(l) : void 0, n = gl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (tn(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, _e.delete(l), rn(t, e.onShare)) : rn(t, e.onExit) : il(t.child, !1)), _e !== null && Qs(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Vs(t), t = t.sibling;
    else
      _e !== null && Qs(t);
  }
  function Zd(t) {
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
        (t.subtreeFlags & 33554432) !== 0 && Zd(t);
      t = t.sibling;
    }
  }
  function Zs(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, il(t.child, !1));
          }
          Zs(t);
        }
        t = t.sibling;
      }
  }
  function Nu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, il(t.child, !1), Zs(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Nu(t), t = t.sibling;
    else Zs(t);
  }
  function Kd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? il(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Kd(t), t = t.sibling;
  }
  function Ks(t, e, l, a, n, i, c) {
    for (var r = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (i !== null && Se < i.length) {
          var S = i[Se], T = Er(f);
          (S.view || T.view) && (r = !0);
          var C;
          if (C = (t.flags & 4) === 0)
            if (T.clip) C = !0;
            else {
              C = S.rect;
              var y = T.rect;
              C = C.y !== y.y || C.x !== y.x || C.height !== y.height || C.width !== y.width;
            }
          C && (t.flags |= 4), T.abs ? T = !S.abs : (S = S.rect, T = T.rect, T = S.height !== T.height || S.width !== T.width), T && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Qm(
          f,
          Se === 0 ? l : l + "_" + Se,
          n
        ), r && (t.flags & 4) !== 0 || (nl === null && (nl = []), nl.push(
          f,
          Se === 0 ? a : a + "_" + Se,
          e.memoizedProps
        )), Se++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c ? t.flags |= e.flags & 32 : Ks(
        t,
        e.child,
        l,
        a,
        n,
        i,
        c
      ) && (r = !0));
      e = e.sibling;
    }
    return r;
  }
  function Jd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = vl(l, a), i = gl(l.default, l.update), c;
        c = t.memoizedState, t.memoizedState = null, a = t;
        var r = t.child;
        Se = 0, n = Ks(
          a,
          r,
          n,
          n,
          i,
          c,
          !1
        ), (t.flags & 4) !== 0 && n && rn(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Jd(t);
      t = t.sibling;
    }
  }
  var ae = !1, Dt = !1, ul = !1, Js = !1, kd = typeof WeakSet == "function" ? WeakSet : Set, ne = null, cl = !1, ti = !1, Eu = !1, ks = !1;
  function W0(t, e, l) {
    if (t = t.containerInfo, br = bn, t = $o(t), Rc(t)) {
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
            var i = n.anchorOffset, c = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break t;
            }
            var r = 0, f = -1, S = -1, T = 0, C = 0, y = t, E = null;
            e: for (; ; ) {
              for (var Z; y !== a || i !== 0 && y.nodeType !== 3 || (f = r + i), y !== c || n !== 0 && y.nodeType !== 3 || (S = r + n), y.nodeType === 3 && (r += y.nodeValue.length), (Z = y.firstChild) !== null; )
                E = y, y = Z;
              for (; ; ) {
                if (y === t) break e;
                if (E === a && ++T === i && (f = r), E === c && ++C === n && (S = r), (Z = y.nextSibling) !== null) break;
                y = E, E = y.parentNode;
              }
              y = Z;
            }
            a = f === -1 || S === -1 ? null : { start: f, end: S };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (xr = { focusedElem: t, selectionRange: a }, bn = !1, l = (l & 335544064) === l, ne = e, e = l ? 9270 : 1024; ne !== null; ) {
      if (t = ne, l && (a = t.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && Vs(a[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Xd(t), Tu(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Vs(a), Tu(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Xd(t), Tu(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, ne = a) : (l && Zd(t), Tu(l));
      }
    }
    _e = null;
  }
  function Tu(t) {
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
            var i = e.stateNode;
            try {
              var c = Na(
                e.type,
                n
              );
              l = i.getSnapshotBeforeUpdate(
                c,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (r) {
              Ut(e, e.return, r);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              Or(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Or(a);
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
          if ((n & 1024) !== 0) throw Error(o(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, ne = a;
        break;
      }
      ne = e.return;
    }
  }
  function Fd(t, e, l) {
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
            var n = Na(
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
        a & 64 && Bd(l), a & 512 && al(l, l.return);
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
            Mf(t, e);
          } catch (c) {
            Ut(l, l.return, c);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Gd(l);
      case 26:
      case 5:
        sl(t, l), e === null && a & 4 && Ls(l), a & 512 && al(l, l.return);
        break;
      case 12:
        sl(t, l);
        break;
      case 31:
        sl(t, l), a & 4 && Pd(t, l);
        break;
      case 13:
        sl(t, l), a & 4 && tm(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = sg.bind(
          null,
          l
        ), Qg(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || ae, !a) {
          var i = e !== null && e.memoizedState !== null || Dt;
          e = ae, n = Dt, ae = a, (Dt = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), $e(
            t,
            l,
            a
          )) : sl(t, l), ae = e, Dt = n;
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
  function Fs(t, e) {
    for (t = t.child; t !== null; )
      Wd(t, e), t = t.sibling;
  }
  function Wd(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = t.stateNode, i = t.memoizedProps.style, c = i != null && i.hasOwnProperty("display") ? i.display : null;
            n.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (f) {
          Ut(t, t.return, f);
        }
        Ws(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, _t = !0;
        } catch (f) {
          Ut(t, t.return, f);
        }
        break;
      case 18:
        try {
          var r = t.stateNode;
          e ? Xm(r, !0) : Xm(t.stateNode, !1);
        } catch (f) {
          Ut(t, t.return, f);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Fs(t, e);
        break;
      default:
        Fs(t, e);
    }
  }
  function Ws(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Wd(l, a);
              break t;
            case 22:
              l.memoizedState === null && Ws(l, a);
              break t;
            default:
              Ws(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function $d(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, $d(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Ci(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Qt = null, je = !1;
  function Fe(t, e, l) {
    for (l = l.child; l !== null; )
      Id(t, e, l), l = l.sibling;
  }
  function Id(t, e, l) {
    if (Me && typeof Me.onCommitFiberUnmount == "function")
      try {
        Me.onCommitFiberUnmount(Nn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Dt || re(l, e), Fe(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Dt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Dt || re(l, e), Pn(l);
        var a = Qt, n = je;
        Pl(l.type) && (Qt = l.stateNode, je = !1), Fe(
          t,
          e,
          l
        ), lh(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Qt = a, je = n;
        break;
      case 5:
        Dt || re(l, e), Pn(l);
      case 6:
        if (l.tag === 6 && Pn(l), a = Qt, n = je, Qt = null, Fe(
          t,
          e,
          l
        ), Qt = a, je = n, Qt !== null)
          if (je)
            try {
              (Qt.nodeType === 9 ? Qt.body : Qt.nodeName === "HTML" ? Qt.ownerDocument.body : Qt).removeChild(l.stateNode), _t = !0;
            } catch (i) {
              Ut(
                l,
                e,
                i
              );
            }
          else
            try {
              Qt.removeChild(l.stateNode), _t = !0;
            } catch (i) {
              Ut(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        Qt !== null && (je ? (t = Qt, Gm(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), xn(t)) : Gm(Qt, l.stateNode));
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
        Kl(2, l, e), Dt || Kl(4, l, e), Fe(
          t,
          e,
          l
        );
        break;
      case 1:
        Dt || (re(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Ld(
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
        Dt = (a = Dt) || l.memoizedState !== null, Fe(
          t,
          e,
          l
        ), Dt = a;
        break;
      case 30:
        re(l, e), Fe(
          t,
          e,
          l
        );
        break;
      case 7:
        Dt || re(l, e), Fe(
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
  function Pd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        xn(t);
      } catch (l) {
        Ut(e, e.return, l);
      }
    }
  }
  function tm(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        xn(t);
      } catch (l) {
        Ut(e, e.return, l);
      }
  }
  function $0(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new kd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new kd()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function Mu(t, e) {
    var l = $0(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = rg.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function ye(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], c = t, r = e, f = r;
        t: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if (Pl(f.type)) {
                Qt = f.stateNode, je = !1;
                break t;
              }
              break;
            case 5:
              Qt = f.stateNode, je = !1;
              break t;
            case 3:
            case 4:
              Qt = f.stateNode.containerInfo, je = !0;
              break t;
          }
          f = f.return;
        }
        if (Qt === null) throw Error(o(160));
        Id(c, r, i), Qt = null, je = !1, c = i.alternate, c !== null && (c.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        em(e, t, l), e = e.sibling;
  }
  var We = null;
  function em(t, e, l) {
    var a = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var i = 0; i < a.length; i++) {
            var c = a[i];
            c.ref.impl = c.nextImpl;
          }
        ye(e, t, l), pe(t), n & 4 && (Kl(3, t, t.return), In(3, t), Kl(5, t, t.return));
        break;
      case 1:
        ye(e, t, l), pe(t), n & 512 && (Dt || a === null || re(a, a.return)), n & 64 && ae && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = We, ye(e, t, l), pe(t), n & 512 && (Dt || a === null || re(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (ae)
                  t.stateNode = Lm(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, n = i.ownerDocument || i;
                    e: switch (e) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[Mn] || a[ie] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), oe(a, e, l), a[ie] = t, ee(a), e = a;
                        break t;
                      case "link":
                        if (i = sh(
                          "link",
                          "href",
                          n
                        ).get(e + (l.href || ""))) {
                          for (c = 0; c < i.length; c++)
                            if (a = i[c], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(c, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), oe(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = sh(
                          "meta",
                          "content",
                          n
                        ).get(e + (l.content || ""))) {
                          for (c = 0; c < i.length; c++)
                            if (a = i[c], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(c, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), oe(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    a[ie] = t, ee(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                ae || Rr(i, t.type, t.stateNode);
            else
              t.stateNode = ch(
                i,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || Dt || e.parentNode.removeChild(e)) : n.count--, l === null ? ae || Rr(i, t.type, t.stateNode) : ch(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && Ys(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ye(e, t, l), pe(t), n & 512 && (Dt || a === null || re(a, a.return)), a !== null && n & 4 && Ys(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = ul, ul = !1, ye(e, t, l), ul = i, pe(t), n & 512 && (Dt || a === null || re(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ha(e, ""), _t = !0;
          } catch (T) {
            Ut(t, t.return, T);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Ys(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Js = !0);
        break;
      case 6:
        if (ye(e, t, l), pe(t), n & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, _t = !0;
          } catch (T) {
            Ut(t, t.return, T);
          }
        }
        break;
      case 3:
        if (_t = !1, Gu = null, i = We, We = ri(e.containerInfo), ye(e, t, l), We = i, pe(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            xn(e.containerInfo);
          } catch (T) {
            Ut(t, t.return, T);
          }
        Js && (Js = !1, lm(t)), _t = !1;
        break;
      case 4:
        n = ul, ul = ae, a = So(), i = We, We = ri(
          t.stateNode.containerInfo
        ), ye(e, t, l), pe(t), We = i, _t && ti && (Eu = !0), _t = a, ul = n;
        break;
      case 12:
        ye(e, t, l), pe(t);
        break;
      case 31:
        ye(e, t, l), pe(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Mu(t, e)));
        break;
      case 13:
        ye(e, t, l), pe(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (zu = Te()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Mu(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var r = ae, f = Dt, S = ul;
        ae = r || i, ul = S || i, Dt = f || c, ye(e, t, l), Dt = f, ul = S, ae = r, pe(t), n & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || a === null || c || ae || Dt || (e = c || Dt, l = ae, a = Dt, ae = i || ae, Dt = e, Jl(t, 2), ae = l, Dt = a), !i && ul || Fs(t, i)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Mu(t, l))));
        break;
      case 19:
        ye(e, t, l), pe(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Mu(t, e)));
        break;
      case 30:
        n & 512 && (Dt || a === null || re(a, a.return)), n = So(), i = ti, c = (l & 335544064) === l, r = t.memoizedProps, ti = c && gl(
          r.default,
          r.update
        ) !== "none", ye(e, t, l), pe(t), c && a !== null && _t && (t.flags |= 4), ti = i, _t = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Dt || a === null || re(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        ye(e, t, l), pe(t);
    }
  }
  function pe(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (qd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (Bs(n)) {
            var i = n.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if (Hs(n)) break;
          n = n.return;
        }
        var c = a;
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var r = l.stateNode, f = qs(t);
            xu(
              t,
              f,
              r,
              c
            );
            break;
          case 5:
            var S = l.stateNode;
            l.flags & 32 && (Ha(S, ""), l.flags &= -33);
            var T = qs(t);
            xu(
              t,
              T,
              S,
              c
            );
            break;
          case 3:
          case 4:
            var C = l.stateNode.containerInfo, y = qs(t);
            Gs(
              t,
              y,
              C,
              c
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (E) {
        Ut(t, t.return, E);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function lm(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        lm(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, bn = !0, e.reset(), bn = !1), t = t.sibling;
      }
  }
  function en(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        am(e, t), e = e.sibling;
    else Jd(e);
  }
  function am(t, e) {
    var l = t.alternate;
    if (l === null) Xs(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (ks = cl = !1, Qd(), en(e, t), !cl && !Eu) {
            if (t = nl, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                Vm(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), ks = !0;
          }
          nl = null;
          break;
        case 5:
          en(e, t);
          break;
        case 4:
          a = cl, cl = !1, en(e, t), cl && (Eu = !0), cl = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Xs(t, !1) : en(e, t));
          break;
        case 30:
          a = cl, n = Qd(), cl = !1, en(e, t), cl && (t.flags |= 4);
          var i = t.memoizedProps, c = t.stateNode;
          e = vl(i, c), c = vl(l.memoizedProps, c);
          var r = gl(i.default, i.update);
          r === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, Se = 0, e = Ks(
            t,
            l,
            e,
            c,
            r,
            i,
            !0
          ), Se !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (rn(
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
        Fd(t, e.alternate, e), e = e.sibling;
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
          typeof n.componentWillUnmount == "function" && Ld(
            l,
            l.return,
            n
          ), Jl(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && lh(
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
          re(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Dt || n.parentNode.removeChild(n), Jl(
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
      var a = e.alternate, n = t, i = e, c = i.flags, r = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          $e(
            n,
            i,
            l
          ), In(4, i);
          break;
        case 1:
          if ($e(
            n,
            i,
            l
          ), a = i, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (T) {
              Ut(a, a.return, T);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var f = a.stateNode;
            try {
              var S = n.shared.hiddenCallbacks;
              if (S !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < S.length; n++)
                  Tf(S[n], f);
            } catch (T) {
              Ut(a, a.return, T);
            }
          }
          r && c & 64 && Bd(i), al(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Gd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Yd(i), $e(
            n,
            i,
            l
          ), r && a === null && c & 4 && Ls(i), al(i, i.return);
          break;
        case 6:
          Yd(i);
          break;
        case 26:
          f = i.stateNode, i.memoizedState !== null || f === null || ae || Rr(
            ri(f.ownerDocument),
            i.type,
            f
          ), $e(
            n,
            i,
            l
          ), r && a === null && c & 4 && Ls(i), al(i, i.return);
          break;
        case 12:
          $e(
            n,
            i,
            l
          );
          break;
        case 31:
          $e(
            n,
            i,
            l
          ), r && c & 4 && Pd(n, i);
          break;
        case 13:
          $e(
            n,
            i,
            l
          ), r && c & 4 && tm(n, i);
          break;
        case 22:
          i.memoizedState === null && $e(
            n,
            i,
            l
          ), al(i, i.return);
          break;
        case 30:
          $e(
            n,
            i,
            l
          ), al(i, i.return);
          break;
        case 7:
          al(i, i.return);
        default:
          $e(
            n,
            i,
            l
          );
      }
      e = e.sibling;
    }
  }
  function $s(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Yn(l));
  }
  function Is(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Yn(t));
  }
  function Ve(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        nm(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && Kd(e);
  }
  function nm(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && Nu(e);
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ve(
          t,
          e,
          l,
          a
        ), i & 2048 && In(9, e);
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
        ), n && ks && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && Yn(i)));
        break;
      case 12:
        if (i & 2048) {
          Ve(
            t,
            e,
            l,
            a
          ), i = e.stateNode;
          try {
            var c = e.memoizedProps, r = c.id, f = c.onPostCommit;
            typeof f == "function" && f(
              r,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (S) {
            Ut(e, e.return, S);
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
        c = e.stateNode, r = e.alternate, e.memoizedState !== null ? (n && r !== null && r.memoizedState === null && Nu(r), c._visibility & 2 ? Ve(
          t,
          e,
          l,
          a
        ) : ei(
          t,
          e
        )) : (n && r !== null && r.memoizedState !== null && Nu(e), c._visibility & 2 ? Ve(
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
        ))), i & 2048 && $s(r, e);
        break;
      case 24:
        Ve(
          t,
          e,
          l,
          a
        ), i & 2048 && Is(e.alternate, e);
        break;
      case 30:
        n && (i = e.alternate, i !== null && (il(i.child, !0), il(e.child, !0))), Ve(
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
      var i = t, c = e, r = l, f = a, S = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          ln(
            i,
            c,
            r,
            f,
            n
          ), In(8, c);
          break;
        case 23:
          break;
        case 22:
          var T = c.stateNode;
          c.memoizedState !== null ? T._visibility & 2 ? ln(
            i,
            c,
            r,
            f,
            n
          ) : ei(
            i,
            c
          ) : (T._visibility |= 2, ln(
            i,
            c,
            r,
            f,
            n
          )), n && S & 2048 && $s(
            c.alternate,
            c
          );
          break;
        case 24:
          ln(
            i,
            c,
            r,
            f,
            n
          ), n && S & 2048 && Is(c.alternate, c);
          break;
        default:
          ln(
            i,
            c,
            r,
            f,
            n
          );
      }
      e = e.sibling;
    }
  }
  function ei(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            ei(l, a), n & 2048 && $s(
              a.alternate,
              a
            );
            break;
          case 24:
            ei(l, a), n & 2048 && Is(a.alternate, a);
            break;
          default:
            ei(l, a);
        }
        e = e.sibling;
      }
  }
  var Ea = 8192;
  function Ta(t, e, l) {
    if (t.subtreeFlags & Ea)
      for (t = t.child; t !== null; )
        im(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function im(t, e, l) {
    switch (t.tag) {
      case 26:
        Ta(
          t,
          e,
          l
        ), t.flags & Ea && (t.memoizedState !== null ? ay(
          l,
          We,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && dh(l, t)));
        break;
      case 5:
        Ta(
          t,
          e,
          l
        ), t.flags & Ea && (t = t.stateNode, (e & 335544128) === e && dh(l, t));
        break;
      case 3:
      case 4:
        var a = We;
        We = ri(t.stateNode.containerInfo), Ta(
          t,
          e,
          l
        ), We = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Ea, Ea = 16777216, Ta(
          t,
          e,
          l
        ), Ea = a) : Ta(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & Ea) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, _e === null && (_e = /* @__PURE__ */ new Map()), _e.set(a, n);
        }
        Ta(
          t,
          e,
          l
        );
        break;
      default:
        Ta(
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
  function li(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          ne = a, sm(
            a,
            t
          );
        }
      um(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        cm(t), t = t.sibling;
  }
  function cm(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        li(t), t.flags & 2048 && Kl(9, t, t.return);
        break;
      case 3:
        li(t);
        break;
      case 12:
        li(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Ou(t)) : li(t);
        break;
      default:
        li(t);
    }
  }
  function Ou(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          ne = a, sm(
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
          Kl(8, e, e.return), Ou(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Ou(e));
          break;
        default:
          Ou(e);
      }
      t = t.sibling;
    }
  }
  function sm(t, e) {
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
          Yn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, ne = a;
      else
        t: for (l = t; ne !== null; ) {
          a = ne;
          var n = a.sibling, i = a.return;
          if ($d(a), a === l) {
            ne = null;
            break t;
          }
          if (n !== null) {
            n.return = i, ne = n;
            break t;
          }
          ne = i;
        }
    }
  }
  var I0 = {
    getCacheForType: function(t) {
      var e = ue(kt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return ue(kt).controller.signal;
    }
  }, P0 = typeof WeakMap == "function" ? WeakMap : Map, wt = 0, qt = null, jt = null, Ot = 0, Rt = 0, we = null, kl = !1, an = !1, Ps = !1, Tl = 0, Kt = 0, Fl = 0, Ma = 0, Au = 0, De = 0, nn = 0, ai = null, Ne = null, tr = !1, zu = 0, rm = 0, Cu = 1 / 0, _u = null, Wl = null, Vt = 0, Ie = null, Oa = null, rl = 0, er = 0, lr = null, om = null, un = null, cn = null, sn = null, ni = 0, wu = null;
  function Re() {
    return (wt & 2) !== 0 && Ot !== 0 ? Ot & -Ot : at.T !== null ? dr() : fo();
  }
  function fm() {
    if (De === 0)
      if ((Ot & 536870912) === 0 || St) {
        var t = Mi;
        Mi <<= 1, (Mi & 3932160) === 0 && (Mi = 262144), De = t;
      } else De = 536870912;
    return t = ce.current, t !== null && (t.flags |= 32), De;
  }
  function rn(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Zm(
        vl(t.memoizedProps, l)
      )), cn === null && (cn = []), cn.push(e.bind(null, a));
    }
  }
  function Ee(t, e, l) {
    (t === qt && (Rt === 2 || Rt === 9) || t.cancelPendingCommit !== null) && (on(t, 0), $l(
      t,
      Ot,
      De,
      !1
    )), Tn(t, l), ((wt & 2) === 0 || t !== qt) && (t === qt && ((wt & 2) === 0 && (Ma |= l), Kt === 4 && $l(
      t,
      Ot,
      De,
      !1
    )), ol(t));
  }
  function dm(t, e, l) {
    if ((wt & 6) !== 0) throw Error(o(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || En(t, e), n = a ? lg(t, e) : nr(t, e, !0), i = a;
    do {
      if (n === 0) {
        an && !a && $l(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !tg(l)) {
          n = nr(t, e, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = e, t.errorRecoveryDisabledLanes & i)
            var c = 0;
          else
            c = t.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            e = c;
            t: {
              var r = t;
              n = ai;
              var f = r.current.memoizedState.isDehydrated;
              if (f && (on(r, c).flags |= 256), c = nr(
                r,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (Ps && !f) {
                  r.errorRecoveryDisabledLanes |= i, Ma |= i, n = 4;
                  break t;
                }
                i = Ne, Ne = n, i !== null && (Ne === null ? Ne = i : Ne.push.apply(
                  Ne,
                  i
                ));
              }
              n = c;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          on(t, 0), $l(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, i = n, i) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              $l(
                a,
                e,
                De,
                !kl
              );
              break t;
            case 2:
              Ne = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && (n = zu + 300 - Te(), 10 < n)) {
            if ($l(
              a,
              e,
              De,
              !kl
            ), Ai(a, 0, !0) !== 0) break t;
            rl = e, a.timeoutHandle = Nr(
              mm.bind(
                null,
                a,
                l,
                Ne,
                _u,
                tr,
                e,
                De,
                Ma,
                nn,
                kl,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          mm(
            a,
            l,
            Ne,
            _u,
            tr,
            e,
            De,
            Ma,
            nn,
            kl,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ol(t);
  }
  function mm(t, e, l, a, n, i, c, r, f, S, T, C, y, E) {
    t.timeoutHandle = -1;
    var Z = e.subtreeFlags, it = (i & 335544064) === i;
    if (C = null, (it || Z & 8192 || (Z & 16785408) === 16785408) && (C = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: tl
    }, _e = null, im(
      e,
      i,
      C
    ), it && (Z = C, it = t.containerInfo, it = (it.nodeType === 9 ? it : it.ownerDocument).__reactViewTransition, it != null && (Z.count++, Z.waitingForViewTransition = !0, Z = di.bind(Z), it.finished.then(Z, Z))), Z = (i & 62914560) === i ? zu - Te() : (i & 4194048) === i ? rm - Te() : 0, Z = ny(
      C,
      Z
    ), Z !== null)) {
      rl = i, t.cancelPendingCommit = Z(
        Sm.bind(
          null,
          t,
          e,
          i,
          l,
          a,
          n,
          c,
          r,
          f,
          S,
          T,
          C,
          null,
          y,
          E
        )
      ), $l(t, i, c, !S);
      return;
    }
    Sm(
      t,
      e,
      i,
      l,
      a,
      n,
      c,
      r,
      f,
      S,
      T,
      C
    );
  }
  function tg(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], i = n.getSnapshot;
          n = n.value;
          try {
            if (!ze(i(), n)) return !1;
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
    e = uo(t, e), e &= ~Au, e &= ~Ma, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var i = 31 - Oe(n), c = 1 << i;
      a[i] = -1, n &= ~c;
    }
    l !== 0 && so(t, l, e);
  }
  function Du() {
    return (wt & 6) === 0 ? (ii(0), !1) : !0;
  }
  function ar() {
    if (jt !== null) {
      if (Rt === 0)
        var t = jt.return;
      else
        t = jt, bl = ha = null, fs(t), Fa = null, Xn = 0, t = jt;
      for (; t !== null; )
        Hd(t.alternate, t), t = t.return;
      jt = null;
    }
  }
  function on(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, Eg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), rl = 0, ar(), qt = t, jt = l = yl(t.current, null), Ot = e, Rt = 0, we = null, kl = !1, an = En(t, e), Ps = !1, nn = De = Au = Ma = Fl = Kt = 0, Ne = ai = null, tr = !1, Tl = uo(t, e), Gi(), l;
  }
  function hm(t, e) {
    pt = null, at.H = du, e === ka || e === Ii ? (e = Sf(), Rt = 3) : e === Ic ? (e = Sf(), Rt = 4) : Rt = e === Ms ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, we = e, jt === null && (Kt = 1, mu(
      t,
      qe(e, t.current)
    ));
  }
  function vm() {
    var t = ce.current;
    return t === null ? !0 : (Ot & 4194048) === Ot ? me === null : (Ot & 62914560) === Ot || (Ot & 536870912) !== 0 ? t === me : !1;
  }
  function gm() {
    var t = at.H;
    return at.H = du, t === null ? du : t;
  }
  function ym() {
    var t = at.A;
    return at.A = I0, t;
  }
  function Ru() {
    Kt = 4, kl || (Ot & 4194048) !== Ot && ce.current !== null || (an = !0), (Fl & 134217727) === 0 && (Ma & 134217727) === 0 || qt === null || $l(
      qt,
      Ot,
      De,
      !1
    );
  }
  function nr(t, e, l) {
    var a = wt;
    wt |= 2;
    var n = gm(), i = ym();
    (qt !== t || Ot !== e) && (_u = null, on(t, e)), e = !1;
    var c = Kt;
    t: do
      try {
        if (Rt !== 0 && jt !== null) {
          var r = jt, f = we;
          switch (Rt) {
            case 8:
              ar(), c = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ce.current === null && (e = !0);
              var S = Rt;
              if (Rt = 0, we = null, fn(t, r, f, S), l && an) {
                c = 0;
                break t;
              }
              break;
            default:
              S = Rt, Rt = 0, we = null, fn(t, r, f, S);
          }
        }
        eg(), c = Kt;
        break;
      } catch (T) {
        hm(t, T);
      }
    while (!0);
    return e && t.shellSuspendCounter++, bl = ha = null, wt = a, at.H = n, at.A = i, jt === null && (qt = null, Ot = 0, Gi()), c;
  }
  function eg() {
    for (; jt !== null; ) pm(jt);
  }
  function lg(t, e) {
    var l = wt;
    wt |= 2;
    var a = gm(), n = ym();
    qt !== t || Ot !== e ? (_u = null, Cu = Te() + 500, on(t, e)) : an = En(
      t,
      e
    );
    t: do
      try {
        if (Rt !== 0 && jt !== null) {
          e = jt;
          var i = we;
          e: switch (Rt) {
            case 1:
              Rt = 0, we = null, fn(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (bf(i)) {
                Rt = 0, we = null, bm(e);
                break;
              }
              e = function() {
                Rt !== 2 && Rt !== 9 || qt !== t || (Rt = 7), ol(t);
              }, i.then(e, e);
              break t;
            case 3:
              Rt = 7;
              break t;
            case 4:
              Rt = 5;
              break t;
            case 7:
              bf(i) ? (Rt = 0, we = null, bm(e)) : (Rt = 0, we = null, fn(t, e, i, 7));
              break;
            case 5:
              var c = null;
              switch (jt.tag) {
                case 26:
                  c = jt.memoizedState;
                case 5:
                case 27:
                  var r = jt;
                  if (c ? oh(c) : r.stateNode.complete) {
                    Rt = 0, we = null;
                    var f = r.sibling;
                    if (f !== null) jt = f;
                    else {
                      var S = r.return;
                      S !== null ? (jt = S, Uu(S)) : jt = null;
                    }
                    break e;
                  }
              }
              Rt = 0, we = null, fn(t, e, i, 5);
              break;
            case 6:
              Rt = 0, we = null, fn(t, e, i, 6);
              break;
            case 8:
              ar(), Kt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        ag();
        break;
      } catch (T) {
        hm(t, T);
      }
    while (!0);
    return bl = ha = null, at.H = a, at.A = n, wt = l, jt !== null ? 0 : (qt = null, Ot = 0, Gi(), Kt);
  }
  function ag() {
    for (; jt !== null && !xv(); )
      pm(jt);
  }
  function pm(t) {
    var e = Rd(t.alternate, t, Tl);
    t.memoizedProps = t.pendingProps, e === null ? Uu(t) : jt = e;
  }
  function bm(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Od(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          Ot
        );
        break;
      case 11:
        e = Od(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Ot
        );
        break;
      case 5:
        fs(e);
        var a = e;
        a === le && (St ? (Ji(a), a.tag === 5 && a.stateNode != null && (Gt = a.stateNode)) : (Ji(a), St = !0));
      default:
        Hd(l, e), e = jt = sf(e, Tl), e = Rd(l, e, Tl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Uu(t) : jt = e;
  }
  function fn(t, e, l, a) {
    bl = ha = null, fs(e), Fa = null, Xn = 0;
    var n = e.return;
    try {
      if (V0(
        t,
        n,
        e,
        l,
        Ot
      )) {
        Kt = 1, mu(
          t,
          qe(l, t.current)
        ), jt = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw jt = n, i;
      Kt = 1, mu(
        t,
        qe(l, t.current)
      ), jt = null;
      return;
    }
    e.flags & 32768 ? (St || a === 1 ? t = !0 : an || (Ot & 536870912) !== 0 ? t = !1 : (kl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ce.current, a !== null && a.tag === 13 && (a.flags |= 16384))), xm(e, t)) : Uu(e);
  }
  function Uu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        xm(
          e,
          kl
        );
        return;
      }
      t = e.return;
      var l = k0(
        e.alternate,
        e,
        Tl
      );
      if (l !== null) {
        jt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        jt = e;
        return;
      }
      jt = e = t;
    } while (e !== null);
    Kt === 0 && (Kt = 5);
  }
  function xm(t, e) {
    do {
      var l = F0(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, jt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        jt = t;
        return;
      }
      jt = t = l;
    } while (t !== null);
    Kt = 6, jt = null;
  }
  function Sm(t, e, l, a, n, i, c, r, f, S, T, C) {
    t.cancelPendingCommit = null;
    do
      Hu();
    while (Vt !== 0);
    if ((wt & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === qt && (jt = qt = null, Ot = 0), Oa = e, Ie = t, rl = l, lr = n, om = a, ng(
        t,
        e,
        l,
        c,
        r,
        f,
        C
      );
    }
  }
  function ng(t, e, l, a, n, i, c) {
    var r = e.lanes | e.childLanes;
    if (er = r, r |= Yc, Cv(
      t,
      l,
      r,
      a,
      n,
      i
    ), cn = null, (l & 335544064) === l ? (sn = w0(t), a = 10262) : (sn = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, og(Ei, function() {
      return sr(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Su = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = at.T, at.T = null, n = mt.p, mt.p = 2, i = wt, wt |= 4;
      try {
        W0(t, e, l);
      } finally {
        wt = i, mt.p = n, at.T = a;
      }
    }
    Vt = 1, Su ? un = Cg(
      c,
      t.containerInfo,
      sn,
      ir,
      ur,
      ug,
      cr,
      sr,
      ig
    ) : (ir(), ur(), cr());
  }
  function ig(t) {
    if (Vt !== 0) {
      var e = Ie.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function ug() {
    Vt === 3 && (Vt = 0, am(Oa, Ie), Vt = 4);
  }
  function ir() {
    if (Vt === 1) {
      Vt = 0;
      var t = Ie, e = Oa, l = rl, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = at.T, at.T = null;
        var n = mt.p;
        mt.p = 2;
        var i = wt;
        wt |= 4;
        try {
          ti = Eu = !1, em(e, t, l), l = xr;
          var c = $o(t.containerInfo), r = l.focusedElem, f = l.selectionRange;
          if (c !== r && r && r.ownerDocument && Wo(
            r.ownerDocument.documentElement,
            r
          )) {
            if (f !== null && Rc(r)) {
              var S = f.start, T = f.end;
              if (T === void 0 && (T = S), "selectionStart" in r)
                r.selectionStart = S, r.selectionEnd = Math.min(
                  T,
                  r.value.length
                );
              else {
                var C = r.ownerDocument || document, y = C && C.defaultView || window;
                if (y.getSelection) {
                  var E = y.getSelection(), Z = r.textContent.length, it = Math.min(f.start, Z), bt = f.end === void 0 ? it : Math.min(f.end, Z);
                  !E.extend && it > bt && (c = bt, bt = it, it = c);
                  var x = Fo(
                    r,
                    it
                  ), h = Fo(
                    r,
                    bt
                  );
                  if (x && h && (E.rangeCount !== 1 || E.anchorNode !== x.node || E.anchorOffset !== x.offset || E.focusNode !== h.node || E.focusOffset !== h.offset)) {
                    var N = C.createRange();
                    N.setStart(x.node, x.offset), E.removeAllRanges(), it > bt ? (E.addRange(N), E.extend(h.node, h.offset)) : (N.setEnd(h.node, h.offset), E.addRange(N));
                  }
                }
              }
            }
            for (C = [], E = r; E = E.parentNode; )
              E.nodeType === 1 && C.push({
                element: E,
                left: E.scrollLeft,
                top: E.scrollTop
              });
            for (typeof r.focus == "function" && r.focus(), r = 0; r < C.length; r++) {
              var z = C[r];
              z.element.scrollLeft = z.left, z.element.scrollTop = z.top;
            }
          }
          bn = !!br, xr = br = null;
        } finally {
          wt = i, mt.p = n, at.T = a;
        }
      }
      t.current = e, Vt = 2;
    }
  }
  function ur() {
    if (Vt === 2) {
      Vt = 0;
      var t = Ie, e = Oa, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = at.T, at.T = null;
        var a = mt.p;
        mt.p = 2;
        var n = wt;
        wt |= 4;
        try {
          Fd(t, e.alternate, e);
        } finally {
          wt = n, mt.p = a, at.T = l;
        }
      }
      Vt = 3;
    }
  }
  function cr() {
    if (Vt === 4 || Vt === 3) {
      Vt = 0;
      var t = un;
      un = null, Sv();
      var e = Ie, l = Oa, a = rl, n = om, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Vt = 5 : (Vt = 0, Oa = Ie = null, jm(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (Wl = null), gc(a), l = l.stateNode, Me && typeof Me.onCommitFiberRoot == "function")
        try {
          Me.onCommitFiberRoot(
            Nn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = at.T, i = mt.p, mt.p = 2, at.T = null;
        try {
          for (var c = e.onRecoverableError, r = 0; r < n.length; r++) {
            var f = n[r];
            c(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          at.T = l, mt.p = i;
        }
      }
      if (n = cn, c = sn, sn = null, n !== null && (cn = null, c === null && (c = []), t !== null))
        for (f = 0; f < n.length; f++)
          l = (0, n[f])(
            c
          ), l !== void 0 && t.finished.finally(l);
      (rl & 3) !== 0 && Hu(), ol(e), i = e.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? e === wu ? ni++ : (ni = 0, wu = e) : (ni = 0, wu = null), ii(0);
    }
  }
  function jm(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Yn(e)));
  }
  function Hu() {
    return un !== null && (un.skipTransition(), un = null), ir(), ur(), cr(), sr();
  }
  function sr() {
    if (Vt !== 5) return !1;
    var t = Ie, e = er;
    er = 0;
    var l = gc(rl), a = at.T, n = mt.p;
    try {
      mt.p = 32 > l ? 32 : l, at.T = null, l = lr, lr = null;
      var i = Ie, c = rl;
      if (Vt = 0, Oa = Ie = null, rl = 0, (wt & 6) !== 0) throw Error(o(331));
      var r = wt;
      if (wt |= 4, cm(i.current), nm(
        i,
        i.current,
        c,
        l
      ), wt = r, ii(0, !1), Me && typeof Me.onPostCommitFiberRoot == "function")
        try {
          Me.onPostCommitFiberRoot(Nn, i);
        } catch {
        }
      return !0;
    } finally {
      mt.p = n, at.T = a, jm(t, e);
    }
  }
  function Nm(t, e, l) {
    e = qe(l, e), e = Ts(t.stateNode, e, 2), t = Xl(t, e, 2), t !== null && (Tn(t, 2), ol(t));
  }
  function Ut(t, e, l) {
    if (t.tag === 3)
      Nm(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Nm(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Wl === null || !Wl.has(a))) {
            t = qe(l, t), l = bd(2), a = Xl(e, l, 2), a !== null && (xd(
              l,
              a,
              e,
              t
            ), Tn(a, 2), ol(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function rr(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new P0();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (Ps = !0, n.add(l), t = cg.bind(null, t, e, l), e.then(t, t));
  }
  function cg(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, qt === t && (Ot & l) === l && ((Kt === 4 || Kt === 3 && (Ot & 62914560) === Ot && 300 > Te() - zu) && (wt & 2) === 0 ? on(t, 0) : Au |= l, nn === Ot && (nn = 0)), ol(t);
  }
  function Em(t, e) {
    e === 0 && (e = co()), t = fa(t, e), t !== null && (Tn(t, e), ol(t));
  }
  function sg(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), Em(t, l);
  }
  function rg(t, e) {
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
        throw Error(o(314));
    }
    a !== null && a.delete(e), Em(t, l);
  }
  function og(t, e) {
    return dc(t, e);
  }
  var dn = null, mn = null, or = !1, Bu = !1, fr = !1, Il = 0;
  function ol(t) {
    t !== mn && t.next === null && (mn === null ? dn = mn = t : mn = mn.next = t), Bu = !0, or || (or = !0, dg());
  }
  function ii(t, e) {
    if (!fr && Bu) {
      fr = !0;
      do
        for (var l = !1, a = dn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var c = a.suspendedLanes, r = a.pingedLanes;
              i = (1 << 31 - Oe(42 | t) + 1) - 1, i &= n & ~(c & ~r), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, Am(a, i));
          } else
            i = Ot, i = Ai(
              a,
              a === qt ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || En(a, i) || (l = !0, Am(a, i));
          a = a.next;
        }
      while (l);
      fr = !1;
    }
  }
  function fg() {
    Tm();
  }
  function Tm() {
    Bu = or = !1;
    var t = 0;
    Il !== 0 && Ng() && (t = Il);
    for (var e = Te(), l = null, a = dn; a !== null; ) {
      var n = a.next, i = Mm(a, e);
      i === 0 ? (a.next = null, l === null ? dn = n : l.next = n, n === null && (mn = l)) : (l = a, (t !== 0 || (i & 3) !== 0) && (Bu = !0)), a = n;
    }
    Vt !== 0 && Vt !== 5 || ii(t), Il !== 0 && (Il = 0);
  }
  function Mm(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var c = 31 - Oe(i), r = 1 << c, f = n[c];
      f === -1 ? ((r & l) === 0 || (r & a) !== 0) && (n[c] = zv(r, e)) : f <= e && (t.expiredLanes |= r), i &= ~r;
    }
    if (e = qt, l = Ot, l = Ai(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (Rt === 2 || Rt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && mc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || En(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && mc(a), gc(l)) {
        case 2:
        case 8:
          l = no;
          break;
        case 32:
          l = Ei;
          break;
        case 268435456:
          l = io;
          break;
        default:
          l = Ei;
      }
      return a = Om.bind(null, t), l = dc(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && mc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Om(t, e) {
    if (Vt !== 0 && Vt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Hu() && t.callbackNode !== l)
      return null;
    var a = Ot;
    return a = Ai(
      t,
      t === qt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (dm(t, a, e), Mm(t, Te()), t.callbackNode != null && t.callbackNode === l ? Om.bind(null, t) : null);
  }
  function Am(t, e) {
    if (Hu()) return null;
    dm(t, e, !0);
  }
  function dg() {
    Tg(function() {
      (wt & 6) !== 0 ? dc(
        ao,
        fg
      ) : Tm();
    });
  }
  function dr() {
    if (Il === 0) {
      var t = ya;
      t === 0 && (t = Ti, Ti <<= 1, (Ti & 261888) === 0 && (Ti = 256)), Il = t;
    }
    return Il;
  }
  function zm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Di(t);
  }
  function mg(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var i = zm(
        (n[be] || null).action
      ), c = a.submitter;
      c && (e = (e = c[be] || null) ? zm(e.formAction) : c.getAttribute("formAction"), e !== null && (i = e, c = null));
      var r = new Bi(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: r,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Il !== 0) {
                  var f = new FormData(n, c);
                  xs(
                    l,
                    {
                      pending: !0,
                      data: f,
                      method: n.method,
                      action: i
                    },
                    null,
                    f
                  );
                }
              } else
                typeof i == "function" && (r.preventDefault(), f = new FormData(n, c), xs(
                  l,
                  {
                    pending: !0,
                    data: f,
                    method: n.method,
                    action: i
                  },
                  i,
                  f
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var mr = 0; mr < Lc.length; mr++) {
    var hr = Lc[mr], hg = hr.toLowerCase(), vg = hr[0].toUpperCase() + hr.slice(1);
    ke(
      hg,
      "on" + vg
    );
  }
  ke(tf, "onAnimationEnd"), ke(ef, "onAnimationIteration"), ke(lf, "onAnimationStart"), ke("dblclick", "onDoubleClick"), ke("focusin", "onFocus"), ke("focusout", "onBlur"), ke(E0, "onTransitionRun"), ke(T0, "onTransitionStart"), ke(M0, "onTransitionCancel"), ke(af, "onTransitionEnd"), Ra("onMouseEnter", ["mouseout", "mouseover"]), Ra("onMouseLeave", ["mouseout", "mouseover"]), Ra("onPointerEnter", ["pointerout", "pointerover"]), Ra("onPointerLeave", ["pointerout", "pointerover"]), sa(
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
  var ui = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), gg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ui)
  );
  function Cm(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var c = a.length - 1; 0 <= c; c--) {
            var r = a[c], f = r.instance, S = r.currentTarget;
            if (r = r.listener, f !== i && n.isPropagationStopped())
              break t;
            i = r, n.currentTarget = S;
            try {
              i(n);
            } catch (T) {
              qi(T);
            }
            n.currentTarget = null, i = f;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (r = a[c], f = r.instance, S = r.currentTarget, r = r.listener, f !== i && n.isPropagationStopped())
              break t;
            i = r, n.currentTarget = S;
            try {
              i(n);
            } catch (T) {
              qi(T);
            }
            n.currentTarget = null, i = f;
          }
      }
    }
  }
  function Nt(t, e) {
    var l = e[ho];
    l === void 0 && (l = e[ho] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (_m(e, t, 2, !1), l.add(a));
  }
  function vr(t, e, l) {
    var a = 0;
    e && (a |= 4), _m(
      l,
      t,
      a,
      e
    );
  }
  var Lu = "_reactListening" + Math.random().toString(36).slice(2);
  function gr(t) {
    if (!t[Lu]) {
      t[Lu] = !0, yo.forEach(function(l) {
        l !== "selectionchange" && (gg.has(l) || vr(l, !1, t), vr(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Lu] || (e[Lu] = !0, vr("selectionchange", !1, e));
    }
  }
  function _m(t, e, l, a) {
    switch (xh(e)) {
      case 2:
        var n = sy;
        break;
      case 8:
        n = ry;
        break;
      default:
        n = Hr;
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
  function yr(t, e, l, a, n) {
    var i = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var r = a.stateNode.containerInfo;
          if (r === n) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var f = c.tag;
              if ((f === 3 || f === 4) && c.stateNode.containerInfo === n)
                return;
              c = c.return;
            }
          for (; r !== null; ) {
            if (c = ca(r), c === null) return;
            if (f = c.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              a = i = c;
              continue t;
            }
            r = r.parentNode;
          }
        }
        a = a.return;
      }
    Co(function() {
      var S = i, T = jc(l), C = [];
      t: {
        var y = nf.get(t);
        if (y !== void 0) {
          var E = Bi, Z = t;
          switch (t) {
            case "keypress":
              if (Ui(l) === 0) break t;
            case "keydown":
            case "keyup":
              E = t0;
              break;
            case "focusin":
              Z = "focus", E = Ac;
              break;
            case "focusout":
              Z = "blur", E = Ac;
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
              E = Do;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              E = Xv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              E = i0;
              break;
            case tf:
            case ef:
            case lf:
              E = Zv;
              break;
            case af:
              E = c0;
              break;
            case "scroll":
            case "scrollend":
              E = qv;
              break;
            case "wheel":
              E = r0;
              break;
            case "copy":
            case "cut":
            case "paste":
              E = Jv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              E = Uo;
              break;
            case "submit":
              E = a0;
              break;
            case "toggle":
            case "beforetoggle":
              E = f0;
          }
          var it = (e & 4) !== 0, bt = !it && (t === "scroll" || t === "scrollend"), x = it ? y !== null ? y + "Capture" : null : y;
          it = [];
          for (var h = S, N; h !== null; ) {
            var z = h;
            if (N = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || N === null || x === null || (z = An(h, x), z != null && it.push(
              ci(h, z, N)
            )), bt) break;
            h = h.return;
          }
          0 < it.length && (y = new E(
            y,
            Z,
            null,
            l,
            T
          ), C.push({ event: y, listeners: it }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (E = t === "mouseover" || t === "pointerover", y = t === "mouseout" || t === "pointerout", E && l !== Sc && (Z = l.relatedTarget || l.fromElement) && (ca(Z) || Z[_a]))
            break t;
          (y || E) && (Z = T.window === T ? T : (E = T.ownerDocument) ? E.defaultView || E.parentWindow : window, y ? (E = l.relatedTarget || l.toElement, y = S, E = E ? ca(E) : null, E !== null && (bt = M(E), it = E.tag, E !== bt || it !== 5 && it !== 27 && it !== 6) && (E = null)) : (y = null, E = S), y !== E && (it = Do, z = "onMouseLeave", x = "onMouseEnter", h = "mouse", (t === "pointerout" || t === "pointerover") && (it = Uo, z = "onPointerLeave", x = "onPointerEnter", h = "pointer"), bt = y == null ? Z : On(y), N = E == null ? Z : On(E), Z = new it(
            z,
            h + "leave",
            y,
            l,
            T
          ), Z.target = bt, Z.relatedTarget = N, z = null, ca(T) === S && (it = new it(
            x,
            h + "enter",
            E,
            l,
            T
          ), it.target = N, it.relatedTarget = bt, z = it), bt = z, it = y && E ? xt(
            y,
            E,
            yg
          ) : null, y !== null && wm(
            C,
            Z,
            y,
            it,
            !1
          ), E !== null && bt !== null && wm(
            C,
            bt,
            E,
            it,
            !0
          )));
        }
        t: {
          if (y = S ? On(S) : window, E = y.nodeName && y.nodeName.toLowerCase(), E === "select" || E === "input" && y.type === "file")
            var $ = Qo;
          else if (Go(y))
            if (Vo)
              $ = S0;
            else {
              $ = b0;
              var At = p0;
            }
          else
            E = y.nodeName, !E || E.toLowerCase() !== "input" || y.type !== "checkbox" && y.type !== "radio" ? S && xc(S.elementType) && ($ = Qo) : $ = x0;
          if ($ && ($ = $(t, S))) {
            Xo(
              C,
              $,
              l,
              T
            );
            break t;
          }
          At && At(t, y, S);
        }
        switch (At = S ? On(S) : window, t) {
          case "focusin":
            (Go(At) || At.contentEditable === "true") && (qa = At, Uc = S, Hn = null);
            break;
          case "focusout":
            Hn = Uc = qa = null;
            break;
          case "mousedown":
            Hc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Hc = !1, Io(C, l, T);
            break;
          case "selectionchange":
            if (N0) break;
          case "keydown":
          case "keyup":
            Io(C, l, T);
        }
        var ot;
        if (Cc)
          t: {
            switch (t) {
              case "compositionstart":
                var ht = "onCompositionStart";
                break t;
              case "compositionend":
                ht = "onCompositionEnd";
                break t;
              case "compositionupdate":
                ht = "onCompositionUpdate";
                break t;
            }
            ht = void 0;
          }
        else
          Ya ? Yo(t, l) && (ht = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (ht = "onCompositionStart");
        ht && (Ho && l.locale !== "ko" && (Ya || ht !== "onCompositionStart" ? ht === "onCompositionEnd" && Ya && (ot = _o()) : (Dl = T, Tc = "value" in Dl ? Dl.value : Dl.textContent, Ya = !0)), At = Yu(S, ht), 0 < At.length && (ht = new Ro(
          ht,
          t,
          null,
          l,
          T
        ), C.push({ event: ht, listeners: At }), ot ? ht.data = ot : (ot = qo(l), ot !== null && (ht.data = ot)))), (ot = m0 ? h0(t, l) : v0(t, l)) && (ht = Yu(S, "onBeforeInput"), 0 < ht.length && (At = new Ro(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          T
        ), C.push({
          event: At,
          listeners: ht
        }), At.data = ot)), mg(
          C,
          t,
          S,
          l,
          T
        );
      }
      Cm(C, e);
    });
  }
  function ci(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Yu(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = An(t, l), n != null && a.unshift(
        ci(t, n, i)
      ), n = An(t, e), n != null && a.push(
        ci(t, n, i)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function yg(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function wm(t, e, l, a, n) {
    for (var i = e._reactName, c = []; l !== null && l !== a; ) {
      var r = l, f = r.alternate, S = r.stateNode;
      if (r = r.tag, f !== null && f === a) break;
      r !== 5 && r !== 26 && r !== 27 || S === null || (f = S, n ? (S = An(l, i), S != null && c.unshift(
        ci(l, S, f)
      )) : n || (S = An(l, i), S != null && c.push(
        ci(l, S, f)
      ))), l = l.return;
    }
    c.length !== 0 && t.push({ event: e, listeners: c });
  }
  var pg = /\r\n?/g, bg = /\u0000|\uFFFD/g;
  function Dm(t) {
    return (typeof t == "string" ? t : "" + t).replace(pg, `
`).replace(bg, "");
  }
  function Rm(t, e) {
    return e = Dm(e), Dm(t) === e;
  }
  function Ht(t, e, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Ha(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Ha(t, "" + a);
        else return;
        break;
      case "className":
        wi(t, "class", a);
        break;
      case "tabIndex":
        wi(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        wi(t, l, a);
        break;
      case "style":
        Ao(t, a, i);
        return;
      case "data":
        if (e !== "object") {
          wi(t, "data", a);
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
        a = Di(a), t.setAttribute(l, a);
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
          typeof i == "function" && (l === "formAction" ? (e !== "input" && Ht(t, e, "name", n.name, n, null), Ht(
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
        a = Di(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = tl);
        return;
      case "onScroll":
        a != null && Nt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Nt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            i?.__html !== l && (t.innerHTML = l);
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
        l = Di(a), t.setAttributeNS(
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
        Nt("beforetoggle", t), Nt("toggle", t), _i(t, "popover", a);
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
        _i(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Lv.get(l) || l, _i(t, l, a);
        else return;
    }
    _t = !0;
  }
  function pr(t, e, l, a, n, i) {
    switch (l) {
      case "style":
        Ao(t, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            i?.__html !== l && (t.innerHTML = l);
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
        a != null && Nt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Nt("scrollend", t);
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
        if (!po.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), e = t[be] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, a, n);
              break t;
            }
            _t = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : _i(t, l, a);
          }
        return;
    }
    _t = !0;
  }
  function oe(t, e, l) {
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
        Nt("error", t), Nt("load", t);
        var a = !1, n = !1, i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var c = l[i];
            if (c != null)
              switch (i) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, e));
                default:
                  Ht(t, e, i, c, l, null);
              }
          }
        n && Ht(t, e, "srcSet", l.srcSet, l, null), a && Ht(t, e, "src", l.src, l, null);
        return;
      case "input":
        Nt("invalid", t);
        var r = i = c = n = null, f = null, S = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var T = l[a];
            if (T != null)
              switch (a) {
                case "name":
                  n = T;
                  break;
                case "type":
                  c = T;
                  break;
                case "checked":
                  f = T;
                  break;
                case "defaultChecked":
                  S = T;
                  break;
                case "value":
                  i = T;
                  break;
                case "defaultValue":
                  r = T;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (T != null)
                    throw Error(o(137, e));
                  break;
                default:
                  Ht(t, e, a, T, l, null);
              }
          }
        Eo(
          t,
          i,
          r,
          f,
          S,
          c,
          n,
          !1
        );
        return;
      case "select":
        Nt("invalid", t), a = c = i = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (r = l[n], r != null))
            switch (n) {
              case "value":
                i = r;
                break;
              case "defaultValue":
                c = r;
                break;
              case "multiple":
                a = r;
              default:
                Ht(t, e, n, r, l, null);
            }
        e = i, l = c, t.multiple = !!a, e != null ? Ua(t, !!a, e, !1) : l != null && Ua(t, !!a, l, !0);
        return;
      case "textarea":
        Nt("invalid", t), i = n = a = null;
        for (c in l)
          if (l.hasOwnProperty(c) && (r = l[c], r != null))
            switch (c) {
              case "value":
                a = r;
                break;
              case "defaultValue":
                n = r;
                break;
              case "children":
                i = r;
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(o(91));
                break;
              default:
                Ht(t, e, c, r, l, null);
            }
        Mo(t, a, n, i);
        return;
      case "option":
        for (f in l)
          l.hasOwnProperty(f) && (a = l[f], a != null) && (f === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : Ht(t, e, f, a, l, null));
        return;
      case "dialog":
        Nt("beforetoggle", t), Nt("toggle", t), Nt("cancel", t), Nt("close", t);
        break;
      case "iframe":
      case "object":
        Nt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ui.length; a++)
          Nt(ui[a], t);
        break;
      case "image":
        Nt("error", t), Nt("load", t);
        break;
      case "details":
        Nt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Nt("error", t), Nt("load", t);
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
        for (S in l)
          if (l.hasOwnProperty(S) && (a = l[S], a != null))
            switch (S) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                Ht(t, e, S, a, l, null);
            }
        return;
      default:
        if (xc(e)) {
          for (T in l)
            l.hasOwnProperty(T) && (a = l[T], a !== void 0 && pr(
              t,
              e,
              T,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (r in l)
      l.hasOwnProperty(r) && (a = l[r], a != null && Ht(t, e, r, a, l, null));
  }
  var xg = {};
  function Sg(t, e, l, a) {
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
        var n = null, i = null, c = null, r = null, f = null, S = null, T = null;
        for (E in l) {
          var C = l[E];
          if (l.hasOwnProperty(E) && C != null)
            switch (E) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = C;
              default:
                a.hasOwnProperty(E) || Ht(t, e, E, null, a, C);
            }
        }
        for (var y in a) {
          var E = a[y];
          if (C = l[y], a.hasOwnProperty(y) && (E != null || C != null))
            switch (y) {
              case "type":
                E !== C && (_t = !0), i = E;
                break;
              case "name":
                E !== C && (_t = !0), n = E;
                break;
              case "checked":
                E !== C && (_t = !0), S = E;
                break;
              case "defaultChecked":
                E !== C && (_t = !0), T = E;
                break;
              case "value":
                E !== C && (_t = !0), c = E;
                break;
              case "defaultValue":
                E !== C && (_t = !0), r = E;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(o(137, e));
                break;
              default:
                E !== C && Ht(
                  t,
                  e,
                  y,
                  E,
                  a,
                  C
                );
            }
        }
        pc(
          t,
          c,
          r,
          f,
          S,
          T,
          i,
          n
        );
        return;
      case "select":
        E = c = r = y = null;
        for (i in l)
          if (f = l[i], l.hasOwnProperty(i) && f != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                E = f;
              default:
                a.hasOwnProperty(i) || Ht(
                  t,
                  e,
                  i,
                  null,
                  a,
                  f
                );
            }
        for (n in a)
          if (i = a[n], f = l[n], a.hasOwnProperty(n) && (i != null || f != null))
            switch (n) {
              case "value":
                i !== f && (_t = !0), y = i;
                break;
              case "defaultValue":
                i !== f && (_t = !0), r = i;
                break;
              case "multiple":
                i !== f && (_t = !0), c = i;
              default:
                i !== f && Ht(
                  t,
                  e,
                  n,
                  i,
                  a,
                  f
                );
            }
        e = r, l = c, a = E, y != null ? Ua(t, !!l, y, !1) : !!a != !!l && (e != null ? Ua(t, !!l, e, !0) : Ua(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        E = y = null;
        for (r in l)
          if (n = l[r], l.hasOwnProperty(r) && n != null && !a.hasOwnProperty(r))
            switch (r) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ht(t, e, r, null, a, n);
            }
        for (c in a)
          if (n = a[c], i = l[c], a.hasOwnProperty(c) && (n != null || i != null))
            switch (c) {
              case "value":
                n !== i && (_t = !0), y = n;
                break;
              case "defaultValue":
                n !== i && (_t = !0), E = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== i && Ht(t, e, c, n, a, i);
            }
        To(t, y, E);
        return;
      case "option":
        for (var Z in l)
          y = l[Z], l.hasOwnProperty(Z) && y != null && !a.hasOwnProperty(Z) && (Z === "selected" ? t.selected = !1 : Ht(
            t,
            e,
            Z,
            null,
            a,
            y
          ));
        for (f in a)
          y = a[f], E = l[f], a.hasOwnProperty(f) && y !== E && (y != null || E != null) && (f === "selected" ? (y !== E && (_t = !0), t.selected = y && typeof y != "function" && typeof y != "symbol") : Ht(
            t,
            e,
            f,
            y,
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
        for (var it in l)
          y = l[it], l.hasOwnProperty(it) && y != null && !a.hasOwnProperty(it) && Ht(t, e, it, null, a, y);
        for (S in a)
          if (y = a[S], E = l[S], a.hasOwnProperty(S) && y !== E && (y != null || E != null))
            switch (S) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(o(137, e));
                break;
              default:
                Ht(
                  t,
                  e,
                  S,
                  y,
                  a,
                  E
                );
            }
        return;
      default:
        if (xc(e)) {
          for (var bt in l)
            y = l[bt], l.hasOwnProperty(bt) && y !== void 0 && !a.hasOwnProperty(bt) && pr(
              t,
              e,
              bt,
              void 0,
              a,
              y
            );
          for (T in a)
            y = a[T], E = l[T], !a.hasOwnProperty(T) || y === E || y === void 0 && E === void 0 || pr(
              t,
              e,
              T,
              y,
              a,
              E
            );
          return;
        }
    }
    for (var x in l)
      y = l[x], l.hasOwnProperty(x) && y != null && !a.hasOwnProperty(x) && Ht(t, e, x, null, a, y);
    for (C in a)
      y = a[C], E = l[C], !a.hasOwnProperty(C) || y === E || y == null && E == null || Ht(t, e, C, y, a, E);
  }
  function Um(t) {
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
  function jg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, c = n.initiatorType, r = n.duration;
        if (i && r && Um(c)) {
          for (c = 0, r = n.responseEnd, a += 1; a < l.length; a++) {
            var f = l[a], S = f.startTime;
            if (S > r) break;
            var T = f.transferSize, C = f.initiatorType;
            T && Um(C) && (f = f.responseEnd, c += T * (f < r ? 1 : (r - S) / (f - S)));
          }
          if (--a, e += 8 * (i + c) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var br = null, xr = null;
  function si(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Hm(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Bm(t, e) {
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
  function Lm(t, e, l, a) {
    return l = si(
      l
    ).createElement(t), l[ie] = a, l[be] = e, oe(l, t, e), ee(l), l;
  }
  function Sr(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var jr = null;
  function Ng() {
    var t = window.event;
    return t && t.type === "popstate" ? t === jr ? !1 : (jr = t, !0) : (jr = null, !1);
  }
  var Nr = typeof setTimeout == "function" ? setTimeout : void 0, Eg = typeof clearTimeout == "function" ? clearTimeout : void 0, Ym = typeof Promise == "function" ? Promise : void 0, qm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Nr, Tg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ym < "u" ? function(t) {
    return Ym.resolve(null).then(t).catch(Mg);
  } : Nr;
  function Mg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Pl(t) {
    return t === "head";
  }
  function Gm(t, e) {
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
          _r(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, _r(l);
          for (var i = l.firstChild; i; ) {
            var c = i.nextSibling, r = i.nodeName;
            i[Mn] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = c;
          }
        } else
          l === "body" && _r(t.ownerDocument.body);
      l = n;
    } while (l);
    xn(e);
  }
  function Xm(t, e) {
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
  function Qm(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var n = a = 0; n < e.length; n++) {
          var i = e[n];
          0 < i.width && 0 < i.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function Vm(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function Og(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Er(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return Og(e, l, t);
  }
  function Ag(t) {
    return t.documentElement.clientHeight;
  }
  function zg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Cg(t, e, l, a, n, i, c, r, f) {
    var S = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var T = S.startViewTransition({
        update: function() {
          var y = S.defaultView, E = y.navigation && y.navigation.transition, Z = S.fonts.status;
          a();
          var it = [];
          if (Z === "loaded" && (Ag(S), S.fonts.status === "loading" && it.push(S.fonts.ready)), Z = it.length, t !== null)
            for (var bt = t.suspenseyImages, x = 0, h = 0; h < bt.length; h++) {
              var N = bt[h];
              if (!N.complete) {
                var z = N.getBoundingClientRect();
                if (0 < z.bottom && 0 < z.right && z.top < y.innerHeight && z.left < y.innerWidth) {
                  if (x += fh(N), x > Xu) {
                    it.length = Z;
                    break;
                  }
                  N = new Promise(
                    zg.bind(N)
                  ), it.push(N);
                }
              }
            }
          if (0 < it.length)
            return y = Promise.race([
              Promise.all(it),
              new Promise(function($) {
                return setTimeout($, 500);
              })
            ]).then(n, n), (E ? Promise.allSettled([E.finished, y]) : y).then(i, i);
          if (n(), E)
            return E.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      S.__reactViewTransition = T;
      var C = [];
      return T.ready.then(
        function() {
          for (var y = S.documentElement.getAnimations({
            subtree: !0
          }), E = 0; E < y.length; E++) {
            var Z = y[E], it = Z.effect, bt = it.pseudoElement;
            if (bt != null && bt.startsWith("::view-transition")) {
              C.push(Z), Z = it.getKeyframes();
              for (var x = bt = void 0, h = !0, N = 0; N < Z.length; N++) {
                var z = Z[N], $ = z.width;
                if (bt === void 0) bt = $;
                else if (bt !== $) {
                  h = !1;
                  break;
                }
                if ($ = z.height, x === void 0) x = $;
                else if (x !== $) {
                  h = !1;
                  break;
                }
                delete z.width, delete z.height, z.transform === "none" && delete z.transform;
              }
              h && bt !== void 0 && x !== void 0 && (it.setKeyframes(Z), h = getComputedStyle(
                it.target,
                it.pseudoElement
              ), h.width !== bt || h.height !== x) && (h = Z[0], h.width = bt, h.height = x, h = Z[Z.length - 1], h.width = bt, h.height = x, it.setKeyframes(Z));
            }
          }
          c();
        },
        function(y) {
          S.__reactViewTransition === T && (S.__reactViewTransition = null);
          try {
            typeof y == "object" && y !== null && y.name === "InvalidStateError" && (y.message === "View transition was skipped because document visibility state is hidden." || y.message === "Skipping view transition because document visibility state has become hidden." || y.message === "Skipping view transition because viewport size changed." || y.message === "Transition was aborted because of invalid state") && (y = null), y !== null && f(y);
          } finally {
            a(), n(), c();
          }
        }
      ), T.finished.finally(function() {
        for (var y = 0; y < C.length; y++)
          C[y].cancel();
        S.__reactViewTransition === T && (S.__reactViewTransition = null), r();
      }), T;
    } catch {
      return a(), n(), c(), null;
    }
  }
  function Aa(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Aa.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : W({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Aa.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === t && i.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, Aa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Zm(t) {
    return {
      name: t,
      group: new Aa("group", t),
      imagePair: new Aa("image-pair", t),
      old: new Aa("old", t),
      new: new Aa("new", t)
    };
  }
  function Ue(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Ue.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (Jm(i, t, e, l) === -1) {
        var c = this, r = e;
        l != null && typeof l != "boolean" && l.once === !0 && (r = function(f) {
          c.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, f) : e.handleEvent(f);
        }), a !== null && (n = c.removeEventListener.bind(
          c,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = hn(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: r,
          cleanup: n
        }), p(
          this._fragmentFiber.child,
          !1,
          _g,
          t,
          r,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function _g(t, e, l, a) {
    return P(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Ue.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = Jm(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var i = n.cleanup;
      n = hn(n.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        wg,
        t,
        l,
        n
      ), a.splice(e, 1), i !== null && i();
    }
  };
  function wg(t, e, l, a) {
    return P(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function hn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Km(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Jm(t, e, l, a) {
    if (t.length === 0) return -1;
    a = Km(a);
    for (var n = 0; n < t.length; n++) {
      var i = t[n];
      if (i.type === e && i.listener === l && Km(i.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Ue.prototype.dispatchEvent = function(t) {
    var e = O(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = P(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.addEventListener(
            i.type,
            i.attachedListener,
            hn(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          i = l[n], a.removeEventListener(
            i.type,
            i.attachedListener,
            hn(i.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Ue.prototype.focus = function(t) {
    p(
      this._fragmentFiber.child,
      !0,
      km,
      t,
      void 0,
      void 0
    );
  };
  function km(t, e) {
    return t.tag === 6 ? !1 : (t = P(t), Vg(t, e));
  }
  Ue.prototype.focusLast = function(t) {
    var e = [];
    p(
      this._fragmentFiber.child,
      !0,
      Tr,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !km(e[l], t); l--) ;
  };
  function Tr(t, e) {
    return e.push(t), !1;
  }
  Ue.prototype.blur = function() {
    var t = O(
      this._fragmentFiber
    );
    t !== null && (t = P(t), t = si(t).activeElement, t !== null && p(
      this._fragmentFiber.child,
      !1,
      Dg,
      t,
      void 0,
      void 0
    ));
  };
  function Dg(t, e) {
    return t.tag === 6 ? !1 : (t = P(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Ue.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), p(
      this._fragmentFiber.child,
      !1,
      Rg,
      t,
      void 0,
      void 0
    );
  };
  function Rg(t, e) {
    return t.tag === 6 || (t = P(t), e.observe(t)), !1;
  }
  Ue.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), p(
        this._fragmentFiber.child,
        !1,
        Ug,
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
  function Ug(t, e) {
    return t.tag === 6 || (t = P(t), e.unobserve(t)), !1;
  }
  var Pe = [], Mr = !1;
  function Hg(t, e, l) {
    Pe.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Mr || (Mr = !0, Zg(function() {
      Mr = !1;
      var a = Pe;
      Pe = [];
      for (var n = 0; n < a.length; n++) {
        var i = a[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Ue.prototype.getClientRects = function() {
    var t = [];
    return p(
      this._fragmentFiber.child,
      !1,
      Bg,
      t,
      void 0,
      void 0
    ), t;
  };
  function Bg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = P(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Ue.prototype.getRootNode = function(t) {
    var e = O(
      this._fragmentFiber
    );
    return e === null ? this : P(e).getRootNode(t);
  }, Ue.prototype.compareDocumentPosition = function(t) {
    var e = O(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    p(
      this._fragmentFiber.child,
      !1,
      Tr,
      l,
      void 0,
      void 0
    );
    var a = P(e);
    if (l.length === 0) {
      if (l = a, H(this._fragmentFiber)) {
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = B(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = P(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = P(l[0]), n = P(l[l.length - 1]);
    var i = H(this._fragmentFiber) ? e.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = e.compareDocumentPosition(t), r = n.compareDocumentPosition(t), f = c & Node.DOCUMENT_POSITION_CONTAINED_BY || r & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return r = a && i && c & Node.DOCUMENT_POSITION_FOLLOWING && r & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || i && n === t || f || r ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !i && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Lg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Lg(t, e, l, a, n) {
    var i = ca(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!i)
        t: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === e || i.alternate === e)) {
              l = !0;
              break t;
            }
            i = i.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = n.ownerDocument, n === i || n === i.documentElement || n === i.body;
      t: {
        for (i = e, e = O(e); i !== null; ) {
          if (!(i.tag !== 5 && i.tag !== 3 && i.tag !== 27 || i !== e && i.alternate !== e)) {
            i = !0;
            break t;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === l) && (e = xt(
      l,
      i,
      ut
    ), e === null ? e = !1 : (p(
      e,
      !0,
      tt,
      i,
      l
    ), i = v, v = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === a) && (e = xt(
      a,
      i,
      ut
    ), e === null ? e = !1 : (p(
      e,
      !0,
      F,
      i,
      a
    ), i = v, lt = v = null, e = i !== null)), e) : !1;
  }
  function Fm(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Ue.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    p(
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
      if (a = l ? a[1] || a[0] || O(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = P(a), Fm(t, l);
        return;
      }
      if (a = P(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = P(n), Fm(n, l)) : P(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function Yg(t, e) {
    return t = P(t), Wm(t, e), !1;
  }
  function Wm(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function $m(t, e) {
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
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      for (var c = 0, r = 0; r < Pe.length; r++) {
        var f = Pe[r];
        (f.fragmentInstance !== e || f.observer !== i || f.instance !== t) && (Pe[c++] = f);
      }
      Pe.length = c, i.observe(t);
    }), Wm(t, e));
  }
  function qg(t, e) {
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
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? Hg(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Or(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Or(l), Ci(l);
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
  function Gg(t, e, l, a) {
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
              if (i = t.getAttribute("rel"), i === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (i !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (i = t.getAttribute("src"), (i !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === i)
          return t;
      } else return t;
      if (t = Ze(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Xg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Ze(t.nextSibling), t === null)) return null;
    return t;
  }
  function Im(t, e) {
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
  function Qg(t, e) {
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
  var Cr = null;
  function Pm(t) {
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
  function th(t) {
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
  function Vg(t, e) {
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
  function Zg(t) {
    qm(function() {
      qm(function(e) {
        return t(e);
      });
    });
  }
  function eh(t, e, l) {
    switch (e = si(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(o(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(o(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function lh(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Ht(t, e, a, null, xg, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === tl && (t.onclick = null), Ci(t);
  }
  function _r(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Ci(t);
  }
  var Ke = /* @__PURE__ */ new Map(), ah = /* @__PURE__ */ new Set();
  function ri(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ml = mt.d;
  mt.d = {
    f: Kg,
    r: Jg,
    D: kg,
    C: Fg,
    L: Wg,
    m: $g,
    X: Pg,
    S: Ig,
    M: ty
  };
  function Kg() {
    var t = Ml.f(), e = Du();
    return t || e;
  }
  function Jg(t) {
    var e = wa(t);
    e !== null && e.tag === 5 && e.type === "form" ? id(e) : Ml.r(t);
  }
  var vn = typeof document > "u" ? null : document;
  function nh(t, e, l) {
    var a = vn;
    if (a && typeof e == "string" && e) {
      var n = Le(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), ah.has(n) || (ah.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), oe(e, "link", t), ee(e), a.head.appendChild(e)));
    }
  }
  function kg(t) {
    Ml.D(t), nh("dns-prefetch", t, null);
  }
  function Fg(t, e) {
    Ml.C(t, e), nh("preconnect", t, e);
  }
  function Wg(t, e, l) {
    Ml.L(t, e, l);
    var a = vn;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Le(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Le(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Le(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Le(t) + '"]';
      var i = n;
      switch (e) {
        case "style":
          i = gn(t);
          break;
        case "script":
          i = yn(t);
      }
      if (!(Ke.has(i) || (t = W(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ke.set(i, t), a.querySelector(n) !== null || e === "style" && a.querySelector(oi(i)) || e === "script" && a.querySelector(fi(i))))) {
        var c = a.createElement("link");
        oe(c, "link", t), e === "style" && (c[zi] = !0, c.onload = c.onerror = function() {
          go(c);
        }), ee(c), a.head.appendChild(c);
      }
    }
  }
  function $g(t, e) {
    Ml.m(t, e);
    var l = vn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Le(a) + '"][href="' + Le(t) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = yn(t);
      }
      if (!Ke.has(i) && (t = W({ rel: "modulepreload", href: t }, e), Ke.set(i, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(fi(i)))
              return;
        }
        a = l.createElement("link"), oe(a, "link", t), ee(a), l.head.appendChild(a);
      }
    }
  }
  function Ig(t, e, l) {
    Ml.S(t, e, l);
    var a = vn;
    if (a && t) {
      var n = Da(a).hoistableStyles, i = gn(t);
      e = e || "default";
      var c = n.get(i);
      if (!c) {
        var r = { loading: 0, preload: null };
        if (c = a.querySelector(
          oi(i)
        ))
          r.loading = 5;
        else {
          t = W(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ke.get(i)) && wr(t, l);
          var f = c = a.createElement("link");
          ee(f), oe(f, "link", t), f._p = new Promise(function(S, T) {
            f.onload = S, f.onerror = T;
          }), f.addEventListener("load", function() {
            r.loading |= 1;
          }), f.addEventListener("error", function() {
            r.loading |= 2;
          }), r.loading |= 4, qu(c, e, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: r
        }, n.set(i, c);
      }
    }
  }
  function Pg(t, e) {
    Ml.X(t, e);
    var l = vn;
    if (l && t) {
      var a = Da(l).hoistableScripts, n = yn(t), i = a.get(n);
      i || (i = l.querySelector(fi(n)), i || (t = W({ src: t, async: !0 }, e), (e = Ke.get(n)) && Dr(t, e), i = l.createElement("script"), ee(i), oe(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function ty(t, e) {
    Ml.M(t, e);
    var l = vn;
    if (l && t) {
      var a = Da(l).hoistableScripts, n = yn(t), i = a.get(n);
      i || (i = l.querySelector(fi(n)), i || (t = W({ src: t, async: !0, type: "module" }, e), (e = Ke.get(n)) && Dr(t, e), i = l.createElement("script"), ee(i), oe(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function ih(t, e, l, a) {
    var n = (n = vt.current) ? ri(n) : null;
    if (!n) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = gn(l.href), e = Da(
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
          var i = Da(
            n
          ).hoistableStyles, c = i.get(t);
          if (c || (n = n.ownerDocument || n, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, c), (i = n.querySelector(
            oi(t)
          )) ? i._p || (c.instance = i, c.state.loading = 5) : (i = Ke.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ke.set(t, i)), ey(
            n,
            t,
            i,
            c.state
          ))), e && a === null)
            throw Error(o(528, ""));
          return c;
        }
        if (e && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = yn(l), e = Da(
          n
        ).hoistableScripts, a = e.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, t));
    }
  }
  function gn(t) {
    return 'href="' + Le(t) + '"';
  }
  function oi(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function uh(t) {
    return W({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function ey(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[zi] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[zi] = !0, e.onload = e.onerror = go.bind(null, e), oe(e, "link", l), ee(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function yn(t) {
    return '[src="' + Le(t) + '"]';
  }
  function fi(t) {
    return "script[async]" + t;
  }
  function ch(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Le(l.href) + '"]'
          );
          if (a)
            return e.instance = a, ee(a), a;
          var n = W({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), ee(a), oe(a, "style", n), qu(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = gn(l.href);
          var i = t.querySelector(
            oi(n)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, ee(i), i;
          a = uh(l), (n = Ke.get(n)) && wr(a, n), i = (t.ownerDocument || t).createElement("link"), ee(i);
          var c = i;
          return c._p = new Promise(function(r, f) {
            c.onload = r, c.onerror = f;
          }), oe(i, "link", a), e.state.loading |= 4, qu(i, l.precedence, t), e.instance = i;
        case "script":
          return i = yn(l.src), (n = t.querySelector(
            fi(i)
          )) ? (e.instance = n, ee(n), n) : (a = l, (n = Ke.get(i)) && (a = W({}, l), Dr(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), ee(n), oe(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, qu(a, l.precedence, t));
    return e.instance;
  }
  function qu(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, c = 0; c < a.length; c++) {
      var r = a[c];
      if (r.dataset.precedence === e) i = r;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function wr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Dr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Gu = null;
  function sh(t, e, l) {
    if (Gu === null) {
      var a = /* @__PURE__ */ new Map(), n = Gu = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Gu, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[Mn] || i[ie] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = i.getAttribute(e) || "";
        c = t + c;
        var r = a.get(c);
        r ? r.push(i) : a.set(c, [i]);
      }
    }
    return a;
  }
  function Rr(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function ly(t, e, l) {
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
  function rh(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function oh(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function fh(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function dh(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += fh(e), t.suspenseyImages.push(e)), t = iy.bind(t), e.decode().then(t, t));
  }
  function ay(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = gn(a.href), i = e.querySelector(
          oi(n)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = di.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, ee(i);
          return;
        }
        i = e.ownerDocument || e, a = uh(a), (n = Ke.get(n)) && wr(a, n), i = i.createElement("link"), ee(i);
        var c = i;
        c._p = new Promise(function(r, f) {
          c.onload = r, c.onerror = f;
        }), oe(i, "link", a), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = di.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Xu = 0;
  function ny(t, e) {
    return t.stylesheets && t.count === 0 && Vu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Vu(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Xu === 0 && (Xu = 62500 * jg());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Vu(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > Xu ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function mh(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Vu(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function di() {
    this.count--, mh(this);
  }
  function iy() {
    this.imgCount--, mh(this);
  }
  var Qu = null;
  function Vu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Qu = /* @__PURE__ */ new Map(), e.forEach(uy, t), Qu = null, di.call(t));
  }
  function uy(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Qu.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Qu.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var c = n[i];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (l.set(c.dataset.precedence, c), a = c);
        }
        a && l.set(null, a);
      }
      n = e.instance, c = n.getAttribute("data-precedence"), i = l.get(c) || a, i === a && l.set(null, n), l.set(c, n), this.count++, a = di.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var pn = {
    $$typeof: I,
    Provider: null,
    Consumer: null,
    _currentValue: de,
    _currentValue2: de,
    _threadCount: 0
  };
  function cy(t, e, l, a, n, i, c, r, f) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = hc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = hc(0), this.hiddenUpdates = hc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function hh(t, e, l, a, n, i, c, r, f, S, T, C) {
    return t = new cy(
      t,
      e,
      l,
      c,
      f,
      S,
      T,
      C,
      r
    ), e = 1, i === !0 && (e |= 24), i = xe(3, null, null, e), t.current = i, i.stateNode = t, e = Fc(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, Pc(i), t;
  }
  function vh(t) {
    return t ? (t = Qa, t) : Qa;
  }
  function gh(t, e, l, a, n, i) {
    n = vh(n), a.context === null ? a.context = n : a.pendingContext = n, a = Gl(e), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = Xl(t, a, e), l !== null && (Ee(l, t, e), Qn(l, t, e));
  }
  function yh(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Ur(t, e) {
    yh(t, e), (t = t.alternate) && yh(t, e);
  }
  function ph(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = fa(t, 67108864);
      e !== null && Ee(e, t, 67108864), Ur(t, 67108864);
    }
  }
  function bh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Re();
      e = vc(e);
      var l = fa(t, e);
      l !== null && Ee(l, t, e), Ur(t, e);
    }
  }
  var bn = !0;
  function sy(t, e, l, a) {
    var n = at.T;
    at.T = null;
    var i = mt.p;
    try {
      mt.p = 2, Hr(t, e, l, a);
    } finally {
      mt.p = i, at.T = n;
    }
  }
  function ry(t, e, l, a) {
    var n = at.T;
    at.T = null;
    var i = mt.p;
    try {
      mt.p = 8, Hr(t, e, l, a);
    } finally {
      mt.p = i, at.T = n;
    }
  }
  function Hr(t, e, l, a) {
    if (bn) {
      var n = Br(a);
      if (n === null)
        yr(
          t,
          e,
          a,
          Zu,
          l
        ), Sh(t, a);
      else if (fy(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (Sh(t, a), e & 4 && -1 < oy.indexOf(t)) {
        for (; n !== null; ) {
          var i = wa(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var c = ua(i.pendingLanes);
                  if (c !== 0) {
                    var r = i;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; c; ) {
                      var f = 1 << 31 - Oe(c);
                      r.entanglements[1] |= f, c &= ~f;
                    }
                    ol(i), (wt & 6) === 0 && (Cu = Te() + 500, ii(0));
                  }
                }
                break;
              case 31:
              case 13:
                r = fa(i, 2), r !== null && Ee(r, i, 2), Du(), Ur(i, 2);
            }
          if (i = Br(a), i === null && yr(
            t,
            e,
            a,
            Zu,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else
        yr(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Br(t) {
    return t = jc(t), Lr(t);
  }
  var Zu = null;
  function Lr(t) {
    if (Zu = null, t = ca(t), t !== null) {
      var e = M(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = L(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = Y(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Zu = t, null;
  }
  function xh(t) {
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
        switch (jv()) {
          case ao:
            return 2;
          case no:
            return 8;
          case Ei:
          case Nv:
            return 32;
          case io:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Yr = !1, ta = null, ea = null, la = null, mi = /* @__PURE__ */ new Map(), hi = /* @__PURE__ */ new Map(), aa = [], oy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Sh(t, e) {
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
        mi.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        hi.delete(e.pointerId);
    }
  }
  function vi(t, e, l, a, n, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, e !== null && (e = wa(e), e !== null && ph(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function fy(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return ta = vi(
          ta,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return ea = vi(
          ea,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return la = vi(
          la,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return mi.set(
          i,
          vi(
            mi.get(i) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, hi.set(
          i,
          vi(
            hi.get(i) || null,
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
  function jh(t) {
    var e = ca(t.target);
    if (e !== null) {
      var l = M(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = L(l), e !== null) {
            t.blockedOn = e, mo(t.priority, function() {
              bh(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = Y(l), e !== null) {
            t.blockedOn = e, mo(t.priority, function() {
              bh(l);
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
  function Ku(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Br(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Sc = a, l.target.dispatchEvent(a), Sc = null;
      } else
        return e = wa(l), e !== null && ph(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function Nh(t, e, l) {
    Ku(t) && l.delete(e);
  }
  function dy() {
    Yr = !1, ta !== null && Ku(ta) && (ta = null), ea !== null && Ku(ea) && (ea = null), la !== null && Ku(la) && (la = null), mi.forEach(Nh), hi.forEach(Nh);
  }
  function Ju(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Yr || (Yr = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      dy
    )));
  }
  var ku = null;
  function Eh(t) {
    ku !== t && (ku = t, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        ku === t && (ku = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Lr(a || l) === null)
              continue;
            break;
          }
          var i = wa(l);
          i !== null && (t.splice(e, 3), e -= 3, xs(
            i,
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
    function e(f) {
      return Ju(f, t);
    }
    ta !== null && Ju(ta, t), ea !== null && Ju(ea, t), la !== null && Ju(la, t), mi.forEach(e), hi.forEach(e);
    for (var l = 0; l < aa.length; l++) {
      var a = aa[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < aa.length && (l = aa[0], l.blockedOn === null); )
      jh(l), l.blockedOn === null && aa.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], c = n[be] || null;
        if (typeof i == "function")
          c || Eh(l);
        else if (c) {
          var r = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, c = i[be] || null)
              r = c.formAction;
            else if (Lr(n) !== null) continue;
          } else r = c.action;
          typeof r == "function" ? l[a + 1] = r : (l.splice(a, 3), a -= 3), Eh(l);
        }
      }
  }
  function Th() {
    function t(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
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
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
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
  function qr(t) {
    this._internalRoot = t;
  }
  Fu.prototype.render = qr.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var l = e.current, a = Re();
    gh(l, a, t, e, null, null);
  }, Fu.prototype.unmount = qr.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      gh(t.current, 2, null, t, null, null), Du(), e[_a] = null;
    }
  };
  function Fu(t) {
    this._internalRoot = t;
  }
  Fu.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = fo();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < aa.length && e !== 0 && e < aa[l].priority; l++) ;
      aa.splice(l, 0, t), l === 0 && jh(t);
    }
  };
  var Mh = d.version;
  if (Mh !== "19.3.1")
    throw Error(
      o(
        527,
        Mh,
        "19.3.1"
      )
    );
  mt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = Q(e), t = t !== null ? _(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var my = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: at,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Wu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Wu.isDisabled && Wu.supportsFiber)
      try {
        Nn = Wu.inject(
          my
        ), Me = Wu;
      } catch {
      }
  }
  return yi.createRoot = function(t, e) {
    if (!j(t)) throw Error(o(299));
    var l = !1, a = "", n = vd, i = gd, c = yd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError)), e = hh(
      t,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      i,
      c,
      Th
    ), t[_a] = e.current, gr(t), new qr(e);
  }, yi.hydrateRoot = function(t, e, l) {
    if (!j(t)) throw Error(o(299));
    var a = !1, n = "", i = vd, c = gd, r = yd, f = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (c = l.onCaughtError), l.onRecoverableError !== void 0 && (r = l.onRecoverableError), l.formState !== void 0 && (f = l.formState)), e = hh(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      f,
      i,
      c,
      r,
      Th
    ), e.context = vh(null), l = e.current, a = Re(), a = vc(a), n = Gl(a), n.callback = null, Xl(l, n, a), l = a, e.current.lanes = l, Tn(e, l), ol(e), t[_a] = e.current, gr(t), new Fu(e);
  }, yi.version = "19.3.1", yi;
}
var Hh;
function jy() {
  if (Hh) return Qr.exports;
  Hh = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (d) {
        console.error(d);
      }
  }
  return s(), Qr.exports = Sy(), Qr.exports;
}
var Ny = jy();
const pi = `function solve(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
}`, Bh = [
  { name: "Arrays", x: 70, y: 70, line: "main" },
  { name: "Strings", x: 250, y: 70, line: "main" },
  { name: "Hashing", x: 430, y: 70, line: "main" },
  { name: "Stacks", x: 610, y: 70, line: "main" },
  { name: "Binary search", x: 770, y: 70, line: "main" },
  { name: "Linked lists", x: 250, y: 170, line: "exp" },
  { name: "Trees", x: 430, y: 170, line: "exp" },
  { name: "Dynamic programming", x: 650, y: 170, line: "exp" }
];
function Ey({ paused: s }) {
  const d = R.useRef(null), g = R.useRef(null), [o, j] = R.useState(!1), [M, L] = R.useState(0);
  R.useEffect(() => {
    const U = new IntersectionObserver(
      (Q) => {
        for (const _ of Q)
          _.isIntersecting && (_.target.classList.add("seen"), _.target === g.current && j(!0), U.unobserve(_.target));
      },
      { threshold: 0.15 }
    );
    return d.current?.querySelectorAll("section").forEach((Q) => U.observe(Q)), () => U.disconnect();
  }, []), R.useEffect(() => {
    const U = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (s || U) {
      L(pi.length);
      return;
    }
    if (!o) return;
    let Q = 0;
    const _ = window.setInterval(() => {
      Q = Math.min(pi.length, Q + 4), L(Q), Q >= pi.length && clearInterval(_);
    }, 32);
    return () => clearInterval(_);
  }, [o, s]);
  const Y = M >= pi.length;
  return /* @__PURE__ */ u.jsx("section", { className: "guide", ref: d, "data-paused": s, children: /* @__PURE__ */ u.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ u.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((U) => /* @__PURE__ */ u.jsx("li", { children: U }, U)) }),
    /* @__PURE__ */ u.jsxs("section", { ref: g, className: "story-section", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "story-head", children: [
        /* @__PURE__ */ u.jsx("span", { className: "demo-badge", children: "Demo · Sample battle" }),
        /* @__PURE__ */ u.jsxs("h2", { children: [
          "Practice DSA, race a friend, ",
          /* @__PURE__ */ u.jsx("span", { children: "trade hints." })
        ] }),
        /* @__PURE__ */ u.jsx("p", { children: "Same problem, same clock. Watch a sample round play out from first keystroke to finish." })
      ] }),
      /* @__PURE__ */ u.jsxs(
        "div",
        {
          className: "story-stage",
          "data-active": o,
          "data-done": Y,
          children: [
            /* @__PURE__ */ u.jsxs("div", { className: "story-editor panel", children: [
              /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "1 · Code in 5 languages" }),
              /* @__PURE__ */ u.jsxs("pre", { className: "story-code", "aria-label": "Sample solution code", children: [
                pi.slice(0, M),
                !Y && !s && /* @__PURE__ */ u.jsx("span", { className: "caret-block" })
              ] })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "story-side", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "story-hint panel", children: [
                /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "2 · Hint in flight (Demo)" }),
                /* @__PURE__ */ u.jsxs("div", { className: "plane-lane", "aria-hidden": "true", children: [
                  /* @__PURE__ */ u.jsx("span", { children: "You" }),
                  /* @__PURE__ */ u.jsx("div", { className: "plane-wire", children: /* @__PURE__ */ u.jsx(
                    "svg",
                    {
                      className: "paper-plane",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      children: /* @__PURE__ */ u.jsx(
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
                  /* @__PURE__ */ u.jsx("span", { children: "Akira" })
                ] }),
                /* @__PURE__ */ u.jsx("p", { className: "bubble", children: "Akira · Try keeping seen numbers in a map." })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "story-race panel", children: [
                /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "3 · Live race progress (Demo)" }),
                /* @__PURE__ */ u.jsxs("div", { className: "story-track", children: [
                  /* @__PURE__ */ u.jsx("span", { children: "You" }),
                  /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx("span", { className: "story-train lead", children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
                    /* @__PURE__ */ u.jsx(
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
                    /* @__PURE__ */ u.jsx(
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
                /* @__PURE__ */ u.jsxs("div", { className: "story-track", children: [
                  /* @__PURE__ */ u.jsx("span", { children: "Akira" }),
                  /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx("span", { className: "story-train", children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
                    /* @__PURE__ */ u.jsx(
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
                    /* @__PURE__ */ u.jsx(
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
      /* @__PURE__ */ u.jsxs("div", { className: "story-cta", children: [
        /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#battles", children: "Try a sample battle →" }),
        /* @__PURE__ */ u.jsx("a", { className: "action secondary", href: "#tournaments", children: "Explore tournaments" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("section", { className: "metro-section", children: [
      /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "25 original problems" }),
      /* @__PURE__ */ u.jsx("h2", { children: "Topics on the practice line" }),
      /* @__PURE__ */ u.jsx("p", { children: "Follow the metro line from fundamentals to dynamic programming. Every problem includes examples, constraints, and five-language starters." }),
      /* @__PURE__ */ u.jsx("div", { className: "metro-wrap", children: /* @__PURE__ */ u.jsxs(
        "svg",
        {
          className: "metro-map",
          viewBox: "0 0 860 220",
          role: "img",
          "aria-label": "Metro map of 8 DSA problem topics",
          children: [
            /* @__PURE__ */ u.jsx(
              "path",
              {
                className: "metro-line main",
                d: "M70 70 H770",
                fill: "none",
                strokeWidth: "6",
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ u.jsx(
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
            Bh.map((U) => /* @__PURE__ */ u.jsxs("g", { className: "metro-station", children: [
              /* @__PURE__ */ u.jsx(
                "circle",
                {
                  cx: U.x,
                  cy: U.y,
                  r: "10",
                  className: "station-dot " + U.line
                }
              ),
              /* @__PURE__ */ u.jsx(
                "text",
                {
                  x: U.x,
                  y: U.y + (U.y < 120 ? -22 : 28),
                  textAnchor: "middle",
                  children: U.name
                }
              )
            ] }, U.name))
          ]
        }
      ) }),
      /* @__PURE__ */ u.jsx("ul", { className: "metro-chips", "aria-label": "Problem topics", children: Bh.map((U) => /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsx("a", { href: "#problems", children: U.name }) }, U.name)) })
    ] }),
    /* @__PURE__ */ u.jsxs("section", { children: [
      /* @__PURE__ */ u.jsx("h2", { children: "FAQ" }),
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
      ].map(([U, Q]) => /* @__PURE__ */ u.jsxs("details", { children: [
        /* @__PURE__ */ u.jsx("summary", { children: U }),
        /* @__PURE__ */ u.jsx("p", { children: Q })
      ] }, U))
    ] }),
    /* @__PURE__ */ u.jsxs("section", { children: [
      /* @__PURE__ */ u.jsx("h2", { children: "One problem closer." }),
      /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#problems", children: "Start practicing →" })
    ] }),
    /* @__PURE__ */ u.jsxs("footer", { children: [
      /* @__PURE__ */ u.jsxs("a", { className: "brand", href: "#home", children: [
        /* @__PURE__ */ u.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
        " CodeKar"
      ] }),
      /* @__PURE__ */ u.jsx("a", { href: "#problems", children: "Practice" }),
      /* @__PURE__ */ u.jsx("a", { href: "#history", children: "Submissions" }),
      /* @__PURE__ */ u.jsx(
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
function Ty(s, d, g) {
  const o = s.getContext("2d"), j = matchMedia("(prefers-reduced-motion: reduce)");
  let M = !1, L = !1, Y, U, Q = 0;
  const _ = [0, 1].map((G) => Array.from({ length: G ? 86 : 245 }, () => [Math.random() * 1910, Math.random() * 1e3, Math.random()]));
  function p(G, ft) {
    const X = ft === 1;
    o.strokeStyle = X ? "#aadfff55" : "#86bfff33", o.lineWidth = X ? 1.7 : 1, o.beginPath();
    for (const [q, b, k] of _[ft]) {
      const V = (b + G * ((X ? 750 : 330) + k * 130)) % 1e3, I = q - V * 0.21, A = (X ? 25 : 10) + k * 9;
      o.moveTo(I, V), o.lineTo(I - A * 0.21, V + A);
    }
    if (o.stroke(), o.lineWidth = 1, !!X)
      for (let q = 0; q < 16; q++) {
        const b = (G * 2.8 + q * 0.731) % 1;
        if (b > 0.56) continue;
        const k = 154 + q * 67 % 352, V = 854 - (k - 154) * 0.035;
        for (const I of [-1, 1]) B(k + I * b * 12, V - 65 * b * (0.56 - b), 3, 2, "#c1eaff99");
      }
  }
  function O(G) {
    for (let ft = 0; ft < 26; ft++) {
      const X = 26 + ft % 5 * 7, q = G * 1.6 + ft * 3, b = (ft * 173 + G * X) % 980, k = (ft * 719 + G * X * 1.5) % 1760 + Math.sin(q) * 13 - 44, V = 2 + Math.abs(Math.cos(q)) * 6;
      B(k, b, V, 4, "#ea7586bb"), B(k + 2, b - 2, V * 0.6, 3, "#ffced3");
    }
  }
  let H = -1;
  function B(G, ft, X, q, b) {
    o.fillStyle = b, o.fillRect(Math.round(G), Math.round(ft), Math.round(X), Math.round(q));
  }
  function J(G, ft, X, q) {
    const b = o.createRadialGradient(G, ft, 0, G, ft, X);
    b.addColorStop(0, q), b.addColorStop(1, "transparent"), o.fillStyle = b, o.fillRect(G - X, ft - X, X * 2, X * 2);
  }
  function P(G, ft, X, q, b) {
    const k = Math.floor(G * 12) % 6, V = Math.max(0, 1 - Math.abs(b - Math.round(b)) * 6), I = V * (2 - V) * 6, A = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][k], D = "#080e21", K = "#8296b9", st = "#253755";
    o.save(), o.translate(ft, X), o.scale(q / 34, q / 34), B(-6, -1, 12, 1, "#0008"), o.translate(0, -I - (k % 3 === 0 ? 1 : 0));
    function rt(yt, dt, Et, m, w) {
      const nt = Math.max(Math.abs(Et - yt), Math.abs(m - dt));
      for (let ct = 0; ct <= nt; ct++) B(yt + (Et - yt) * ct / nt, dt + (m - dt) * ct / nt, 3, 3, w);
    }
    for (const yt of [0, 2]) {
      const dt = A[yt], Et = Math.round(dt / 2) + 1, m = yt ? D : st;
      rt(-2, -8, Et, -6, m), rt(Et, -6, dt, A[yt + 1] - 3, m), B(dt, A[yt + 1] - 1, 4, 1, K);
    }
    rt(-2, -9, 1, -13, D), rt(1, -12, -6, -10, st), B(-3, -9, 6, 2, "#c23322"), B(0, -18, 7, 6, D), B(1, -19, 5, 1, K), B(1, -16, 6, 2, "#f4a55c"), B(4, -16, 2, 1, "white"), B(-1, -13, 6, 2, "#ff492a");
    for (let yt = 0; yt < 13; yt++) {
      const dt = -13 - yt * 0.21 + Math.sin(G * 10 - yt * 0.6) * yt * 0.11;
      B(-yt, dt, 1, 2, yt < 7 ? "#ff5531" : "#dc2814");
    }
    rt(2, -11, 5, -9, st), B(6, -11, 2, 3, D), o.restore();
  }
  function v(G, ft) {
    const X = (G + 8) % 24, q = Math.floor((G + 8) / 24);
    d && X >= 6 && H !== q && (H = q, g(q));
    const b = 3.04 - X * 0.19;
    if (b < -1.65) return;
    const k = (D) => 590 + 940 / Math.max(0.77, D), V = (D) => 710 + (D - 590) * 0.051, I = (D) => (D - 590) * 0.205;
    function A(D, K, st, rt, yt) {
      o.fillStyle = yt, o.beginPath(), o.moveTo(D, V(D) - I(D) * st), o.lineTo(K, V(K) - I(K) * st), o.lineTo(K, V(K) - I(K) * rt), o.lineTo(D, V(D) - I(D) * rt), o.closePath(), o.fill();
    }
    o.save(), o.beginPath(), o.rect(590, 440, 903, 330), o.clip(), o.globalAlpha = Math.min(1, X / 2);
    for (let D = 8; D >= 0; D--) {
      const K = b + D * 0.31, st = k(K), rt = k(K + 0.305);
      if (rt >= 1493) continue;
      const yt = (dt) => rt + (st - rt) * dt;
      A(rt, st, 1, 0, ft ? "#acb9be" : "#475568"), A(rt, st, 1, 0.97, "#bec7ce"), A(rt, st, 0.94, 0.88, "#253040"), A(rt, st, 0.25, 0.18, "#ec4931"), A(rt, st, 0.1, 0, "#142331");
      for (let dt = 0; dt < 9; dt++) {
        const Et = yt((dt + 0.14) / 9), m = yt((dt + 0.92) / 9);
        dt % 3 === 0 && A(Et, m, 0.86, 0.12, "#273648"), A(Et, m, 0.78, 0.41, "#0c1625"), A(Et + 1, m - 1, 0.75, 0.44, ft ? "#485c74" : dt % 2 ? "#ffda98" : "#ffba77"), A(Et, m, 0.56, 0.53, "#533c4477"), A((Et + m) / 2, (Et + m) / 2 + 1, 0.77, 0.42, "#242733"), !ft && dt % 3 === 1 && A(Et + 2, m - 2, 0.53, 0.44, "#6c4540");
      }
      if (D === 0) {
        const dt = I(st), Et = dt * 0.72, m = V(st) - dt;
        B(st, m, Et, dt, "#253340"), B(st + 2, m + 3, Et - 4, dt * 0.69, "#080f1c"), B(st + Et * 0.21, m + dt * 0.065, Et * 0.58, dt * 0.067, "#fa603f"), B(st, m + dt * 0.73, Et, dt * 0.09, "#fa4425");
        for (const w of [0.07, 0.57])
          B(st + w * Et, m + dt * 0.2, Et * 0.36, dt * 0.37, "#18283b"), B(st + w * Et, m + dt * 0.7, Et * 0.24, dt * 0.09, "#fff1cf"), J(st + (w + 0.12) * Et, m + dt * 0.75, Et * 0.38, "#ff9556cc");
      }
    }
    if (d) {
      const D = 4.25 - X * 0.31, K = k(b + D * 0.31);
      D > 0 && K < 1470 && P(G, K, V(K) - I(K), I(K), D);
    }
    o.restore();
  }
  function lt(G, ft) {
    if (ft) return;
    const X = 520 + (G + 6) % 27 * 34, q = 205 - (X - 520) * 0.157;
    if (!(X >= 1220)) {
      o.save(), o.globalAlpha = Math.max(0, Math.min(1, (X - 520) / 130, (1220 - X) / 80));
      for (let b = 0; b < 12; b++) B(X - 9 - b * 5, q + 2 + b * 0.8, 5, 1, "#d2e5ff" + (85 - b * 6).toString(16).padStart(2, "0"));
      B(X - 10, q, 21, 3, "#111e32"), B(X - 9, q - 4, 3, 5, "#111e32"), B(X - 3, q - 3, 5, 9, "#111e32"), B(X + 9, q, 3, 2, "#ffeed5"), G % 1.8 < 0.24 && (B(X - 10, q - 5, 3, 3, "#ff5037"), J(X - 9, q - 4, 12, "#ff5037bb")), o.restore();
    }
  }
  function tt(G) {
    const ft = document.documentElement.dataset.theme === "light";
    o.clearRect(0, 0, 1672, 941), d && lt(G, ft), ft || p(G, 0), v(G, ft);
    for (let X = 0; X < 17; X++) {
      const q = 739 + Math.sin(X * 0.27 - G * 3) * X * 0.42;
      B(208 - X * 2, q, 2, 12 - X * 0.6, ft ? "#cc2716" : "#b92114"), B(208 - X * 2, q, 2, 2, "#ff4627");
    }
    if (ft) {
      O(G);
      for (let X = 0; X < 5; X++) {
        const q = (G * 38 + 710 + X * 25) % 1800, b = 145 + Math.abs(X - 2) * 12, k = Math.sin(G * 6 + X) * 6;
        o.strokeStyle = "#2f4567", o.lineWidth = 2, o.beginPath(), o.moveTo(q - 8, b + k), o.lineTo(q, b), o.lineTo(q + 8, b + k), o.stroke(), o.lineWidth = 1;
      }
    } else {
      o.globalAlpha = 0.68 + 0.23 * Math.sin(G * 2.4) + 0.08 * Math.sin(G * 13), J(1474, 350, 124, "#ff301642");
      for (let X = 0; X < 10; X++) {
        const q = 745 + X * 76, b = 741 + (q - 745) * 0.082;
        o.globalAlpha = 0.25 + 0.2 * Math.sin(G * 3 + X * 1.7), B(q, b, 7, 5, "#ffc496"), B(q - 2, b + 8, 11, 2, "#ff835c");
      }
      o.globalAlpha = 0.45 + 0.3 * Math.cos(G * 2.3), J(307, 627, 32, "#ff472f"), J(1233, 29, 18, "#ff4828"), o.globalAlpha = 1, p(G, 1);
    }
  }
  function F(G) {
    G - U >= 30 && (Q += Math.min(G - U, 90) / 1e3 * (d ? 1 : 0.5), U = G, tt(Q)), Y = requestAnimationFrame(F);
  }
  function ut() {
    cancelAnimationFrame(Y);
    const G = M || j.matches || !L || document.hidden;
    tt(Q), U = performance.now(), G || (Y = requestAnimationFrame(F));
  }
  const xt = new IntersectionObserver(([G]) => {
    L = G.isIntersecting, ut();
  });
  xt.observe(s);
  const W = new MutationObserver(ut);
  return W.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", ut), j.addEventListener("change", ut), ut(), { pause(G) {
    M = G, ut();
  }, dispose() {
    cancelAnimationFrame(Y), xt.disconnect(), W.disconnect(), document.removeEventListener("visibilitychange", ut), j.removeEventListener("change", ut);
  } };
}
var My = tv();
function Fr(s) {
  const d = (s % 24 + 24) % 24;
  return d >= 5 && d < 8 ? "sunrise" : d >= 8 && d < 17 ? "day" : d >= 17 && d < 19 ? "sunset" : "night";
}
function ev(s) {
  try {
    return localStorage.getItem("codekar:" + s);
  } catch {
    return null;
  }
}
const Iu = Fr((/* @__PURE__ */ new Date()).getHours()), tc = ev("theme");
let xi = tc === "light" ? "light" : tc === "dark" || Iu === "night" ? "dark" : "light", lv = tc === "light" ? Iu === "night" ? "day" : Iu : tc === "dark" ? "night" : Iu;
const Wr = /* @__PURE__ */ new Set();
function av(s) {
  return Wr.add(s), () => Wr.delete(s);
}
function nv() {
  return R.useSyncExternalStore(av, () => xi);
}
function Oy() {
  return R.useSyncExternalStore(av, () => lv);
}
function Ay() {
  const s = nv(), d = Oy(), [g, o] = R.useState(() => ev("dissolve") !== "false"), j = R.useRef(!1);
  R.useLayoutEffect(() => {
    document.documentElement.dataset.theme = s, document.documentElement.dataset.phase = d;
    try {
      localStorage.setItem("codekar:dissolve", String(g));
    } catch {
    }
  }, [s, d, g]);
  async function M(L) {
    if (j.current) return;
    const Y = () => {
      xi = xi === "light" ? "dark" : "light", lv = xi === "dark" ? "night" : Fr((/* @__PURE__ */ new Date()).getHours()) === "night" ? "day" : Fr((/* @__PURE__ */ new Date()).getHours());
      try {
        localStorage.setItem("codekar:theme", xi);
      } catch {
      }
      Wr.forEach((_) => _());
    };
    if (!g || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      Y();
      return;
    }
    j.current = !0;
    const U = zy(L.getBoundingClientRect()), Q = document.startViewTransition(() => My.flushSync(Y));
    try {
      await Q.ready, document.documentElement.animate(U, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await Q.finished;
      } finally {
        j.current = !1;
      }
    }
  }
  return [s, M, g, o];
}
function zy(s) {
  const d = innerWidth, g = innerHeight, o = Math.max(18, Math.ceil(Math.max(d, g) / 52)), j = s.left + s.width / 2, M = s.top + s.height / 2, L = Math.hypot(Math.max(j, d - j), Math.max(M, g - M)), Y = 26, U = Array.from(
    { length: Math.ceil(g / o) },
    (Q, _) => Array.from({ length: Math.ceil(d / o) }, (p, O) => {
      const H = Math.hypot(
        (O + 0.5) * o - j,
        (_ + 0.5) * o - M
      );
      return Math.min(1, 0.74 * H / L + 0.26 * Math.random());
    })
  );
  return Array.from({ length: Y + 1 }, (Q, _) => {
    let p = "M0 0Z";
    return U.forEach((O, H) => {
      let B = -1;
      for (let J = 0; J <= O.length; J++)
        J < O.length && O[J] <= _ / Y ? B < 0 && (B = J) : B >= 0 && (p += "M" + B * o + " " + H * o + "H" + J * o + "v" + o + "H" + B * o + "Z", B = -1);
    }), { clipPath: 'path("' + p + '")', easing: "steps(1, end)" };
  });
}
const Lh = [
  ["two-sum", "Two Sum", "Easy"],
  ["coin-change", "Coin Change", "Medium"],
  ["minimum-window", "Minimum Window", "Hard"],
  ["mirror-check", "Mirror Check", "Easy"]
];
function iv({
  home: s,
  paused: d,
  toggle: g
}) {
  const o = nv(), j = R.useRef(null), M = R.useRef(null), [L, Y] = R.useState(0), [U, Q, _] = Lh[L % Lh.length];
  R.useEffect(() => {
    const O = Ty(j.current, s, Y);
    return M.current = O, () => {
      O.dispose(), M.current = null;
    };
  }, [s]), R.useEffect(() => M.current?.pause(d), [d]);
  const p = d ? "Play animation" : "Pause animation";
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "city", "aria-hidden": "true", children: [
      /* @__PURE__ */ u.jsx(
        "img",
        {
          className: o === "light" ? "day" : "night",
          src: o === "light" ? "assets/sunrise.webp" : "assets/midnight-clean.webp",
          alt: "",
          fetchPriority: "high"
        }
      ),
      s && /* @__PURE__ */ u.jsx("span", { className: "robot-gaze" }),
      /* @__PURE__ */ u.jsx("canvas", { ref: j, id: "world", width: "1672", height: "941" })
    ] }),
    s && /* @__PURE__ */ u.jsx("a", { href: "#problem/" + U, className: "departure", children: /* @__PURE__ */ u.jsxs("span", { children: [
      "Next stop: ",
      Q,
      " · ",
      _
    ] }, L) }),
    /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": p,
        title: p,
        onClick: g,
        children: d ? "▶" : "Ⅱ"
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
function Cy({ paused: s }) {
  const [d, g] = R.useState(0), [o, j] = R.useState(!1);
  return R.useEffect(() => {
    if (s) return;
    const M = matchMedia("(prefers-reduced-motion: reduce)");
    let L;
    const Y = window.setInterval(() => {
      document.hidden || M.matches || (j(!0), L = window.setTimeout(() => {
        M.matches || g((U) => (U + 1) % Yh.length), j(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(Y), clearTimeout(L), j(!1);
    };
  }, [s]), /* @__PURE__ */ u.jsx("b", { id: "motivation", style: { opacity: o ? 0 : 1 }, children: Yh[d] });
}
let Ca = "", nc = "", to = 0, uv, cv;
function sv() {
  Ca && (ic(), window.dispatchEvent(new Event("signed-out")));
}
function za() {
  Ca && Date.now() >= to && sv();
}
function _y(s) {
  try {
    const d = s.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: g } = JSON.parse(atob(d));
    if (Number.isSafeInteger(g) && g * 1e3 > Date.now()) return g * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function ic() {
  clearTimeout(uv), clearTimeout(cv), to = 0, Ca = "", nc = "";
}
async function zl(s, d, g = !0, o = "") {
  g && za();
  const j = Ca, M = { Accept: "application/json, text/plain" };
  if (g) {
    if (!j) throw Error("Log in to continue.");
    M.Authorization = "Bearer " + j;
  }
  o && (M["X-Demo"] = o), d && (M["Content-Type"] = "application/json");
  let L;
  try {
    L = await fetch("/api/" + s, {
      method: d ? "POST" : "GET",
      body: JSON.stringify(d),
      headers: M,
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(s === "arena" && d?.action === "attempt" ? 32e3 : 15e3)
    });
  } catch {
    throw Error(s === "arena" ? "Local arena unavailable." : d && g ? "Could not confirm submission. Check My submissions before retrying." : "Could not reach CodeKar. Check your connection and try again.");
  }
  if (g && j !== Ca) throw Error("Session changed.");
  if (!L.ok)
    throw g && L.status === 401 && sv(), Error({
      400: "Check the fields and try again.",
      401: g ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[L.status] || "The server could not complete this request.");
  if (s === "auth/logout") return;
  if (d && s !== "auth/login" && s !== "arena") {
    if (L.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
    return;
  }
  if (!L.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
  let Y;
  try {
    Y = await L.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (g && j !== Ca) throw Error("Session changed.");
  return Y;
}
async function wy(s, d) {
  const g = await zl("arena", s, !d, d);
  if (g.error) throw Error(g.error);
  return g;
}
async function rv(s, d, g = () => !0) {
  const o = await zl("auth/login", { username: s, password: d }, !1);
  if (typeof o?.token != "string" || typeof o.username != "string" || !o.username)
    throw Error("Incomplete login response.");
  if (!g()) return;
  const j = _y(o.token);
  ic(), to = j;
  const M = j - Date.now();
  uv = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, M - 12e4)), cv = setTimeout(za, M + 10), Ca = o.token, nc = o.username;
}
const ov = (s) => zl("auth/register", s, !1), fv = () => zl("auth/logout", {});
function uc(s) {
  if (!s) throw Error("Unexpected data from CodeKar. Try again.");
}
const dv = (s) => Number.isSafeInteger(s) && s > 0, mv = (s) => ji(s?.slug) && typeof s.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(s.difficulty);
async function Dy() {
  const s = await zl("problems");
  return uc(Array.isArray(s) && s.every(mv)), s;
}
async function Ry() {
  const s = await zl("users/me/submissions");
  return uc(Array.isArray(s) && s.every((d) => dv(d?.id) && typeof d.language == "string" && typeof d.verdict == "string")), s;
}
async function Uy(s) {
  if (!dv(s)) throw Error("Invalid submission.");
  const d = await zl("submissions/" + s);
  return uc(d?.id === s && ji(d.problemSlug) && typeof d.code == "string"), d;
}
function ji(s) {
  return typeof s == "string" && /^[a-z0-9-]{1,220}$/i.test(s);
}
async function Hy(s) {
  if (!ji(s)) throw Error("Invalid problem link.");
  const d = await zl("problems/" + s);
  return uc(mv(d) && d.slug === s && typeof d.statement == "string"), d;
}
async function By(s, d, g) {
  if (!ji(s)) throw Error("Invalid problem.");
  await zl("problems/" + s + "/submissions", { language: d, code: g });
}
const Ly = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: wy,
  checkExpiry: za,
  clearSession: ic,
  history: Ry,
  listProblems: Dy,
  login: rv,
  logout: fv,
  problem: Hy,
  register: ov,
  submission: Uy,
  submit: By,
  get username() {
    return nc;
  },
  validSlug: ji
}, Symbol.toStringTag, { value: "Module" })), Pu = document.documentElement.dataset.preview === "true";
function Yy({ motion: s }) {
  return /* @__PURE__ */ u.jsxs("section", { className: s.paused ? "hero still" : "hero", children: [
    /* @__PURE__ */ u.jsx(iv, { home: !0, ...s }),
    /* @__PURE__ */ u.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ u.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ u.jsx(Cy, { paused: s.paused })
      ] }),
      /* @__PURE__ */ u.jsxs("h1", { className: "hero-title", children: [
        /* @__PURE__ */ u.jsx("strong", { children: "Less scroll." }),
        " ",
        /* @__PURE__ */ u.jsx("span", { children: "More code." })
      ] }),
      /* @__PURE__ */ u.jsx("p", { className: "hero-description", children: Pu ? "Practice in five languages. Try a battle against a simulated opponent." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
      /* @__PURE__ */ u.jsxs("div", { className: "hero-actions", children: [
        /* @__PURE__ */ u.jsx("a", { href: "#problems", className: "btn-primary", children: "Start practicing →" }),
        /* @__PURE__ */ u.jsx("a", { className: "btn-secondary", href: "#battles", children: "Try a battle" })
      ] })
    ] })
  ] });
}
function qy({
  signup: s,
  motion: d,
  notice: g,
  done: o
}) {
  const [j, M] = R.useState(!1), [L, Y] = R.useState(!1), [U, Q] = R.useState(g), _ = R.useRef(!0);
  R.useEffect(
    () => () => {
      _.current = !1;
    },
    []
  );
  async function p(O) {
    if (O.preventDefault(), j || Pu) return;
    const H = Object.fromEntries(new FormData(O.currentTarget)), B = String(H.password);
    if (!B.trim() || B.length < 8 || B.length > 24 || new TextEncoder().encode(B).length > 72) {
      Q(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), O.currentTarget.querySelector("#password")?.focus();
      return;
    }
    M(!0), Q("");
    try {
      s ? await ov(H) : await rv(H.username, B, () => _.current), _.current && o(s);
    } catch (J) {
      _.current && Q(String(J));
    } finally {
      _.current && M(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs("section", { id: "auth", children: [
    /* @__PURE__ */ u.jsx(iv, { home: !1, ...d }),
    /* @__PURE__ */ u.jsxs("div", { className: "auth-card", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ticket-line", children: [
        /* @__PURE__ */ u.jsx("img", { width: "36", height: "36", src: "assets/byte.svg", alt: "" }),
        /* @__PURE__ */ u.jsx("span", { children: "Practice club" })
      ] }),
      /* @__PURE__ */ u.jsx("h1", { id: "auth-title", children: s ? "Create account" : "Welcome back." }),
      /* @__PURE__ */ u.jsx("p", { id: "intro", children: Pu ? "Sign-in is unavailable on this preview. Continue as a guest." : s ? "Choose a username with letters, numbers or underscores." : "Log in to pick up where you left off." }),
      /* @__PURE__ */ u.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
        /* @__PURE__ */ u.jsx("b", { "aria-hidden": "true", children: "G" }),
        " Sign in with Google ",
        /* @__PURE__ */ u.jsx("small", { children: "Preview" })
      ] }),
      /* @__PURE__ */ u.jsxs("form", { onSubmit: p, method: "post", id: "credentials", children: [
        /* @__PURE__ */ u.jsxs("fieldset", { disabled: Pu || j, children: [
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Username",
            /* @__PURE__ */ u.jsx(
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
          s && /* @__PURE__ */ u.jsxs("label", { id: "email-row", children: [
            "Email",
            /* @__PURE__ */ u.jsx(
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
          /* @__PURE__ */ u.jsx("label", { htmlFor: "password", children: "Password" }),
          /* @__PURE__ */ u.jsxs("span", { className: "password", children: [
            /* @__PURE__ */ u.jsx(
              "input",
              {
                id: "password",
                type: L ? "text" : "password",
                required: !0,
                name: "password",
                minLength: 8,
                maxLength: 24,
                placeholder: "8–24 characters",
                autoComplete: s ? "new-password" : "current-password"
              }
            ),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                id: "show",
                "aria-controls": "password",
                onClick: () => Y(!L),
                "aria-label": L ? "Hide password" : "Show password",
                children: L ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ u.jsx("button", { className: "action primary", id: "authenticate", children: j ? "Please wait…" : s ? "Create account" : "Log in" })
        ] }),
        /* @__PURE__ */ u.jsx("p", { role: "status", id: "auth-status", children: U })
      ] }),
      /* @__PURE__ */ u.jsx("span", { id: "prompt", children: s ? "Already have an account?" : "New to CodeKar?" }),
      " ",
      /* @__PURE__ */ u.jsx("a", { id: "switch", href: s ? "#login" : "#signup", children: s ? "Log in" : "Create account" }),
      /* @__PURE__ */ u.jsx("div", { className: "ticket-bottom", children: /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#guest", children: "Continue as guest ↗" }) })
    ] })
  ] });
}
const Gy = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function Xy({
  page: s,
  session: d
}) {
  const [g, o] = R.useState(
    null
  ), [j, M, L, Y] = Ay(), U = R.useRef(null), Q = R.useRef(null), _ = R.useRef(null), p = R.useRef(null), [O, H] = R.useState({
    x: 0,
    visible: !1
  }), { username: B, guest: J, onLogout: P } = d, v = g === "profile" || g === "settings", lt = s === "studio" ? "problems" : s, tt = () => o(null);
  return R.useEffect(tt, [s, B]), R.useLayoutEffect(() => {
    const F = Q.current;
    if (!F) return;
    const ut = () => {
      const W = F.querySelector(
        'a[aria-current="page"]'
      );
      if (!W || F.offsetParent === null) {
        H((ft) => ft.visible ? { x: 0, visible: !1 } : ft);
        return;
      }
      const G = Math.round(W.offsetLeft + W.offsetWidth / 2);
      H({ x: G, visible: !0 });
    };
    ut();
    const xt = new ResizeObserver(ut);
    return xt.observe(F), () => xt.disconnect();
  }, [lt]), R.useEffect(() => {
    if (!g) return;
    function F(W) {
      U.current?.contains(W.target) || tt();
    }
    function ut(W) {
      W.key === "Escape" && (tt(), (g === "mobile" ? _ : p).current?.focus());
    }
    const xt = matchMedia("(max-width: 1020px)");
    return xt.addEventListener("change", tt), document.addEventListener("pointerdown", F), document.addEventListener("focusin", F), document.addEventListener("keydown", ut), () => {
      xt.removeEventListener("change", tt), document.removeEventListener("pointerdown", F), document.removeEventListener("focusin", F), document.removeEventListener("keydown", ut);
    };
  }, [g]), /* @__PURE__ */ u.jsx("header", { className: "shell", children: /* @__PURE__ */ u.jsxs(
    "nav",
    {
      ref: U,
      "aria-label": "Main",
      onClick: (F) => {
        F.target instanceof Element && F.target.closest("a") && tt();
      },
      children: [
        /* @__PURE__ */ u.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ u.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            ref: _,
            className: "nav-icon mobile-toggle",
            "aria-label": "Navigation menu",
            "aria-controls": "destinations",
            "aria-expanded": g === "mobile",
            onClick: () => o(g === "mobile" ? null : "mobile"),
            children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx(
              "path",
              {
                d: g === "mobile" ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"
              }
            ) })
          }
        ),
        /* @__PURE__ */ u.jsxs(
          "div",
          {
            id: "destinations",
            ref: Q,
            className: "links",
            "data-open": g === "mobile",
            children: [
              Gy.map(([F, ut]) => /* @__PURE__ */ u.jsx(
                "a",
                {
                  href: "#" + F,
                  "aria-current": lt === F ? "page" : void 0,
                  children: ut
                },
                F
              )),
              /* @__PURE__ */ u.jsx(
                "span",
                {
                  className: "nav-train",
                  "aria-hidden": "true",
                  "data-visible": O.visible,
                  style: { transform: `translateX(${O.x}px)` },
                  children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", children: [
                    /* @__PURE__ */ u.jsx(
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
                    /* @__PURE__ */ u.jsx("rect", { x: "4", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
                    /* @__PURE__ */ u.jsx("rect", { x: "9", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
                    /* @__PURE__ */ u.jsx("rect", { x: "14", y: "4", width: "4", height: "2", fill: "var(--peach)" }),
                    /* @__PURE__ */ u.jsx("rect", { x: "19", y: "5", width: "3", height: "3", fill: "var(--signal)" }),
                    /* @__PURE__ */ u.jsx("rect", { x: "5", y: "9", width: "3", height: "2", fill: "var(--mute)" }),
                    /* @__PURE__ */ u.jsx("rect", { x: "14", y: "9", width: "3", height: "2", fill: "var(--mute)" })
                  ] })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ u.jsxs("div", { className: "account", children: [
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              className: "nav-icon",
              id: "theme",
              "aria-label": "Switch to " + (j === "dark" ? "light" : "dark") + " mode",
              onClick: (F) => {
                tt(), M(F.currentTarget);
              },
              children: /* @__PURE__ */ u.jsxs(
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
                    /* @__PURE__ */ u.jsxs("g", { className: "sun", children: [
                      /* @__PURE__ */ u.jsx("circle", { cx: "12", cy: "12", r: "4" }),
                      /* @__PURE__ */ u.jsx("path", { d: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" })
                    ] }),
                    /* @__PURE__ */ u.jsx(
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
          /* @__PURE__ */ u.jsxs(
            "button",
            {
              ref: p,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (B || "signed out"),
              "aria-expanded": v,
              "aria-controls": "profile-panel",
              onClick: () => o(v ? null : "profile"),
              children: [
                /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ u.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ u.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ u.jsx("span", { children: J ? "Guest" : B || "Account" }),
                /* @__PURE__ */ u.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { id: "profile-panel", hidden: !v, children: [
            /* @__PURE__ */ u.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": s === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !B && /* @__PURE__ */ u.jsx("a", { href: "#guest", children: "Continue as guest" }),
            /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                "aria-controls": "preferences",
                "aria-expanded": g === "settings",
                onClick: () => o(g === "settings" ? "profile" : "settings"),
                children: [
                  "Settings",
                  " ",
                  /* @__PURE__ */ u.jsx("span", { "aria-hidden": "true", children: g === "settings" ? "−" : "+" })
                ]
              }
            ),
            /* @__PURE__ */ u.jsxs("div", { id: "preferences", hidden: g !== "settings", children: [
              /* @__PURE__ */ u.jsxs("label", { children: [
                /* @__PURE__ */ u.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: L,
                    onChange: (F) => Y(F.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              /* @__PURE__ */ u.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!B || J) && /* @__PURE__ */ u.jsx("a", { href: "#login", children: "Log in" }),
            !B && /* @__PURE__ */ u.jsx("a", { href: "#signup", children: "Create account" }),
            B && /* @__PURE__ */ u.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  tt(), P();
                },
                children: J ? "Exit guest mode" : "Log out"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const qh = ["#ff452d", "#ffae77", "#ffcd87", "#fff5e5", "#7ee0b8"];
function Qy({
  trigger: s,
  paused: d
}) {
  const g = R.useRef(null);
  return R.useEffect(() => {
    if (!s || d) return;
    const o = matchMedia("(prefers-reduced-motion: reduce)");
    if (o.matches) return;
    const j = g.current;
    if (!j) return;
    const M = j.getContext("2d");
    if (!M) return;
    const L = () => {
      j.width = window.innerWidth, j.height = window.innerHeight;
    };
    L(), window.addEventListener("resize", L);
    const Y = [], U = 5;
    for (let O = 0; O < U; O++) {
      const H = j.width * (0.2 + 0.6 * Math.random()), B = j.height * (0.18 + 0.35 * Math.random()), J = qh[O % qh.length];
      for (let P = 0; P < 24; P++) {
        const v = Math.PI * 2 * P / 24 + (Math.random() - 0.5) * 0.2, lt = 2.2 + Math.random() * 4.2;
        Y.push({
          x: H,
          y: B,
          vx: Math.cos(v) * lt,
          vy: Math.sin(v) * lt - 1,
          color: J,
          life: 1 + O * 0.14
        });
      }
    }
    let Q = 0, _ = performance.now();
    function p(O) {
      if (d || o.matches) {
        M.clearRect(0, 0, j.width, j.height);
        return;
      }
      const H = Math.min(0.05, (O - _) / 1e3);
      _ = O, M.clearRect(0, 0, j.width, j.height);
      let B = !1;
      for (const J of Y) {
        if (J.life > 1) {
          J.life -= H, B = !0;
          continue;
        }
        J.life <= 0 || (B = !0, J.x += J.vx * 60 * H, J.y += J.vy * 60 * H, J.vy += 4.5 * H, J.life -= H * 0.72, M.globalAlpha = Math.max(0, Math.min(1, J.life)), M.fillStyle = J.color, M.fillRect(Math.round(J.x / 3) * 3, Math.round(J.y / 3) * 3, 4, 4));
      }
      M.globalAlpha = 1, B ? Q = requestAnimationFrame(p) : M.clearRect(0, 0, j.width, j.height);
    }
    return Q = requestAnimationFrame(p), () => {
      cancelAnimationFrame(Q), window.removeEventListener("resize", L), M.clearRect(0, 0, j.width, j.height);
    };
  }, [s, d]), !s || d ? null : /* @__PURE__ */ u.jsx(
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
function Vy({ route: s, label: d }) {
  const g = R.useRef(s), [o, j] = R.useState(!1);
  return R.useEffect(() => {
    if (g.current === s || (g.current = s, matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    j(!0);
    const M = window.setTimeout(() => j(!1), 420);
    return () => clearTimeout(M);
  }, [s]), o ? /* @__PURE__ */ u.jsxs("div", { className: "train-doors", "aria-hidden": "true", children: [
    /* @__PURE__ */ u.jsx("div", { className: "door left" }),
    /* @__PURE__ */ u.jsx("div", { className: "door right" }),
    /* @__PURE__ */ u.jsx("span", { className: "door-sign", children: d })
  ] }) : null;
}
function Si({ label: s, title: d }) {
  return /* @__PURE__ */ u.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ u.jsx("div", { className: "kicker", children: s }),
    /* @__PURE__ */ u.jsx("h1", { children: d })
  ] });
}
const Gh = /* @__PURE__ */ new Set([
  "two-sum",
  "peak-profit",
  "mirror-check",
  "first-unique",
  "anagram-pair",
  "bracket-balance",
  "binary-locate",
  "list-sum",
  "tree-depth",
  "step-ways"
]), Zy = {
  "two-sum": {
    hint1: "Think about what value you need to pair with the current number.",
    hint2: "Store each visited number and its index in a hash map.",
    approach: "Scan once, checking whether `target - num` is already in the map before inserting `num`.",
    time: "O(n)",
    space: "O(n)"
  },
  "peak-profit": {
    hint1: "You can only sell after you buy, so track the cheapest day so far.",
    hint2: "At each price, compare `price - minSoFar` with your best profit.",
    approach: "One-pass scan keeping the running minimum price and maximum difference.",
    time: "O(n)",
    space: "O(1)"
  },
  "max-streak": {
    hint1: "A negative prefix sum only drags down future elements.",
    hint2: "Either extend the current subarray or restart at the current value.",
    approach: "Kadane's algorithm: `cur = max(x, cur + x)`, track `best`.",
    time: "O(n)",
    space: "O(1)"
  },
  "trap-rain": {
    hint1: "Water above a bar depends on the tallest bar to its left and right.",
    hint2: "Use two pointers moving the side with the smaller current maximum.",
    approach: "Converge `l` and `r`, adding `sideMax - height` at each step.",
    time: "O(n)",
    space: "O(1)"
  },
  "mirror-check": {
    hint1: "Compare matching characters from the outside in.",
    hint2: "Stop immediately when a left/right pair disagrees.",
    approach: "Two pointers moving inward until `l >= r`.",
    time: "O(n)",
    space: "O(1)"
  },
  "minimum-window": {
    hint1: "Use a sliding window that expands until all required letters fit.",
    hint2: "Once valid, shrink from the left while keeping the window complete.",
    approach: "Frequency map + `missing` counter with expanding right and shrinking left pointers.",
    time: "O(n + m)",
    space: "O(m)"
  },
  "unique-span": {
    hint1: "When a repeat enters the window, jump past its previous index.",
    hint2: "Only move the left pointer forward (`max(l, lastSeen + 1)`).",
    approach: "Sliding window storing each character's last seen position in a map.",
    time: "O(n)",
    space: "O(k)"
  },
  "first-unique": {
    hint1: "You need counts across the whole string before choosing.",
    hint2: "Scan the string a second time and return the first count of 1.",
    approach: "Two-pass frequency map: count occurrences, then find the earliest index with count 1.",
    time: "O(n)",
    space: "O(1)"
  },
  "anagram-pair": {
    hint1: "Anagrams must have the same length first.",
    hint2: "Increment counts for the first string and decrement for the second.",
    approach: "Frequency map check; fail early if any character count drops below zero.",
    time: "O(n)",
    space: "O(1)"
  },
  "majority-vote": {
    hint1: "Different elements can cancel each other out in pairs.",
    hint2: "Track one candidate and a counter that resets when it hits zero.",
    approach: "Boyer–Moore voting keeps the majority candidate in constant space.",
    time: "O(n)",
    space: "O(1)"
  },
  "pair-diff": {
    hint1: "For each value `x`, look for `x - k` and `x + k` seen earlier.",
    hint2: "Handle `k === 0` separately so you don't double-count.",
    approach: "Hash map of prior frequencies accumulated in a single pass.",
    time: "O(n)",
    space: "O(n)"
  },
  "bracket-balance": {
    hint1: "The most recently opened bracket must close first.",
    hint2: "Push openers onto a stack and verify every closer matches the top.",
    approach: "Stack matching; valid only if the stack is empty at the end.",
    time: "O(n)",
    space: "O(n)"
  },
  "postfix-eval": {
    hint1: "Numbers wait until an operator consumes the last two of them.",
    hint2: "Pop `b` then `a` so subtraction and division keep `a op b` order.",
    approach: "Split tokens and evaluate with a stack, truncating division toward zero.",
    time: "O(n)",
    space: "O(n)"
  },
  "binary-locate": {
    hint1: "The array is sorted, so checking the middle discards half each step.",
    hint2: "Keep inclusive bounds `[l, r]` while `l <= r`.",
    approach: "Standard binary search returning index `m` or `-1`.",
    time: "O(log n)",
    space: "O(1)"
  },
  "insert-slot": {
    hint1: "Find the first index whose value is `>= target`.",
    hint2: "Use half-open bounds `[0, nums.length)` until `l === r`.",
    approach: "Lower-bound binary search; `l` is the exact insertion position.",
    time: "O(log n)",
    space: "O(1)"
  },
  "list-sum": {
    hint1: "Each node holds `[value, next]` until `null`.",
    hint2: "Loop while `cur` is non-null, adding `cur[0]` and advancing.",
    approach: "Simple linear traversal accumulating the node values.",
    time: "O(n)",
    space: "O(1)"
  },
  "list-middle": {
    hint1: "A fast pointer moving twice as quickly reaches the end halfway in.",
    hint2: "Advance `slow` by 1 and `fast` by 2 while `fast && fast[1]`.",
    approach: "Fast/slow pointers naturally return the second middle node on even lengths.",
    time: "O(n)",
    space: "O(1)"
  },
  "tree-depth": {
    hint1: "An empty tree has depth 0.",
    hint2: "Depth of a node is 1 plus the deeper of its two subtrees.",
    approach: "Post-order recursion returning `1 + max(left, right)`.",
    time: "O(n)",
    space: "O(h)"
  },
  "tree-sum": {
    hint1: "Base case: a `null` node contributes 0.",
    hint2: "Sum the current value with the recursive sums of both subtrees.",
    approach: "DFS traversal accumulating every node's value.",
    time: "O(n)",
    space: "O(h)"
  },
  "tree-max": {
    hint1: "Start `best` at the current node's value, not 0 (values can be negative).",
    hint2: "Compare `best` with the maximum of any non-null child subtree.",
    approach: "DFS recursion taking the max across root, left, and right.",
    time: "O(n)",
    space: "O(h)"
  },
  "coin-change": {
    hint1: "Greedy fails on sets like `[1, 3, 4]` for amount 6.",
    hint2: "Build `dp[a]` as the fewest coins to make amount `a` from `0..amount`.",
    approach: "Bottom-up 1D DP relaxing `dp[a] = min(dp[a], dp[a - c] + 1)`.",
    time: "O(n · amount)",
    space: "O(amount)"
  },
  "step-ways": {
    hint1: "To land on step `n`, your last move was from `n - 1` or `n - 2`.",
    hint2: "You only need the previous two totals to compute the next.",
    approach: "Rolling Fibonacci DP in constant extra space.",
    time: "O(n)",
    space: "O(1)"
  },
  "robber-line": {
    hint1: "At each house you either skip it or add it to the best from two back.",
    hint2: "Keep only `prev2` and `prev1` instead of a full array.",
    approach: "Rolling DP: `next = max(prev1, prev2 + house)`.",
    time: "O(n)",
    space: "O(1)"
  },
  "jump-reach": {
    hint1: "Track the farthest index reachable so far.",
    hint2: "If the current index ever exceeds `reach`, you are stuck.",
    approach: "Greedy single pass updating `reach = max(reach, i + jumps[i])`.",
    time: "O(n)",
    space: "O(1)"
  },
  "edit-steps": {
    hint1: "Compare the last characters of both prefixes.",
    hint2: "If they match, no edit is needed; otherwise take 1 + min(replace, delete, insert).",
    approach: "Rolling 2D DP table over prefixes of `source` and `target`.",
    time: "O(m · n)",
    space: "O(n)"
  }
}, bi = (s) => s && s[0].toUpperCase() + s.slice(1).toLowerCase();
function Ky(s) {
  try {
    const d = localStorage.getItem(s);
    return new Set(d ? JSON.parse(d) : []);
  } catch {
    return /* @__PURE__ */ new Set();
  }
}
function Xh(s) {
  try {
    localStorage.setItem("codekar:last-problem", s);
  } catch {
  }
}
function Jy() {
  try {
    return localStorage.getItem("codekar:last-problem");
  } catch {
    return null;
  }
}
function ky({
  rows: s,
  guest: d,
  ready: g
}) {
  const [o, j] = R.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [M, L] = R.useState(""), [Y, U] = R.useState("Number"), [Q, _] = R.useState(
    () => Ky("codekar:bookmarks")
  ), [p, O] = R.useState(null), [H, B] = R.useState({}), J = (b) => {
    _((k) => {
      const V = new Set(k);
      V.has(b) ? V.delete(b) : V.add(b);
      try {
        localStorage.setItem("codekar:bookmarks", JSON.stringify([...V]));
      } catch {
      }
      return V;
    });
  }, P = (b) => {
    Xh(b), location.hash = "problem/" + b;
  }, v = R.useMemo(() => [...new Set(s.map((b) => b.topic))], [s]), lt = R.useMemo(
    () => [...new Set(s.map((b) => b.status))],
    [s]
  ), tt = ["EASY", "MEDIUM", "HARD"], F = s.map((b, k) => ({ ...b, n: k + 1 })).filter((b) => M === "start" && !Gh.has(b.slug) ? !1 : b.title.toLowerCase().includes(o.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
    (k) => !o[k] || b[k] === o[k]
  ));
  Y === "Title" && F.sort((b, k) => b.title.localeCompare(k.title)), Y === "Difficulty" && F.sort(
    (b, k) => tt.indexOf(b.difficulty) - tt.indexOf(k.difficulty)
  ), Y === "Bookmarked" && F.sort(
    (b, k) => Number(Q.has(k.slug)) - Number(Q.has(b.slug))
  );
  const ut = (b) => b.filter((k) => k.status === "Solved").length, xt = s.filter((b) => Gh.has(b.slug)), W = s.length ? Math.floor(Date.now() / 864e5) % s.length : 0, G = s[W], ft = Jy(), X = s.find((b) => b.slug === ft) || s[0], q = Object.entries(o).filter(([, b]) => !!b);
  return /* @__PURE__ */ u.jsxs("div", { className: "practice-shell", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "practice-meta", children: [
      /* @__PURE__ */ u.jsx("p", { className: "practice-status-line", children: d ? "Guest mode · Sample progress (not graded)" : g ? "Local grading · Five languages" : "Local grading offline · Solutions still save" }),
      /* @__PURE__ */ u.jsxs("div", { className: "practice-quick", "aria-label": "Quick start", children: [
        G && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "quick-card",
            onClick: () => P(G.slug),
            children: [
              /* @__PURE__ */ u.jsx("small", { children: "Problem of the day" }),
              /* @__PURE__ */ u.jsx("strong", { children: G.title }),
              /* @__PURE__ */ u.jsx("span", { className: G.difficulty, children: bi(G.difficulty) })
            ]
          }
        ),
        X && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "quick-card",
            onClick: () => P(X.slug),
            children: [
              /* @__PURE__ */ u.jsx("small", { children: "Continue where you left off" }),
              /* @__PURE__ */ u.jsx("strong", { children: X.title }),
              /* @__PURE__ */ u.jsx("span", { className: "quick-link", children: "Resume →" })
            ]
          }
        ),
        s.length > 0 && /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action secondary random-btn",
            onClick: () => P(s[Math.floor(Math.random() * s.length)].slug),
            children: "Random problem"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "practice-grid", children: [
      /* @__PURE__ */ u.jsxs("aside", { className: "practice-sidebar panel", "aria-label": "Study sheets", children: [
        /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Study sheets" }),
        /* @__PURE__ */ u.jsxs("div", { className: "sheet-list", children: [
          /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: M === "start" ? "sheet-btn active" : "sheet-btn",
              "aria-pressed": M === "start",
              onClick: () => L(M === "start" ? "" : "start"),
              children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    "Start here (",
                    xt.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ u.jsxs("small", { children: [
                    ut(xt),
                    "/",
                    xt.length,
                    " solved"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(
                  "progress",
                  {
                    max: Math.max(1, xt.length),
                    value: ut(xt)
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: M === "all" ? "sheet-btn active" : "sheet-btn",
              "aria-pressed": M === "all",
              onClick: () => L(M === "all" ? "" : "all"),
              children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    "Interview basics (",
                    s.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ u.jsxs("small", { children: [
                    ut(s),
                    "/",
                    s.length,
                    " solved"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(
                  "progress",
                  {
                    max: Math.max(1, s.length),
                    value: ut(s)
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "kicker sidebar-topic-head", children: "Topics" }),
        /* @__PURE__ */ u.jsxs("ul", { className: "topic-nav", children: [
          /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: o.topic === "" ? "topic-btn active" : "topic-btn",
              onClick: () => j({ ...o, topic: "" }),
              children: [
                /* @__PURE__ */ u.jsx("span", { children: "All topics" }),
                /* @__PURE__ */ u.jsx("small", { children: s.length })
              ]
            }
          ) }),
          v.map((b) => {
            const k = s.filter((V) => V.topic === b).length;
            return /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                className: o.topic === b ? "topic-btn active" : "topic-btn",
                onClick: () => j({ ...o, topic: o.topic === b ? "" : b }),
                children: [
                  /* @__PURE__ */ u.jsx("span", { children: b }),
                  /* @__PURE__ */ u.jsx("small", { children: k })
                ]
              }
            ) }, b);
          })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("section", { className: "practice-main min-w-0", "aria-label": "Problem list", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "practice-toolbar", children: [
          /* @__PURE__ */ u.jsx(
            "input",
            {
              type: "search",
              placeholder: "Search problems",
              "aria-label": "Search problems",
              value: o.query,
              onChange: (b) => j({ ...o, query: b.target.value })
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by topic",
              value: o.topic,
              onChange: (b) => j({ ...o, topic: b.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All topics" }),
                v.map((b) => /* @__PURE__ */ u.jsx("option", { value: b, children: b }, b))
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by difficulty",
              value: o.difficulty,
              onChange: (b) => j({ ...o, difficulty: b.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All difficulties" }),
                tt.map((b) => /* @__PURE__ */ u.jsx("option", { value: b, children: bi(b) }, b))
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by status",
              disabled: !g,
              value: o.status,
              onChange: (b) => j({ ...o, status: b.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All statuses" }),
                lt.map((b) => /* @__PURE__ */ u.jsx("option", { value: b, children: b }, b))
              ]
            }
          ),
          /* @__PURE__ */ u.jsx(
            "select",
            {
              "aria-label": "Sort by",
              value: Y,
              onChange: (b) => U(b.target.value),
              children: ["Number", "Title", "Difficulty", "Bookmarked"].map((b) => /* @__PURE__ */ u.jsx("option", { children: b }, b))
            }
          )
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "practice-chips", role: "status", children: [
          /* @__PURE__ */ u.jsxs("span", { className: "chip-count", children: [
            F.length,
            " of ",
            s.length,
            " problems"
          ] }),
          M && /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: "chip",
              onClick: () => L(""),
              children: [
                M === "start" ? "Start here (10)" : "Interview basics (25)",
                " ",
                "×"
              ]
            }
          ),
          q.map(([b, k]) => /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: "chip",
              onClick: () => j({ ...o, [b]: "" }),
              children: [
                b === "difficulty" ? bi(k) : k,
                " ×"
              ]
            },
            b
          )),
          (q.length > 0 || M) && /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              className: "chip-clear",
              onClick: () => {
                j({ query: "", topic: "", difficulty: "", status: "" }), L("");
              },
              children: "Clear all"
            }
          )
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "practice-table-wrap", children: /* @__PURE__ */ u.jsxs("table", { className: "practice-table", children: [
          /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
            /* @__PURE__ */ u.jsx("th", { className: "col-status", "aria-label": "Status", children: "Status" }),
            /* @__PURE__ */ u.jsx("th", { className: "col-title", children: "Problem" }),
            /* @__PURE__ */ u.jsx("th", { className: "col-topic", children: "Topic" }),
            /* @__PURE__ */ u.jsx("th", { className: "col-diff", children: "Difficulty" }),
            /* @__PURE__ */ u.jsx("th", { className: "col-save", "aria-label": "Bookmark", children: "Save" })
          ] }) }),
          /* @__PURE__ */ u.jsx("tbody", { children: F.map((b) => {
            const k = p === b.slug, V = Zy[b.slug], I = H[b.slug] ?? 0, A = Q.has(b.slug);
            return /* @__PURE__ */ u.jsxs(R.Fragment, { children: [
              /* @__PURE__ */ u.jsxs(
                "tr",
                {
                  className: k ? "practice-row selected" : "practice-row",
                  onClick: () => P(b.slug),
                  children: [
                    /* @__PURE__ */ u.jsx(
                      "td",
                      {
                        className: "col-status",
                        "aria-label": b.status,
                        title: b.status,
                        children: /* @__PURE__ */ u.jsx(
                          "span",
                          {
                            className: b.status === "Solved" ? "status-dot solved" : b.status === "Attempted" ? "status-dot tried" : "status-dot",
                            children: b.status === "Solved" ? "✓" : b.status === "Attempted" ? "◐" : "○"
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ u.jsx("td", { className: "col-title", children: /* @__PURE__ */ u.jsxs("div", { className: "row-title-cell", children: [
                      /* @__PURE__ */ u.jsxs("span", { className: "row-num", children: [
                        b.n,
                        "."
                      ] }),
                      /* @__PURE__ */ u.jsx(
                        "a",
                        {
                          href: "#problem/" + b.slug,
                          onClick: (D) => {
                            D.stopPropagation(), Xh(b.slug);
                          },
                          children: b.title
                        }
                      ),
                      V && /* @__PURE__ */ u.jsx(
                        "button",
                        {
                          type: "button",
                          className: "hint-toggle",
                          "aria-expanded": k,
                          onClick: (D) => {
                            D.stopPropagation(), O(k ? null : b.slug);
                          },
                          children: k ? "Hide hints" : "Hints"
                        }
                      )
                    ] }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-topic", children: /* @__PURE__ */ u.jsx("span", { className: "topic-tag", children: b.topic }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-diff", children: /* @__PURE__ */ u.jsx("span", { className: b.difficulty, children: bi(b.difficulty) }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-save", children: /* @__PURE__ */ u.jsx(
                      "button",
                      {
                        type: "button",
                        className: A ? "bookmark-btn on" : "bookmark-btn",
                        "aria-label": A ? `Remove bookmark for ${b.title}` : `Bookmark ${b.title}`,
                        "aria-pressed": A,
                        onClick: (D) => {
                          D.stopPropagation(), J(b.slug);
                        },
                        children: A ? "★" : "☆"
                      }
                    ) })
                  ]
                }
              ),
              k && V && /* @__PURE__ */ u.jsx("tr", { className: "hint-drawer-row", children: /* @__PURE__ */ u.jsx("td", { colSpan: 5, children: /* @__PURE__ */ u.jsxs("div", { className: "hint-drawer", children: [
                /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => B((D) => ({
                        ...D,
                        [b.slug]: Math.max(1, I)
                      })),
                      children: I >= 1 ? "Hint 1 shown" : "Show hint 1"
                    }
                  ),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => B((D) => ({
                        ...D,
                        [b.slug]: Math.max(2, I)
                      })),
                      children: I >= 2 ? "Hint 2 shown" : "Show hint 2"
                    }
                  ),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => B((D) => ({
                        ...D,
                        [b.slug]: 3
                      })),
                      children: I >= 3 ? "Approach shown" : "Show approach"
                    }
                  )
                ] }),
                I >= 1 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Hint 1:" }),
                  " ",
                  V.hint1
                ] }),
                I >= 2 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Hint 2:" }),
                  " ",
                  V.hint2
                ] }),
                I >= 3 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Approach:" }),
                  " ",
                  V.approach,
                  " ",
                  /* @__PURE__ */ u.jsxs("span", { className: "complexity-pill", children: [
                    "Time ",
                    V.time,
                    " · Space ",
                    V.space
                  ] })
                ] })
              ] }) }) })
            ] }, b.slug);
          }) })
        ] }) }),
        !F.length && /* @__PURE__ */ u.jsx("p", { className: "empty-state", children: s.length ? "No matching problems. Try another title or clear your filters." : "No problems published yet." })
      ] }),
      /* @__PURE__ */ u.jsxs("aside", { className: "practice-progress panel", "aria-label": "Your progress", children: [
        /* @__PURE__ */ u.jsx("div", { className: "kicker", children: d ? "Progress · Sample data" : "Your progress" }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-total", children: [
          /* @__PURE__ */ u.jsxs("strong", { children: [
            ut(s),
            " / ",
            s.length
          ] }),
          /* @__PURE__ */ u.jsx("span", { children: "solved" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-section", children: [
          /* @__PURE__ */ u.jsx("h3", { children: "By difficulty" }),
          tt.map((b) => {
            const k = s.filter((I) => I.difficulty === b), V = ut(k);
            return /* @__PURE__ */ u.jsxs("div", { className: "progress-row", children: [
              /* @__PURE__ */ u.jsx("span", { className: b, children: bi(b) }),
              /* @__PURE__ */ u.jsx("progress", { max: Math.max(1, k.length), value: V }),
              /* @__PURE__ */ u.jsxs("small", { children: [
                V,
                "/",
                k.length
              ] })
            ] }, b);
          })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-section", children: [
          /* @__PURE__ */ u.jsx("h3", { children: "By topic" }),
          v.map((b) => {
            const k = s.filter((I) => I.topic === b), V = ut(k);
            return /* @__PURE__ */ u.jsxs("div", { className: "progress-row", children: [
              /* @__PURE__ */ u.jsx("span", { className: "progress-topic-name", children: b }),
              /* @__PURE__ */ u.jsx("progress", { max: Math.max(1, k.length), value: V }),
              /* @__PURE__ */ u.jsxs("small", { children: [
                V,
                "/",
                k.length
              ] })
            ] }, b);
          })
        ] })
      ] })
    ] })
  ] });
}
const Fy = (s, d, g) => "codekar:draft:" + JSON.stringify([s, d, g]), ec = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, lc = /* @__PURE__ */ new Map();
function Qh(s, d) {
  if (lc.has(s)) return lc.get(s);
  try {
    return localStorage.getItem(s) ?? d;
  } catch {
    return d;
  }
}
function Wy(s, d) {
  lc.set(s, d);
  try {
    return localStorage.setItem(s, d), lc.delete(s), !0;
  } catch {
    return !1;
  }
}
function hv({ api: s, slug: d }) {
  const [g, o] = R.useState(""), [j, M] = R.useState(""), [L, Y] = R.useState(""), [U, Q] = R.useState(), [_, p] = R.useState(), [O, H] = R.useState(""), [B, J] = R.useState(0);
  if (R.useEffect(() => {
    let v = !0;
    async function lt() {
      const tt = (await s.history()).slice().sort((ut, xt) => xt.id - ut.id), F = [];
      for (let ut = 0; ut < tt.length; ut += 4) {
        if (!v) return;
        const xt = await Promise.all(
          tt.slice(ut, ut + 4).map(async (W) => W.problemSlug && W.code !== void 0 ? W : { ...W, ...await s.submission(W.id) })
        );
        F.push(...xt.filter((W) => !d || W.problemSlug === d)), v && F.length && p([...F]);
      }
      v && p(F);
    }
    return lt().catch((tt) => {
      v && H(tt.message);
    }), () => {
      v = !1;
    };
  }, [s, d, B]), O)
    return /* @__PURE__ */ u.jsxs("p", { role: "alert", children: [
      O,
      " ",
      /* @__PURE__ */ u.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            H(""), J(B + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!_) return /* @__PURE__ */ u.jsx("p", { role: "status", children: "Loading submissions…" });
  const P = _.filter(
    (v) => (!g || v.language === g) && (!j || v.verdict === j) && v.problemSlug?.replaceAll("-", " ").toLowerCase().includes(L.trim().toLowerCase())
  );
  return /* @__PURE__ */ u.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !d && /* @__PURE__ */ u.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: L,
          onChange: (v) => Y(v.target.value)
        }
      ),
      /* @__PURE__ */ u.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: g,
          onChange: (v) => o(v.target.value),
          children: [
            /* @__PURE__ */ u.jsx("option", { value: "", children: "All languages" }),
            [...new Set(_.map((v) => v.language))].map((v) => /* @__PURE__ */ u.jsx("option", { value: v, children: ec[v]?.[0] || v }, v))
          ]
        }
      ),
      /* @__PURE__ */ u.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: j,
          onChange: (v) => M(v.target.value),
          children: [
            /* @__PURE__ */ u.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(_.map((v) => v.verdict))].map((v) => /* @__PURE__ */ u.jsx("option", { children: v }, v))
          ]
        }
      )
    ] }),
    P.length ? /* @__PURE__ */ u.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ u.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
        /* @__PURE__ */ u.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ u.jsx("th", { children: "Language" }),
        /* @__PURE__ */ u.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ u.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ u.jsx("tbody", { children: P.map((v) => /* @__PURE__ */ u.jsxs(R.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("td", { children: /* @__PURE__ */ u.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": v.id === U,
              onClick: () => Q(U === v.id ? void 0 : v.id),
              children: [
                "#",
                v.id,
                " ",
                v.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ u.jsx("td", { children: ec[v.language]?.[0] || v.language }),
          /* @__PURE__ */ u.jsx("td", { children: v.verdict }),
          /* @__PURE__ */ u.jsx("td", { children: v.createdAt ? new Date(v.createdAt).toLocaleString() : "—" })
        ] }),
        v.id === U && /* @__PURE__ */ u.jsx("tr", { children: /* @__PURE__ */ u.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ u.jsx("a", { href: "#problem/" + v.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ u.jsx("pre", { children: v.code })
        ] }) })
      ] }, v.id)) })
    ] }) }) : /* @__PURE__ */ u.jsxs("p", { className: "empty-state", children: [
      _.length ? "No matching submissions. Clear your filters to see all attempts." : "No submissions yet. Pick a problem to submit your first solution.",
      " ",
      /* @__PURE__ */ u.jsx("a", { href: "#problems", children: "Browse problems →" })
    ] })
  ] });
}
const Al = {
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
}, $y = {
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
}, Iy = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", tree: "Node*", list: "ListNode*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", tree: "Node*", list: "ListNode*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", tree: "Node", list: "ListNode" }
};
function Vh(s, d) {
  const { args: g } = Al[s];
  if (d === "JS") return "function solve(" + g + `) {
    
}`;
  if (d === "PYTHON") return "def solve(" + g + `):
    pass`;
  const [o, ...j] = $y[s], M = d === "JAVA", L = d === "C", Y = Iy[d], U = g.split(", ").map((Q, _) => {
    const p = j[_];
    return L && p === "array" ? "int *" + Q + ", int length" : (Y[p] || p) + " " + Q;
  }).join(", ");
  return (M ? "public static " : "") + (Y[o] || o) + " solve(" + U + `) {
    
}`;
}
let Zh;
function Py() {
  return Zh ??= new Promise((s, d) => {
    const g = document.createElement("link");
    g.rel = "stylesheet", g.href = "assets/monaco.css", g.onload = () => s(), g.onerror = () => {
      Zh = void 0, g.remove(), d(Error("Styles unavailable"));
    }, document.head.append(g);
  });
}
function tp(s) {
  const d = Math.floor(s / 60), g = s % 60;
  return String(d).padStart(2, "0") + ":" + String(g).padStart(2, "0");
}
function ep({
  item: s,
  catalog: d = [],
  user: g,
  guest: o,
  api: j,
  children: M,
  submit: L
}) {
  const { slug: Y } = s, [U, Q] = R.useState(!1), [_, p] = R.useState(
    "code"
  ), [O, H] = R.useState(44), [B, J] = R.useState(62), [P, v] = R.useState(!1), [lt, tt] = R.useState("JS"), [F, ut] = R.useState(
    "cases"
  ), [xt, W] = R.useState(0), [G, ft] = R.useState(null), [X, q] = R.useState(""), [b, k] = R.useState(!1), [V, I] = R.useState(0), [A, D] = R.useState(null), K = R.useRef(null), st = R.useRef(0), rt = Fy(o ? "guest" : "account:" + g, Y, lt), yt = () => Object.hasOwn(Al, Y) ? Vh(Y, lt) : "", [dt, Et] = R.useState(() => Qh(rt, yt())), [m, w] = R.useState(
    o ? "Preview: code isn't graded here. Drafts stay in this browser." : "Drafts stay in this browser."
  ), nt = R.useRef(dt), ct = R.useRef(null);
  R.useEffect(() => {
    const et = Object.hasOwn(Al, Y) ? Vh(Y, lt) : "", vt = Qh(rt, et);
    nt.current = vt, Et(vt), ct.current?.(vt);
  }, [rt, Y, lt]), R.useEffect(() => {
    K.current?.focus({ preventScroll: !0 });
    let et = Date.now();
    const vt = () => {
      et = Date.now();
    }, Lt = ["keydown", "pointerdown", "wheel", "input"];
    Lt.forEach((Pt) => document.addEventListener(Pt, vt));
    const Be = setInterval(() => {
      !document.hidden && Date.now() - et < 6e4 && (st.current++, I((Pt) => Pt + 1));
    }, 1e3);
    return () => {
      clearInterval(Be), Lt.forEach((Pt) => document.removeEventListener(Pt, vt));
    };
  }, []), R.useEffect(() => {
    if (!P) return;
    const et = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar"
    );
    et.forEach((Lt) => Lt.inert = !0);
    const vt = (Lt) => {
      Lt.key === "Escape" && !Lt.defaultPrevented && v(!1);
    };
    return document.addEventListener("keydown", vt), () => {
      document.removeEventListener("keydown", vt), et.forEach((Lt) => Lt.inert = !1);
    };
  }, [P]);
  const Tt = (et) => H(Math.max(26, Math.min(62, Math.round(et)))), zt = (et) => J(Math.max(32, Math.min(78, Math.round(et)))), Mt = Al[Y], at = Mt?.example || "", [mt, de] = at.includes(" → ") ? at.split(" → ") : [at, ""], fl = d.findIndex((et) => et.slug === Y), Je = fl > 0 ? d[fl - 1] : null, he = fl >= 0 && fl < d.length - 1 ? d[fl + 1] : null;
  function It(et) {
    nt.current = et, Et(et), w(
      Wy(rt, et) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  async function Bt() {
    if (!dt.trim() || dt.length > 5e4)
      return ut("results"), p("result"), w("Enter 1–50,000 characters.");
    const et = F === "custom" && X.trim() ? X.trim() : mt;
    if (F === "custom" && X.trim())
      try {
        JSON.parse(X);
      } catch {
        return ut("results"), p("result"), w("Custom input must be valid JSON.");
      }
    if (ut("results"), p("result"), o) {
      D({
        status: "preview",
        input: et || "—",
        output: "Preview: code isn't graded here",
        expected: de || "—"
      }), w("Preview: code isn't graded here.");
      return;
    }
    k(!0), w("Running…");
    const vt = performance.now();
    try {
      const Lt = await L(dt, lt, st.current), Be = Math.max(1, Math.round(performance.now() - vt));
      st.current = 0;
      const Pt = Lt.toUpperCase().includes("ACCEPTED"), Cl = Lt.match(/(\d+)\s*\/\s*(\d+)/);
      D({
        status: Pt ? "pass" : "fail",
        input: et || "—",
        output: Lt,
        expected: de || "All tests pass",
        runtimeMs: Be,
        passedCount: Cl ? Number(Cl[1]) : void 0,
        totalCount: Cl ? Number(Cl[2]) : void 0
      }), w(Lt);
    } catch (Lt) {
      D({
        status: "fail",
        input: et || "—",
        output: String(Lt),
        expected: de || "—"
      }), w(String(Lt));
    } finally {
      k(!1);
    }
  }
  async function He() {
    if (!dt.trim() || dt.length > 5e4)
      return ut("results"), p("result"), w("Enter 1–50,000 characters.");
    k(!0), ut("results"), p("result"), w("Submitting…");
    const et = performance.now();
    try {
      const vt = await L(dt, lt, st.current), Lt = Math.max(1, Math.round(performance.now() - et));
      if (st.current = 0, Q(!1), o)
        D({
          status: "preview",
          input: mt || "—",
          output: "Preview: code isn't graded here",
          expected: de || "—"
        });
      else {
        const Be = vt.toUpperCase().includes("ACCEPTED"), Pt = vt.match(/(\d+)\s*\/\s*(\d+)/);
        D({
          status: Be ? "pass" : "fail",
          input: mt || "—",
          output: vt,
          expected: de || "All tests pass",
          runtimeMs: Lt,
          passedCount: Pt ? Number(Pt[1]) : void 0,
          totalCount: Pt ? Number(Pt[2]) : void 0
        });
      }
      w(
        vt + (nt.current !== dt ? " Submitted the previous draft." : "")
      );
    } catch (vt) {
      w(String(vt));
    } finally {
      k(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "studio-bar", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "studio-nav", children: [
        /* @__PURE__ */ u.jsx("a", { className: "action secondary", href: "#problems", children: "Problem list" }),
        /* @__PURE__ */ u.jsxs("div", { className: "studio-pager", "aria-label": "Problem navigation", children: [
          Je ? /* @__PURE__ */ u.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + Je.slug,
              "aria-label": "Previous problem: " + Je.title,
              title: "Prev: " + Je.title,
              children: "←"
            }
          ) : /* @__PURE__ */ u.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "←" }),
          he ? /* @__PURE__ */ u.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + he.slug,
              "aria-label": "Next problem: " + he.title,
              title: "Next: " + he.title,
              children: "→"
            }
          ) : /* @__PURE__ */ u.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "→" })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "studio-actions", children: [
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action secondary",
            id: "run",
            disabled: b,
            onClick: Bt,
            children: "Run"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "primary action",
            id: "submit",
            disabled: b,
            onClick: He,
            children: o ? "Save attempt" : "Submit"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "studio-timer", "aria-label": "Session timer", children: /* @__PURE__ */ u.jsx("span", { children: tp(V) }) })
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "mobile-tabs", role: "tablist", "aria-label": "Studio views", children: [
      ["problem", "Problem"],
      ["code", "Code"],
      ["result", "Result"]
    ].map(([et, vt]) => /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        className: "action",
        "aria-selected": _ === et,
        onClick: () => p(et),
        children: vt
      },
      et
    )) }),
    /* @__PURE__ */ u.jsxs(
      "div",
      {
        id: "split",
        "data-mobile-tab": _,
        style: {
          "--left": O + "%",
          "--editor-h": B + "%"
        },
        children: [
          /* @__PURE__ */ u.jsxs("article", { className: "panel studio-left", children: [
            /* @__PURE__ */ u.jsx("div", { className: "tools compact-tabs", children: ["Description", "Submissions"].map((et, vt) => /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                className: "action",
                "aria-pressed": U === !!vt,
                onClick: () => Q(!!vt),
                children: et
              },
              et
            )) }),
            /* @__PURE__ */ u.jsx("h1", { ref: K, tabIndex: -1, id: "title", children: s.title }),
            U ? /* @__PURE__ */ u.jsx(hv, { api: j, slug: Y }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
              /* @__PURE__ */ u.jsxs("div", { className: "problem-tags", children: [
                /* @__PURE__ */ u.jsx("span", { className: s.difficulty, children: s.difficulty }),
                Mt?.topic && /* @__PURE__ */ u.jsx("span", { className: "topic-pill", children: Mt.topic }),
                /* @__PURE__ */ u.jsxs("span", { id: "limits", children: [
                  s.timeLimitMs,
                  " ms · ",
                  s.memoryLimitMb,
                  " MB"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx("div", { id: "statement", children: s.statement }),
              s.examples && /* @__PURE__ */ u.jsxs("div", { className: "problem-meta", children: [
                /* @__PURE__ */ u.jsx("p", { className: "kicker", children: "Examples" }),
                /* @__PURE__ */ u.jsx("pre", { children: s.examples })
              ] }),
              s.constraints && /* @__PURE__ */ u.jsxs("div", { className: "problem-meta", children: [
                /* @__PURE__ */ u.jsx("p", { className: "kicker", children: "Constraints" }),
                /* @__PURE__ */ u.jsx("pre", { children: s.constraints })
              ] }),
              at && !s.examples && /* @__PURE__ */ u.jsxs("p", { id: "example", children: [
                "Example · ",
                at
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("div", { id: "match", children: M })
          ] }),
          /* @__PURE__ */ u.jsx(
            "div",
            {
              role: "separator",
              tabIndex: 0,
              "aria-orientation": "vertical",
              "aria-valuemin": 26,
              "aria-valuemax": 62,
              "aria-valuenow": O,
              id: "divider",
              "aria-label": "Resize problem panel",
              onPointerDown: (et) => et.currentTarget.setPointerCapture(et.pointerId),
              onPointerMove: (et) => {
                if (!et.currentTarget.hasPointerCapture(et.pointerId)) return;
                const vt = et.currentTarget.parentElement.getBoundingClientRect();
                Tt(100 * (et.clientX - vt.left) / vt.width);
              },
              onKeyDown: (et) => {
                ["ArrowLeft", "ArrowRight"].includes(et.key) && (et.preventDefault(), Tt(O + (et.key === "ArrowLeft" ? -2 : 2)));
              }
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { id: "right-pane", children: [
            /* @__PURE__ */ u.jsx("section", { id: "editor", className: "panel" + (P ? " full" : ""), children: /* @__PURE__ */ u.jsx(
              lp,
              {
                lang: lt,
                language: tt,
                slug: Y,
                full: P,
                expand: v,
                busy: b,
                code: dt,
                edit: It,
                initial: yt,
                current: nt,
                sync: ct,
                notify: w
              },
              lt
            ) }),
            /* @__PURE__ */ u.jsx(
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
                onPointerDown: (et) => et.currentTarget.setPointerCapture(et.pointerId),
                onPointerMove: (et) => {
                  if (!et.currentTarget.hasPointerCapture(et.pointerId)) return;
                  const vt = et.currentTarget.parentElement.getBoundingClientRect();
                  zt(100 * (et.clientY - vt.top) / vt.height);
                },
                onKeyDown: (et) => {
                  ["ArrowUp", "ArrowDown"].includes(et.key) && (et.preventDefault(), zt(B + (et.key === "ArrowUp" ? -3 : 3)));
                }
              }
            ),
            /* @__PURE__ */ u.jsxs("section", { id: "cases-panel", className: "panel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "tools compact-tabs", children: [
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": F === "cases",
                    onClick: () => ut("cases"),
                    children: "Test cases"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": F === "custom",
                    onClick: () => ut("custom"),
                    children: "Custom input"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": F === "results",
                    onClick: () => ut("results"),
                    children: "Results"
                  }
                ),
                o && /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Preview: code isn't graded here" }),
                /* @__PURE__ */ u.jsx("a", { href: "#history", className: "ml-auto", children: "My submissions →" })
              ] }),
              F === "cases" ? /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ u.jsx("div", { className: "case-tabs", children: /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": xt === 0,
                    onClick: () => W(0),
                    children: "Case 1"
                  }
                ) }),
                /* @__PURE__ */ u.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ u.jsx("pre", { children: mt || "—" })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ u.jsx("pre", { children: de || "—" })
                  ] })
                ] })
              ] }) : F === "custom" ? /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ u.jsxs("label", { className: "kicker", htmlFor: "custom-input", children: [
                  "Custom input (",
                  Mt?.args || "args",
                  ")"
                ] }),
                /* @__PURE__ */ u.jsx(
                  "textarea",
                  {
                    id: "custom-input",
                    rows: 3,
                    spellCheck: !1,
                    placeholder: "Enter JSON arguments...",
                    value: X,
                    onChange: (et) => q(et.target.value)
                  }
                )
              ] }) : /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
                A && /* @__PURE__ */ u.jsxs("div", { className: "result-head", children: [
                  /* @__PURE__ */ u.jsx("span", { className: "verdict-pill " + A.status, children: A.status === "pass" ? "Passed" : A.status === "fail" ? "Needs fix" : "Preview" }),
                  A.runtimeMs !== void 0 && /* @__PURE__ */ u.jsxs("span", { className: "runtime-pill", children: [
                    "Runtime: ",
                    A.runtimeMs,
                    " ms"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx("p", { id: "result", role: "status", children: m }),
                o && /* @__PURE__ */ u.jsxs(
                  "div",
                  {
                    className: "signal-track guest",
                    "aria-label": "Preview signals: code is not graded in Guest Mode",
                    children: [
                      /* @__PURE__ */ u.jsx("div", { className: "signal-lamps", children: [0, 1, 2, 3].map((et) => /* @__PURE__ */ u.jsx(
                        "span",
                        {
                          className: "signal-lamp grey",
                          title: `Case ${et + 1}: ungraded preview`
                        },
                        et
                      )) }),
                      /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Preview: code isn't graded here" })
                    ]
                  }
                ),
                !o && A?.totalCount !== void 0 && A.totalCount > 0 && /* @__PURE__ */ u.jsxs(
                  "div",
                  {
                    className: "signal-track",
                    "aria-label": `Test signals: ${A.passedCount ?? 0} of ${A.totalCount} passed`,
                    children: [
                      /* @__PURE__ */ u.jsx("span", { className: "signal-train", "aria-hidden": "true", children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", children: [
                        /* @__PURE__ */ u.jsx(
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
                        /* @__PURE__ */ u.jsx(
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
                      /* @__PURE__ */ u.jsx("div", { className: "signal-lamps", children: Array.from(
                        { length: A.totalCount },
                        (et, vt) => {
                          const Lt = vt < (A.passedCount ?? 0);
                          return /* @__PURE__ */ u.jsx(
                            "button",
                            {
                              type: "button",
                              className: Lt ? "signal-lamp pass" : "signal-lamp fail",
                              "aria-pressed": G === vt,
                              "aria-label": Lt ? `Test ${vt + 1}: passed` : `Test ${vt + 1}: failed. Click for details`,
                              title: Lt ? `Test ${vt + 1}: passed` : `Test ${vt + 1}: failed`,
                              onClick: () => ft(
                                (Be) => Be === vt ? null : vt
                              )
                            },
                            vt
                          );
                        }
                      ) })
                    ]
                  }
                ),
                !o && G !== null && A && /* @__PURE__ */ u.jsxs("div", { className: "case-grid signal-detail", children: [
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsxs("span", { className: "kicker", children: [
                      "Test ",
                      G + 1,
                      " · Input"
                    ] }),
                    /* @__PURE__ */ u.jsx("pre", { children: A.input })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Your output" }),
                    /* @__PURE__ */ u.jsx("pre", { children: A.output })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ u.jsx("pre", { children: A.expected })
                  ] })
                ] }),
                A && /* @__PURE__ */ u.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ u.jsx("pre", { children: A.input })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Your output" }),
                    /* @__PURE__ */ u.jsx("pre", { children: A.output })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ u.jsx("pre", { children: A.expected })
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
function lp({
  lang: s,
  language: d,
  slug: g,
  full: o,
  expand: j,
  busy: M,
  code: L,
  edit: Y,
  initial: U,
  current: Q,
  sync: _,
  notify: p
}) {
  const [O, H] = R.useState(!1), B = R.useRef(null), J = R.useRef(null);
  R.useEffect(() => {
    let v = !0, lt;
    const tt = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        tt
      ),
      Py(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([F]) => {
      if (!v) return;
      const ut = F.mount(
        B.current,
        Q.current,
        s,
        Y,
        () => J.current?.click()
      );
      _.current = ut.set, lt = ut.dispose, H(!0);
    }).catch(() => {
      v && p("Basic editor active. Download and submit still work.");
    }), () => {
      v = !1, lt?.();
    };
  }, []);
  const P = ec[s][1];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "tools editor-toolbar", children: [
      /* @__PURE__ */ u.jsx(
        "select",
        {
          id: "lang",
          disabled: M,
          "aria-label": "Programming language",
          value: s,
          onChange: (v) => d(v.target.value),
          children: Object.entries(ec).map(([v, lt]) => /* @__PURE__ */ u.jsx("option", { value: v, children: lt[0] }, v))
        }
      ),
      /* @__PURE__ */ u.jsxs("span", { id: "filename", children: [
        "solution.",
        P
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "icon-group", children: [
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": "Copy code",
            title: "Copy code",
            onClick: async () => {
              try {
                await navigator.clipboard.writeText(L), p("Code copied.");
              } catch {
                p("Clipboard unavailable. Copy manually.");
              }
            },
            children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ u.jsx("rect", { x: "9", y: "9", width: "11", height: "11", rx: "2" }),
              /* @__PURE__ */ u.jsx("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
            ] })
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": "Reset to starter code",
            title: "Reset code",
            onClick: () => {
              confirm("Replace this draft with starter code?") && (Y(U()), _.current?.(U()));
            },
            children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ u.jsx("path", { d: "M3 12a9 9 0 1 0 3-6.7L3 8" }),
              /* @__PURE__ */ u.jsx("path", { d: "M3 3v5h5" })
            ] })
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            ref: J,
            "aria-label": "Download solution",
            title: "Download solution",
            onClick: () => {
              const v = document.createElement("a");
              v.download = g + "." + P, v.href = URL.createObjectURL(
                new Blob([L], { type: "text/plain" })
              ), v.click(), setTimeout(() => URL.revokeObjectURL(v.href), 1e4);
            },
            children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx("path", { d: "M12 3v12m0 0-4-4m4 4 4-4M4 19h16" }) })
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": o ? "Exit fullscreen" : "Fullscreen editor",
            title: o ? "Exit fullscreen" : "Fullscreen",
            "aria-pressed": o,
            onClick: () => j(!o),
            children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: o ? /* @__PURE__ */ u.jsx("path", { d: "M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" }) : /* @__PURE__ */ u.jsx("path", { d: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" }) })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("div", { ref: B, id: "monaco", hidden: !O }),
    /* @__PURE__ */ u.jsx(
      "textarea",
      {
        id: "source",
        hidden: O,
        "aria-label": "Solution",
        spellCheck: !1,
        value: L,
        maxLength: 5e4,
        onChange: (v) => Y(v.target.value)
      }
    )
  ] });
}
function Kh({
  name: s,
  self: d,
  winner: g,
  sample: o
}) {
  return /* @__PURE__ */ u.jsxs("details", { children: [
    /* @__PURE__ */ u.jsxs("summary", { children: [
      s,
      d ? " (you)" : ""
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2 flex-wrap py-2", children: [
      /* @__PURE__ */ u.jsx("img", { width: 36, src: "assets/byte.svg", alt: "" }),
      /* @__PURE__ */ u.jsx("strong", { children: s }),
      /* @__PURE__ */ u.jsxs("span", { children: [
        o ? "Sample badges" : "Match badges",
        " ·",
        " ",
        g ? "Round winner" : "Contender"
      ] })
    ] })
  ] });
}
function Jh({ count: s }) {
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      className: "hint-tickets",
      "aria-label": `${s} of 3 hint tickets left`,
      children: [
        [0, 1, 2].map((d) => /* @__PURE__ */ u.jsx(
          "span",
          {
            className: d < s ? "ticket active" : "ticket punched",
            "aria-hidden": "true",
            children: d < s ? "●" : "×"
          },
          d
        )),
        /* @__PURE__ */ u.jsxs("small", { children: [
          s,
          "/3 tickets"
        ] })
      ]
    }
  );
}
function kh({
  seconds: s,
  overtime: d
}) {
  const g = String(Math.floor(s / 60)).padStart(2, "0"), o = String(s % 60).padStart(2, "0");
  return /* @__PURE__ */ u.jsxs("div", { className: "flip-board", "aria-label": `Time left ${g}:${o}`, children: [
    d && /* @__PURE__ */ u.jsx("span", { className: "flip-ot", children: "OT" }),
    /* @__PURE__ */ u.jsxs("div", { className: "flip-digits", "aria-hidden": "true", children: [
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: g[0] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: g[1] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-sep", children: ":" }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: o[0] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: o[1] })
    ] })
  ] });
}
function Fh({ accent: s }) {
  return /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ u.jsx("rect", { x: "2", y: "2", width: "18", height: "7", rx: "1", fill: "currentColor" }),
    /* @__PURE__ */ u.jsx("rect", { x: "4", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
    /* @__PURE__ */ u.jsx("rect", { x: "9", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
    /* @__PURE__ */ u.jsx(
      "rect",
      {
        x: "14",
        y: "4",
        width: "4",
        height: "2",
        fill: s ? "var(--signal)" : "var(--peach)"
      }
    ),
    /* @__PURE__ */ u.jsx(
      "rect",
      {
        x: "19",
        y: "5",
        width: "3",
        height: "3",
        fill: s ? "var(--signal)" : "var(--primary-color)"
      }
    )
  ] });
}
function Wh({
  room: s,
  request: d,
  update: g,
  compact: o
}) {
  const [j, M] = R.useState(""), [L, Y] = R.useState(""), [U, Q] = R.useState(!1), [_, p] = R.useState(!1), O = s.rounds.length - 1, H = s.rounds.findLastIndex(
    (q) => q.some((b) => b.seat >= 0)
  ), [B, J] = R.useState(null);
  R.useEffect(() => J(null), [O, s.code]);
  const P = B ?? H, v = s.rounds[P]?.find((q) => q.seat >= 0), lt = Math.max(0, Math.ceil(((v?.end || 0) - s.now) / 1e3)), tt = v && !v.finished && O === P, F = v?.tickets ?? [3, 3], ut = v && v.seat >= 0 ? v.seat : 0, xt = F[ut] ?? 3;
  async function W(q) {
    if (!U) {
      Q(!0);
      try {
        g(
          await d({
            action: "chat",
            room: s.code,
            round: P,
            help: q,
            text: q ? "Could I get a hint?" : j
          })
        ), q || M((b) => b === j ? "" : b), Y("");
      } catch (b) {
        Y(String(b));
      } finally {
        Q(!1);
      }
    }
  }
  const G = v ? Math.max(4, ...v.scores) : 4, ft = (q) => v ? v.winner === v.players[q] ? 92 : Math.min(
    88,
    Math.max(8, Math.round(v.scores[q] / G * 84) + 8)
  ) : 8, X = v && /* @__PURE__ */ u.jsxs("div", { className: "chat-drawer-body", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "chat-drawer-head", children: [
      /* @__PURE__ */ u.jsx("h3", { children: tt ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ u.jsx(
        "button",
        {
          type: "button",
          className: "icon-btn",
          "aria-label": "Close chat drawer",
          onClick: () => p(!1),
          children: "✕"
        }
      )
    ] }),
    /* @__PURE__ */ u.jsxs("p", { className: "chat-subtitle", children: [
      s.sample ? "Simulated chat · " : "",
      tt ? "Ask for a nudge without leaving your code. Tickets punch only when your rival replies." : "Compare approaches, complexity and edge cases here."
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "messages max-h-52 overflow-auto", role: "log", children: [
      v.messages.length === 0 && /* @__PURE__ */ u.jsx("p", { className: "empty-chat", children: "No messages yet. Ask for a hint to start." }),
      v.messages.map((q, b) => /* @__PURE__ */ u.jsxs("p", { children: [
        /* @__PURE__ */ u.jsx("strong", { children: q.from }),
        " ",
        q.help ? " · Hint request · " : " · ",
        q.text
      ] }, b))
    ] }),
    /* @__PURE__ */ u.jsxs(
      "form",
      {
        onSubmit: (q) => {
          q.preventDefault(), j.trim() && W(!1);
        },
        children: [
          /* @__PURE__ */ u.jsx(
            "input",
            {
              "aria-label": "Message opponent",
              placeholder: tt ? "Share an approach…" : "Discuss your solution…",
              maxLength: 320,
              value: j,
              onChange: (q) => M(q.target.value)
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
            /* @__PURE__ */ u.jsx("button", { className: "action", disabled: U || !j.trim(), children: "Send" }),
            tt && /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                className: "action",
                disabled: U || xt <= 0,
                onClick: (q) => {
                  q.detail < 2 && W(!0);
                },
                children: xt <= 0 ? "No tickets left" : "Ask for help"
              }
            )
          ] })
        ]
      }
    ),
    L && /* @__PURE__ */ u.jsx("p", { role: "alert", children: L })
  ] });
  return o && v ? /* @__PURE__ */ u.jsxs("div", { className: "match-compact-strip", children: [
    /* @__PURE__ */ u.jsx("div", { className: "match-trains", "aria-label": "Match progress", children: v.players.map((q, b) => /* @__PURE__ */ u.jsxs("div", { className: "train-lane", children: [
      /* @__PURE__ */ u.jsxs("span", { className: "train-label", children: [
        q,
        v.seat === b ? " (you)" : "",
        " · ",
        v.scores[b],
        " ·",
        " ",
        F[b] ?? 3,
        "/3"
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx(
        "span",
        {
          className: "train-runner",
          style: { left: ft(b) + "%" },
          children: /* @__PURE__ */ u.jsx(Fh, { accent: v.seat === b })
        }
      ) })
    ] }, q)) }),
    /* @__PURE__ */ u.jsxs("div", { className: "match-strip-actions", children: [
      tt && /* @__PURE__ */ u.jsx(kh, { seconds: lt, overtime: v.overtime }),
      /* @__PURE__ */ u.jsxs(
        "button",
        {
          type: "button",
          className: "action secondary",
          "aria-expanded": _,
          onClick: () => p((q) => !q),
          children: [
            "Hint chat (",
            v.messages.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ u.jsx("a", { href: s.size > 2 ? "#tournaments" : "#battles", children: s.size > 2 ? "Bracket →" : "Room →" })
    ] }),
    _ && /* @__PURE__ */ u.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: X })
  ] }) : /* @__PURE__ */ u.jsxs("div", { className: "match", children: [
    !o && /* @__PURE__ */ u.jsx(
      Si,
      {
        label: (s.size > 2 ? "Tournament" : "1v1 battle") + " · " + (s.sample ? "Guest preview · Simulated opponent" : "Local room"),
        title: s.title || "Battle room"
      }
    ),
    /* @__PURE__ */ u.jsxs("div", { className: "matchHead my-3 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ u.jsxs("strong", { children: [
        s.sample ? "Sample · " : "Room ",
        /* @__PURE__ */ u.jsx("code", { children: s.code })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
        v && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "action secondary",
            "aria-expanded": _,
            onClick: () => p((q) => !q),
            children: [
              tt ? "Hint chat" : "Discussion",
              " (",
              v.messages.length,
              ")"
            ]
          }
        ),
        !o && /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => g(null), children: "Leave view" })
      ] })
    ] }),
    v ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      s.finished && /* @__PURE__ */ u.jsxs("div", { className: "match-end-banner", children: [
        /* @__PURE__ */ u.jsx("h2", { children: s.champion ? s.champion + " wins!" : "Draw" }),
        /* @__PURE__ */ u.jsx("p", { children: "Final scores, unused tickets, and discussion below." })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "battle-platforms", "aria-label": "Match platforms", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Platform 1" }),
          /* @__PURE__ */ u.jsx(
            Kh,
            {
              name: v.players[0],
              sample: !!s.sample,
              self: v.seat === 0,
              winner: v.winner === v.players[0]
            }
          ),
          /* @__PURE__ */ u.jsx(Jh, { count: F[0] ?? 3 }),
          /* @__PURE__ */ u.jsxs("div", { className: "platform-score", children: [
            v.scores[0],
            " ",
            s.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            v.tries[0],
            " ",
            v.tries[0] === 1 ? "try" : "tries"
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "platform-center", children: [
          /* @__PURE__ */ u.jsx(
            kh,
            {
              seconds: tt ? lt : 0,
              overtime: v.overtime
            }
          ),
          /* @__PURE__ */ u.jsx("small", { children: tt ? "Match clock" : "Finished" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Platform 2" }),
          /* @__PURE__ */ u.jsx(
            Kh,
            {
              name: v.players[1],
              sample: !!s.sample,
              self: v.seat === 1,
              winner: v.winner === v.players[1]
            }
          ),
          /* @__PURE__ */ u.jsx(Jh, { count: F[1] ?? 3 }),
          /* @__PURE__ */ u.jsxs("div", { className: "platform-score", children: [
            v.scores[1],
            " ",
            s.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            v.tries[1],
            " ",
            v.tries[1] === 1 ? "try" : "tries"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "match-trains", "aria-label": "Race progress", children: v.players.map((q, b) => /* @__PURE__ */ u.jsxs("div", { className: "train-lane", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "train-label", children: [
          q,
          v.seat === b ? " (you)" : "",
          " · ",
          v.scores[b],
          " ",
          s.sample ? "pts" : "passed"
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx(
          "span",
          {
            className: "train-runner",
            style: { left: ft(b) + "%" },
            children: /* @__PURE__ */ u.jsx(Fh, { accent: v.seat === b })
          }
        ) })
      ] }, q)) }),
      s.size > 2 && !o && s.rounds.map((q, b) => /* @__PURE__ */ u.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          "Round ",
          b + 1,
          " / ",
          Math.log2(s.size),
          " ·",
          " ",
          q.length === 1 ? "Final" : q.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        q.map((k, V) => /* @__PURE__ */ u.jsxs("p", { children: [
          k.players.join(" vs "),
          " ·",
          " ",
          k.winner ? k.winner + (q.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          k.seat >= 0 && /* @__PURE__ */ u.jsx(
            "button",
            {
              className: "action",
              onClick: () => J(b),
              "aria-pressed": P === b,
              children: "View round"
            }
          )
        ] }, V))
      ] }, b)),
      tt && !o && /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#problem/" + v.slug, children: "Solve problem →" }),
      _ ? /* @__PURE__ */ u.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: X }) : /* @__PURE__ */ u.jsx("section", { className: "panel match-chat-inline", children: X })
    ] }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      /* @__PURE__ */ u.jsxs("h2", { children: [
        "Waiting for players · ",
        s.players.length,
        "/",
        s.size
      ] }),
      /* @__PURE__ */ u.jsx("p", { children: "Share the code with another local player. The timer starts when everyone joins." }),
      /* @__PURE__ */ u.jsx("p", { children: s.players.join("  /  ") })
    ] })
  ] });
}
function ap({
  tournament: s,
  request: d,
  catalog: g,
  stats: o,
  join: j,
  recent: M
}) {
  const [L, Y] = R.useState(""), [U, Q] = R.useState(!1);
  async function _(O) {
    Q(!0), Y("");
    try {
      j(await d({ action: "event", series: O }));
    } catch (H) {
      Y(String(H));
    } finally {
      Q(!1);
    }
  }
  async function p(O) {
    O.preventDefault();
    const H = Object.fromEntries(new FormData(O.currentTarget));
    Q(!0), Y("");
    try {
      j(
        await d(
          H.room ? { action: "join", room: String(H.room).trim().toUpperCase() } : {
            ...H,
            action: "create",
            size: Number(H.size),
            minutes: Number(H.minutes)
          }
        )
      );
    } catch (B) {
      Y(String(B));
    } finally {
      Q(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      Si,
      {
        label: (s ? "Knockout series" : "Head to head") + " · " + o.name,
        title: s ? "Tournaments" : "1v1 battles"
      }
    ),
    o.sample && /* @__PURE__ */ u.jsx("div", { className: "sample-note", children: "Guest mode · Simulated opponents, chat and results" }),
    /* @__PURE__ */ u.jsx("p", { children: s ? "Run a four- or eight-player bracket. Each round brings a new problem." : "Same problem. Same clock. Ask your opponent for a hint whenever you need one." }),
    !s && /* @__PURE__ */ u.jsxs("ol", { className: "how-steps", "aria-label": "How it works", children: [
      /* @__PURE__ */ u.jsxs("li", { children: [
        /* @__PURE__ */ u.jsx("strong", { children: "1. Create or join" }),
        /* @__PURE__ */ u.jsx("span", { children: "Start a room or enter a friend's code." })
      ] }),
      /* @__PURE__ */ u.jsxs("li", { children: [
        /* @__PURE__ */ u.jsx("strong", { children: "2. Solve" }),
        /* @__PURE__ */ u.jsx("span", { children: "Race on the same problem and clock." })
      ] }),
      /* @__PURE__ */ u.jsxs("li", { children: [
        /* @__PURE__ */ u.jsx("strong", { children: "3. Trade hints" }),
        /* @__PURE__ */ u.jsx("span", { children: "Ask for a nudge mid-match and compare after." })
      ] })
    ] }),
    !s && /* @__PURE__ */ u.jsx(
      "button",
      {
        className: "action primary",
        disabled: U,
        onClick: () => _("quick"),
        children: o.sample ? "Play a sample match →" : "Find an opponent →"
      }
    ),
    s && /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ u.jsx("h2", { children: "Open events" }),
      /* @__PURE__ */ u.jsxs("p", { children: [
        o.sample ? "Play a simulated bracket." : "Join the next open bracket.",
        " ",
        o.sample ? "Sample events start with Mirror Check." : "The opening problem rotates each week or month.",
        " ",
        "Rounds last 15 minutes. Four players play two rounds, eight play three."
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
        /* @__PURE__ */ u.jsx(
          "button",
          {
            className: "action",
            disabled: U,
            onClick: () => _("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            className: "action",
            disabled: U,
            onClick: () => _("monthly"),
            children: "Monthly Masters · 8 players"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ u.jsxs("form", { className: "panel", onSubmit: p, children: [
        /* @__PURE__ */ u.jsx("h2", { children: s ? "Host a private cup" : "Challenge a friend" }),
        s ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Event or college name",
            /* @__PURE__ */ u.jsx(
              "input",
              {
                name: "title",
                required: !0,
                maxLength: 50,
                placeholder: "Friday campus cup"
              }
            )
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Players",
            /* @__PURE__ */ u.jsxs("select", { name: "size", children: [
              /* @__PURE__ */ u.jsx("option", { children: "4" }),
              /* @__PURE__ */ u.jsx("option", { children: "8" })
            ] })
          ] })
        ] }) : /* @__PURE__ */ u.jsx("input", { type: "hidden", name: "size", value: "2" }),
        /* @__PURE__ */ u.jsxs("label", { children: [
          "Opening problem",
          /* @__PURE__ */ u.jsx("select", { name: "slug", children: g.filter((O) => Object.hasOwn(Al, O.slug)).map((O) => /* @__PURE__ */ u.jsxs("option", { value: O.slug, children: [
            O.title,
            " · ",
            O.difficulty
          ] }, O.slug)) })
        ] }),
        /* @__PURE__ */ u.jsxs("label", { children: [
          "Round length",
          /* @__PURE__ */ u.jsx("select", { name: "minutes", defaultValue: "15", children: [5, 15, 30].map((O) => /* @__PURE__ */ u.jsxs("option", { value: O, children: [
            O,
            " minutes"
          ] }, O)) })
        ] }),
        /* @__PURE__ */ u.jsx("button", { className: "action primary", disabled: U, children: "Create room →" })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsxs("form", { className: "panel", onSubmit: p, children: [
          /* @__PURE__ */ u.jsx("h2", { children: "Join with a code" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Room code",
            /* @__PURE__ */ u.jsx(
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
          /* @__PURE__ */ u.jsx("button", { className: "action", disabled: U, children: "Join room →" }),
          /* @__PURE__ */ u.jsx("p", { children: o.sample ? "Try CAFE2026 for a sample room. Opponents and results are simulated." : "Share your code with a signed-in player." })
        ] }),
        /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
          /* @__PURE__ */ u.jsx("h2", { children: "Match rules" }),
          /* @__PURE__ */ u.jsxs("p", { children: [
            o.sample ? "Save an attempt to preview a win. No code is graded." : "Any of the five languages. First full pass wins.",
            " ",
            "At timeout the most tests passed wins. Ties",
            " ",
            s ? "extend the round by two minutes." : "end in a draw."
          ] })
        ] })
      ] })
    ] }),
    L && /* @__PURE__ */ u.jsx("p", { role: "alert", children: L }),
    /* @__PURE__ */ u.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ u.jsxs("p", { children: [
      o.sample ? "Sample rooms" : "Your rooms",
      " · This session"
    ] }),
    M.some((O) => O.size > 2 === s) ? M.filter((O) => O.size > 2 === s).map((O) => /* @__PURE__ */ u.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: U,
        onClick: async () => {
          Q(!0);
          try {
            j(await d({ action: "state", room: O.code }));
          } catch (H) {
            Y(String(H));
          } finally {
            Q(!1);
          }
        },
        children: [
          O.title || "Room",
          " · ",
          O.code,
          " ·",
          " ",
          O.finished ? O.champion || "Draw" : "Resume"
        ]
      },
      O.code
    )) : /* @__PURE__ */ u.jsx("p", { className: "empty-state", children: "No recent matches yet. Start a match above to see your history here." }),
    /* @__PURE__ */ u.jsx("h2", { children: o.sample ? "Sample standings" : "Standings" }),
    o.ranking.length ? o.ranking.map((O, H) => /* @__PURE__ */ u.jsxs("div", { className: "timeRow", children: [
      "#",
      H + 1,
      " ",
      O.name,
      /* @__PURE__ */ u.jsxs("span", { children: [
        O.wins,
        " wins"
      ] }),
      H === 0 ? "Champion" : ""
    ] }, H)) : /* @__PURE__ */ u.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const Jr = (s) => Math.floor(s / 60) + "m " + Math.floor(s % 60) + "s", Sn = (s) => new Date(s).toLocaleDateString("sv-SE"), np = (s, d) => d ? Math.round(100 * s / d) + "%" : "—", kr = (s) => s.verdict === "ACCEPTED";
function ip({ stats: s, catalog: d }) {
  const g = s.attempts.filter((v) => v.verdict !== "SAVED"), o = new Set(g.filter(kr).map((v) => v.slug)), j = new Set(g.map((v) => v.slug)), M = (v) => v.reduce((lt, tt) => lt + tt.seconds, 0), L = /* @__PURE__ */ new Date(), Y = /* @__PURE__ */ new Map();
  for (const v of g) Y.set(Sn(v.at), (Y.get(Sn(v.at)) || 0) + 1);
  let U = 0;
  for (Y.has(Sn(L)) || L.setDate(L.getDate() - 1); Y.has(Sn(L)); )
    U++, L.setDate(L.getDate() - 1);
  const Q = d.reduce((v, lt) => {
    const tt = Al[lt.slug]?.topic || "Other";
    return (v[tt] ??= []).push(lt), v;
  }, {}), _ = Object.entries(Q).map(([v, lt]) => {
    const tt = g.filter((F) => lt.some((ut) => ut.slug === F.slug));
    return {
      name: v,
      items: lt,
      attempts: tt,
      rate: tt.filter(kr).length / (tt.length || 1)
    };
  }), p = _.filter((v) => v.attempts.length && v.rate < 1).sort((v, lt) => v.rate - lt.rate)[0], O = /* @__PURE__ */ new Date(), H = Array.from(
    { length: 14 },
    (v, lt) => Sn(
      new Date(O.getFullYear(), O.getMonth(), O.getDate() - 13 + lt)
    )
  ), B = (v) => np(v.filter(kr).length, v.length), J = (v) => B(
    g.filter((lt) => H.slice(v, v + 7).includes(Sn(lt.at)))
  ), P = [
    ["Solved", o.size + " / " + d.length],
    ["Success rate", B(g)],
    [
      "Avg. per problem",
      j.size ? Jr(M(g) / j.size) : "—"
    ],
    ["Active streak", U + (U === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(Si, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ u.jsxs("p", { children: [
      g.length ? g.length + (g.length === 1 ? " graded submission · " : " graded submissions · ") + Jr(M(g)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      s.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: P.map(([v, lt]) => /* @__PURE__ */ u.jsxs("div", { children: [
      v,
      /* @__PURE__ */ u.jsx("strong", { children: lt })
    ] }, v)) }),
    /* @__PURE__ */ u.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ u.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ u.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ u.jsx("div", { className: "bars", children: H.map((v) => /* @__PURE__ */ u.jsxs("div", { title: v + " · " + (Y.get(v) || 0), children: [
          /* @__PURE__ */ u.jsx("small", { children: Y.get(v) || "" }),
          /* @__PURE__ */ u.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (Y.get(v) || 0) / Math.max(1, ...Y.values())
                )
              }
            }
          ),
          /* @__PURE__ */ u.jsx("small", { children: v.slice(-2) })
        ] }, v)) }),
        /* @__PURE__ */ u.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          J(0),
          " → latest 7 days",
          " ",
          J(7)
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ u.jsx("h2", { children: "Topic accuracy" }),
        _.map((v) => /* @__PURE__ */ u.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ u.jsx("span", { children: v.name }),
          /* @__PURE__ */ u.jsx("progress", { max: 1, value: v.rate }),
          B(v.attempts)
        ] }, v.name)),
        p && /* @__PURE__ */ u.jsxs(
          "a",
          {
            href: "#problem/" + (p.items.find((v) => !o.has(v.slug)) || p.items[0]).slug,
            children: [
              "Review ",
              p.name,
              " →"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("h2", { children: "Achievements" }),
    /* @__PURE__ */ u.jsx("a", { href: "#profile", children: "Badge collection →" }),
    /* @__PURE__ */ u.jsx("p", { children: [
      o.size && "First solve",
      U >= 3 && "Three-day streak",
      s.wins && "Match winner",
      s.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ u.jsx("h2", { children: "Time by problem" }),
    d.map((v) => /* @__PURE__ */ u.jsxs("a", { className: "timeRow", href: "#problem/" + v.slug, children: [
      v.title,
      /* @__PURE__ */ u.jsx("span", { children: o.has(v.slug) ? "Solved" : j.has(v.slug) ? "Attempted" : "Unsolved" }),
      Jr(M(g.filter((lt) => lt.slug === v.slug)))
    ] }, v.slug)),
    /* @__PURE__ */ u.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const up = (s) => s.verdict === "ACCEPTED";
function cp(s, d, g = Al) {
  const o = /* @__PURE__ */ new Map();
  for (const j of s) {
    const M = g[j.slug]?.topic || "Other", L = o.get(M) ?? [];
    L.push(j.slug), o.set(M, L);
  }
  return Array.from(o.entries()).map(([j, M]) => ({
    topic: j,
    total: M.length,
    done: M.filter((L) => d.has(L)).length,
    earned: M.length > 0 && M.every((L) => d.has(L))
  }));
}
function sp(s, d, g) {
  const o = document.createElement("canvas");
  o.width = 640, o.height = 360;
  const j = o.getContext("2d");
  if (!j) return;
  j.fillStyle = "#090f18", j.fillRect(0, 0, 640, 360), j.strokeStyle = "#ff452d", j.lineWidth = 4, j.strokeRect(14, 14, 612, 332), j.fillStyle = "#ff715c", j.font = "bold 16px monospace", j.fillText("CODEKAR · TRAIN PASS", 38, 56), j.fillStyle = "#fff5e5", j.font = "bold 36px sans-serif", j.fillText(s, 38, 112), j.fillStyle = "#ffae77", j.font = "18px monospace", j.fillText(d, 38, 148), j.fillStyle = "#b3becc", j.font = "14px monospace", j.fillText("TOPIC STAMPS", 38, 198), g.forEach((L, Y) => {
    const U = Y % 4, Q = Math.floor(Y / 4), _ = 38 + U * 144, p = 216 + Q * 56;
    j.strokeStyle = L.earned ? "#ff452d" : "#304054", j.lineWidth = 2, j.strokeRect(_, p, 134, 42), j.fillStyle = L.earned ? "#ffae77" : "#6c7a8d", j.font = "bold 12px monospace", j.fillText(L.topic.slice(0, 14), _ + 10, p + 25);
  });
  const M = document.createElement("a");
  M.download = "codekar-train-pass.png", M.href = o.toDataURL("image/png"), M.click();
}
function rp({ stats: s, catalog: d }) {
  const g = s.custom || {}, [o, j] = R.useState(s.sample && g.name || s.name), [M, L] = R.useState(s.sample && g.icon || "byte"), Y = new Set(s.attempts.filter(up).map((H) => H.slug)), U = cp(d, Y), Q = s.ranking.findIndex((H) => H.name === s.name), _ = s.sample ? `Sample rank: #${Q >= 0 ? Q + 1 : "—"}` : Q >= 0 ? `Rank #${Q + 1}` : "Sample rank: Unranked", p = o.trim() || "Guest", O = [
    ["terminal", "First commit", "Submit a solution", s.attempts.length],
    ["mountain", "Summit", "Solve three problems", Y.size >= 3],
    ["byte", "Duelist", "Win a match", s.wins],
    ["disk", "Cup holder", "Win a tournament", s.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      d.length && Y.size === d.length
    ]
  ];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx("div", { className: "kicker", children: s.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ u.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ u.jsx("img", { src: "assets/" + M + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("h1", { children: p }),
        /* @__PURE__ */ u.jsxs("span", { children: [
          Y.size,
          " solved · ",
          s.wins,
          " wins · ",
          s.cups,
          " ",
          s.cups === 1 ? "cup" : "cups"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("section", { className: "train-pass panel my-4", "aria-label": "Train pass", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Train Pass" }),
          /* @__PURE__ */ u.jsx("h2", { children: p }),
          /* @__PURE__ */ u.jsx("p", { className: "pass-rank", children: _ })
        ] }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action primary",
            onClick: () => sp(p, _, U),
            children: "Download PNG"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "stamp-grid", children: U.map((H) => /* @__PURE__ */ u.jsxs(
        "div",
        {
          className: H.earned ? "stamp earned" : "stamp locked",
          children: [
            /* @__PURE__ */ u.jsx("strong", { children: H.topic }),
            /* @__PURE__ */ u.jsxs("small", { children: [
              H.done,
              "/",
              H.total,
              " ",
              H.earned ? "Stamped" : "Locked"
            ] })
          ]
        },
        H.topic
      )) }),
      /* @__PURE__ */ u.jsx("small", { className: "pass-note", children: "Stamps unlock when every problem in a topic is solved. No email is included." })
    ] }),
    s.sample && /* @__PURE__ */ u.jsxs("div", { className: "tools my-4", children: [
      /* @__PURE__ */ u.jsxs("label", { children: [
        "Display name",
        " ",
        /* @__PURE__ */ u.jsx(
          "input",
          {
            maxLength: 22,
            value: o,
            onChange: (H) => {
              j(H.target.value), g.name = H.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((H) => /* @__PURE__ */ u.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + H,
          "aria-pressed": H === M,
          onClick: () => {
            L(H), g.icon = H;
          },
          children: /* @__PURE__ */ u.jsx("img", { alt: "", width: "26", src: "assets/" + H + ".svg" })
        },
        H
      ))
    ] }),
    /* @__PURE__ */ u.jsxs("details", { className: "panel my-4", children: [
      /* @__PURE__ */ u.jsx("summary", { children: "Public card preview" }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ u.jsx("img", { src: "assets/" + M + ".svg", alt: "", width: 48 }),
        /* @__PURE__ */ u.jsx("strong", { children: p })
      ] }),
      /* @__PURE__ */ u.jsxs("p", { children: [
        s.sample ? "Sample badges · " : "",
        O.filter((H) => H[3]).map((H) => H[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ u.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ u.jsxs("h2", { children: [
      "Badge collection · ",
      O.filter((H) => H[3]).length,
      "/",
      O.length
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "awards", children: O.map(([H, B, J, P]) => /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ u.jsx("img", { src: "assets/" + H + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ u.jsx("h3", { children: B }),
      /* @__PURE__ */ u.jsx("p", { children: J }),
      /* @__PURE__ */ u.jsx("strong", { children: P ? "Unlocked" : "Locked" })
    ] }, B)) }),
    /* @__PURE__ */ u.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function $h(s, { code: d, title: g, size: o, champion: j, finished: M }) {
  return [
    { code: d, title: g, size: o, champion: j, finished: M },
    ...s.filter((L) => L.code !== d)
  ].slice(0, 12);
}
const op = [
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
function fp(s) {
  const d = s.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(d) ? d : op.find((g) => g === d) ?? "home";
}
let cc = "";
const ia = [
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
function vv() {
  cc = "Guest", bp(), $r("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), $r("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function $r(s, d, g, o = !1) {
  jn.unshift({
    id: jn.length + 1,
    problemSlug: s,
    language: d,
    code: g,
    verdict: o ? "SAMPLE" : "GUEST",
    createdAt: o ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const dp = async () => ia, mp = (s) => ia.some((d) => d.slug === s);
async function gv(s) {
  const d = ia.find((g) => g.slug === s);
  if (!d) throw Error("This problem is unavailable in guest mode.");
  return d;
}
async function yv(s, d, g, o = "GUEST") {
  await gv(s), $r(s, d, g), jn[0].verdict = o;
}
const hp = async () => jn.slice(), vp = async (s) => jn.find((d) => d.id === s), gp = () => {
}, yp = async () => {
};
function Ir() {
  cc = "", jn = [], ac.clear(), Ol = null;
}
let Ol;
const ac = /* @__PURE__ */ new Map(), pp = [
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
function bp() {
  ac.clear();
  const s = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1].map((d, g) => ({
    slug: ia[d].slug,
    seconds: 180 + g * 34,
    at: Date.now() - (13 - g) * 864e5,
    verdict: d === 3 || g % 4 === 0 ? "WRONG_ANSWER" : "ACCEPTED"
  }));
  Ol = {
    custom: {},
    sample: !0,
    name: "Guest",
    wins: 5,
    cups: 1,
    attempts: s,
    ranking: [{ name: "Akira", wins: 12 }, { name: "Mika", wins: 9 }, { name: "Guest", wins: 5 }, { name: "Kai", wins: 3 }]
  };
}
function pv(s, d, g) {
  s.rounds.push(Array.from({ length: d.length / 2 }, (o, j) => {
    const M = d.slice(j * 2, j * 2 + 2);
    return {
      players: M,
      seat: j ? -1 : 0,
      slug: g,
      end: Date.now() + s.duration,
      scores: j ? [4, 2] : [0, 2],
      tries: j ? [2, 1] : [0, 1],
      tickets: [3, 3],
      pendingHint: [!1, !1],
      winner: j ? M[0] : null,
      finished: !!j,
      messages: j ? [] : [{ from: M[1], text: "Need a hint? Just ask." }]
    };
  }));
}
function Ih(s, d) {
  const g = s.rounds.at(-1), o = g[0];
  if (o.finished = !0, o.winner = o.players[d ? 0 : 1], d && g.length > 1) {
    const j = (ia.findIndex((M) => M.slug === o.slug) + 1) % ia.length;
    pv(s, g.map((M) => M.winner), ia[j].slug);
  } else
    s.finished = !0, s.champion = d ? "Guest" : o.winner, d && (Ol.wins++, s.size > 2 && Ol.cups++, Ol.ranking.find((j) => j.name === "Guest").wins++, Ol.ranking.sort((j, M) => M.wins - j.wins));
}
function xp(s) {
  if (s.action === "stats") return { ...structuredClone(Ol), custom: Ol.custom };
  let d = ac.get(s.room);
  if (s.action === "join" && !d && s.room !== "CAFE2026") throw Error("Use CAFE2026 for a sample room.");
  if (["create", "event"].includes(s.action) || s.action === "join" && !d) {
    const g = s.size || (s.series === "monthly" ? 8 : s.series === "weekly" ? 4 : 2), o = ["Guest", "Akira", "Mika", "Kai", "Ren", "Aya", "Rio", "Yuki"].slice(0, g), j = s.room || crypto.randomUUID().slice(0, 8).toUpperCase();
    d = {
      sample: !0,
      size: g,
      code: j,
      players: o,
      title: s.title || (g === 2 ? "Rooftop duel" : "Midnight cup"),
      rounds: [],
      duration: (s.minutes || 15) * 6e4
    }, pv(d, o, s.slug || "mirror-check"), ac.set(j, d);
  }
  if (d && !d.finished && Date.now() >= d.rounds.at(-1)[0].end && Ih(d, !1), s.action === "attempt") {
    const g = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (d) {
      const o = d.rounds.at(-1)[0];
      if (d.finished || s.round !== d.rounds.length - 1 || s.slug !== o.slug) throw Error("Round ended. Open the bracket.");
      o.tries[0]++, o.scores[0] = 4, Ih(d, !0);
    }
    return Ol.attempts.push({ slug: s.slug, at: Date.now(), seconds: s.seconds, verdict: "SAVED" }), g;
  }
  if (!d) throw Error("Guest room expired.");
  if (s.action === "chat") {
    const g = d.rounds[s.round][0];
    if (g.tickets ??= [3, 3], s.help) {
      if (g.tickets[0] <= 0) throw Error("No hint tickets left.");
      g.tickets[0] = Math.max(0, g.tickets[0] - 1);
    }
    g.messages.push({ from: "Guest", text: s.text, help: s.help }, {
      from: g.players[1],
      text: s.help ? pp[ia.findIndex((o) => o.slug === g.slug)] : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...d, now: Date.now() });
}
const Sp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: xp,
  checkExpiry: gp,
  clearSession: Ir,
  history: hp,
  listProblems: dp,
  logout: yp,
  problem: gv,
  startGuest: vv,
  submission: vp,
  submit: yv,
  get username() {
    return cc;
  },
  validSlug: mp
}, Symbol.toStringTag, { value: "Module" }));
function jp(s) {
  return window.addEventListener("hashchange", s), () => window.removeEventListener("hashchange", s);
}
const $u = () => fp(location.hash), Ph = {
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
function Np() {
  const s = R.useSyncExternalStore(jp, $u), d = s.startsWith("problem/") ? "studio" : s, [g, o] = R.useState(!1), [j, M] = R.useState(0), L = { paused: g, toggle: () => o((tt) => !tt) }, [Y, U] = R.useState("visitor"), [Q, _] = R.useState(""), [p, O] = R.useState(!1), H = R.useRef("problems"), B = R.useRef(null), J = d === "signup" || d === "login", P = !J && d !== "home";
  R.useEffect(() => {
    Y === "visitor" && P && s === $u() && (vv(), U("guest")), (d === "guest" || J && Y === "account") && location.replace("#problems"), document.title = (Ph[d] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), B.current?.focus({ preventScroll: !0 });
  }, [s, d, P, J, Y]), R.useEffect(() => {
    const tt = () => {
      H.current = ["login", "signup", "guest", "home"].includes($u()) ? "problems" : $u(), O(!1), _("Your session expired. Log in again to continue."), U("visitor"), location.replace("#login");
    }, F = () => O(!0);
    return window.addEventListener("signed-out", tt), window.addEventListener("session-warning", F), window.addEventListener("pageshow", za), document.addEventListener("visibilitychange", za), () => {
      window.removeEventListener("signed-out", tt), window.removeEventListener("session-warning", F), window.removeEventListener("pageshow", za), document.removeEventListener("visibilitychange", za);
    };
  }, []);
  const v = Y === "guest";
  function lt() {
    v && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (v ? Ir() : (fv().catch(() => {
    }), ic()), U("visitor"), _(""), O(!1), H.current = "problems", location.replace(v ? "#home" : "#login"));
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (tt) => {
          tt.preventDefault(), B.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ u.jsx(
      Xy,
      {
        page: d,
        session: {
          username: v ? cc : nc,
          guest: v,
          onLogout: lt
        }
      }
    ),
    /* @__PURE__ */ u.jsxs("main", { ref: B, id: "main", tabIndex: -1, children: [
      p && /* @__PURE__ */ u.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      d === "home" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx(Yy, { motion: L }),
        /* @__PURE__ */ u.jsx(Ey, { paused: g })
      ] }),
      J && /* @__PURE__ */ u.jsx(
        qy,
        {
          motion: L,
          signup: d === "signup",
          notice: Q,
          done: (tt) => {
            if (tt) {
              _("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            Ir(), U("account"), _(""), location.hash = H.current, H.current = "problems";
          }
        },
        d
      ),
      Y !== "visitor" && /* @__PURE__ */ u.jsx(
        Ep,
        {
          sample: v,
          route: s,
          page: d,
          onCelebrate: () => M((tt) => tt + 1)
        },
        Y
      )
    ] }),
    /* @__PURE__ */ u.jsx(Qy, { trigger: j, paused: g }),
    /* @__PURE__ */ u.jsx(Vy, { route: s, label: Ph[d] ?? "Practice" })
  ] });
}
function Ep({
  sample: s,
  route: d,
  page: g,
  onCelebrate: o
}) {
  const j = s ? Sp : Ly, [M, L] = R.useState(null), [Y, U] = R.useState([]), [Q, _] = R.useState(""), [p, O] = R.useState(""), [H, B] = R.useState(0), [J, P] = R.useState(), v = R.useRef(!0), lt = R.useRef(/* @__PURE__ */ new Set()), tt = R.useRef(!0), F = R.useRef(null);
  R.useEffect(
    () => () => {
      tt.current = !1;
    },
    []
  );
  const ut = async (V) => {
    const I = await j.arena(V, "");
    if (!tt.current) throw Error("Session ended.");
    return I;
  };
  function xt(V) {
    const I = V?.rounds.at(-1)?.find((D) => D.seat >= 0), A = F.current?.rounds.at(-1)?.find((D) => D.seat >= 0);
    V && I?.finished && I.winner === j.username && (F.current?.code !== V.code || !A?.finished) && o(), F.current = V, L(V), _(""), V && U((D) => $h(D, V));
  }
  R.useEffect(() => {
    if (!M) return;
    let V = !0, I;
    async function A() {
      try {
        const D = await ut({ action: "state", room: M.code });
        V && xt(D);
      } catch (D) {
        V && (_(String(D)), I = window.setTimeout(A, 3e3));
      }
    }
    return I = window.setTimeout(A, M.finished ? 2500 : 1e3), () => {
      V = !1, clearTimeout(I);
    };
  }, [M]), R.useEffect(() => {
    let V = !0;
    O(""), P(void 0);
    async function I() {
      if (g === "studio") {
        const [A, D] = await Promise.all([
          j.problem(d.slice(8)),
          j.listProblems().catch(() => [])
        ]);
        V && P({ route: d, item: A, catalog: D });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        g
      )) {
        const [A, D] = await Promise.all([
          j.listProblems(),
          Promise.resolve().then(() => j.arena({ action: "stats" }, "")).catch((K) => {
            if (g !== "problems") throw K;
          })
        ]);
        V && (v.current = !!D, P({ route: d, catalog: A, stats: D }));
      }
    }
    return I().catch((A) => {
      V && O(String(A));
    }), () => {
      V = !1;
    };
  }, [g, d, H, j]);
  const W = M?.rounds.at(-1)?.find((V) => V.seat >= 0);
  async function G(V, I, A) {
    const D = d.slice(8), K = M && W && !W.finished && W.slug === D;
    if (Object.hasOwn(Al, D) && (v.current || K)) {
      const st = await j.arena(
        {
          action: "attempt",
          slug: D,
          code: V,
          language: I,
          seconds: A,
          ...K ? { room: M.code, round: M.rounds.length - 1 } : {}
        },
        ""
      );
      if (!tt.current) throw Error("Session ended.");
      if (s && await yv(D, I, V, "UNGRADED"), K)
        try {
          const rt = await ut({ action: "state", room: M.code });
          L(
            (yt) => yt?.code === rt.code && yt.now <= rt.now ? rt : yt
          ), U((yt) => $h(yt, rt));
        } catch {
          _("Waiting for a room update…");
        }
      return s ? K ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded." : (st.verdict === "ACCEPTED" && o(), st.verdict.replaceAll("_", " ") + " · " + st.passed + "/" + st.total + " tests passed.");
    }
    return await j.submit(D, I, V), lt.current.add(D), "Saved without grading.";
  }
  if (g === "history")
    return /* @__PURE__ */ u.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ u.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ u.jsx(Si, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ u.jsx("p", { children: s ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ u.jsx(hv, { api: j })
    ] });
  if (["home", "login", "signup", "guest"].includes(g)) return null;
  if (p)
    return /* @__PURE__ */ u.jsxs("p", { className: "page", role: "alert", children: [
      p,
      " ",
      /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => B(H + 1), children: "Retry" })
    ] });
  if (!J || J.route !== d)
    return /* @__PURE__ */ u.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: ft, stats: X, item: q } = J, b = { request: ut, update: xt };
  if (q)
    return /* @__PURE__ */ u.jsx("section", { id: "studio", className: "page", children: /* @__PURE__ */ u.jsx(
      ep,
      {
        item: q,
        catalog: ft,
        api: j,
        guest: s,
        user: j.username,
        submit: G,
        children: M && W?.slug === q.slug && /* @__PURE__ */ u.jsx(Wh, { room: M, compact: !0, ...b })
      },
      d
    ) });
  if (g === "problems")
    return /* @__PURE__ */ u.jsxs("section", { className: "page", id: "library", children: [
      /* @__PURE__ */ u.jsx(Si, { label: "Problem library", title: "Practice" }),
      /* @__PURE__ */ u.jsx(
        ky,
        {
          guest: s,
          ready: !!X,
          rows: ft.map((V) => {
            const I = X?.attempts.filter((A) => A.slug === V.slug);
            return {
              ...V,
              topic: Al[V.slug]?.topic || "Other",
              status: I ? I.some((A) => A.verdict === "ACCEPTED") ? "Solved" : I.length || lt.current.has(V.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!X) return null;
  const k = g === "tournaments";
  return /* @__PURE__ */ u.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ u.jsx("div", { id: "connection", role: "status", children: Q }),
    g === "dashboard" ? /* @__PURE__ */ u.jsx(ip, { stats: X, catalog: ft }) : g === "profile" ? /* @__PURE__ */ u.jsx(rp, { stats: X, catalog: ft }) : M && M.size > 2 === k ? /* @__PURE__ */ u.jsx(Wh, { room: M, ...b }) : /* @__PURE__ */ u.jsx(
      ap,
      {
        request: ut,
        recent: Y,
        tournament: k,
        stats: X,
        catalog: ft,
        join: (V) => {
          xt(V), location.hash = V.size > 2 ? "tournaments" : "battles";
        }
      },
      g
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : Ny.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ u.jsx(Np, {}));
