var Yf = { exports: {} }, hu = {};
var Th;
function ty() {
  if (Th) return hu;
  Th = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), v = /* @__PURE__ */ Symbol.for("react.fragment");
  function b(r, N, M) {
    var B = null;
    if (M !== void 0 && (B = "" + M), N.key !== void 0 && (B = "" + N.key), "key" in N) {
      M = {};
      for (var U in N)
        U !== "key" && (M[U] = N[U]);
    } else M = N;
    return N = M.ref, {
      $$typeof: f,
      type: r,
      key: B,
      ref: N !== void 0 ? N : null,
      props: M
    };
  }
  return hu.Fragment = v, hu.jsx = b, hu.jsxs = b, hu;
}
var jh;
function ey() {
  return jh || (jh = 1, Yf.exports = ty()), Yf.exports;
}
var c = ey(), Bf = { exports: {} }, ht = {};
var Nh;
function ly() {
  if (Nh) return ht;
  Nh = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), v = /* @__PURE__ */ Symbol.for("react.portal"), b = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), N = /* @__PURE__ */ Symbol.for("react.profiler"), M = /* @__PURE__ */ Symbol.for("react.consumer"), B = /* @__PURE__ */ Symbol.for("react.context"), U = /* @__PURE__ */ Symbol.for("react.forward_ref"), H = /* @__PURE__ */ Symbol.for("react.suspense"), L = /* @__PURE__ */ Symbol.for("react.memo"), _ = /* @__PURE__ */ Symbol.for("react.lazy"), m = /* @__PURE__ */ Symbol.for("react.activity"), j = /* @__PURE__ */ Symbol.for("react.view_transition"), X = Symbol.iterator;
  function w(d) {
    return d === null || typeof d != "object" ? null : (d = X && d[X] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var q = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, ct = Object.assign, T = {};
  function I(d, C, lt) {
    this.props = d, this.context = C, this.refs = T, this.updater = lt || q;
  }
  I.prototype.isReactComponent = {}, I.prototype.setState = function(d, C) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, C, "setState");
  }, I.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function J() {
  }
  J.prototype = I.prototype;
  function V(d, C, lt) {
    this.props = d, this.context = C, this.refs = T, this.updater = lt || q;
  }
  var nt = V.prototype = new J();
  nt.constructor = V, ct(nt, I.prototype), nt.isPureReactComponent = !0;
  var Mt = Array.isArray;
  function P() {
  }
  var Y = { H: null, A: null, T: null, S: null }, ot = Object.prototype.hasOwnProperty;
  function Z(d, C, lt) {
    var et = lt.ref;
    return {
      $$typeof: f,
      type: d,
      key: C,
      ref: et !== void 0 ? et : null,
      props: lt
    };
  }
  function at(d, C) {
    return Z(d.type, C, d.props);
  }
  function ft(d) {
    return typeof d == "object" && d !== null && d.$$typeof === f;
  }
  function _t(d) {
    var C = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(lt) {
      return C[lt];
    });
  }
  var k = /\/+/g;
  function ut(d, C) {
    return typeof d == "object" && d !== null && d.key != null ? _t("" + d.key) : C.toString(36);
  }
  function O(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(P, P) : (d.status = "pending", d.then(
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
  function D(d, C, lt, et, xt) {
    var Et = typeof d;
    (Et === "undefined" || Et === "boolean") && (d = null);
    var Nt = !1;
    if (d === null) Nt = !0;
    else
      switch (Et) {
        case "bigint":
        case "string":
        case "number":
          Nt = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case f:
            case v:
              Nt = !0;
              break;
            case _:
              return Nt = d._init, D(
                Nt(d._payload),
                C,
                lt,
                et,
                xt
              );
          }
      }
    if (Nt)
      return xt = xt(d), Nt = et === "" ? "." + ut(d, 0) : et, Mt(xt) ? (lt = "", Nt != null && (lt = Nt.replace(k, "$&/") + "/"), D(xt, C, lt, "", function(ve) {
        return ve;
      })) : xt != null && (ft(xt) && (xt = at(
        xt,
        lt + (xt.key == null || d && d.key === xt.key ? "" : ("" + xt.key).replace(
          k,
          "$&/"
        ) + "/") + Nt
      )), C.push(xt)), 1;
    Nt = 0;
    var W = et === "" ? "." : et + ":";
    if (Mt(d))
      for (var rt = 0; rt < d.length; rt++)
        et = d[rt], Et = W + ut(et, rt), Nt += D(
          et,
          C,
          lt,
          Et,
          xt
        );
    else if (rt = w(d), typeof rt == "function")
      for (d = rt.call(d), rt = 0; !(et = d.next()).done; )
        et = et.value, Et = W + ut(et, rt++), Nt += D(
          et,
          C,
          lt,
          Et,
          xt
        );
    else if (Et === "object") {
      if (typeof d.then == "function")
        return D(
          O(d),
          C,
          lt,
          et,
          xt
        );
      throw C = String(d), Error(
        "Objects are not valid as a React child (found: " + (C === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : C) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Nt;
  }
  function K(d, C, lt) {
    if (d == null) return d;
    var et = [], xt = 0;
    return D(d, et, "", "", function(Et) {
      return C.call(lt, Et, xt++);
    }), et;
  }
  function it(d) {
    if (d._status === -1) {
      var C = d._result, lt = C();
      lt.then(
        function(et) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = et, lt.status === void 0 && (lt.status = "fulfilled", lt.value = et));
        },
        function(et) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = et, lt.status === void 0 && (lt.status = "rejected", lt.reason = et));
        }
      ), d._status === -1 && (d._status = 0, d._result = lt);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var tt = typeof reportError == "function" ? reportError : function(d) {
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
    var C = Y.T, lt = {};
    lt.types = C !== null ? C.types : null, Y.T = lt;
    try {
      var et = d(), xt = Y.S;
      xt !== null && xt(lt, et), typeof et == "object" && et !== null && typeof et.then == "function" && et.then(P, tt);
    } catch (Et) {
      tt(Et);
    } finally {
      C !== null && lt.types !== null && (C.types = lt.types), Y.T = C;
    }
  }
  function vt(d) {
    var C = Y.T;
    if (C !== null) {
      var lt = C.types;
      lt === null ? C.types = [d] : lt.indexOf(d) === -1 && lt.push(d);
    } else gt(vt.bind(null, d));
  }
  var mt = {
    map: K,
    forEach: function(d, C, lt) {
      K(
        d,
        function() {
          C.apply(this, arguments);
        },
        lt
      );
    },
    count: function(d) {
      var C = 0;
      return K(d, function() {
        C++;
      }), C;
    },
    toArray: function(d) {
      return K(d, function(C) {
        return C;
      }) || [];
    },
    only: function(d) {
      if (!ft(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return ht.Activity = m, ht.Children = mt, ht.Component = I, ht.Fragment = b, ht.Profiler = N, ht.PureComponent = V, ht.StrictMode = r, ht.Suspense = H, ht.ViewTransition = j, ht.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Y, ht.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return Y.H.useMemoCache(d);
    }
  }, ht.addTransitionType = vt, ht.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, ht.cacheSignal = function() {
    return null;
  }, ht.cloneElement = function(d, C, lt) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var et = ct({}, d.props), xt = d.key;
    if (C != null)
      for (Et in C.key !== void 0 && (xt = "" + C.key), C)
        !ot.call(C, Et) || Et === "key" || Et === "__self" || Et === "__source" || Et === "ref" && C.ref === void 0 || (et[Et] = C[Et]);
    var Et = arguments.length - 2;
    if (Et === 1) et.children = lt;
    else if (1 < Et) {
      for (var Nt = Array(Et), W = 0; W < Et; W++)
        Nt[W] = arguments[W + 2];
      et.children = Nt;
    }
    return Z(d.type, xt, et);
  }, ht.createContext = function(d) {
    return d = {
      $$typeof: B,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: M,
      _context: d
    }, d;
  }, ht.createElement = function(d, C, lt) {
    var et, xt = {}, Et = null;
    if (C != null)
      for (et in C.key !== void 0 && (Et = "" + C.key), C)
        ot.call(C, et) && et !== "key" && et !== "__self" && et !== "__source" && (xt[et] = C[et]);
    var Nt = arguments.length - 2;
    if (Nt === 1) xt.children = lt;
    else if (1 < Nt) {
      for (var W = Array(Nt), rt = 0; rt < Nt; rt++)
        W[rt] = arguments[rt + 2];
      xt.children = W;
    }
    if (d && d.defaultProps)
      for (et in Nt = d.defaultProps, Nt)
        xt[et] === void 0 && (xt[et] = Nt[et]);
    return Z(d, Et, xt);
  }, ht.createRef = function() {
    return { current: null };
  }, ht.forwardRef = function(d) {
    return { $$typeof: U, render: d };
  }, ht.isValidElement = ft, ht.lazy = function(d) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: d },
      _init: it
    };
  }, ht.memo = function(d, C) {
    return {
      $$typeof: L,
      type: d,
      compare: C === void 0 ? null : C
    };
  }, ht.startTransition = gt, ht.unstable_useCacheRefresh = function() {
    return Y.H.useCacheRefresh();
  }, ht.use = function(d) {
    return Y.H.use(d);
  }, ht.useActionState = function(d, C, lt) {
    return Y.H.useActionState(d, C, lt);
  }, ht.useCallback = function(d, C) {
    return Y.H.useCallback(d, C);
  }, ht.useContext = function(d) {
    return Y.H.useContext(d);
  }, ht.useDebugValue = function() {
  }, ht.useDeferredValue = function(d, C) {
    return Y.H.useDeferredValue(d, C);
  }, ht.useEffect = function(d, C) {
    return Y.H.useEffect(d, C);
  }, ht.useEffectEvent = function(d) {
    return Y.H.useEffectEvent(d);
  }, ht.useId = function() {
    return Y.H.useId();
  }, ht.useImperativeHandle = function(d, C, lt) {
    return Y.H.useImperativeHandle(d, C, lt);
  }, ht.useInsertionEffect = function(d, C) {
    return Y.H.useInsertionEffect(d, C);
  }, ht.useLayoutEffect = function(d, C) {
    return Y.H.useLayoutEffect(d, C);
  }, ht.useMemo = function(d, C) {
    return Y.H.useMemo(d, C);
  }, ht.useOptimistic = function(d, C) {
    return Y.H.useOptimistic(d, C);
  }, ht.useReducer = function(d, C, lt) {
    return Y.H.useReducer(d, C, lt);
  }, ht.useRef = function(d) {
    return Y.H.useRef(d);
  }, ht.useState = function(d) {
    return Y.H.useState(d);
  }, ht.useSyncExternalStore = function(d, C, lt) {
    return Y.H.useSyncExternalStore(
      d,
      C,
      lt
    );
  }, ht.useTransition = function() {
    return Y.H.useTransition();
  }, ht.version = "19.3.1", ht;
}
var zh;
function Ff() {
  return zh || (zh = 1, Bf.exports = ly()), Bf.exports;
}
var R = Ff(), Lf = { exports: {} }, vu = {}, qf = { exports: {} }, Gf = {};
var Ah;
function ay() {
  return Ah || (Ah = 1, (function(f) {
    function v(O, D) {
      var K = O.length;
      O.push(D);
      t: for (; 0 < K; ) {
        var it = K - 1 >>> 1, tt = O[it];
        if (0 < N(tt, D))
          O[it] = D, O[K] = tt, K = it;
        else break t;
      }
    }
    function b(O) {
      return O.length === 0 ? null : O[0];
    }
    function r(O) {
      if (O.length === 0) return null;
      var D = O[0], K = O.pop();
      if (K !== D) {
        O[0] = K;
        t: for (var it = 0, tt = O.length, gt = tt >>> 1; it < gt; ) {
          var vt = 2 * (it + 1) - 1, mt = O[vt], d = vt + 1, C = O[d];
          if (0 > N(mt, K))
            d < tt && 0 > N(C, mt) ? (O[it] = C, O[d] = K, it = d) : (O[it] = mt, O[vt] = K, it = vt);
          else if (d < tt && 0 > N(C, K))
            O[it] = C, O[d] = K, it = d;
          else break t;
        }
      }
      return D;
    }
    function N(O, D) {
      var K = O.sortIndex - D.sortIndex;
      return K !== 0 ? K : O.id - D.id;
    }
    if (f.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var M = performance;
      f.unstable_now = function() {
        return M.now();
      };
    } else {
      var B = Date, U = B.now();
      f.unstable_now = function() {
        return B.now() - U;
      };
    }
    var H = [], L = [], _ = 1, m = null, j = 3, X = !1, w = !1, q = !1, ct = !1, T = typeof setTimeout == "function" ? setTimeout : null, I = typeof clearTimeout == "function" ? clearTimeout : null, J = typeof setImmediate < "u" ? setImmediate : null;
    function V(O) {
      for (var D = b(L); D !== null; ) {
        if (D.callback === null) r(L);
        else if (D.startTime <= O)
          r(L), D.sortIndex = D.expirationTime, v(H, D);
        else break;
        D = b(L);
      }
    }
    function nt(O) {
      if (q = !1, V(O), !w)
        if (b(H) !== null)
          w = !0, Mt || (Mt = !0, ft());
        else {
          var D = b(L);
          D !== null && ut(nt, D.startTime - O);
        }
    }
    var Mt = !1, P = -1, Y = 5, ot = -1;
    function Z() {
      return ct ? !0 : !(f.unstable_now() - ot < Y);
    }
    function at() {
      if (ct = !1, Mt) {
        var O = f.unstable_now();
        ot = O;
        var D = !0;
        try {
          t: {
            w = !1, q && (q = !1, I(P), P = -1), X = !0;
            var K = j;
            try {
              e: {
                for (V(O), m = b(H); m !== null && !(m.expirationTime > O && Z()); ) {
                  var it = m.callback;
                  if (typeof it == "function") {
                    m.callback = null, j = m.priorityLevel;
                    var tt = it(
                      m.expirationTime <= O
                    );
                    if (O = f.unstable_now(), typeof tt == "function") {
                      m.callback = tt, V(O), D = !0;
                      break e;
                    }
                    m === b(H) && r(H), V(O);
                  } else r(H);
                  m = b(H);
                }
                if (m !== null) D = !0;
                else {
                  var gt = b(L);
                  gt !== null && ut(
                    nt,
                    gt.startTime - O
                  ), D = !1;
                }
              }
              break t;
            } finally {
              m = null, j = K, X = !1;
            }
            D = void 0;
          }
        } finally {
          D ? ft() : Mt = !1;
        }
      }
    }
    var ft;
    if (typeof J == "function")
      ft = function() {
        J(at);
      };
    else if (typeof MessageChannel < "u") {
      var _t = new MessageChannel(), k = _t.port2;
      _t.port1.onmessage = at, ft = function() {
        k.postMessage(null);
      };
    } else
      ft = function() {
        T(at, 0);
      };
    function ut(O, D) {
      P = T(function() {
        O(f.unstable_now());
      }, D);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, f.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Y = 0 < O ? Math.floor(1e3 / O) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, f.unstable_next = function(O) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var D = 3;
          break;
        default:
          D = j;
      }
      var K = j;
      j = D;
      try {
        return O();
      } finally {
        j = K;
      }
    }, f.unstable_requestPaint = function() {
      ct = !0;
    }, f.unstable_runWithPriority = function(O, D) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var K = j;
      j = O;
      try {
        return D();
      } finally {
        j = K;
      }
    }, f.unstable_scheduleCallback = function(O, D, K) {
      var it = f.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? it + K : it) : K = it, O) {
        case 1:
          var tt = -1;
          break;
        case 2:
          tt = 250;
          break;
        case 5:
          tt = 1073741823;
          break;
        case 4:
          tt = 1e4;
          break;
        default:
          tt = 5e3;
      }
      return tt = K + tt, O = {
        id: _++,
        callback: D,
        priorityLevel: O,
        startTime: K,
        expirationTime: tt,
        sortIndex: -1
      }, K > it ? (O.sortIndex = K, v(L, O), b(H) === null && O === b(L) && (q ? (I(P), P = -1) : q = !0, ut(nt, K - it))) : (O.sortIndex = tt, v(H, O), w || X || (w = !0, Mt || (Mt = !0, ft()))), O;
    }, f.unstable_shouldYield = Z, f.unstable_wrapCallback = function(O) {
      var D = j;
      return function() {
        var K = j;
        j = D;
        try {
          return O.apply(this, arguments);
        } finally {
          j = K;
        }
      };
    };
  })(Gf)), Gf;
}
var Mh;
function ny() {
  return Mh || (Mh = 1, qf.exports = ay()), qf.exports;
}
var Xf = { exports: {} }, fe = {};
var Oh;
function uy() {
  if (Oh) return fe;
  Oh = 1;
  var f = Ff();
  function v(_) {
    var m = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        m += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + _ + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function b() {
  }
  var r = {
    d: {
      f: b,
      r: function() {
        throw Error(v(522));
      },
      D: b,
      C: b,
      L: b,
      m: b,
      X: b,
      S: b,
      M: b
    },
    p: 0,
    findDOMNode: null
  }, N = /* @__PURE__ */ Symbol.for("react.portal"), M = /* @__PURE__ */ Symbol.for("react.recoverable"), B = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function U(_, m, j) {
    var X = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: N,
      key: X == null ? null : X === B ? B : "" + X,
      children: _,
      containerInfo: m,
      implementation: j
    };
  }
  var H = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function L(_, m) {
    if (_ === "font") return "";
    if (typeof m == "string")
      return m === "use-credentials" ? m : "";
  }
  return fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, fe.browser = function(_) {
    return { $$typeof: M, _reason: _ };
  }, fe.createPortal = function(_, m) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11)
      throw Error(v(299));
    return U(_, m, null, j);
  }, fe.flushSync = function(_) {
    var m = H.T, j = r.p;
    try {
      if (H.T = null, r.p = 2, _) return _();
    } finally {
      H.T = m, r.p = j, r.d.f();
    }
  }, fe.preconnect = function(_, m) {
    typeof _ == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, r.d.C(_, m));
  }, fe.prefetchDNS = function(_) {
    typeof _ == "string" && r.d.D(_);
  }, fe.preinit = function(_, m) {
    if (typeof _ == "string" && m && typeof m.as == "string") {
      var j = m.as, X = L(j, m.crossOrigin), w = typeof m.integrity == "string" ? m.integrity : void 0, q = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
      j === "style" ? r.d.S(
        _,
        typeof m.precedence == "string" ? m.precedence : void 0,
        {
          crossOrigin: X,
          integrity: w,
          fetchPriority: q
        }
      ) : j === "script" && r.d.X(_, {
        crossOrigin: X,
        integrity: w,
        fetchPriority: q,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0
      });
    }
  }, fe.preinitModule = function(_, m) {
    if (typeof _ == "string")
      if (typeof m == "object" && m !== null) {
        if (m.as == null || m.as === "script") {
          var j = L(
            m.as,
            m.crossOrigin
          );
          r.d.M(_, {
            crossOrigin: j,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
            nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
          });
        }
      } else m == null && r.d.M(_);
  }, fe.preload = function(_, m) {
    if (typeof _ == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
      var j = m.as, X = L(j, m.crossOrigin);
      r.d.L(_, j, {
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
  }, fe.preloadModule = function(_, m) {
    if (typeof _ == "string")
      if (m) {
        var j = L(m.as, m.crossOrigin);
        r.d.m(_, {
          as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
          crossOrigin: j,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
        });
      } else r.d.m(_);
  }, fe.requestFormReset = function(_) {
    r.d.r(_);
  }, fe.unstable_batchedUpdates = function(_, m) {
    return _(m);
  }, fe.useFormState = function(_, m, j) {
    return H.H.useFormState(_, m, j);
  }, fe.useFormStatus = function() {
    return H.H.useHostTransitionStatus();
  }, fe.version = "19.3.1", fe;
}
var _h;
function Xh() {
  if (_h) return Xf.exports;
  _h = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (v) {
        console.error(v);
      }
  }
  return f(), Xf.exports = uy(), Xf.exports;
}
var Ch;
function iy() {
  if (Ch) return vu;
  Ch = 1;
  var f = ny(), v = Ff(), b = Xh();
  function r(t) {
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
  function M(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function B(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function U(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function H(t) {
    if (M(t) !== t)
      throw Error(r(188));
  }
  function L(t) {
    var e = t.alternate;
    if (!e) {
      if (e = M(t), e === null) throw Error(r(188));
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
          if (u === l) return H(n), t;
          if (u === a) return H(n), e;
          u = u.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var i = !1, s = n.child; s; ) {
          if (s === l) {
            i = !0, l = n, a = u;
            break;
          }
          if (s === a) {
            i = !0, a = n, l = u;
            break;
          }
          s = s.sibling;
        }
        if (!i) {
          for (s = u.child; s; ) {
            if (s === l) {
              i = !0, l = u, a = n;
              break;
            }
            if (s === a) {
              i = !0, a = u, l = n;
              break;
            }
            s = s.sibling;
          }
          if (!i) throw Error(r(189));
        }
      }
      if (l.alternate !== a) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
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
  function j(t) {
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
  function w(t) {
    var e = [null, null], l = j(t);
    return l === null || q(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function q(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && q(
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
  function ct(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var T = null, I = null;
  function J(t, e, l) {
    return t === l ? !0 : t === e ? (T = t, !0) : !1;
  }
  function V(t, e, l) {
    return t === l ? (I = t, !1) : t === e ? (I !== null && (T = t), !0) : !1;
  }
  function nt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Mt(t, e, l) {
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
  var P = Object.assign, Y = /* @__PURE__ */ Symbol.for("react.element"), ot = /* @__PURE__ */ Symbol.for("react.transitional.element"), Z = /* @__PURE__ */ Symbol.for("react.portal"), at = /* @__PURE__ */ Symbol.for("react.fragment"), ft = /* @__PURE__ */ Symbol.for("react.strict_mode"), _t = /* @__PURE__ */ Symbol.for("react.profiler"), k = /* @__PURE__ */ Symbol.for("react.consumer"), ut = /* @__PURE__ */ Symbol.for("react.context"), O = /* @__PURE__ */ Symbol.for("react.forward_ref"), D = /* @__PURE__ */ Symbol.for("react.suspense"), K = /* @__PURE__ */ Symbol.for("react.suspense_list"), it = /* @__PURE__ */ Symbol.for("react.memo"), tt = /* @__PURE__ */ Symbol.for("react.lazy"), gt = /* @__PURE__ */ Symbol.for("react.activity"), vt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), mt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), d = /* @__PURE__ */ Symbol.for("react.view_transition"), C = /* @__PURE__ */ Symbol.for("react.recoverable"), lt = Symbol.iterator;
  function et(t) {
    return t === null || typeof t != "object" ? null : (t = lt && t[lt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var xt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Et(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === xt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case at:
        return "Fragment";
      case _t:
        return "Profiler";
      case ft:
        return "StrictMode";
      case D:
        return "Suspense";
      case K:
        return "SuspenseList";
      case gt:
        return "Activity";
      case d:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Z:
          return "Portal";
        case ut:
          return t.displayName || "Context";
        case k:
          return (t._context.displayName || "Context") + ".Consumer";
        case O:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case it:
          return e = t.displayName || null, e !== null ? e : Et(t.type) || "Memo";
        case tt:
          e = t._payload, t = t._init;
          try {
            return Et(t(e));
          } catch {
          }
      }
    return null;
  }
  var Nt = Array.isArray, W = v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, rt = b.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ve = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Nl = [], zl = -1;
  function we(t) {
    return { current: t };
  }
  function $t(t) {
    0 > zl || (t.current = Nl[zl], Nl[zl] = null, zl--);
  }
  function G(t, e) {
    zl++, Nl[zl] = t.current, t.current = e;
  }
  var bt = we(null), Gt = we(null), ge = we(null), Ue = we(null);
  function pu(t, e) {
    switch (G(ge, e), G(Gt, t), G(bt, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Dm(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Dm(e), t = Rm(e, t);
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
    $t(bt), G(bt, t);
  }
  function Ma() {
    $t(bt), $t(Gt), $t(ge);
  }
  function lc(t) {
    var e = t.memoizedState;
    e !== null && (gn._currentValue = e.memoizedState, G(Ue, t)), e = bt.current;
    var l = Rm(e, t.type);
    e !== l && (G(Gt, t), G(bt, l));
  }
  function bu(t) {
    Gt.current === t && ($t(bt), $t(Gt)), Ue.current === t && ($t(Ue), gn._currentValue = ve);
  }
  var ac, If;
  function Al(t) {
    if (ac === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ac = e && e[1] || "", If = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ac + t + If;
  }
  var nc = !1;
  function uc(t, e) {
    if (!t || nc) return "";
    nc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var A = function() {
                throw Error();
              };
              if (Object.defineProperty(A.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(A, []);
                } catch (Q) {
                  var g = Q;
                }
                Reflect.construct(t, [], A);
              } else {
                try {
                  A.call();
                } catch (Q) {
                  g = Q;
                }
                A = !1;
                try {
                  var x = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), A = !0, new t();
                } finally {
                  A && (x !== void 0 ? Object.defineProperty(t.prototype, "props", x) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (Q) {
                g = Q;
              }
              (A = t()) && typeof A.catch == "function" && A.catch(function() {
              });
            }
          } catch (Q) {
            if (Q && g && typeof Q.stack == "string")
              return [Q.stack, g.stack];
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
      var u = a.DetermineComponentFrameRoot(), i = u[0], s = u[1];
      if (i && s) {
        var o = i.split(`
`), p = s.split(`
`);
        for (n = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < p.length && !p[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === o.length || n === p.length)
          for (a = o.length - 1, n = p.length - 1; 1 <= a && 0 <= n && o[a] !== p[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (o[a] !== p[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || o[a] !== p[n]) {
                  var E = `
` + o[a].replace(" at new ", " at ");
                  return t.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", t.displayName)), E;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      nc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? Al(l) : "";
  }
  function n0(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Al(t.type);
      case 16:
        return Al("Lazy");
      case 13:
        return t.child !== e && e !== null ? Al("Suspense Fallback") : Al("Suspense");
      case 19:
        return Al("SuspenseList");
      case 0:
      case 15:
        return uc(t.type, !1);
      case 11:
        return uc(t.type.render, !1);
      case 1:
        return uc(t.type, !0);
      case 31:
        return Al("Activity");
      case 30:
        return Al("ViewTransition");
      default:
        return "";
    }
  }
  function Pf(t) {
    try {
      var e = "", l = null;
      do
        e += n0(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var ic = Object.prototype.hasOwnProperty, cc = f.unstable_scheduleCallback, sc = f.unstable_cancelCallback, u0 = f.unstable_shouldYield, i0 = f.unstable_requestPaint, Te = f.unstable_now, c0 = f.unstable_getCurrentPriorityLevel, tr = f.unstable_ImmediatePriority, er = f.unstable_UserBlockingPriority, Su = f.unstable_NormalPriority, s0 = f.unstable_LowPriority, lr = f.unstable_IdlePriority, f0 = f.log, r0 = f.unstable_setDisableYieldValue, xn = null, je = null;
  function Ml(t) {
    if (typeof f0 == "function" && r0(t), je && typeof je.setStrictMode == "function")
      try {
        je.setStrictMode(xn, t);
      } catch {
      }
  }
  var Ne = Math.clz32 ? Math.clz32 : m0, o0 = Math.log, d0 = Math.LN2;
  function m0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (o0(t) / d0 | 0) | 0;
  }
  var xu = 256, Eu = 262144, Tu = 4194304;
  function aa(t) {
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
  function ju(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var s = a & 134217727;
    return s !== 0 ? (a = s & ~u, a !== 0 ? n = aa(a) : (i &= s, i !== 0 ? n = aa(i) : l || (l = s & ~t, l !== 0 && (n = aa(l))))) : (s = a & ~u, s !== 0 ? n = aa(s) : i !== 0 ? n = aa(i) : l || (l = a & ~t, l !== 0 && (n = aa(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function En(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function ar(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - Ne(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function h0(t, e) {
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
  function nr() {
    var t = Tu;
    return Tu <<= 1, (Tu & 62914560) === 0 && (Tu = 4194304), t;
  }
  function fc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Tn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function v0(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var s = t.entanglements, o = t.expirationTimes, p = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var E = 31 - Ne(l), A = 1 << E;
      s[E] = 0, o[E] = -1;
      var g = p[E];
      if (g !== null)
        for (p[E] = null, E = 0; E < g.length; E++) {
          var x = g[E];
          x !== null && (x.lane &= -536870913);
        }
      l &= ~A;
    }
    a !== 0 && ur(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function ur(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Ne(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function ir(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - Ne(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function cr(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : rc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function rc(t) {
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
  function oc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function sr() {
    var t = rt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : gh(t.type));
  }
  function fr(t, e) {
    var l = rt.p;
    try {
      return rt.p = t, e();
    } finally {
      rt.p = l;
    }
  }
  var sl = Math.random().toString(36).slice(2), ae = "__reactFiber$" + sl, ye = "__reactProps$" + sl, Oa = "__reactContainer$" + sl, rr = "__reactEvents$" + sl, g0 = "__reactListeners$" + sl, y0 = "__reactHandles$" + sl, or = "__reactResources$" + sl, jn = "__reactMarker$" + sl, Nu = "__reactLoad$" + sl;
  function zu(t) {
    delete t[ae], delete t[ye], delete t[g0], delete t[y0];
  }
  function na(t) {
    var e;
    if (e = t[ae]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Oa] || l[ae]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Wm(t); t !== null; ) {
            if (l = t[ae]) return l;
            t = Wm(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function _a(t) {
    if (t = t[ae] || t[Oa]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Nn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(r(33));
  }
  function Ca(t) {
    var e = t[or];
    return e || (e = t[or] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Pt(t) {
    t[jn] = !0;
  }
  function dr(t) {
    t[Nu] = void 0;
  }
  var mr = /* @__PURE__ */ new Set(), hr = {};
  function ua(t, e) {
    Da(t, e), Da(t + "Capture", e);
  }
  function Da(t, e) {
    for (hr[t] = e, t = 0; t < e.length; t++)
      mr.add(e[t]);
  }
  var p0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), vr = {}, gr = {};
  function b0(t) {
    return ic.call(gr, t) ? !0 : ic.call(vr, t) ? !1 : p0.test(t) ? gr[t] = !0 : (vr[t] = !0, !1);
  }
  var Ct = !1;
  function yr() {
    var t = Ct;
    return Ct = !1, t;
  }
  function Au(t, e, l) {
    if (b0(e))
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
  function Mu(t, e, l) {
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
  function fl(t, e, l, a) {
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
  function pr(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function S0(t, e, l) {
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
        set: function(i) {
          l = "" + i, u.call(this, i);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(i) {
          l = "" + i;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function dc(t) {
    if (!t._valueTracker) {
      var e = pr(t) ? "checked" : "value";
      t._valueTracker = S0(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function br(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = pr(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var x0 = /[\n"\\]/g;
  function He(t) {
    return t.replace(
      x0,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function mc(t, e, l, a, n, u, i, s) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + ze(e)) : t.value !== "" + ze(e) && (t.value = "" + ze(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? i === "number" && t.value == e ? hc(t, ze(t.value)) : hc(t, ze(e)) : l != null ? hc(t, ze(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.name = "" + ze(s) : t.removeAttribute("name");
  }
  function Sr(t, e, l, a, n, u, i, s) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        dc(t);
        return;
      }
      l = l != null ? "" + ze(l) : "", e = e != null ? "" + ze(e) : l, s || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = s ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), dc(t);
  }
  function hc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Ra(t, e, l, a) {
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
  function xr(t, e, l) {
    if (e != null && (e = "" + ze(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + ze(l) : "";
  }
  function Er(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(r(92));
        if (Nt(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = ze(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), dc(t);
  }
  function wa(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var E0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Tr(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || E0.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function jr(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(r(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Ct = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (Tr(t, n, a), Ct = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && Tr(t, u, e[u]);
  }
  function vc(t) {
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
  var T0 = /* @__PURE__ */ new Map([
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
  ]), j0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ou(t) {
    return j0.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function $e() {
  }
  var gc = null;
  function yc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ua = null, Ha = null;
  function Nr(t) {
    var e = _a(t);
    if (e && (t = e.stateNode)) {
      var l = t[ye] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (mc(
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
              'input[name="' + He(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[ye] || null;
                if (!n) throw Error(r(90));
                mc(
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
              a = l[e], a.form === t.form && br(a);
          }
          break t;
        case "textarea":
          xr(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ra(t, !!l.multiple, e, !1);
      }
    }
  }
  var pc = !1;
  function zr(t, e, l) {
    if (pc) return t(e, l);
    pc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (pc = !1, (Ua !== null || Ha !== null) && (Oi(), Ua && (e = Ua, t = Ha, Ha = Ua = null, Nr(e), t)))
        for (e = 0; e < t.length; e++) Nr(t[e]);
    }
  }
  function zn(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[ye] || null;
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
        r(231, e, typeof l)
      );
    return l;
  }
  var rl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), bc = !1;
  if (rl)
    try {
      var An = {};
      Object.defineProperty(An, "passive", {
        get: function() {
          bc = !0;
        }
      }), window.addEventListener("test", An, An), window.removeEventListener("test", An, An);
    } catch {
      bc = !1;
    }
  var Ol = null, Sc = null, _u = null;
  function Ar() {
    if (_u) return _u;
    var t, e = Sc, l = e.length, a, n = "value" in Ol ? Ol.value : Ol.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === n[u - a]; a++) ;
    return _u = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Cu(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Du() {
    return !0;
  }
  function Mr() {
    return !1;
  }
  function oe(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var s in t)
        t.hasOwnProperty(s) && (l = t[s], this[s] = l ? l(u) : u[s]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Du : Mr, this.isPropagationStopped = Mr, this;
    }
    return P(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Du);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Du);
      },
      persist: function() {
      },
      isPersistent: Du
    }), e;
  }
  var _l = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ru = oe(_l), Mn = P({}, _l, { view: 0, detail: 0 }), N0 = oe(Mn), xc, Ec, On, wu = P({}, Mn, {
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
    getModifierState: jc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== On && (On && t.type === "mousemove" ? (xc = t.screenX - On.screenX, Ec = t.screenY - On.screenY) : Ec = xc = 0, On = t), xc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Ec;
    }
  }), Or = oe(wu), z0 = P({}, wu, { dataTransfer: 0 }), A0 = oe(z0), M0 = P({}, Mn, { relatedTarget: 0 }), Tc = oe(M0), O0 = P({}, _l, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), _0 = oe(O0), C0 = P({}, _l, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), D0 = oe(C0), R0 = P({}, _l, { data: 0 }), _r = oe(R0), w0 = {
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
  }, U0 = {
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
  }, H0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Y0(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = H0[t]) ? !!e[t] : !1;
  }
  function jc() {
    return Y0;
  }
  var B0 = P({}, Mn, {
    key: function(t) {
      if (t.key) {
        var e = w0[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Cu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? U0[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: jc,
    charCode: function(t) {
      return t.type === "keypress" ? Cu(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Cu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), L0 = oe(B0), q0 = P({}, wu, {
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
  }), Cr = oe(q0), G0 = P({}, _l, { submitter: 0 }), X0 = oe(G0), Q0 = P({}, Mn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: jc
  }), V0 = oe(Q0), Z0 = P({}, _l, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), K0 = oe(Z0), J0 = P({}, wu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), k0 = oe(J0), F0 = P({}, _l, {
    newState: 0,
    oldState: 0,
    source: 0
  }), W0 = oe(F0), $0 = [9, 13, 27, 32], Nc = rl && "CompositionEvent" in window, _n = null;
  rl && "documentMode" in document && (_n = document.documentMode);
  var I0 = rl && "TextEvent" in window && !_n, Dr = rl && (!Nc || _n && 8 < _n && 11 >= _n), Rr = " ", wr = !1;
  function Ur(t, e) {
    switch (t) {
      case "keyup":
        return $0.indexOf(e.keyCode) !== -1;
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
  function Hr(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ya = !1;
  function P0(t, e) {
    switch (t) {
      case "compositionend":
        return Hr(e);
      case "keypress":
        return e.which !== 32 ? null : (wr = !0, Rr);
      case "textInput":
        return t = e.data, t === Rr && wr ? null : t;
      default:
        return null;
    }
  }
  function tv(t, e) {
    if (Ya)
      return t === "compositionend" || !Nc && Ur(t, e) ? (t = Ar(), _u = Sc = Ol = null, Ya = !1, t) : null;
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
        return Dr && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var ev = {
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
  function Yr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!ev[t.type] : e === "textarea";
  }
  function Br(t, e, l, a) {
    Ua ? Ha ? Ha.push(a) : Ha = [a] : Ua = a, e = Ui(e, "onChange"), 0 < e.length && (l = new Ru(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var Cn = null, Dn = null;
  function lv(t) {
    zm(t, 0);
  }
  function Uu(t) {
    var e = Nn(t);
    if (br(e)) return t;
  }
  function Lr(t, e) {
    if (t === "change") return e;
  }
  var qr = !1;
  if (rl) {
    var zc;
    if (rl) {
      var Ac = "oninput" in document;
      if (!Ac) {
        var Gr = document.createElement("div");
        Gr.setAttribute("oninput", "return;"), Ac = typeof Gr.oninput == "function";
      }
      zc = Ac;
    } else zc = !1;
    qr = zc && (!document.documentMode || 9 < document.documentMode);
  }
  function Xr() {
    Cn && (Cn.detachEvent("onpropertychange", Qr), Dn = Cn = null);
  }
  function Qr(t) {
    if (t.propertyName === "value" && Uu(Dn)) {
      var e = [];
      Br(
        e,
        Dn,
        t,
        yc(t)
      ), zr(lv, e);
    }
  }
  function av(t, e, l) {
    t === "focusin" ? (Xr(), Cn = e, Dn = l, Cn.attachEvent("onpropertychange", Qr)) : t === "focusout" && Xr();
  }
  function nv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Uu(Dn);
  }
  function uv(t, e) {
    if (t === "click") return Uu(e);
  }
  function iv(t, e) {
    if (t === "input" || t === "change")
      return Uu(e);
  }
  function cv(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Ae = typeof Object.is == "function" ? Object.is : cv;
  function Rn(t, e) {
    if (Ae(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!ic.call(e, n) || !Ae(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function Mc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Vr(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Zr(t, e) {
    var l = Vr(t);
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
      l = Vr(l);
    }
  }
  function Kr(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Kr(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Jr(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Mc(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Mc(t.document);
    }
    return e;
  }
  function Oc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var sv = rl && "documentMode" in document && 11 >= document.documentMode, Ba = null, _c = null, wn = null, Cc = !1;
  function kr(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Cc || Ba == null || Ba !== Mc(a) || (a = Ba, "selectionStart" in a && Oc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), wn && Rn(wn, a) || (wn = a, a = Ui(_c, "onSelect"), 0 < a.length && (e = new Ru(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = Ba)));
  }
  function ia(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var La = {
    animationend: ia("Animation", "AnimationEnd"),
    animationiteration: ia("Animation", "AnimationIteration"),
    animationstart: ia("Animation", "AnimationStart"),
    transitionrun: ia("Transition", "TransitionRun"),
    transitionstart: ia("Transition", "TransitionStart"),
    transitioncancel: ia("Transition", "TransitionCancel"),
    transitionend: ia("Transition", "TransitionEnd")
  }, Dc = {}, Fr = {};
  rl && (Fr = document.createElement("div").style, "AnimationEvent" in window || (delete La.animationend.animation, delete La.animationiteration.animation, delete La.animationstart.animation), "TransitionEvent" in window || delete La.transitionend.transition);
  function ca(t) {
    if (Dc[t]) return Dc[t];
    if (!La[t]) return t;
    var e = La[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Fr)
        return Dc[t] = e[l];
    return t;
  }
  var Wr = ca("animationend"), $r = ca("animationiteration"), Ir = ca("animationstart"), fv = ca("transitionrun"), rv = ca("transitionstart"), ov = ca("transitioncancel"), Pr = ca("transitionend"), to = /* @__PURE__ */ new Map(), Rc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Rc.push("scrollEnd");
  function Ze(t, e) {
    to.set(t, e), ua(e, [t]);
  }
  var dv = 0;
  function ol(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Fe.identifierPrefix;
    var l = dv++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function eo(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = un;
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
  function dl(t, e) {
    return t = eo(t), e = eo(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Hu = typeof reportError == "function" ? reportError : function(t) {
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
  }, Ye = [], qa = 0, wc = 0;
  function Yu() {
    for (var t = qa, e = wc = qa = 0; e < t; ) {
      var l = Ye[e];
      Ye[e++] = null;
      var a = Ye[e];
      Ye[e++] = null;
      var n = Ye[e];
      Ye[e++] = null;
      var u = Ye[e];
      if (Ye[e++] = null, a !== null && n !== null) {
        var i = a.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n;
      }
      u !== 0 && lo(l, n, u);
    }
  }
  function Bu(t, e, l, a) {
    Ye[qa++] = t, Ye[qa++] = e, Ye[qa++] = l, Ye[qa++] = a, wc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Uc(t, e, l, a) {
    return Bu(t, e, l, a), Lu(t);
  }
  function sa(t, e) {
    return Bu(t, null, null, e), Lu(t);
  }
  function lo(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - Ne(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function Lu(t) {
    if (50 < lu)
      throw lu = 0, Mi = null, Error(r(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ga = {};
  function mv(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function pe(t, e, l, a) {
    return new mv(t, e, l, a);
  }
  function Hc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function ml(t, e) {
    var l = t.alternate;
    return l === null ? (l = pe(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function ao(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function qu(t, e, l, a, n, u) {
    var i = 0;
    if (a = t, typeof a == "function") Hc(a) && (i = 1);
    else if (typeof a == "string")
      i = Gg(
        t,
        l,
        bt.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case gt:
          return t = pe(31, l, e, n), t.elementType = gt, t.lanes = u, t;
        case at:
          return fa(l.children, n, u, e);
        case ft:
          i = 8, n |= 24;
          break;
        case _t:
          return t = pe(12, l, e, n | 2), t.elementType = _t, t.lanes = u, t;
        case D:
          return t = pe(13, l, e, n), t.elementType = D, t.lanes = u, t;
        case K:
          return t = pe(19, l, e, n), t.elementType = K, t.lanes = u, t;
        case vt:
        case d:
          return t = n | 32, t = pe(30, l, e, t), t.elementType = d, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case ut:
                i = 10;
                break t;
              case k:
                i = 9;
                break t;
              case O:
                i = 11;
                break t;
              case it:
                i = 14;
                break t;
              case tt:
                i = 16, a = null;
                break t;
            }
          i = 29, l = Error(
            r(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = pe(i, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function fa(t, e, l, a) {
    return t = pe(7, t, a, e), t.lanes = l, t;
  }
  function Yc(t, e, l) {
    return t = pe(6, t, null, e), t.lanes = l, t;
  }
  function no(t) {
    var e = pe(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Bc(t, e, l) {
    return e = pe(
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
  var uo = /* @__PURE__ */ new WeakMap();
  function Be(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = uo.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Pf(e)
      }, uo.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Pf(e)
    };
  }
  var Xa = [], Qa = 0, Gu = null, Un = 0, Le = [], qe = 0, Cl = null, Ie = 1, Pe = "";
  function hl(t, e) {
    Xa[Qa++] = Un, Xa[Qa++] = Gu, Gu = t, Un = e;
  }
  function io(t, e, l) {
    Le[qe++] = Ie, Le[qe++] = Pe, Le[qe++] = Cl, Cl = t;
    var a = Ie;
    t = Pe;
    var n = 32 - Ne(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - Ne(e) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, Ie = 1 << 32 - Ne(e) + n | l << n | a, Pe = u + t;
    } else
      Ie = 1 << u | l << n | a, Pe = t;
  }
  function Xu(t) {
    t.return !== null && (hl(t, 1), io(t, 1, 0));
  }
  function Lc(t) {
    for (; t === Gu; )
      Gu = Xa[--Qa], Xa[Qa] = null, Un = Xa[--Qa], Xa[Qa] = null;
    for (; t === Cl; )
      Cl = Le[--qe], Le[qe] = null, Pe = Le[--qe], Le[qe] = null, Ie = Le[--qe], Le[qe] = null;
  }
  function co(t, e) {
    Le[qe++] = Ie, Le[qe++] = Pe, Le[qe++] = Cl, Ie = e.id, Pe = e.overflow, Cl = t;
  }
  var te = null, Lt = null, St = !1, Dl = null, Ge = !1, qc = Error(r(519));
  function Rl(t) {
    var e = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Hn(Be(e, t)), qc;
  }
  function so(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[ae] = t, e[ye] = a, l) {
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
        for (l = 0; l < nu.length; l++)
          jt(nu[l], e);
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
        jt("invalid", e), Sr(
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
        jt("invalid", e), Er(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || _m(e.textContent, l) ? (a.popover != null && (jt("beforetoggle", e), jt("toggle", e)), a.onScroll != null && jt("scroll", e), a.onScrollEnd != null && jt("scrollend", e), a.onClick != null && (e.onclick = $e), e = !0) : e = !1, e || Rl(t, !0);
  }
  function Qu(t) {
    for (te = t.return; te; )
      switch (te.tag) {
        case 5:
        case 31:
        case 13:
          Ge = !1;
          return;
        case 27:
        case 3:
          Ge = !0;
          return;
        default:
          te = te.return;
      }
  }
  function Va(t) {
    if (t !== te) return !1;
    if (!St) return Qu(t), St = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || yf(t.type, t.memoizedProps)), l = !l), l && Lt && Rl(t), Qu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Lt = Fm(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Lt = Fm(t);
    } else
      e === 27 ? (e = Lt, Fl(t.type) ? (t = zf, zf = null, Lt = t) : Lt = e) : Lt = te ? Qe(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ra() {
    Lt = te = null, St = !1;
  }
  function Gc() {
    var t = Dl;
    return t !== null && (xe === null ? xe = t : xe.push.apply(
      xe,
      t
    ), Dl = null), t;
  }
  function Hn(t) {
    Dl === null ? Dl = [t] : Dl.push(t);
  }
  var Xc = we(null), oa = null, vl = null;
  function wl(t, e, l) {
    G(Xc, e._currentValue), e._currentValue = l;
  }
  function gl(t) {
    t._currentValue = Xc.current, $t(Xc);
  }
  function Vu(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Qc(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var s = u;
          u = n;
          for (var o = 0; o < e.length; o++)
            if (s.context === e[o]) {
              u.lanes |= l, s = u.alternate, s !== null && (s.lanes |= l), Vu(
                u.return,
                l,
                t
              ), a || (i = null);
              break t;
            }
          u = s.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(r(341));
        i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), Vu(i, l, t), i = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, i = n.alternate, i !== null && (i.lanes |= l), Vu(
          n.return,
          l,
          t
        ), i = n.child, i = i !== null ? i.sibling : null) : i = n.child;
      if (i !== null) i.return = n;
      else
        for (i = n; i !== null; ) {
          if (i === t) {
            i = null;
            break;
          }
          if (n = i.sibling, n !== null) {
            n.return = i.return, i = n;
            break;
          }
          i = i.return;
        }
      n = i;
    }
  }
  function da(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(r(387));
        if (i = i.memoizedProps, i !== null) {
          var s = n.type;
          Ae(n.pendingProps.value, i.value) || (t !== null ? t.push(s) : t = [s]);
        }
      } else if (n === Ue.current) {
        if (i = n.alternate, i === null) throw Error(r(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(gn) : t = [gn]);
      }
      n = n.return;
    }
    return t !== null && Qc(
      e,
      t,
      l,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Zu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ae(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function ma(t) {
    oa = t, vl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function ne(t) {
    return fo(oa, t);
  }
  function Ku(t, e) {
    return oa === null && ma(t), fo(t, e);
  }
  function fo(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, vl === null) {
      if (t === null) throw Error(r(308));
      vl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else vl = vl.next = e;
    return l;
  }
  var hv = typeof AbortController < "u" ? AbortController : function() {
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
  }, vv = f.unstable_scheduleCallback, gv = f.unstable_NormalPriority, Jt = {
    $$typeof: ut,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Vc() {
    return {
      controller: new hv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Yn(t) {
    t.refCount--, t.refCount === 0 && vv(gv, function() {
      t.controller.abort();
    });
  }
  function ro(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Bn = null;
  function yv(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Ln = null, Zc = 0, ha = 0, Za = null;
  function pv(t, e) {
    if (Ln === null) {
      var l = Ln = [];
      Zc = 0, ha = sf(), Za = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Zc++, e.then(oo, oo), e;
  }
  function oo() {
    if (--Zc === 0 && (Bn = null, Ln !== null)) {
      Za !== null && (Za.status = "fulfilled");
      var t = Ln;
      Ln = null, ha = 0, Za = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function bv(t, e) {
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
  var mo = W.S;
  W.S = function(t, e) {
    if (um = Te(), typeof e == "object" && e !== null && typeof e.then == "function" && pv(t, e), Bn !== null)
      for (var l = rn; l !== null; )
        ro(l, Bn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = rn; a !== null; )
        ro(a, l), a = a.next;
      if (ha !== 0) {
        a = Bn, a === null && (a = Bn = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    mo !== null && mo(t, e);
  };
  var va = we(null);
  function Kc() {
    var t = va.current;
    return t !== null ? t : Bt.pooledCache;
  }
  function Ju(t, e) {
    e === null ? G(va, va.current) : G(va, e.pool);
  }
  function ho() {
    var t = Kc();
    return t === null ? null : { parent: Jt._currentValue, pool: t };
  }
  var Ka = Error(r(460)), Jc = Error(r(474)), ku = Error(r(542)), Fu = { then: function() {
  } };
  function vo(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function go(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then($e, $e), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, po(t), t === void 0 && !("reason" in e) ? Error(r(600)) : t;
      default:
        if (typeof e.status == "string") e.then($e, $e);
        else {
          if (t = Bt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(r(482));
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
            throw t = e.reason, po(t), t;
        }
        throw ya = e, Ka;
    }
  }
  function ga(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (ya = l, Ka) : l;
    }
  }
  var ya = null;
  function yo() {
    if (ya === null) throw Error(r(459));
    var t = ya;
    return ya = null, t;
  }
  function po(t) {
    if (t === Ka || t === ku)
      throw Error(r(483));
  }
  var Ja = null, qn = 0;
  function Wu(t) {
    var e = qn;
    return qn += 1, Ja === null && (Ja = []), go(Ja, t, e);
  }
  function Ul(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function $u(t, e) {
    throw e.$$typeof === Y ? Error(r(525)) : (t = Object.prototype.toString.call(e), Error(
      r(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function bo(t) {
    function e(y, h) {
      if (t) {
        var S = y.deletions;
        S === null ? (y.deletions = [h], y.flags |= 16) : S.push(h);
      }
    }
    function l(y, h) {
      if (!t) return null;
      for (; h !== null; )
        e(y, h), h = h.sibling;
      return null;
    }
    function a(y) {
      for (var h = /* @__PURE__ */ new Map(); y !== null; )
        y.key === null ? h.set(y.index, y) : h.set(y.key, y), y = y.sibling;
      return h;
    }
    function n(y, h) {
      return y = ml(y, h), y.index = 0, y.sibling = null, y;
    }
    function u(y, h, S) {
      return y.index = S, t ? (S = y.alternate, S !== null ? (S = S.index, S < h ? (y.flags |= 2, h) : S) : (y.flags |= 134217730, h)) : (y.flags |= 1048576, h);
    }
    function i(y) {
      return t && y.alternate === null && (y.flags |= 134217730), y;
    }
    function s(y, h, S, z) {
      return h === null || h.tag !== 6 ? (h = Yc(S, y.mode, z), h.return = y, h) : (h = n(h, S), h.return = y, h);
    }
    function o(y, h, S, z) {
      var F = S.type;
      return F === at ? (y = E(
        y,
        h,
        S.props.children,
        z,
        S.key
      ), Ul(y, S), y) : h !== null && (h.elementType === F || typeof F == "object" && F !== null && F.$$typeof === tt && ga(F) === h.type) ? (h = n(h, S.props), Ul(h, S), h.return = y, h) : (h = qu(
        S.type,
        S.key,
        S.props,
        null,
        y.mode,
        z
      ), Ul(h, S), h.return = y, h);
    }
    function p(y, h, S, z) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== S.containerInfo || h.stateNode.implementation !== S.implementation ? (h = Bc(S, y.mode, z), h.return = y, h) : (h = n(h, S.children || []), h.return = y, h);
    }
    function E(y, h, S, z, F) {
      return h === null || h.tag !== 7 ? (h = fa(
        S,
        y.mode,
        z,
        F
      ), h.return = y, h) : (h = n(h, S), h.return = y, h);
    }
    function A(y, h, S) {
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return h = Yc(
          "" + h,
          y.mode,
          S
        ), h.return = y, h;
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case ot:
            return S = qu(
              h.type,
              h.key,
              h.props,
              null,
              y.mode,
              S
            ), Ul(S, h), S.return = y, S;
          case Z:
            return h = Bc(
              h,
              y.mode,
              S
            ), h.return = y, h;
          case tt:
            return h = ga(h), A(y, h, S);
        }
        if (Nt(h) || et(h))
          return h = fa(
            h,
            y.mode,
            S,
            null
          ), h.return = y, h;
        if (typeof h.then == "function")
          return A(y, Wu(h), S);
        if (h.$$typeof === ut)
          return A(
            y,
            Ku(y, h),
            S
          );
        $u(y, h);
      }
      return null;
    }
    function g(y, h, S, z) {
      var F = h !== null ? h.key : null;
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return F !== null ? null : s(y, h, "" + S, z);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case ot:
            return S.key === F ? o(y, h, S, z) : null;
          case Z:
            return S.key === F ? p(y, h, S, z) : null;
          case tt:
            return S = ga(S), g(y, h, S, z);
        }
        if (Nt(S) || et(S))
          return F !== null ? null : E(y, h, S, z, null);
        if (typeof S.then == "function")
          return g(
            y,
            h,
            Wu(S),
            z
          );
        if (S.$$typeof === ut)
          return g(
            y,
            h,
            Ku(y, S),
            z
          );
        $u(y, S);
      }
      return null;
    }
    function x(y, h, S, z, F) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return y = y.get(S) || null, s(h, y, "" + z, F);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case ot:
            return y = y.get(
              z.key === null ? S : z.key
            ) || null, o(h, y, z, F);
          case Z:
            return y = y.get(
              z.key === null ? S : z.key
            ) || null, p(h, y, z, F);
          case tt:
            return z = ga(z), x(
              y,
              h,
              S,
              z,
              F
            );
        }
        if (Nt(z) || et(z))
          return y = y.get(S) || null, E(h, y, z, F, null);
        if (typeof z.then == "function")
          return x(
            y,
            h,
            S,
            Wu(z),
            F
          );
        if (z.$$typeof === ut)
          return x(
            y,
            h,
            S,
            Ku(h, z),
            F
          );
        $u(h, z);
      }
      return null;
    }
    function Q(y, h, S, z) {
      for (var F = null, At = null, st = h, dt = h = 0, Wt = null; st !== null && dt < S.length; dt++) {
        st.index > dt ? (Wt = st, st = null) : Wt = st.sibling;
        var Ot = g(
          y,
          st,
          S[dt],
          z
        );
        if (Ot === null) {
          st === null && (st = Wt);
          break;
        }
        t && st && Ot.alternate === null && e(y, st), h = u(Ot, h, dt), At === null ? F = Ot : At.sibling = Ot, At = Ot, st = Wt;
      }
      if (dt === S.length)
        return l(y, st), St && hl(y, dt), F;
      if (st === null) {
        for (; dt < S.length; dt++)
          st = A(y, S[dt], z), st !== null && (h = u(
            st,
            h,
            dt
          ), At === null ? F = st : At.sibling = st, At = st);
        return St && hl(y, dt), F;
      }
      for (st = a(st); dt < S.length; dt++)
        Wt = x(
          st,
          y,
          dt,
          S[dt],
          z
        ), Wt !== null && (t && (Ot = Wt.alternate, Ot !== null && st.delete(Ot.key === null ? dt : Ot.key)), h = u(
          Wt,
          h,
          dt
        ), At === null ? F = Wt : At.sibling = Wt, At = Wt);
      return t && st.forEach(function(ta) {
        return e(y, ta);
      }), St && hl(y, dt), F;
    }
    function $(y, h, S, z) {
      if (S == null) throw Error(r(151));
      for (var F = null, At = null, st = h, dt = h = 0, Wt = null, Ot = S.next(); st !== null && !Ot.done; dt++, Ot = S.next()) {
        st.index > dt ? (Wt = st, st = null) : Wt = st.sibling;
        var ta = g(y, st, Ot.value, z);
        if (ta === null) {
          st === null && (st = Wt);
          break;
        }
        t && st && ta.alternate === null && e(y, st), h = u(ta, h, dt), At === null ? F = ta : At.sibling = ta, At = ta, st = Wt;
      }
      if (Ot.done)
        return l(y, st), St && hl(y, dt), F;
      if (st === null) {
        for (; !Ot.done; dt++, Ot = S.next())
          Ot = A(y, Ot.value, z), Ot !== null && (h = u(Ot, h, dt), At === null ? F = Ot : At.sibling = Ot, At = Ot);
        return St && hl(y, dt), F;
      }
      for (st = a(st); !Ot.done; dt++, Ot = S.next())
        Ot = x(st, y, dt, Ot.value, z), Ot !== null && (t && (Wt = Ot.alternate, Wt !== null && st.delete(
          Wt.key === null ? dt : Wt.key
        )), h = u(Ot, h, dt), At === null ? F = Ot : At.sibling = Ot, At = Ot);
      return t && st.forEach(function(Pg) {
        return e(y, Pg);
      }), St && hl(y, dt), F;
    }
    function pt(y, h, S, z) {
      if (typeof S == "object" && S !== null && S.type === at && S.key === null && S.props.ref === void 0 && (S = S.props.children), typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case ot:
            t: {
              for (var F = S.key; h !== null; ) {
                if (h.key === F) {
                  if (F = S.type, F === at) {
                    if (h.tag === 7) {
                      l(
                        y,
                        h.sibling
                      ), z = n(
                        h,
                        S.props.children
                      ), Ul(z, S), z.return = y, y = z;
                      break t;
                    }
                  } else if (h.elementType === F || typeof F == "object" && F !== null && F.$$typeof === tt && ga(F) === h.type) {
                    l(
                      y,
                      h.sibling
                    ), z = n(h, S.props), Ul(z, S), z.return = y, y = z;
                    break t;
                  }
                  l(y, h);
                  break;
                } else e(y, h);
                h = h.sibling;
              }
              S.type === at ? (z = fa(
                S.props.children,
                y.mode,
                z,
                S.key
              ), Ul(z, S), z.return = y, y = z) : (z = qu(
                S.type,
                S.key,
                S.props,
                null,
                y.mode,
                z
              ), Ul(z, S), z.return = y, y = z);
            }
            return i(y);
          case Z:
            t: {
              for (F = S.key; h !== null; ) {
                if (h.key === F)
                  if (h.tag === 4 && h.stateNode.containerInfo === S.containerInfo && h.stateNode.implementation === S.implementation) {
                    l(
                      y,
                      h.sibling
                    ), z = n(h, S.children || []), z.return = y, y = z;
                    break t;
                  } else {
                    l(y, h);
                    break;
                  }
                else e(y, h);
                h = h.sibling;
              }
              z = Bc(S, y.mode, z), z.return = y, y = z;
            }
            return i(y);
          case tt:
            return S = ga(S), pt(
              y,
              h,
              S,
              z
            );
        }
        if (Nt(S))
          return Q(
            y,
            h,
            S,
            z
          );
        if (et(S)) {
          if (F = et(S), typeof F != "function") throw Error(r(150));
          return S = F.call(S), $(
            y,
            h,
            S,
            z
          );
        }
        if (typeof S.then == "function")
          return pt(
            y,
            h,
            Wu(S),
            z
          );
        if (S.$$typeof === ut)
          return pt(
            y,
            h,
            Ku(y, S),
            z
          );
        $u(y, S);
      }
      return typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint" ? (S = "" + S, h !== null && h.tag === 6 ? (l(y, h.sibling), z = n(h, S), z.return = y, y = z) : (l(y, h), z = Yc(S, y.mode, z), z.return = y, y = z), i(y)) : l(y, h);
    }
    return function(y, h, S, z) {
      try {
        qn = 0;
        var F = pt(
          y,
          h,
          S,
          z
        );
        return Ja = null, F;
      } catch (st) {
        if (st === Ka || st === ku) throw st;
        var At = pe(29, st, null, y.mode);
        return At.lanes = z, At.return = y, At;
      }
    };
  }
  var pa = bo(!0), So = bo(!1), Hl = !1;
  function kc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Fc(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Yl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Bl(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Dt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Lu(t), lo(t, null, l), e;
    }
    return Bu(t, a, e, l), Lu(t);
  }
  function Gn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, ir(t, l);
    }
  }
  function Wc(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var i = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = i : u = u.next = i, l = l.next;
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
  var $c = !1;
  function Xn() {
    if ($c) {
      var t = Za;
      if (t !== null) throw t;
    }
  }
  function Qn(t, e, l, a) {
    $c = !1;
    var n = t.updateQueue;
    Hl = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, s = n.shared.pending;
    if (s !== null) {
      n.shared.pending = null;
      var o = s, p = o.next;
      o.next = null, i === null ? u = p : i.next = p, i = o;
      var E = t.alternate;
      E !== null && (E = E.updateQueue, s = E.lastBaseUpdate, s !== i && (s === null ? E.firstBaseUpdate = p : s.next = p, E.lastBaseUpdate = o));
    }
    if (u !== null) {
      var A = n.baseState;
      i = 0, E = p = o = null, s = u;
      do {
        var g = s.lane & -536870913, x = g !== s.lane;
        if (x ? (zt & g) === g : (a & g) === g) {
          g !== 0 && g === ha && ($c = !0), E !== null && (E = E.next = {
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          });
          t: {
            var Q = t, $ = s;
            g = e;
            var pt = l;
            switch ($.tag) {
              case 1:
                if (Q = $.payload, typeof Q == "function") {
                  A = Q.call(pt, A, g);
                  break t;
                }
                A = Q;
                break t;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = $.payload, g = typeof Q == "function" ? Q.call(pt, A, g) : Q, g == null) break t;
                A = P({}, A, g);
                break t;
              case 2:
                Hl = !0;
            }
          }
          g = s.callback, g !== null && (t.flags |= 64, x && (t.flags |= 8192), x = n.callbacks, x === null ? n.callbacks = [g] : x.push(g));
        } else
          x = {
            lane: g,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, E === null ? (p = E = x, o = A) : E = E.next = x, i |= g;
        if (s = s.next, s === null) {
          if (s = n.shared.pending, s === null)
            break;
          x = s, s = x.next, x.next = null, n.lastBaseUpdate = x, n.shared.pending = null;
        }
      } while (!0);
      E === null && (o = A), n.baseState = o, n.firstBaseUpdate = p, n.lastBaseUpdate = E, u === null && (n.shared.lanes = 0), Zl |= i, t.lanes = i, t.memoizedState = A;
    }
  }
  function xo(t, e) {
    if (typeof t != "function")
      throw Error(r(191, t));
    t.call(e);
  }
  function Eo(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        xo(l[t], e);
  }
  var Ll = we(null), Iu = we(0);
  function To(t, e) {
    t = xl, G(Iu, t), G(Ll, e), xl = t | e.baseLanes;
  }
  function Ic() {
    G(Iu, xl), G(Ll, Ll.current);
  }
  function Pc() {
    xl = Iu.current, $t(Ll), $t(Iu);
  }
  var ue = we(null), re = null;
  function ql(t) {
    var e = t.alternate;
    G(ie, ie.current & 1), G(ue, t), re === null && (e === null || Ll.current !== null || e.memoizedState !== null) && (re = t);
  }
  function ts(t) {
    G(ie, ie.current), G(ue, t), re === null && (re = t);
  }
  function jo(t) {
    t.tag === 22 ? (G(ie, ie.current), G(ue, t), re === null && (re = t)) : Gl();
  }
  function Gl() {
    G(ie, ie.current), G(ue, ue.current);
  }
  function Me(t) {
    $t(ue), re === t && (re = null), $t(ie);
  }
  var ie = we(0);
  function Vn(t, e) {
    G(ue, ue.current), G(ie, e);
  }
  function es(t) {
    $t(ie), $t(ue), re === t && (re = null);
  }
  function Pu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || jf(l) || Nf(l)))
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
  var yl = 0, yt = null, Yt = null, kt = null, ti = !1, ka = !1, ba = !1, ei = 0, Zn = 0, Fa = null, Sv = 0;
  function Vt() {
    throw Error(r(321));
  }
  function ls(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Ae(t[l], e[l])) return !1;
    return !0;
  }
  function as(t, e, l, a, n, u) {
    return yl = u, yt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, W.H = t === null || t.memoizedState === null ? cd : sd, ba = !1, u = l(a, n), ba = !1, ka && (u = zo(
      e,
      l,
      a,
      n
    )), No(t), u;
  }
  function No(t) {
    W.H = si;
    var e = Yt !== null && Yt.next !== null;
    if (yl = 0, kt = Yt = yt = null, ti = !1, Zn = 0, Fa = null, e) throw Error(r(300));
    t === null || Ft || (t = t.dependencies, t !== null && Zu(t) && (Ft = !0));
  }
  function zo(t, e, l, a) {
    yt = t;
    var n = 0;
    do {
      if (ka && (Fa = null), Zn = 0, ka = !1, 25 <= n) throw Error(r(301));
      if (n += 1, kt = Yt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      W.H = Mv, u = e(l, a);
    } while (ka);
    return u;
  }
  function xv() {
    var t = W.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Kn(e) : e, t = t.useState()[0], (Yt !== null ? Yt.memoizedState : null) !== t && (yt.flags |= 1024), e;
  }
  function ns() {
    var t = ei !== 0;
    return ei = 0, t;
  }
  function us(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function is(t) {
    if (ti) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      ti = !1;
    }
    yl = 0, kt = Yt = yt = null, ka = !1, Zn = ei = 0, Fa = null;
  }
  function de() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return kt === null ? yt.memoizedState = kt = t : kt = kt.next = t, kt;
  }
  function Kt() {
    if (Yt === null) {
      var t = yt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Yt.next;
    var e = kt === null ? yt.memoizedState : kt.next;
    if (e !== null)
      kt = e, Yt = t;
    else {
      if (t === null)
        throw yt.alternate === null ? Error(r(467)) : Error(r(310));
      Yt = t, t = {
        memoizedState: Yt.memoizedState,
        baseState: Yt.baseState,
        baseQueue: Yt.baseQueue,
        queue: Yt.queue,
        next: null
      }, kt === null ? yt.memoizedState = kt = t : kt = kt.next = t;
    }
    return kt;
  }
  function li() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Kn(t) {
    var e = Zn;
    return Zn += 1, Fa === null && (Fa = []), t = go(Fa, t, e), e = yt, (kt === null ? e.memoizedState : kt.next) === null && (e = e.alternate, W.H = e === null || e.memoizedState === null ? cd : sd), t;
  }
  function ai(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Kn(t);
      if (t.$$typeof === C) return;
      if (t.$$typeof === ut) return ne(t);
    }
    throw Error(r(438, String(t)));
  }
  function cs(t) {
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
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = li(), yt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = mt;
    return e.index++, l;
  }
  function pl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ni(t) {
    var e = Kt();
    return ss(e, Yt, t);
  }
  function ss(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var i = n.next;
        n.next = u.next, u.next = i;
      }
      e.baseQueue = n = u, a.pending = null;
    }
    if (u = t.baseState, n === null) t.memoizedState = u;
    else {
      e = n.next;
      var s = i = null, o = null, p = e, E = !1;
      do {
        var A = p.lane & -536870913;
        if (A !== p.lane ? (zt & A) === A : (yl & A) === A) {
          var g = p.revertLane;
          if (g === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: p.action,
              hasEagerState: p.hasEagerState,
              eagerState: p.eagerState,
              next: null
            }), A === ha && (E = !0);
          else if ((yl & g) === g) {
            p = p.next, g === ha && (E = !0);
            continue;
          } else
            A = {
              lane: 0,
              revertLane: p.revertLane,
              gesture: null,
              action: p.action,
              hasEagerState: p.hasEagerState,
              eagerState: p.eagerState,
              next: null
            }, o === null ? (s = o = A, i = u) : o = o.next = A, yt.lanes |= g, Zl |= g;
          A = p.action, ba && l(u, A), u = p.hasEagerState ? p.eagerState : l(u, A);
        } else
          g = {
            lane: A,
            revertLane: p.revertLane,
            gesture: p.gesture,
            action: p.action,
            hasEagerState: p.hasEagerState,
            eagerState: p.eagerState,
            next: null
          }, o === null ? (s = o = g, i = u) : o = o.next = g, yt.lanes |= A, Zl |= A;
        p = p.next;
      } while (p !== null && p !== e);
      if (o === null ? i = u : o.next = s, !Ae(u, t.memoizedState) && (Ft = !0, E && (l = Za, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = i, t.baseQueue = o, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function fs(t) {
    var e = Kt(), l = e.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = t(u, i.action), i = i.next;
      while (i !== n);
      Ae(u, e.memoizedState) || (Ft = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function Ao(t, e, l) {
    var a = yt, n = Kt(), u = St;
    if (u) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = e();
    var i = !Ae(
      (Yt || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, Ft = !0), n = n.queue, ds(_o.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || i || kt !== null && (kt.memoizedState.tag & 1) !== 0, Wa(
      t ? 9 : 8,
      { destroy: void 0 },
      Oo.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Bt === null) throw Error(r(349));
      u || (yl & 127) !== 0 || Mo(a, e, l);
    }
    return l;
  }
  function Mo(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = yt.updateQueue, e === null ? (e = li(), yt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Oo(t, e, l, a) {
    e.value = l, e.getSnapshot = a, Co(e) && Do(t);
  }
  function _o(t, e, l) {
    return l(function() {
      Co(e) && Do(t);
    });
  }
  function Co(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Ae(t, l);
    } catch {
      return !0;
    }
  }
  function Do(t) {
    var e = sa(t, 2);
    e !== null && Ee(e, t, 2);
  }
  function rs(t) {
    var e = de();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), ba) {
        Ml(!0);
        try {
          l();
        } finally {
          Ml(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: pl,
      lastRenderedState: t
    }, e;
  }
  function Ro(t, e, l, a) {
    return t.baseState = l, ss(
      t,
      Yt,
      typeof a == "function" ? a : pl
    );
  }
  function Ev(t, e, l, a, n) {
    if (ci(t)) throw Error(r(485));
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
        then: function(i) {
          u.listeners.push(i);
        }
      };
      W.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, wo(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function wo(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = W.T, i = {};
      i.types = u !== null ? u.types : null, W.T = i;
      try {
        var s = l(n, a), o = W.S;
        o !== null && o(i, s), Uo(t, e, s);
      } catch (p) {
        os(t, e, p);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), W.T = u;
      }
    } else
      try {
        u = l(n, a), Uo(t, e, u);
      } catch (p) {
        os(t, e, p);
      }
  }
  function Uo(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Ho(t, e, a);
      },
      function(a) {
        return os(t, e, a);
      }
    ) : Ho(t, e, l);
  }
  function Ho(t, e, l) {
    e.status = "fulfilled", e.value = l, Yo(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, wo(t, l)));
  }
  function os(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Yo(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Yo(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Bo(t, e) {
    return e;
  }
  function Lo(t, e) {
    if (St) {
      var l = Bt.formState;
      if (l !== null) {
        t: {
          var a = yt;
          if (St) {
            if (Lt) {
              e: {
                for (var n = Lt, u = Ge; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (n = Qe(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                Lt = Qe(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            Rl(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = de(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Bo,
      lastRenderedState: e
    }, l.queue = a, l = nd.bind(
      null,
      yt,
      a
    ), a.dispatch = l, a = rs(!1), u = ys.bind(
      null,
      yt,
      !1,
      a.queue
    ), a = de(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = Ev.bind(
      null,
      yt,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function qo(t) {
    var e = Kt();
    return Go(e, Yt, t);
  }
  function Go(t, e, l) {
    if (e = ss(
      t,
      e,
      Bo
    )[0], t = ni(pl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Kn(e);
      } catch (i) {
        throw i === Ka ? ku : i;
      }
    else a = e;
    e = Kt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (yt.flags |= 2048, Wa(
      9,
      { destroy: void 0 },
      Tv.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function Tv(t, e) {
    t.action = e;
  }
  function Xo(t) {
    var e = Kt(), l = Yt;
    if (l !== null)
      return Go(e, l, t);
    Kt(), e = e.memoizedState, l = Kt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function Wa(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = yt.updateQueue, e === null && (e = li(), yt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Qo() {
    return Kt().memoizedState;
  }
  function ui(t, e, l, a) {
    var n = de();
    yt.flags |= t, n.memoizedState = Wa(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function ii(t, e, l, a) {
    var n = Kt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Yt !== null && a !== null && ls(a, Yt.memoizedState.deps) ? n.memoizedState = Wa(e, u, l, a) : (yt.flags |= t, n.memoizedState = Wa(
      1 | e,
      u,
      l,
      a
    ));
  }
  function Vo(t, e) {
    ui(8390656, 8, t, e);
  }
  function ds(t, e) {
    ii(2048, 8, t, e);
  }
  function jv(t) {
    yt.flags |= 4;
    var e = yt.updateQueue;
    if (e === null)
      e = li(), yt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Zo(t) {
    var e = Kt().memoizedState;
    return jv({ ref: e, nextImpl: t }), function() {
      if ((Dt & 2) !== 0) throw Error(r(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Ko(t, e) {
    return ii(4, 2, t, e);
  }
  function Jo(t, e) {
    return ii(4, 4, t, e);
  }
  function ko(t, e) {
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
  function Fo(t, e, l) {
    l = l != null ? l.concat([t]) : null, ii(4, 4, ko.bind(null, e, t), l);
  }
  function ms() {
  }
  function Wo(t, e) {
    var l = Kt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && ls(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function $o(t, e) {
    var l = Kt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && ls(e, a[1]))
      return a[0];
    if (a = t(), ba) {
      Ml(!0);
      try {
        t();
      } finally {
        Ml(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function hs(t, e, l) {
    return l === void 0 || (yl & 1073741824) !== 0 && (zt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = cm(), yt.lanes |= t, Zl |= t, l);
  }
  function Io(t, e, l, a) {
    return Ae(l, e) ? l : Ll.current !== null ? (t = hs(t, l, a), Ae(t, e) || (Ft = !0), t) : (yl & 106) === 0 || (yl & 1073741824) !== 0 && (zt & 261930) === 0 ? (Ft = !0, t.memoizedState = l) : (t = cm(), yt.lanes |= t, Zl |= t, e);
  }
  function Po(t, e, l, a, n) {
    var u = rt.p;
    rt.p = u !== 0 && 8 > u ? u : 8;
    var i = W.T, s = {};
    s.types = i !== null ? i.types : null, W.T = s, ys(t, !1, e, l);
    try {
      var o = n(), p = W.S;
      if (p !== null && p(s, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var E = bv(
          o,
          a
        );
        Jn(
          t,
          e,
          E,
          De(t)
        );
      } else
        Jn(
          t,
          e,
          a,
          De(t)
        );
    } catch (A) {
      Jn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: A },
        De()
      );
    } finally {
      rt.p = u, i !== null && s.types !== null && (i.types = s.types), W.T = i;
    }
  }
  function Nv() {
  }
  function vs(t, e, l, a) {
    if (t.tag !== 5) throw Error(r(476));
    var n = td(t).queue;
    Po(
      t,
      n,
      e,
      ve,
      l === null ? Nv : function() {
        return ed(t), l(a);
      }
    );
  }
  function td(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: ve,
      baseState: ve,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pl,
        lastRenderedState: ve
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
        lastRenderedReducer: pl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function ed(t) {
    var e = td(t);
    e.next === null && (e = t.alternate.memoizedState), Jn(
      t,
      e.next.queue,
      {},
      De()
    );
  }
  function gs() {
    return ne(gn);
  }
  function ld() {
    return Kt().memoizedState;
  }
  function ad() {
    return Kt().memoizedState;
  }
  function zv(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = De();
          t = Yl(l);
          var a = Bl(e, t, l);
          a !== null && (Ee(a, e, l), Gn(a, e, l)), e = { cache: Vc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Av(t, e, l) {
    var a = De();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ci(t) ? ud(e, l) : (l = Uc(t, e, l, a), l !== null && (Ee(l, t, a), id(l, e, a)));
  }
  function nd(t, e, l) {
    var a = De();
    Jn(t, e, l, a);
  }
  function Jn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ci(t)) ud(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, s = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = s, Ae(s, i))
            return Bu(t, e, n, 0), Bt === null && Yu(), !1;
        } catch {
        }
      if (l = Uc(t, e, n, a), l !== null)
        return Ee(l, t, a), id(l, e, a), !0;
    }
    return !1;
  }
  function ys(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: sf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ci(t)) {
      if (e) throw Error(r(479));
    } else
      e = Uc(
        t,
        l,
        a,
        2
      ), e !== null && Ee(e, t, 2);
  }
  function ci(t) {
    var e = t.alternate;
    return t === yt || e !== null && e === yt;
  }
  function ud(t, e) {
    ka = ti = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function id(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, ir(t, l);
    }
  }
  var si = {
    readContext: ne,
    use: ai,
    useCallback: Vt,
    useContext: Vt,
    useEffect: Vt,
    useImperativeHandle: Vt,
    useLayoutEffect: Vt,
    useInsertionEffect: Vt,
    useMemo: Vt,
    useReducer: Vt,
    useRef: Vt,
    useState: Vt,
    useDebugValue: Vt,
    useDeferredValue: Vt,
    useTransition: Vt,
    useSyncExternalStore: Vt,
    useId: Vt,
    useHostTransitionStatus: Vt,
    useFormState: Vt,
    useActionState: Vt,
    useOptimistic: Vt,
    useMemoCache: Vt,
    useCacheRefresh: Vt,
    useEffectEvent: Vt
  }, cd = {
    readContext: ne,
    use: ai,
    useCallback: function(t, e) {
      return de().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: ne,
    useEffect: Vo,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, ui(
        4194308,
        4,
        ko.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return ui(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      ui(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = de();
      e = e === void 0 ? null : e;
      var a = t();
      if (ba) {
        Ml(!0);
        try {
          t();
        } finally {
          Ml(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = de();
      if (l !== void 0) {
        var n = l(e);
        if (ba) {
          Ml(!0);
          try {
            l(e);
          } finally {
            Ml(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = Av.bind(
        null,
        yt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = de();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = rs(t);
      var e = t.queue, l = nd.bind(null, yt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: ms,
    useDeferredValue: function(t, e) {
      var l = de();
      return hs(l, t, e);
    },
    useTransition: function() {
      var t = rs(!1);
      return t = Po.bind(
        null,
        yt,
        t.queue,
        !0,
        !1
      ), de().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = yt, n = de();
      if (St) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = e(), Bt === null)
          throw Error(r(349));
        (zt & 127) !== 0 || Mo(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Vo(_o.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, Wa(
        9,
        { destroy: void 0 },
        Oo.bind(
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
      var t = de(), e = Bt.identifierPrefix;
      if (St) {
        var l = Pe, a = Ie;
        l = (a & ~(1 << 32 - Ne(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = ei++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = Sv++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: gs,
    useFormState: Lo,
    useActionState: Lo,
    useOptimistic: function(t) {
      var e = de();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = ys.bind(
        null,
        yt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: cs,
    useCacheRefresh: function() {
      return de().memoizedState = zv.bind(
        null,
        yt
      );
    },
    useEffectEvent: function(t) {
      var e = de(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Dt & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, sd = {
    readContext: ne,
    use: ai,
    useCallback: Wo,
    useContext: ne,
    useEffect: ds,
    useImperativeHandle: Fo,
    useInsertionEffect: Ko,
    useLayoutEffect: Jo,
    useMemo: $o,
    useReducer: ni,
    useRef: Qo,
    useState: function() {
      return ni(pl);
    },
    useDebugValue: ms,
    useDeferredValue: function(t, e) {
      var l = Kt();
      return Io(
        l,
        Yt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ni(pl)[0], e = Kt().memoizedState;
      return [
        typeof t == "boolean" ? t : Kn(t),
        e
      ];
    },
    useSyncExternalStore: Ao,
    useId: ld,
    useHostTransitionStatus: gs,
    useFormState: qo,
    useActionState: qo,
    useOptimistic: function(t, e) {
      var l = Kt();
      return Ro(l, Yt, t, e);
    },
    useMemoCache: cs,
    useCacheRefresh: ad,
    useEffectEvent: Zo
  }, Mv = {
    readContext: ne,
    use: ai,
    useCallback: Wo,
    useContext: ne,
    useEffect: ds,
    useImperativeHandle: Fo,
    useInsertionEffect: Ko,
    useLayoutEffect: Jo,
    useMemo: $o,
    useReducer: fs,
    useRef: Qo,
    useState: function() {
      return fs(pl);
    },
    useDebugValue: ms,
    useDeferredValue: function(t, e) {
      var l = Kt();
      return Yt === null ? hs(l, t, e) : Io(
        l,
        Yt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = fs(pl)[0], e = Kt().memoizedState;
      return [
        typeof t == "boolean" ? t : Kn(t),
        e
      ];
    },
    useSyncExternalStore: Ao,
    useId: ld,
    useHostTransitionStatus: gs,
    useFormState: Xo,
    useActionState: Xo,
    useOptimistic: function(t, e) {
      var l = Kt();
      return Yt !== null ? Ro(l, Yt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: cs,
    useCacheRefresh: ad,
    useEffectEvent: Zo
  };
  function ps(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : P({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var bs = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = De(), n = Yl(a);
      n.payload = e, l != null && (n.callback = l), e = Bl(t, n, a), e !== null && (Ee(e, t, a), Gn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = De(), n = Yl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Bl(t, n, a), e !== null && (Ee(e, t, a), Gn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = De(), a = Yl(l);
      a.tag = 2, e != null && (a.callback = e), e = Bl(t, a, l), e !== null && (Ee(e, t, l), Gn(e, t, l));
    }
  };
  function fd(t, e, l, a, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : e.prototype && e.prototype.isPureReactComponent ? !Rn(l, a) || !Rn(n, u) : !0;
  }
  function rd(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && bs.enqueueReplaceState(e, e.state, null);
  }
  function Sa(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = P({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function od(t) {
    Hu(t);
  }
  function dd(t) {
    console.error(t);
  }
  function md(t) {
    Hu(t);
  }
  function fi(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function hd(t, e, l) {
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
  function Ss(t, e, l) {
    return l = Yl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      fi(t, e);
    }, l;
  }
  function vd(t) {
    return t = Yl(t), t.tag = 3, t;
  }
  function gd(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        hd(e, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      hd(e, l, a), typeof n != "function" && (Kl === null ? Kl = /* @__PURE__ */ new Set([this]) : Kl.add(this));
      var s = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: s !== null ? s : ""
      });
    });
  }
  function Ov(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && da(
        e,
        l,
        n,
        !0
      ), l = ue.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return re === null ? _i() : l.alternate === null && Zt === 0 && (Zt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Fu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), nf(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Fu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), nf(t, a, n)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return nf(t, a, n), _i(), !1;
    }
    if (St)
      return e = ue.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== qc && (t = Error(r(422), { cause: a }), Hn(Be(t, l)))) : (a !== qc && (e = Error(r(423), {
        cause: a
      }), Hn(
        Be(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Be(a, l), n = Ss(
        t.stateNode,
        a,
        n
      ), Wc(t, n), Zt !== 4 && (Zt = 2)), !1;
    var u = Error(r(520), { cause: a });
    if (u = Be(u, l), eu === null ? eu = [u] : eu.push(u), Zt !== 4 && (Zt = 2), e === null) return !0;
    a = Be(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = Ss(l.stateNode, a, t), Wc(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Kl === null || !Kl.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = vd(n), gd(
              n,
              t,
              l,
              a
            ), Wc(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var xs = Error(r(461)), Ft = !1;
  function It(t, e, l, a) {
    e.child = t === null ? So(e, null, l, a) : pa(
      e,
      t.child,
      l,
      a
    );
  }
  function yd(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var i = {};
      for (var s in a)
        s !== "ref" && (i[s] = a[s]);
    } else i = a;
    return ma(e), a = as(
      t,
      e,
      l,
      i,
      u,
      n
    ), s = ns(), t !== null && !Ft ? (us(t, e, n), bl(t, e, n)) : (St && s && Xu(e), e.flags |= 1, It(t, e, a, n), e.child);
  }
  function pd(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Hc(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, bd(
        t,
        e,
        u,
        a,
        n
      )) : (t = qu(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Os(t, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Rn, l(i, a) && t.ref === e.ref)
        return bl(t, e, n);
    }
    return e.flags |= 1, t = ml(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function bd(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Rn(u, a) && t.ref === e.ref)
        if (Ft = !1, e.pendingProps = a = u, Os(t, n))
          (t.flags & 131072) !== 0 && (Ft = !0);
        else
          return e.lanes = t.lanes, bl(t, e, n);
    }
    return Es(
      t,
      e,
      l,
      a,
      n
    );
  }
  function Sd(t, e, l, a) {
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
        return xd(
          t,
          e,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Ju(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? To(e, u) : Ic(), jo(e);
      else
        return a = e.lanes = 536870912, xd(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (Ju(e, u.cachePool), To(e, u), Gl(), e.memoizedState = null) : (t !== null && Ju(e, null), Ic(), Gl());
    return It(t, e, n, l), e.child;
  }
  function kn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function xd(t, e, l, a, n) {
    var u = Kc();
    return u = u === null ? null : { parent: Jt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && Ju(e, null), Ic(), jo(e), t !== null && da(t, e, a, !0), e.childLanes = n, null;
  }
  function ri(t, e) {
    return e = oi(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ed(t, e, l) {
    return pa(e, t.child, null, l), t = ri(e, e.pendingProps), t.flags |= 2, Me(e), e.memoizedState = null, t;
  }
  function _v(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (St) {
        if (a.mode === "hidden")
          return t = ri(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, kn(null, t);
        if (ts(e), (t = Lt) ? (t = km(
          t,
          Ge
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Cl !== null ? { id: Ie, overflow: Pe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = no(t), l.return = e, e.child = l, te = e, Lt = null)) : t = null, t === null) throw Rl(e);
        return e.lanes = 536870912, null;
      }
      return ri(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (ts(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = Ed(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(r(558));
      else if (Ft || da(t, e, l, !1), n = (l & t.childLanes) !== 0, Ft || n) {
        if (Ll.current === null) {
          if (a = Bt, a !== null && (i = cr(a, l), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, sa(t, i), Ee(a, t, i), xs;
          _i();
        }
        e = Ed(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, Lt = Qe(i.nextSibling), te = e, St = !0, Dl = null, Ge = !1, t !== null && co(e, t), e = ri(e, a), e.flags |= 134221824;
      return e;
    }
    return t = ml(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function $a(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(r(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Es(t, e, l, a, n) {
    return ma(e), l = as(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = ns(), t !== null && !Ft ? (us(t, e, n), bl(t, e, n)) : (St && a && Xu(e), e.flags |= 1, It(t, e, l, n), e.child);
  }
  function Td(t, e, l, a, n, u) {
    return ma(e), e.updateQueue = null, l = zo(
      e,
      a,
      l,
      n
    ), No(t), a = ns(), t !== null && !Ft ? (us(t, e, u), bl(t, e, u)) : (St && a && Xu(e), e.flags |= 1, It(t, e, l, u), e.child);
  }
  function jd(t, e, l, a, n) {
    if (ma(e), e.stateNode === null) {
      var u = Ga, i = l.contextType;
      typeof i == "object" && i !== null && (u = ne(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = bs, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, kc(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? ne(i) : Ga, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (ps(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && bs.enqueueReplaceState(u, u.state, null), Qn(e, a, u, n), Xn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var s = e.memoizedProps, o = Sa(l, s);
      u.props = o;
      var p = u.context, E = l.contextType;
      i = Ga, typeof E == "object" && E !== null && (i = ne(E));
      var A = l.getDerivedStateFromProps;
      E = typeof A == "function" || typeof u.getSnapshotBeforeUpdate == "function", s = e.pendingProps !== s, E || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s || p !== i) && rd(
        e,
        u,
        a,
        i
      ), Hl = !1;
      var g = e.memoizedState;
      u.state = g, Qn(e, a, u, n), Xn(), p = e.memoizedState, s || g !== p || Hl ? (typeof A == "function" && (ps(
        e,
        l,
        A,
        a
      ), p = e.memoizedState), (o = Hl || fd(
        e,
        l,
        o,
        a,
        g,
        p,
        i
      )) ? (E || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = p), u.props = a, u.state = p, u.context = i, a = o) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Fc(t, e), i = e.memoizedProps, E = Sa(l, i), u.props = E, A = e.pendingProps, g = u.context, p = l.contextType, o = Ga, typeof p == "object" && p !== null && (o = ne(p)), s = l.getDerivedStateFromProps, (p = typeof s == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== A || g !== o) && rd(
        e,
        u,
        a,
        o
      ), Hl = !1, g = e.memoizedState, u.state = g, Qn(e, a, u, n), Xn();
      var x = e.memoizedState;
      i !== A || g !== x || Hl || t !== null && t.dependencies !== null && Zu(t.dependencies) ? (typeof s == "function" && (ps(
        e,
        l,
        s,
        a
      ), x = e.memoizedState), (E = Hl || fd(
        e,
        l,
        E,
        a,
        g,
        x,
        o
      ) || t !== null && t.dependencies !== null && Zu(t.dependencies)) ? (p || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, x, o), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        x,
        o
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = x), u.props = a, u.state = x, u.context = o, a = E) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, $a(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = pa(
      e,
      t.child,
      null,
      n
    ), e.child = pa(
      e,
      null,
      l,
      n
    )) : It(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = bl(
      t,
      e,
      n
    ), t;
  }
  function Nd(t, e, l, a) {
    return ra(), e.flags |= 256, It(t, e, l, a), e.child;
  }
  var Ts = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function js(t) {
    return { baseLanes: t, cachePool: ho() };
  }
  function Ns(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ce), t;
  }
  function zd(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (ie.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (St) {
        if (n ? ql(e) : Gl(), (t = Lt) ? (t = km(
          t,
          Ge
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Cl !== null ? { id: Ie, overflow: Pe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = no(t), l.return = e, e.child = l, te = e, Lt = null)) : t = null, t === null) throw Rl(e);
        return Nf(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Gl(), n = e.mode, u = oi(
        { mode: "hidden", children: u },
        n
      ), a = fa(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = js(l), a.childLanes = Ns(
        t,
        i,
        l
      ), e.memoizedState = Ts, kn(null, a)) : (ql(e), zs(e, u));
    }
    var s = t.memoizedState;
    if (s !== null) {
      var o = s.dehydrated;
      if (o !== null)
        return Cv(
          t,
          e,
          u,
          i,
          a,
          o,
          s,
          l
        );
    }
    return n ? (Gl(), n = a.fallback, u = e.mode, s = t.child, o = s.sibling, a = ml(s, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = s.subtreeFlags & 1206910976, o !== null ? n = ml(o, n) : (n = fa(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, kn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = js(l) : (u = n.cachePool, u !== null ? (s = Jt._currentValue, u = u.parent !== s ? { parent: s, pool: s } : u) : u = ho(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = Ns(
      t,
      i,
      l
    ), e.memoizedState = Ts, kn(t.child, a)) : (ql(e), l = t.child, t = l.sibling, l = ml(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function zs(t, e) {
    return e = oi(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function oi(t, e) {
    return t = pe(22, t, null, e), t.lanes = 0, t;
  }
  function di(t, e, l) {
    return pa(e, t.child, null, l), t = zs(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Cv(t, e, l, a, n, u, i, s) {
    if (l)
      return e.flags & 256 ? (ql(e), e.flags &= -257, di(
        t,
        e,
        s
      )) : e.memoizedState !== null ? (Gl(), e.child = t.child, e.flags |= 128, null) : (Gl(), u = n.fallback, i = e.mode, n = oi(
        { mode: "visible", children: n.children },
        i
      ), u = fa(
        u,
        i,
        s,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, pa(e, t.child, null, s), n = e.child, n.memoizedState = js(s), n.childLanes = Ns(
        t,
        a,
        s
      ), e.memoizedState = Ts, kn(null, n));
    if (ql(e), Nf(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (n = Error(r(419)), n.stack = "", n.digest = a, Hn({ value: n, source: null, stack: null })), di(
        t,
        e,
        s
      );
    }
    if (Ft || da(t, e, s, !1), a = (s & t.childLanes) !== 0, Ft || a) {
      if (Ll.current !== null)
        return di(
          t,
          e,
          s
        );
      if (a = Bt, a !== null && (n = cr(
        a,
        s
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, sa(t, n), Ee(a, t, n), xs;
      return jf(u) || _i(), di(
        t,
        e,
        s
      );
    }
    return jf(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, Lt = Qe(u.nextSibling), te = e, St = !0, Dl = null, Ge = !1, t !== null && co(e, t), e = zs(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function Ad(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Vu(t.return, e, l);
  }
  function Md(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && Pu(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function mi(t, e, l, a, n, u) {
    var i = t.memoizedState;
    i === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (i.isBackwards = e, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = l, i.tailMode = n, i.treeForkCount = u);
  }
  function As(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Ms(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = ie.current;
    if (e.flags & 128)
      return Vn(e, i), null;
    var s = (i & 2) !== 0;
    if (s ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, Vn(e, i), n === "backwards" && t !== null ? (As(t), It(t, e, a, l), As(t)) : It(t, e, a, l), a = St ? Un : 0, !s && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Ad(t, l, e);
        else if (t.tag === 19)
          Ad(t, l, e);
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
        l = Md(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, As(e)), mi(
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
          if (t = n.alternate, t !== null && Pu(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        mi(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        mi(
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
        l = Md(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), mi(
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
  function Od(t, e, l) {
    var a = e.pendingProps;
    return wl(e, e.type, a.value), It(t, e, a.children, l), e.child;
  }
  function bl(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Zl |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (da(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(r(153));
    if (e.child !== null) {
      for (t = e.child, l = ml(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = ml(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Os(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Zu(t)));
  }
  function Dv(t, e, l) {
    switch (e.tag) {
      case 3:
        pu(e, e.stateNode.containerInfo), wl(e, Jt, t.memoizedState.cache), ra();
        break;
      case 27:
      case 5:
        lc(e);
        break;
      case 4:
        pu(e, e.stateNode.containerInfo);
        break;
      case 10:
        wl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, ts(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return ql(e), e.flags |= 128, null;
          a = da(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? zd(t, e, l) : (ql(e), t = bl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        ql(e);
        break;
      case 19:
        if (e.flags & 128)
          return Ms(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (da(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return Ms(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Vn(e, ie.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, Sd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        wl(e, Jt, t.memoizedState.cache);
    }
    return bl(t, e, l);
  }
  function _d(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Ft = !0;
      else {
        if (!Os(t, l) && (e.flags & 128) === 0)
          return Ft = !1, Dv(
            t,
            e,
            l
          );
        Ft = (t.flags & 131072) !== 0;
      }
    else
      Ft = !1, St && (e.flags & 1048576) !== 0 && io(e, Un, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = ga(e.elementType), e.type = t, typeof t == "function")
            Hc(t) ? (a = Sa(t, a), e.tag = 1, e = jd(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = Es(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === O) {
                e.tag = 11, e = yd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === it) {
                e.tag = 14, e = pd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === ut) {
                e.tag = 10, e.type = t, e = Od(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = Et(t) || t, Error(r(306, e, ""));
          }
        }
        return e;
      case 0:
        return Es(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = Sa(
          a,
          e.pendingProps
        ), jd(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (pu(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(r(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, Fc(t, e), Qn(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, wl(e, Jt, a), a !== u.cache && Qc(
            e,
            [Jt],
            l,
            !0
          ), Xn(), a = i.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = Nd(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = Be(
                Error(r(424)),
                e
              ), Hn(n), e = Nd(
                t,
                e,
                a,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Lt = Qe(t.firstChild), te = e, St = !0, Dl = null, Ge = !0, l = So(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (ra(), a === n) {
              e = bl(
                t,
                e,
                l
              );
              break t;
            }
            It(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return $a(t, e), t === null ? (l = eh(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : St || (e.stateNode = wm(
          e.type,
          e.pendingProps,
          ge.current,
          e
        )) : e.memoizedState = eh(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return lc(e), t === null && St && (a = e.stateNode = $m(
          e.type,
          e.pendingProps,
          ge.current
        ), te = e, Ge = !0, n = Lt, Fl(e.type) ? (zf = n, Lt = Qe(a.firstChild)) : Lt = n), It(
          t,
          e,
          e.pendingProps.children,
          l
        ), $a(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && St && ((n = a = Lt) && (a = zg(
          a,
          e.type,
          e.pendingProps,
          Ge
        ), a !== null ? (e.stateNode = a, te = e, Lt = Qe(a.firstChild), Ge = !1, n = !0) : n = !1), n || Rl(e)), lc(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, yf(n, u) ? a = null : i !== null && yf(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = as(
          t,
          e,
          xv,
          null,
          null,
          l
        ), gn._currentValue = n), $a(t, e), It(t, e, a, l), e.child;
      case 6:
        return t === null && St && ((t = l = Lt) && (l = Ag(
          l,
          e.pendingProps,
          Ge
        ), l !== null ? (e.stateNode = l, te = e, Lt = null, t = !0) : t = !1), t || Rl(e)), null;
      case 13:
        return zd(t, e, l);
      case 4:
        return pu(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = pa(
          e,
          null,
          a,
          l
        ) : It(t, e, a, l), e.child;
      case 11:
        return yd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, $a(t, e), It(t, e, a, l), e.child;
      case 8:
        return It(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return It(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Od(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, ma(e), n = ne(n), a = a(n), e.flags |= 1, It(t, e, a, l), e.child;
      case 14:
        return pd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return bd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Ms(t, e, l);
      case 31:
        return _v(t, e, l);
      case 22:
        return Sd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return ma(e), a = ne(Jt), t === null ? (n = Kc(), n === null && (n = Bt, u = Vc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, kc(e), wl(e, Jt, n)) : ((t.lanes & l) !== 0 && (Fc(t, e), Qn(e, null, null, l), Xn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), wl(e, Jt, a)) : (a = u.cache, wl(e, Jt, a), a !== n.cache && Qc(
          e,
          [Jt],
          l,
          !0
        ))), It(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : St && Xu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : $a(t, e), It(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(r(156, e.tag));
  }
  function Sl(t) {
    t.flags |= 4;
  }
  function _s(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? uh(e, a) : uh(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (om()) t.flags |= 8192;
        else
          throw ya = Fu, Jc;
    } else t.flags &= -16777217;
  }
  function Cd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !ih(e))
      if (om()) t.flags |= 8192;
      else
        throw ya = Fu, Jc;
  }
  function hi(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? nr() : 536870912, t.lanes |= e, ln |= e);
  }
  function Fn(t, e) {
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
  function qt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function Rv(t, e, l) {
    var a = e.pendingProps;
    switch (Lc(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return qt(e), null;
      case 1:
        return qt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), gl(Jt), Ma(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Va(e) ? Sl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Gc())), qt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (Sl(e), u !== null ? (qt(e), Cd(e, u)) : (qt(e), _s(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (Sl(e), qt(e), Cd(e, u)) : (qt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Sl(e), qt(e), _s(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (bu(e), l = ge.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Sl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return qt(e), e.subtreeFlags &= -33554433, null;
          }
          t = bt.current, Va(e) ? so(e) : (t = $m(n, a, l), e.stateNode = t, Sl(e));
        }
        return qt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (bu(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Sl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return qt(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = bt.current, Va(e))
            so(e);
          else {
            var i = iu(
              ge.current
            );
            switch (u) {
              case 1:
                u = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = i.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? i.createElement(n, { is: a.is }) : i.createElement(n);
                }
            }
            u[ae] = e, u[ye] = a;
            t: for (i = e.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                u.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === e) break t;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === e)
                  break t;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            e.stateNode = u;
            t: switch (se(u, n, a), n) {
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
            a && Sl(e);
          }
        }
        return qt(e), e.subtreeFlags &= -33554433, _s(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && Sl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(r(166));
          if (t = ge.current, Va(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = te, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[ae] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || _m(t.nodeValue, l)), t || Rl(e, !0);
          } else
            t = iu(t).createTextNode(
              a
            ), t[ae] = e, e.stateNode = t;
        }
        return qt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Va(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(r(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(557));
              t[ae] = e;
            } else
              ra(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            qt(e), t = !1;
          } else
            l = Gc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Me(e), e) : (Me(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(r(558));
        }
        return qt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Va(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(r(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
              n[ae] = e;
            } else
              ra(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            qt(e), n = !1;
          } else
            n = Gc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (Me(e), e) : (Me(e), null);
        }
        return Me(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), hi(e, e.updateQueue), qt(e), null);
      case 4:
        return Ma(), t === null && df(e.stateNode.containerInfo), e.flags |= 67108864, qt(e), null;
      case 10:
        return gl(e.type), qt(e), null;
      case 19:
        if (es(e), a = e.memoizedState, a === null) return qt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Fn(a, !1);
          else {
            if (Zt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Pu(t), u !== null) {
                  for (e.flags |= 128, Fn(a, !1), t = u.updateQueue, e.updateQueue = t, hi(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    ao(l, t), l = l.sibling;
                  return Vn(
                    e,
                    ie.current & 1 | 2
                  ), St && hl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Te() > zi && (e.flags |= 128, n = !0, Fn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Pu(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, hi(e, t), Fn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !St)
                return qt(e), null;
            } else
              2 * Te() - a.renderingStartTime > zi && l !== 536870912 && (e.flags |= 128, n = !0, Fn(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Te(), t.sibling = null, u = ie.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || St ? Vn(e, u) : (l = u, G(ue, e), G(ie, l), re === null && (re = e)), St && hl(e, a.treeForkCount), t;
        }
        return qt(e), null;
      case 22:
      case 23:
        return Me(e), Pc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (qt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : qt(e), l = e.updateQueue, l !== null && hi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && $t(va), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), gl(Jt), qt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, qt(e), null;
    }
    throw Error(r(156, e.tag));
  }
  function wv(t, e) {
    switch (Lc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return gl(Jt), Ma(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return bu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Me(e), e.alternate === null)
            throw Error(r(340));
          ra();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Me(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(r(340));
          ra();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return es(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ma(), null;
      case 10:
        return gl(e.type), null;
      case 22:
      case 23:
        return Me(e), Pc(), t !== null && $t(va), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return gl(Jt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Dd(t, e) {
    switch (Lc(e), e.tag) {
      case 3:
        gl(Jt), Ma();
        break;
      case 26:
      case 27:
      case 5:
        bu(e);
        break;
      case 4:
        Ma();
        break;
      case 31:
        e.memoizedState !== null && Me(e);
        break;
      case 13:
        Me(e);
        break;
      case 19:
        es(e);
        break;
      case 10:
        gl(e.type);
        break;
      case 22:
      case 23:
        Me(e), Pc(), t !== null && $t(va);
        break;
      case 24:
        gl(Jt);
    }
  }
  function Wn(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var u = l.create, i = l.inst;
            a = u(), i.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (s) {
      Ut(e, e.return, s);
    }
  }
  function Xl(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var i = a.inst, s = i.destroy;
            if (s !== void 0) {
              i.destroy = void 0, n = e;
              var o = l, p = s;
              try {
                p();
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
  function Rd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Eo(e, l);
      } catch (a) {
        Ut(t, t.return, a);
      }
    }
  }
  function wd(t, e, l) {
    l.props = Sa(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Ut(t, e, a);
    }
  }
  function tl(t, e) {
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
            var n = t.stateNode, u = ol(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = Gm(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new Re(t);
              m(
                t.child,
                !1,
                jg,
                i,
                void 0,
                void 0
              ), t.stateNode = i;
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
  function ce(t, e) {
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
  function vi(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        Jm(
          t.stateNode,
          e[l]
        );
  }
  function Ud(t) {
    for (var e = t.return; e !== null && (Ds(e) && Jm(t.stateNode, e.stateNode), !Cs(e)); )
      e = e.return;
  }
  function $n(t) {
    for (var e = t.return; e !== null && (Ds(e) && Ng(t.stateNode, e.stateNode), !Cs(e)); )
      e = e.return;
  }
  function Cs(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Ds(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Rs(t) {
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
  function ws(t, e, l) {
    try {
      var a = t.stateNode;
      ig(a, t.type, l, e), a[ye] = e;
    } catch (n) {
      Ut(t, t.return, n);
    }
  }
  function Hd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Fl(t.type) || t.tag === 4;
  }
  function Us(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Hd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Fl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Hs(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = $e)), vi(t, a), Ct = !0;
    else if (n !== 4 && (n === 27 && (vi(t, a), a = null, Fl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (Hs(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        Hs(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function gi(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), vi(t, a), Ct = !0;
    else if (n !== 4 && (n === 27 && (vi(t, a), a = null, Fl(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (gi(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        gi(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function Yd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      se(e, a, l), e[ae] = t, e[ye] = l;
    } catch (u) {
      Ut(t, t.return, u);
    }
  }
  var yi = !1, Oe = null;
  function Bd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (yi = !0);
  }
  var el = null;
  function Ld() {
    var t = el;
    return el = null, t;
  }
  var be = 0;
  function Ia(t, e, l, a, n) {
    return be = 0, qd(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function qd(t, e, l, a, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (a !== null) {
          var s = Sf(i);
          a.push(s), s.view && (u = !0);
        } else
          u || Sf(i).view && (u = !0);
        yi = !0, Lm(
          i,
          be === 0 ? e : e + "_" + be,
          l
        ), be++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || qd(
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
  function ll(t, e) {
    for (; t !== null; )
      t.tag === 5 ? qm(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ll(
        t.child,
        e
      )), t = t.sibling;
  }
  function pi(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (pi(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(r(544));
          var l = e.name;
          e = dl(e.default, e.share), e !== "none" && (Ia(
            t,
            l,
            e,
            null,
            !1
          ) || ll(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Ys(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = ol(a, l), u = dl(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? Ia(t, n, u, null, !1) ? (pi(t), l.paired || e || cn(t, a.onEnter)) : ll(t.child, !1) : pi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ys(t, e), t = t.sibling;
    else pi(t);
  }
  function Bs(t) {
    if (Oe !== null && Oe.size !== 0) {
      var e = Oe;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = e.get(a);
                if (n !== void 0) {
                  var u = dl(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && (Ia(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, cn(t, l.onShare)) : ll(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Bs(t);
          }
          t = t.sibling;
        }
    }
  }
  function Ls(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = ol(e, t.stateNode), a = Oe !== null ? Oe.get(l) : void 0, n = dl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (Ia(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, Oe.delete(l), cn(t, e.onShare)) : cn(t, e.onExit) : ll(t.child, !1)), Oe !== null && Bs(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ls(t), t = t.sibling;
    else
      Oe !== null && Bs(t);
  }
  function Gd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = ol(e, t.stateNode);
        e = dl(e.default, e.update), t.flags &= -5, e !== "none" && Ia(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Gd(t);
      t = t.sibling;
    }
  }
  function qs(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, ll(t.child, !1));
          }
          qs(t);
        }
        t = t.sibling;
      }
  }
  function bi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ll(t.child, !1), qs(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        bi(t), t = t.sibling;
    else qs(t);
  }
  function Xd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ll(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Xd(t), t = t.sibling;
  }
  function Gs(t, e, l, a, n, u, i) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var o = e.stateNode;
        if (u !== null && be < u.length) {
          var p = u[be], E = Sf(o);
          (p.view || E.view) && (s = !0);
          var A;
          if (A = (t.flags & 4) === 0)
            if (E.clip) A = !0;
            else {
              A = p.rect;
              var g = E.rect;
              A = A.y !== g.y || A.x !== g.x || A.height !== g.height || A.width !== g.width;
            }
          A && (t.flags |= 4), E.abs ? E = !p.abs : (p = p.rect, E = E.rect, E = p.height !== E.height || p.width !== E.width), E && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Lm(
          o,
          be === 0 ? l : l + "_" + be,
          n
        ), s && (t.flags & 4) !== 0 || (el === null && (el = []), el.push(
          o,
          be === 0 ? a : a + "_" + be,
          e.memoizedProps
        )), be++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i ? t.flags |= e.flags & 32 : Gs(
        t,
        e.child,
        l,
        a,
        n,
        u,
        i
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function Qd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = ol(l, a), u = dl(l.default, l.update), i;
        i = t.memoizedState, t.memoizedState = null, a = t;
        var s = t.child;
        be = 0, n = Gs(
          a,
          s,
          n,
          n,
          u,
          i,
          !1
        ), (t.flags & 4) !== 0 && n && cn(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Qd(t);
      t = t.sibling;
    }
  }
  var ee = !1, Rt = !1, al = !1, Xs = !1, Vd = typeof WeakSet == "function" ? WeakSet : Set, le = null, nl = !1, In = !1, Si = !1, Qs = !1;
  function Uv(t, e, l) {
    if (t = t.containerInfo, vf = yn, t = Jr(t), Oc(t)) {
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
            var u = n.anchorOffset, i = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break t;
            }
            var s = 0, o = -1, p = -1, E = 0, A = 0, g = t, x = null;
            e: for (; ; ) {
              for (var Q; g !== a || u !== 0 && g.nodeType !== 3 || (o = s + u), g !== i || n !== 0 && g.nodeType !== 3 || (p = s + n), g.nodeType === 3 && (s += g.nodeValue.length), (Q = g.firstChild) !== null; )
                x = g, g = Q;
              for (; ; ) {
                if (g === t) break e;
                if (x === a && ++E === u && (o = s), x === i && ++A === n && (p = s), (Q = g.nextSibling) !== null) break;
                g = x, x = g.parentNode;
              }
              g = Q;
            }
            a = o === -1 || p === -1 ? null : { start: o, end: p };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (gf = { focusedElem: t, selectionRange: a }, yn = !1, l = (l & 335544064) === l, le = e, e = l ? 9270 : 1024; le !== null; ) {
      if (t = le, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && Ls(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Bd(t), xi(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Ls(a), xi(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Bd(t), xi(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, le = a) : (l && Gd(t), xi(l));
      }
    }
    Oe = null;
  }
  function xi(t) {
    for (; le !== null; ) {
      var e = le, l = t, a = e.alternate, n = e.flags;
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
              var i = Sa(
                e.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                i,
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
              Tf(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Tf(a);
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
          l && a !== null && (l = ol(
            a.memoizedProps,
            a.stateNode
          ), n = e.memoizedProps, n = dl(n.default, n.update), n !== "none" && Ia(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(r(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, le = a;
        break;
      }
      le = e.return;
    }
  }
  function Zd(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        ul(t, l), a & 4 && Wn(5, l);
        break;
      case 1:
        if (ul(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (i) {
              Ut(l, l.return, i);
            }
          else {
            var n = Sa(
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
            } catch (i) {
              Ut(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && Rd(l), a & 512 && tl(l, l.return);
        break;
      case 3:
        if (ul(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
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
            Eo(t, e);
          } catch (i) {
            Ut(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Yd(l);
      case 26:
      case 5:
        ul(t, l), e === null && a & 4 && Rs(l), a & 512 && tl(l, l.return);
        break;
      case 12:
        ul(t, l);
        break;
      case 31:
        ul(t, l), a & 4 && Fd(t, l);
        break;
      case 13:
        ul(t, l), a & 4 && Wd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Jv.bind(
          null,
          l
        ), Mg(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || ee, !a) {
          var u = e !== null && e.memoizedState !== null || Rt;
          e = ee, n = Rt, ee = a, (Rt = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), ke(
            t,
            l,
            a
          )) : ul(t, l), ee = e, Rt = n;
        }
        break;
      case 30:
        ul(t, l), a & 512 && tl(l, l.return);
        break;
      case 7:
        a & 512 && tl(l, l.return);
      default:
        ul(t, l);
    }
  }
  function Vs(t, e) {
    for (t = t.child; t !== null; )
      Kd(t, e), t = t.sibling;
  }
  function Kd(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = t.stateNode, u = t.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (o) {
          Ut(t, t.return, o);
        }
        Zs(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Ct = !0;
        } catch (o) {
          Ut(t, t.return, o);
        }
        break;
      case 18:
        try {
          var s = t.stateNode;
          e ? Bm(s, !0) : Bm(t.stateNode, !1);
        } catch (o) {
          Ut(t, t.return, o);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Vs(t, e);
        break;
      default:
        Vs(t, e);
    }
  }
  function Zs(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Kd(l, a);
              break t;
            case 22:
              l.memoizedState === null && Zs(l, a);
              break t;
            default:
              Zs(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function Jd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Jd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && zu(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Xt = null, Se = !1;
  function Ke(t, e, l) {
    for (l = l.child; l !== null; )
      kd(t, e, l), l = l.sibling;
  }
  function kd(t, e, l) {
    if (je && typeof je.onCommitFiberUnmount == "function")
      try {
        je.onCommitFiberUnmount(xn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Rt || ce(l, e), Ke(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Rt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Rt || ce(l, e), $n(l);
        var a = Xt, n = Se;
        Fl(l.type) && (Xt = l.stateNode, Se = !1), Ke(
          t,
          e,
          l
        ), Im(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Xt = a, Se = n;
        break;
      case 5:
        Rt || ce(l, e), $n(l);
      case 6:
        if (l.tag === 6 && $n(l), a = Xt, n = Se, Xt = null, Ke(
          t,
          e,
          l
        ), Xt = a, Se = n, Xt !== null)
          if (Se)
            try {
              (Xt.nodeType === 9 ? Xt.body : Xt.nodeName === "HTML" ? Xt.ownerDocument.body : Xt).removeChild(l.stateNode), Ct = !0;
            } catch (u) {
              Ut(
                l,
                e,
                u
              );
            }
          else
            try {
              Xt.removeChild(l.stateNode), Ct = !0;
            } catch (u) {
              Ut(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Xt !== null && (Se ? (t = Xt, Ym(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), pn(t)) : Ym(Xt, l.stateNode));
        break;
      case 4:
        a = Xt, n = Se, Xt = l.stateNode.containerInfo, Se = !0, Ke(
          t,
          e,
          l
        ), Xt = a, Se = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Xl(2, l, e), Rt || Xl(4, l, e), Ke(
          t,
          e,
          l
        );
        break;
      case 1:
        Rt || (ce(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && wd(
          l,
          e,
          a
        )), Ke(
          t,
          e,
          l
        );
        break;
      case 21:
        Ke(
          t,
          e,
          l
        );
        break;
      case 22:
        Rt = (a = Rt) || l.memoizedState !== null, Ke(
          t,
          e,
          l
        ), Rt = a;
        break;
      case 30:
        ce(l, e), Ke(
          t,
          e,
          l
        );
        break;
      case 7:
        Rt || ce(l, e), Ke(
          t,
          e,
          l
        );
        break;
      default:
        Ke(
          t,
          e,
          l
        );
    }
  }
  function Fd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        pn(t);
      } catch (l) {
        Ut(e, e.return, l);
      }
    }
  }
  function Wd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        pn(t);
      } catch (l) {
        Ut(e, e.return, l);
      }
  }
  function Hv(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Vd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Vd()), e;
      default:
        throw Error(r(435, t.tag));
    }
  }
  function Ei(t, e) {
    var l = Hv(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = kv.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function me(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], i = t, s = e, o = s;
        t: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Fl(o.type)) {
                Xt = o.stateNode, Se = !1;
                break t;
              }
              break;
            case 5:
              Xt = o.stateNode, Se = !1;
              break t;
            case 3:
            case 4:
              Xt = o.stateNode.containerInfo, Se = !0;
              break t;
          }
          o = o.return;
        }
        if (Xt === null) throw Error(r(160));
        kd(i, s, u), Xt = null, Se = !1, i = u.alternate, i !== null && (i.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        $d(e, t, l), e = e.sibling;
  }
  var Je = null;
  function $d(t, e, l) {
    var a = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var i = a[u];
            i.ref.impl = i.nextImpl;
          }
        me(e, t, l), he(t), n & 4 && (Xl(3, t, t.return), Wn(3, t), Xl(5, t, t.return));
        break;
      case 1:
        me(e, t, l), he(t), n & 512 && (Rt || a === null || ce(a, a.return)), n & 64 && ee && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = Je, me(e, t, l), he(t), n & 512 && (Rt || a === null || ce(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (ee)
                  t.stateNode = wm(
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
                        a = n.getElementsByTagName("title")[0], (!a || a[jn] || a[ae] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), se(a, e, l), a[ae] = t, Pt(a), e = a;
                        break t;
                      case "link":
                        if (u = nh(
                          "link",
                          "href",
                          n
                        ).get(e + (l.href || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (a = u[i], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), se(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = nh(
                          "meta",
                          "content",
                          n
                        ).get(e + (l.content || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (a = u[i], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), se(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, e));
                    }
                    a[ae] = t, Pt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                ee || _f(u, t.type, t.stateNode);
            else
              t.stateNode = ah(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || Rt || e.parentNode.removeChild(e)) : n.count--, l === null ? ee || _f(u, t.type, t.stateNode) : ah(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && ws(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        me(e, t, l), he(t), n & 512 && (Rt || a === null || ce(a, a.return)), a !== null && n & 4 && ws(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = al, al = !1, me(e, t, l), al = u, he(t), n & 512 && (Rt || a === null || ce(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            wa(e, ""), Ct = !0;
          } catch (E) {
            Ut(t, t.return, E);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, ws(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Xs = !0);
        break;
      case 6:
        if (me(e, t, l), he(t), n & 4) {
          if (t.stateNode === null)
            throw Error(r(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, Ct = !0;
          } catch (E) {
            Ut(t, t.return, E);
          }
        }
        break;
      case 3:
        if (Ct = !1, Yi = null, u = Je, Je = cu(e.containerInfo), me(e, t, l), Je = u, he(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            pn(e.containerInfo);
          } catch (E) {
            Ut(t, t.return, E);
          }
        Xs && (Xs = !1, Id(t)), Ct = !1;
        break;
      case 4:
        n = al, al = ee, a = yr(), u = Je, Je = cu(
          t.stateNode.containerInfo
        ), me(e, t, l), he(t), Je = u, Ct && In && (Si = !0), Ct = a, al = n;
        break;
      case 12:
        me(e, t, l), he(t);
        break;
      case 31:
        me(e, t, l), he(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 13:
        me(e, t, l), he(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ni = Te()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var s = ee, o = Rt, p = al;
        ee = s || u, al = p || u, Rt = o || i, me(e, t, l), Rt = o, al = p, ee = s, he(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || i || ee || Rt || (e = i || Rt, l = ee, a = Rt, ee = u || ee, Rt = e, Ql(t, 2), ee = l, Rt = a), !u && al || Vs(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Ei(t, l))));
        break;
      case 19:
        me(e, t, l), he(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 30:
        n & 512 && (Rt || a === null || ce(a, a.return)), n = yr(), u = In, i = (l & 335544064) === l, s = t.memoizedProps, In = i && dl(
          s.default,
          s.update
        ) !== "none", me(e, t, l), he(t), i && a !== null && Ct && (t.flags |= 4), In = u, Ct = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Rt || a === null || ce(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        me(e, t, l), he(t);
    }
  }
  function he(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Hd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (Ds(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (Cs(n)) break;
          n = n.return;
        }
        var i = a;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var s = l.stateNode, o = Us(t);
            gi(
              t,
              o,
              s,
              i
            );
            break;
          case 5:
            var p = l.stateNode;
            l.flags & 32 && (wa(p, ""), l.flags &= -33);
            var E = Us(t);
            gi(
              t,
              E,
              p,
              i
            );
            break;
          case 3:
          case 4:
            var A = l.stateNode.containerInfo, g = Us(t);
            Hs(
              t,
              g,
              A,
              i
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (x) {
        Ut(t, t.return, x);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Id(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Id(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, yn = !0, e.reset(), yn = !1), t = t.sibling;
      }
  }
  function Pa(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Pd(e, t), e = e.sibling;
    else Qd(e);
  }
  function Pd(t, e) {
    var l = t.alternate;
    if (l === null) Ys(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Qs = nl = !1, Ld(), Pa(e, t), !nl && !Si) {
            if (t = el, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                qm(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), Qs = !0;
          }
          el = null;
          break;
        case 5:
          Pa(e, t);
          break;
        case 4:
          a = nl, nl = !1, Pa(e, t), nl && (Si = !0), nl = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Ys(t, !1) : Pa(e, t));
          break;
        case 30:
          a = nl, n = Ld(), nl = !1, Pa(e, t), nl && (t.flags |= 4);
          var u = t.memoizedProps, i = t.stateNode;
          e = ol(u, i), i = ol(l.memoizedProps, i);
          var s = dl(u.default, u.update);
          s === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, be = 0, e = Gs(
            t,
            l,
            e,
            i,
            s,
            u,
            !0
          ), be !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (cn(
            t,
            t.memoizedProps.onUpdate
          ), el = n) : n !== null && (n.push.apply(n, el), el = n), nl = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Pa(e, t);
      }
  }
  function ul(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Zd(t, e.alternate, e), e = e.sibling;
  }
  function Ql(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Xl(4, l, l.return), Ql(
            l,
            a
          );
          break;
        case 1:
          ce(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && wd(
            l,
            l.return,
            n
          ), Ql(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Im(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          ce(l, l.return), l.tag !== 5 && l.tag !== 27 || $n(l), Ql(
            l,
            a
          );
          break;
        case 6:
          $n(l);
          break;
        case 26:
          ce(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Rt || n.parentNode.removeChild(n), Ql(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Ql(
            l,
            a
          );
          break;
        case 30:
          ce(l, l.return), Ql(
            l,
            a
          );
          break;
        case 7:
          ce(l, l.return);
        default:
          Ql(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function ke(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, i = u.flags, s = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          ke(
            n,
            u,
            l
          ), Wn(4, u);
          break;
        case 1:
          if (ke(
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
              var p = n.shared.hiddenCallbacks;
              if (p !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < p.length; n++)
                  xo(p[n], o);
            } catch (E) {
              Ut(a, a.return, E);
            }
          }
          s && i & 64 && Rd(u), tl(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && Yd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Ud(u), ke(
            n,
            u,
            l
          ), s && a === null && i & 4 && Rs(u), tl(u, u.return);
          break;
        case 6:
          Ud(u);
          break;
        case 26:
          o = u.stateNode, u.memoizedState !== null || o === null || ee || _f(
            cu(o.ownerDocument),
            u.type,
            o
          ), ke(
            n,
            u,
            l
          ), s && a === null && i & 4 && Rs(u), tl(u, u.return);
          break;
        case 12:
          ke(
            n,
            u,
            l
          );
          break;
        case 31:
          ke(
            n,
            u,
            l
          ), s && i & 4 && Fd(n, u);
          break;
        case 13:
          ke(
            n,
            u,
            l
          ), s && i & 4 && Wd(n, u);
          break;
        case 22:
          u.memoizedState === null && ke(
            n,
            u,
            l
          ), tl(u, u.return);
          break;
        case 30:
          ke(
            n,
            u,
            l
          ), tl(u, u.return);
          break;
        case 7:
          tl(u, u.return);
        default:
          ke(
            n,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Ks(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Yn(l));
  }
  function Js(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Yn(t));
  }
  function Xe(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        tm(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && Xd(e);
  }
  function tm(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && bi(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Xe(
          t,
          e,
          l,
          a
        ), u & 2048 && Wn(9, e);
        break;
      case 1:
        Xe(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        Xe(
          t,
          e,
          l,
          a
        ), n && Qs && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Yn(u)));
        break;
      case 12:
        if (u & 2048) {
          Xe(
            t,
            e,
            l,
            a
          ), u = e.stateNode;
          try {
            var i = e.memoizedProps, s = i.id, o = i.onPostCommit;
            typeof o == "function" && o(
              s,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (p) {
            Ut(e, e.return, p);
          }
        } else
          Xe(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        Xe(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        Xe(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = e.stateNode, s = e.alternate, e.memoizedState !== null ? (n && s !== null && s.memoizedState === null && bi(s), i._visibility & 2 ? Xe(
          t,
          e,
          l,
          a
        ) : Pn(
          t,
          e
        )) : (n && s !== null && s.memoizedState !== null && bi(e), i._visibility & 2 ? Xe(
          t,
          e,
          l,
          a
        ) : (i._visibility |= 2, tn(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Ks(s, e);
        break;
      case 24:
        Xe(
          t,
          e,
          l,
          a
        ), u & 2048 && Js(e.alternate, e);
        break;
      case 30:
        n && (u = e.alternate, u !== null && (ll(u.child, !0), ll(e.child, !0))), Xe(
          t,
          e,
          l,
          a
        );
        break;
      default:
        Xe(
          t,
          e,
          l,
          a
        );
    }
  }
  function tn(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, i = e, s = l, o = a, p = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          tn(
            u,
            i,
            s,
            o,
            n
          ), Wn(8, i);
          break;
        case 23:
          break;
        case 22:
          var E = i.stateNode;
          i.memoizedState !== null ? E._visibility & 2 ? tn(
            u,
            i,
            s,
            o,
            n
          ) : Pn(
            u,
            i
          ) : (E._visibility |= 2, tn(
            u,
            i,
            s,
            o,
            n
          )), n && p & 2048 && Ks(
            i.alternate,
            i
          );
          break;
        case 24:
          tn(
            u,
            i,
            s,
            o,
            n
          ), n && p & 2048 && Js(i.alternate, i);
          break;
        default:
          tn(
            u,
            i,
            s,
            o,
            n
          );
      }
      e = e.sibling;
    }
  }
  function Pn(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            Pn(l, a), n & 2048 && Ks(
              a.alternate,
              a
            );
            break;
          case 24:
            Pn(l, a), n & 2048 && Js(a.alternate, a);
            break;
          default:
            Pn(l, a);
        }
        e = e.sibling;
      }
  }
  var xa = 8192;
  function Ea(t, e, l) {
    if (t.subtreeFlags & xa)
      for (t = t.child; t !== null; )
        em(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function em(t, e, l) {
    switch (t.tag) {
      case 26:
        Ea(
          t,
          e,
          l
        ), t.flags & xa && (t.memoizedState !== null ? Xg(
          l,
          Je,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && sh(l, t)));
        break;
      case 5:
        Ea(
          t,
          e,
          l
        ), t.flags & xa && (t = t.stateNode, (e & 335544128) === e && sh(l, t));
        break;
      case 3:
      case 4:
        var a = Je;
        Je = cu(t.stateNode.containerInfo), Ea(
          t,
          e,
          l
        ), Je = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = xa, xa = 16777216, Ea(
          t,
          e,
          l
        ), xa = a) : Ea(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & xa) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, Oe === null && (Oe = /* @__PURE__ */ new Map()), Oe.set(a, n);
        }
        Ea(
          t,
          e,
          l
        );
        break;
      default:
        Ea(
          t,
          e,
          l
        );
    }
  }
  function lm(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function tu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          le = a, nm(
            a,
            t
          );
        }
      lm(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        am(t), t = t.sibling;
  }
  function am(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        tu(t), t.flags & 2048 && Xl(9, t, t.return);
        break;
      case 3:
        tu(t);
        break;
      case 12:
        tu(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Ti(t)) : tu(t);
        break;
      default:
        tu(t);
    }
  }
  function Ti(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          le = a, nm(
            a,
            t
          );
        }
      lm(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Xl(8, e, e.return), Ti(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Ti(e));
          break;
        default:
          Ti(e);
      }
      t = t.sibling;
    }
  }
  function nm(t, e) {
    for (; le !== null; ) {
      var l = le;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Xl(8, l, e);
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
      if (a = l.child, a !== null) a.return = l, le = a;
      else
        t: for (l = t; le !== null; ) {
          a = le;
          var n = a.sibling, u = a.return;
          if (Jd(a), a === l) {
            le = null;
            break t;
          }
          if (n !== null) {
            n.return = u, le = n;
            break t;
          }
          le = u;
        }
    }
  }
  var Yv = {
    getCacheForType: function(t) {
      var e = ne(Jt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return ne(Jt).controller.signal;
    }
  }, Bv = typeof WeakMap == "function" ? WeakMap : Map, Dt = 0, Bt = null, Tt = null, zt = 0, wt = 0, _e = null, Vl = !1, en = !1, ks = !1, xl = 0, Zt = 0, Zl = 0, Ta = 0, ji = 0, Ce = 0, ln = 0, eu = null, xe = null, Fs = !1, Ni = 0, um = 0, zi = 1 / 0, Ai = null, Kl = null, Qt = 0, Fe = null, ja = null, il = 0, Ws = 0, $s = null, im = null, an = null, nn = null, un = null, lu = 0, Mi = null;
  function De() {
    return (Dt & 2) !== 0 && zt !== 0 ? zt & -zt : W.T !== null ? sf() : sr();
  }
  function cm() {
    if (Ce === 0)
      if ((zt & 536870912) === 0 || St) {
        var t = Eu;
        Eu <<= 1, (Eu & 3932160) === 0 && (Eu = 262144), Ce = t;
      } else Ce = 536870912;
    return t = ue.current, t !== null && (t.flags |= 32), Ce;
  }
  function cn(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Gm(
        ol(t.memoizedProps, l)
      )), nn === null && (nn = []), nn.push(e.bind(null, a));
    }
  }
  function Ee(t, e, l) {
    (t === Bt && (wt === 2 || wt === 9) || t.cancelPendingCommit !== null) && (sn(t, 0), Jl(
      t,
      zt,
      Ce,
      !1
    )), Tn(t, l), ((Dt & 2) === 0 || t !== Bt) && (t === Bt && ((Dt & 2) === 0 && (Ta |= l), Zt === 4 && Jl(
      t,
      zt,
      Ce,
      !1
    )), cl(t));
  }
  function sm(t, e, l) {
    if ((Dt & 6) !== 0) throw Error(r(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || En(t, e), n = a ? Gv(t, e) : Ps(t, e, !0), u = a;
    do {
      if (n === 0) {
        en && !a && Jl(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !Lv(l)) {
          n = Ps(t, e, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var i = 0;
          else
            i = t.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            e = i;
            t: {
              var s = t;
              n = eu;
              var o = s.current.memoizedState.isDehydrated;
              if (o && (sn(s, i).flags |= 256), i = Ps(
                s,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (ks && !o) {
                  s.errorRecoveryDisabledLanes |= u, Ta |= u, n = 4;
                  break t;
                }
                u = xe, xe = n, u !== null && (xe === null ? xe = u : xe.push.apply(
                  xe,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          sn(t, 0), Jl(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Jl(
                a,
                e,
                Ce,
                !Vl
              );
              break t;
            case 2:
              xe = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((e & 62914560) === e && (n = Ni + 300 - Te(), 10 < n)) {
            if (Jl(
              a,
              e,
              Ce,
              !Vl
            ), ju(a, 0, !0) !== 0) break t;
            il = e, a.timeoutHandle = bf(
              fm.bind(
                null,
                a,
                l,
                xe,
                Ai,
                Fs,
                e,
                Ce,
                Ta,
                ln,
                Vl,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          fm(
            a,
            l,
            xe,
            Ai,
            Fs,
            e,
            Ce,
            Ta,
            ln,
            Vl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    cl(t);
  }
  function fm(t, e, l, a, n, u, i, s, o, p, E, A, g, x) {
    t.timeoutHandle = -1;
    var Q = e.subtreeFlags, $ = (u & 335544064) === u;
    if (A = null, ($ || Q & 8192 || (Q & 16785408) === 16785408) && (A = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: $e
    }, Oe = null, em(
      e,
      u,
      A
    ), $ && (Q = A, $ = t.containerInfo, $ = ($.nodeType === 9 ? $ : $.ownerDocument).__reactViewTransition, $ != null && (Q.count++, Q.waitingForViewTransition = !0, Q = ru.bind(Q), $.finished.then(Q, Q))), Q = (u & 62914560) === u ? Ni - Te() : (u & 4194048) === u ? um - Te() : 0, Q = Qg(
      A,
      Q
    ), Q !== null)) {
      il = u, t.cancelPendingCommit = Q(
        ym.bind(
          null,
          t,
          e,
          u,
          l,
          a,
          n,
          i,
          s,
          o,
          p,
          E,
          A,
          null,
          g,
          x
        )
      ), Jl(t, u, i, !p);
      return;
    }
    ym(
      t,
      e,
      u,
      l,
      a,
      n,
      i,
      s,
      o,
      p,
      E,
      A
    );
  }
  function Lv(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!Ae(u(), n)) return !1;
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
  function Jl(t, e, l, a) {
    e = ar(t, e), e &= ~ji, e &= ~Ta, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - Ne(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && ur(t, l, e);
  }
  function Oi() {
    return (Dt & 6) === 0 ? (au(0), !1) : !0;
  }
  function Is() {
    if (Tt !== null) {
      if (wt === 0)
        var t = Tt.return;
      else
        t = Tt, vl = oa = null, is(t), Ja = null, qn = 0, t = Tt;
      for (; t !== null; )
        Dd(t.alternate, t), t = t.return;
      Tt = null;
    }
  }
  function sn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, fg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), il = 0, Is(), Bt = t, Tt = l = ml(t.current, null), zt = e, wt = 0, _e = null, Vl = !1, en = En(t, e), ks = !1, ln = Ce = ji = Ta = Zl = Zt = 0, xe = eu = null, Fs = !1, xl = ar(t, e), Yu(), l;
  }
  function rm(t, e) {
    yt = null, W.H = si, e === Ka || e === ku ? (e = yo(), wt = 3) : e === Jc ? (e = yo(), wt = 4) : wt = e === xs ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, _e = e, Tt === null && (Zt = 1, fi(
      t,
      Be(e, t.current)
    ));
  }
  function om() {
    var t = ue.current;
    return t === null ? !0 : (zt & 4194048) === zt ? re === null : (zt & 62914560) === zt || (zt & 536870912) !== 0 ? t === re : !1;
  }
  function dm() {
    var t = W.H;
    return W.H = si, t === null ? si : t;
  }
  function mm() {
    var t = W.A;
    return W.A = Yv, t;
  }
  function _i() {
    Zt = 4, Vl || (zt & 4194048) !== zt && ue.current !== null || (en = !0), (Zl & 134217727) === 0 && (Ta & 134217727) === 0 || Bt === null || Jl(
      Bt,
      zt,
      Ce,
      !1
    );
  }
  function Ps(t, e, l) {
    var a = Dt;
    Dt |= 2;
    var n = dm(), u = mm();
    (Bt !== t || zt !== e) && (Ai = null, sn(t, e)), e = !1;
    var i = Zt;
    t: do
      try {
        if (wt !== 0 && Tt !== null) {
          var s = Tt, o = _e;
          switch (wt) {
            case 8:
              Is(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ue.current === null && (e = !0);
              var p = wt;
              if (wt = 0, _e = null, fn(t, s, o, p), l && en) {
                i = 0;
                break t;
              }
              break;
            default:
              p = wt, wt = 0, _e = null, fn(t, s, o, p);
          }
        }
        qv(), i = Zt;
        break;
      } catch (E) {
        rm(t, E);
      }
    while (!0);
    return e && t.shellSuspendCounter++, vl = oa = null, Dt = a, W.H = n, W.A = u, Tt === null && (Bt = null, zt = 0, Yu()), i;
  }
  function qv() {
    for (; Tt !== null; ) hm(Tt);
  }
  function Gv(t, e) {
    var l = Dt;
    Dt |= 2;
    var a = dm(), n = mm();
    Bt !== t || zt !== e ? (Ai = null, zi = Te() + 500, sn(t, e)) : en = En(
      t,
      e
    );
    t: do
      try {
        if (wt !== 0 && Tt !== null) {
          e = Tt;
          var u = _e;
          e: switch (wt) {
            case 1:
              wt = 0, _e = null, fn(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (vo(u)) {
                wt = 0, _e = null, vm(e);
                break;
              }
              e = function() {
                wt !== 2 && wt !== 9 || Bt !== t || (wt = 7), cl(t);
              }, u.then(e, e);
              break t;
            case 3:
              wt = 7;
              break t;
            case 4:
              wt = 5;
              break t;
            case 7:
              vo(u) ? (wt = 0, _e = null, vm(e)) : (wt = 0, _e = null, fn(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (Tt.tag) {
                case 26:
                  i = Tt.memoizedState;
                case 5:
                case 27:
                  var s = Tt;
                  if (i ? ih(i) : s.stateNode.complete) {
                    wt = 0, _e = null;
                    var o = s.sibling;
                    if (o !== null) Tt = o;
                    else {
                      var p = s.return;
                      p !== null ? (Tt = p, Ci(p)) : Tt = null;
                    }
                    break e;
                  }
              }
              wt = 0, _e = null, fn(t, e, u, 5);
              break;
            case 6:
              wt = 0, _e = null, fn(t, e, u, 6);
              break;
            case 8:
              Is(), Zt = 6;
              break t;
            default:
              throw Error(r(462));
          }
        }
        Xv();
        break;
      } catch (E) {
        rm(t, E);
      }
    while (!0);
    return vl = oa = null, W.H = a, W.A = n, Dt = l, Tt !== null ? 0 : (Bt = null, zt = 0, Yu(), Zt);
  }
  function Xv() {
    for (; Tt !== null && !u0(); )
      hm(Tt);
  }
  function hm(t) {
    var e = _d(t.alternate, t, xl);
    t.memoizedProps = t.pendingProps, e === null ? Ci(t) : Tt = e;
  }
  function vm(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Td(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          zt
        );
        break;
      case 11:
        e = Td(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          zt
        );
        break;
      case 5:
        is(e);
        var a = e;
        a === te && (St ? (Qu(a), a.tag === 5 && a.stateNode != null && (Lt = a.stateNode)) : (Qu(a), St = !0));
      default:
        Dd(l, e), e = Tt = ao(e, xl), e = _d(l, e, xl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Ci(t) : Tt = e;
  }
  function fn(t, e, l, a) {
    vl = oa = null, is(e), Ja = null, qn = 0;
    var n = e.return;
    try {
      if (Ov(
        t,
        n,
        e,
        l,
        zt
      )) {
        Zt = 1, fi(
          t,
          Be(l, t.current)
        ), Tt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw Tt = n, u;
      Zt = 1, fi(
        t,
        Be(l, t.current)
      ), Tt = null;
      return;
    }
    e.flags & 32768 ? (St || a === 1 ? t = !0 : en || (zt & 536870912) !== 0 ? t = !1 : (Vl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ue.current, a !== null && a.tag === 13 && (a.flags |= 16384))), gm(e, t)) : Ci(e);
  }
  function Ci(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        gm(
          e,
          Vl
        );
        return;
      }
      t = e.return;
      var l = Rv(
        e.alternate,
        e,
        xl
      );
      if (l !== null) {
        Tt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        Tt = e;
        return;
      }
      Tt = e = t;
    } while (e !== null);
    Zt === 0 && (Zt = 5);
  }
  function gm(t, e) {
    do {
      var l = wv(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, Tt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        Tt = t;
        return;
      }
      Tt = t = l;
    } while (t !== null);
    Zt = 6, Tt = null;
  }
  function ym(t, e, l, a, n, u, i, s, o, p, E, A) {
    t.cancelPendingCommit = null;
    do
      Di();
    while (Qt !== 0);
    if ((Dt & 6) !== 0) throw Error(r(327));
    if (e !== null) {
      if (e === t.current) throw Error(r(177));
      t === Bt && (Tt = Bt = null, zt = 0), ja = e, Fe = t, il = l, $s = n, im = a, Qv(
        t,
        e,
        l,
        i,
        s,
        o,
        A
      );
    }
  }
  function Qv(t, e, l, a, n, u, i) {
    var s = e.lanes | e.childLanes;
    if (Ws = s, s |= wc, v0(
      t,
      l,
      s,
      a,
      n,
      u
    ), nn = null, (l & 335544064) === l ? (un = yv(t), a = 10262) : (un = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Fv(Su, function() {
      return af(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), yi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = W.T, W.T = null, n = rt.p, rt.p = 2, u = Dt, Dt |= 4;
      try {
        Uv(t, e, l);
      } finally {
        Dt = u, rt.p = n, W.T = a;
      }
    }
    Qt = 1, yi ? an = vg(
      i,
      t.containerInfo,
      un,
      tf,
      ef,
      Zv,
      lf,
      af,
      Vv
    ) : (tf(), ef(), lf());
  }
  function Vv(t) {
    if (Qt !== 0) {
      var e = Fe.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Zv() {
    Qt === 3 && (Qt = 0, Pd(ja, Fe), Qt = 4);
  }
  function tf() {
    if (Qt === 1) {
      Qt = 0;
      var t = Fe, e = ja, l = il, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = W.T, W.T = null;
        var n = rt.p;
        rt.p = 2;
        var u = Dt;
        Dt |= 4;
        try {
          In = Si = !1, $d(e, t, l), l = gf;
          var i = Jr(t.containerInfo), s = l.focusedElem, o = l.selectionRange;
          if (i !== s && s && s.ownerDocument && Kr(
            s.ownerDocument.documentElement,
            s
          )) {
            if (o !== null && Oc(s)) {
              var p = o.start, E = o.end;
              if (E === void 0 && (E = p), "selectionStart" in s)
                s.selectionStart = p, s.selectionEnd = Math.min(
                  E,
                  s.value.length
                );
              else {
                var A = s.ownerDocument || document, g = A && A.defaultView || window;
                if (g.getSelection) {
                  var x = g.getSelection(), Q = s.textContent.length, $ = Math.min(o.start, Q), pt = o.end === void 0 ? $ : Math.min(o.end, Q);
                  !x.extend && $ > pt && (i = pt, pt = $, $ = i);
                  var y = Zr(
                    s,
                    $
                  ), h = Zr(
                    s,
                    pt
                  );
                  if (y && h && (x.rangeCount !== 1 || x.anchorNode !== y.node || x.anchorOffset !== y.offset || x.focusNode !== h.node || x.focusOffset !== h.offset)) {
                    var S = A.createRange();
                    S.setStart(y.node, y.offset), x.removeAllRanges(), $ > pt ? (x.addRange(S), x.extend(h.node, h.offset)) : (S.setEnd(h.node, h.offset), x.addRange(S));
                  }
                }
              }
            }
            for (A = [], x = s; x = x.parentNode; )
              x.nodeType === 1 && A.push({
                element: x,
                left: x.scrollLeft,
                top: x.scrollTop
              });
            for (typeof s.focus == "function" && s.focus(), s = 0; s < A.length; s++) {
              var z = A[s];
              z.element.scrollLeft = z.left, z.element.scrollTop = z.top;
            }
          }
          yn = !!vf, gf = vf = null;
        } finally {
          Dt = u, rt.p = n, W.T = a;
        }
      }
      t.current = e, Qt = 2;
    }
  }
  function ef() {
    if (Qt === 2) {
      Qt = 0;
      var t = Fe, e = ja, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = W.T, W.T = null;
        var a = rt.p;
        rt.p = 2;
        var n = Dt;
        Dt |= 4;
        try {
          Zd(t, e.alternate, e);
        } finally {
          Dt = n, rt.p = a, W.T = l;
        }
      }
      Qt = 3;
    }
  }
  function lf() {
    if (Qt === 4 || Qt === 3) {
      Qt = 0;
      var t = an;
      an = null, i0();
      var e = Fe, l = ja, a = il, n = im, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Qt = 5 : (Qt = 0, ja = Fe = null, pm(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Kl = null), oc(a), l = l.stateNode, je && typeof je.onCommitFiberRoot == "function")
        try {
          je.onCommitFiberRoot(
            xn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = W.T, u = rt.p, rt.p = 2, W.T = null;
        try {
          for (var i = e.onRecoverableError, s = 0; s < n.length; s++) {
            var o = n[s];
            i(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          W.T = l, rt.p = u;
        }
      }
      if (n = nn, i = un, un = null, n !== null && (nn = null, i === null && (i = []), t !== null))
        for (o = 0; o < n.length; o++)
          l = (0, n[o])(
            i
          ), l !== void 0 && t.finished.finally(l);
      (il & 3) !== 0 && Di(), cl(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === Mi ? lu++ : (lu = 0, Mi = e) : (lu = 0, Mi = null), au(0);
    }
  }
  function pm(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Yn(e)));
  }
  function Di() {
    return an !== null && (an.skipTransition(), an = null), tf(), ef(), lf(), af();
  }
  function af() {
    if (Qt !== 5) return !1;
    var t = Fe, e = Ws;
    Ws = 0;
    var l = oc(il), a = W.T, n = rt.p;
    try {
      rt.p = 32 > l ? 32 : l, W.T = null, l = $s, $s = null;
      var u = Fe, i = il;
      if (Qt = 0, ja = Fe = null, il = 0, (Dt & 6) !== 0) throw Error(r(331));
      var s = Dt;
      if (Dt |= 4, am(u.current), tm(
        u,
        u.current,
        i,
        l
      ), Dt = s, au(0, !1), je && typeof je.onPostCommitFiberRoot == "function")
        try {
          je.onPostCommitFiberRoot(xn, u);
        } catch {
        }
      return !0;
    } finally {
      rt.p = n, W.T = a, pm(t, e);
    }
  }
  function bm(t, e, l) {
    e = Be(l, e), e = Ss(t.stateNode, e, 2), t = Bl(t, e, 2), t !== null && (Tn(t, 2), cl(t));
  }
  function Ut(t, e, l) {
    if (t.tag === 3)
      bm(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          bm(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Kl === null || !Kl.has(a))) {
            t = Be(l, t), l = vd(2), a = Bl(e, l, 2), a !== null && (gd(
              l,
              a,
              e,
              t
            ), Tn(a, 2), cl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function nf(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Bv();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (ks = !0, n.add(l), t = Kv.bind(null, t, e, l), e.then(t, t));
  }
  function Kv(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Bt === t && (zt & l) === l && ((Zt === 4 || Zt === 3 && (zt & 62914560) === zt && 300 > Te() - Ni) && (Dt & 2) === 0 ? sn(t, 0) : ji |= l, ln === zt && (ln = 0)), cl(t);
  }
  function Sm(t, e) {
    e === 0 && (e = nr()), t = sa(t, e), t !== null && (Tn(t, e), cl(t));
  }
  function Jv(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), Sm(t, l);
  }
  function kv(t, e) {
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
        throw Error(r(314));
    }
    a !== null && a.delete(e), Sm(t, l);
  }
  function Fv(t, e) {
    return cc(t, e);
  }
  var rn = null, on = null, uf = !1, Ri = !1, cf = !1, kl = 0;
  function cl(t) {
    t !== on && t.next === null && (on === null ? rn = on = t : on = on.next = t), Ri = !0, uf || (uf = !0, $v());
  }
  function au(t, e) {
    if (!cf && Ri) {
      cf = !0;
      do
        for (var l = !1, a = rn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, s = a.pingedLanes;
              u = (1 << 31 - Ne(42 | t) + 1) - 1, u &= n & ~(i & ~s), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, jm(a, u));
          } else
            u = zt, u = ju(
              a,
              a === Bt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || En(a, u) || (l = !0, jm(a, u));
          a = a.next;
        }
      while (l);
      cf = !1;
    }
  }
  function Wv() {
    xm();
  }
  function xm() {
    Ri = uf = !1;
    var t = 0;
    kl !== 0 && sg() && (t = kl);
    for (var e = Te(), l = null, a = rn; a !== null; ) {
      var n = a.next, u = Em(a, e);
      u === 0 ? (a.next = null, l === null ? rn = n : l.next = n, n === null && (on = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Ri = !0)), a = n;
    }
    Qt !== 0 && Qt !== 5 || au(t), kl !== 0 && (kl = 0);
  }
  function Em(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - Ne(u), s = 1 << i, o = n[i];
      o === -1 ? ((s & l) === 0 || (s & a) !== 0) && (n[i] = h0(s, e)) : o <= e && (t.expiredLanes |= s), u &= ~s;
    }
    if (e = Bt, l = zt, l = ju(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (wt === 2 || wt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && sc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || En(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && sc(a), oc(l)) {
        case 2:
        case 8:
          l = er;
          break;
        case 32:
          l = Su;
          break;
        case 268435456:
          l = lr;
          break;
        default:
          l = Su;
      }
      return a = Tm.bind(null, t), l = cc(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && sc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Tm(t, e) {
    if (Qt !== 0 && Qt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Di() && t.callbackNode !== l)
      return null;
    var a = zt;
    return a = ju(
      t,
      t === Bt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (sm(t, a, e), Em(t, Te()), t.callbackNode != null && t.callbackNode === l ? Tm.bind(null, t) : null);
  }
  function jm(t, e) {
    if (Di()) return null;
    sm(t, e, !0);
  }
  function $v() {
    rg(function() {
      (Dt & 6) !== 0 ? cc(
        tr,
        Wv
      ) : xm();
    });
  }
  function sf() {
    if (kl === 0) {
      var t = ha;
      t === 0 && (t = xu, xu <<= 1, (xu & 261888) === 0 && (xu = 256)), kl = t;
    }
    return kl;
  }
  function Nm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ou(t);
  }
  function Iv(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = Nm(
        (n[ye] || null).action
      ), i = a.submitter;
      i && (e = (e = i[ye] || null) ? Nm(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
      var s = new Ru(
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
                if (kl !== 0) {
                  var o = new FormData(n, i);
                  vs(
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
                typeof u == "function" && (s.preventDefault(), o = new FormData(n, i), vs(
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
  for (var ff = 0; ff < Rc.length; ff++) {
    var rf = Rc[ff], Pv = rf.toLowerCase(), tg = rf[0].toUpperCase() + rf.slice(1);
    Ze(
      Pv,
      "on" + tg
    );
  }
  Ze(Wr, "onAnimationEnd"), Ze($r, "onAnimationIteration"), Ze(Ir, "onAnimationStart"), Ze("dblclick", "onDoubleClick"), Ze("focusin", "onFocus"), Ze("focusout", "onBlur"), Ze(fv, "onTransitionRun"), Ze(rv, "onTransitionStart"), Ze(ov, "onTransitionCancel"), Ze(Pr, "onTransitionEnd"), Da("onMouseEnter", ["mouseout", "mouseover"]), Da("onMouseLeave", ["mouseout", "mouseover"]), Da("onPointerEnter", ["pointerout", "pointerover"]), Da("onPointerLeave", ["pointerout", "pointerover"]), ua(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ua(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ua("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ua(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ua(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ua(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var nu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), eg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nu)
  );
  function zm(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var i = a.length - 1; 0 <= i; i--) {
            var s = a[i], o = s.instance, p = s.currentTarget;
            if (s = s.listener, o !== u && n.isPropagationStopped())
              break t;
            u = s, n.currentTarget = p;
            try {
              u(n);
            } catch (E) {
              Hu(E);
            }
            n.currentTarget = null, u = o;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (s = a[i], o = s.instance, p = s.currentTarget, s = s.listener, o !== u && n.isPropagationStopped())
              break t;
            u = s, n.currentTarget = p;
            try {
              u(n);
            } catch (E) {
              Hu(E);
            }
            n.currentTarget = null, u = o;
          }
      }
    }
  }
  function jt(t, e) {
    var l = e[rr];
    l === void 0 && (l = e[rr] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (Am(e, t, 2, !1), l.add(a));
  }
  function of(t, e, l) {
    var a = 0;
    e && (a |= 4), Am(
      l,
      t,
      a,
      e
    );
  }
  var wi = "_reactListening" + Math.random().toString(36).slice(2);
  function df(t) {
    if (!t[wi]) {
      t[wi] = !0, mr.forEach(function(l) {
        l !== "selectionchange" && (eg.has(l) || of(l, !1, t), of(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[wi] || (e[wi] = !0, of("selectionchange", !1, e));
    }
  }
  function Am(t, e, l, a) {
    switch (gh(e)) {
      case 2:
        var n = Jg;
        break;
      case 8:
        n = kg;
        break;
      default:
        n = Df;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !bc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function mf(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var s = a.stateNode.containerInfo;
          if (s === n) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var o = i.tag;
              if ((o === 3 || o === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; s !== null; ) {
            if (i = na(s), i === null) return;
            if (o = i.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = u = i;
              continue t;
            }
            s = s.parentNode;
          }
        }
        a = a.return;
      }
    zr(function() {
      var p = u, E = yc(l), A = [];
      t: {
        var g = to.get(t);
        if (g !== void 0) {
          var x = Ru, Q = t;
          switch (t) {
            case "keypress":
              if (Cu(l) === 0) break t;
            case "keydown":
            case "keyup":
              x = L0;
              break;
            case "focusin":
              Q = "focus", x = Tc;
              break;
            case "focusout":
              Q = "blur", x = Tc;
              break;
            case "beforeblur":
            case "afterblur":
              x = Tc;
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
              x = Or;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              x = A0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              x = V0;
              break;
            case Wr:
            case $r:
            case Ir:
              x = _0;
              break;
            case Pr:
              x = K0;
              break;
            case "scroll":
            case "scrollend":
              x = N0;
              break;
            case "wheel":
              x = k0;
              break;
            case "copy":
            case "cut":
            case "paste":
              x = D0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              x = Cr;
              break;
            case "submit":
              x = X0;
              break;
            case "toggle":
            case "beforetoggle":
              x = W0;
          }
          var $ = (e & 4) !== 0, pt = !$ && (t === "scroll" || t === "scrollend"), y = $ ? g !== null ? g + "Capture" : null : g;
          $ = [];
          for (var h = p, S; h !== null; ) {
            var z = h;
            if (S = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || S === null || y === null || (z = zn(h, y), z != null && $.push(
              uu(h, z, S)
            )), pt) break;
            h = h.return;
          }
          0 < $.length && (g = new x(
            g,
            Q,
            null,
            l,
            E
          ), A.push({ event: g, listeners: $ }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (x = t === "mouseover" || t === "pointerover", g = t === "mouseout" || t === "pointerout", x && l !== gc && (Q = l.relatedTarget || l.fromElement) && (na(Q) || Q[Oa]))
            break t;
          (g || x) && (Q = E.window === E ? E : (x = E.ownerDocument) ? x.defaultView || x.parentWindow : window, g ? (x = l.relatedTarget || l.toElement, g = p, x = x ? na(x) : null, x !== null && (pt = M(x), $ = x.tag, x !== pt || $ !== 5 && $ !== 27 && $ !== 6) && (x = null)) : (g = null, x = p), g !== x && ($ = Or, z = "onMouseLeave", y = "onMouseEnter", h = "mouse", (t === "pointerout" || t === "pointerover") && ($ = Cr, z = "onPointerLeave", y = "onPointerEnter", h = "pointer"), pt = g == null ? Q : Nn(g), S = x == null ? Q : Nn(x), Q = new $(
            z,
            h + "leave",
            g,
            l,
            E
          ), Q.target = pt, Q.relatedTarget = S, z = null, na(E) === p && ($ = new $(
            y,
            h + "enter",
            x,
            l,
            E
          ), $.target = S, $.relatedTarget = pt, z = $), pt = z, $ = g && x ? Mt(
            g,
            x,
            lg
          ) : null, g !== null && Mm(
            A,
            Q,
            g,
            $,
            !1
          ), x !== null && pt !== null && Mm(
            A,
            pt,
            x,
            $,
            !0
          )));
        }
        t: {
          if (g = p ? Nn(p) : window, x = g.nodeName && g.nodeName.toLowerCase(), x === "select" || x === "input" && g.type === "file")
            var F = Lr;
          else if (Yr(g))
            if (qr)
              F = iv;
            else {
              F = nv;
              var At = av;
            }
          else
            x = g.nodeName, !x || x.toLowerCase() !== "input" || g.type !== "checkbox" && g.type !== "radio" ? p && vc(p.elementType) && (F = Lr) : F = uv;
          if (F && (F = F(t, p))) {
            Br(
              A,
              F,
              l,
              E
            );
            break t;
          }
          At && At(t, g, p);
        }
        switch (At = p ? Nn(p) : window, t) {
          case "focusin":
            (Yr(At) || At.contentEditable === "true") && (Ba = At, _c = p, wn = null);
            break;
          case "focusout":
            wn = _c = Ba = null;
            break;
          case "mousedown":
            Cc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Cc = !1, kr(A, l, E);
            break;
          case "selectionchange":
            if (sv) break;
          case "keydown":
          case "keyup":
            kr(A, l, E);
        }
        var st;
        if (Nc)
          t: {
            switch (t) {
              case "compositionstart":
                var dt = "onCompositionStart";
                break t;
              case "compositionend":
                dt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                dt = "onCompositionUpdate";
                break t;
            }
            dt = void 0;
          }
        else
          Ya ? Ur(t, l) && (dt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (dt = "onCompositionStart");
        dt && (Dr && l.locale !== "ko" && (Ya || dt !== "onCompositionStart" ? dt === "onCompositionEnd" && Ya && (st = Ar()) : (Ol = E, Sc = "value" in Ol ? Ol.value : Ol.textContent, Ya = !0)), At = Ui(p, dt), 0 < At.length && (dt = new _r(
          dt,
          t,
          null,
          l,
          E
        ), A.push({ event: dt, listeners: At }), st ? dt.data = st : (st = Hr(l), st !== null && (dt.data = st)))), (st = I0 ? P0(t, l) : tv(t, l)) && (dt = Ui(p, "onBeforeInput"), 0 < dt.length && (At = new _r(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          E
        ), A.push({
          event: At,
          listeners: dt
        }), At.data = st)), Iv(
          A,
          t,
          p,
          l,
          E
        );
      }
      zm(A, e);
    });
  }
  function uu(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Ui(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = zn(t, l), n != null && a.unshift(
        uu(t, n, u)
      ), n = zn(t, e), n != null && a.push(
        uu(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function lg(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Mm(t, e, l, a, n) {
    for (var u = e._reactName, i = []; l !== null && l !== a; ) {
      var s = l, o = s.alternate, p = s.stateNode;
      if (s = s.tag, o !== null && o === a) break;
      s !== 5 && s !== 26 && s !== 27 || p === null || (o = p, n ? (p = zn(l, u), p != null && i.unshift(
        uu(l, p, o)
      )) : n || (p = zn(l, u), p != null && i.push(
        uu(l, p, o)
      ))), l = l.return;
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var ag = /\r\n?/g, ng = /\u0000|\uFFFD/g;
  function Om(t) {
    return (typeof t == "string" ? t : "" + t).replace(ag, `
`).replace(ng, "");
  }
  function _m(t, e) {
    return e = Om(e), Om(t) === e;
  }
  function Ht(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || wa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && wa(t, "" + a);
        else return;
        break;
      case "className":
        Mu(t, "class", a);
        break;
      case "tabIndex":
        Mu(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Mu(t, l, a);
        break;
      case "style":
        jr(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          Mu(t, "data", a);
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
        a = Ou(a), t.setAttribute(l, a);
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
        a = Ou(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = $e);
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
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(r(60));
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
        l = Ou(a), t.setAttributeNS(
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
        jt("beforetoggle", t), jt("toggle", t), Au(t, "popover", a);
        break;
      case "xlinkActuate":
        fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        fl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        fl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        fl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Au(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = T0.get(l) || l, Au(t, l, a);
        else return;
    }
    Ct = !0;
  }
  function hf(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        jr(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(r(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") wa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          wa(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && jt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && jt("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = $e);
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
        if (!hr.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), e = t[ye] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, a, n);
              break t;
            }
            Ct = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : Au(t, l, a);
          }
        return;
    }
    Ct = !0;
  }
  function se(t, e, l) {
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
            var i = l[u];
            if (i != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, e));
                default:
                  Ht(t, e, u, i, l, null);
              }
          }
        n && Ht(t, e, "srcSet", l.srcSet, l, null), a && Ht(t, e, "src", l.src, l, null);
        return;
      case "input":
        jt("invalid", t);
        var s = u = i = n = null, o = null, p = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var E = l[a];
            if (E != null)
              switch (a) {
                case "name":
                  n = E;
                  break;
                case "type":
                  i = E;
                  break;
                case "checked":
                  o = E;
                  break;
                case "defaultChecked":
                  p = E;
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
                    throw Error(r(137, e));
                  break;
                default:
                  Ht(t, e, a, E, l, null);
              }
          }
        Sr(
          t,
          u,
          s,
          o,
          p,
          i,
          n,
          !1
        );
        return;
      case "select":
        jt("invalid", t), a = i = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (s = l[n], s != null))
            switch (n) {
              case "value":
                u = s;
                break;
              case "defaultValue":
                i = s;
                break;
              case "multiple":
                a = s;
              default:
                Ht(t, e, n, s, l, null);
            }
        e = u, l = i, t.multiple = !!a, e != null ? Ra(t, !!a, e, !1) : l != null && Ra(t, !!a, l, !0);
        return;
      case "textarea":
        jt("invalid", t), u = n = a = null;
        for (i in l)
          if (l.hasOwnProperty(i) && (s = l[i], s != null))
            switch (i) {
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
                if (s != null) throw Error(r(91));
                break;
              default:
                Ht(t, e, i, s, l, null);
            }
        Er(t, a, n, u);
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
        for (a = 0; a < nu.length; a++)
          jt(nu[a], t);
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
        for (p in l)
          if (l.hasOwnProperty(p) && (a = l[p], a != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, e));
              default:
                Ht(t, e, p, a, l, null);
            }
        return;
      default:
        if (vc(e)) {
          for (E in l)
            l.hasOwnProperty(E) && (a = l[E], a !== void 0 && hf(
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
  var ug = {};
  function ig(t, e, l, a) {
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
        var n = null, u = null, i = null, s = null, o = null, p = null, E = null;
        for (x in l) {
          var A = l[x];
          if (l.hasOwnProperty(x) && A != null)
            switch (x) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = A;
              default:
                a.hasOwnProperty(x) || Ht(t, e, x, null, a, A);
            }
        }
        for (var g in a) {
          var x = a[g];
          if (A = l[g], a.hasOwnProperty(g) && (x != null || A != null))
            switch (g) {
              case "type":
                x !== A && (Ct = !0), u = x;
                break;
              case "name":
                x !== A && (Ct = !0), n = x;
                break;
              case "checked":
                x !== A && (Ct = !0), p = x;
                break;
              case "defaultChecked":
                x !== A && (Ct = !0), E = x;
                break;
              case "value":
                x !== A && (Ct = !0), i = x;
                break;
              case "defaultValue":
                x !== A && (Ct = !0), s = x;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null)
                  throw Error(r(137, e));
                break;
              default:
                x !== A && Ht(
                  t,
                  e,
                  g,
                  x,
                  a,
                  A
                );
            }
        }
        mc(
          t,
          i,
          s,
          o,
          p,
          E,
          u,
          n
        );
        return;
      case "select":
        x = i = s = g = null;
        for (u in l)
          if (o = l[u], l.hasOwnProperty(u) && o != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                x = o;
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
                u !== o && (Ct = !0), g = u;
                break;
              case "defaultValue":
                u !== o && (Ct = !0), s = u;
                break;
              case "multiple":
                u !== o && (Ct = !0), i = u;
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
        e = s, l = i, a = x, g != null ? Ra(t, !!l, g, !1) : !!a != !!l && (e != null ? Ra(t, !!l, e, !0) : Ra(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        x = g = null;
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
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                n !== u && (Ct = !0), g = n;
                break;
              case "defaultValue":
                n !== u && (Ct = !0), x = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(r(91));
                break;
              default:
                n !== u && Ht(t, e, i, n, a, u);
            }
        xr(t, g, x);
        return;
      case "option":
        for (var Q in l)
          g = l[Q], l.hasOwnProperty(Q) && g != null && !a.hasOwnProperty(Q) && (Q === "selected" ? t.selected = !1 : Ht(
            t,
            e,
            Q,
            null,
            a,
            g
          ));
        for (o in a)
          g = a[o], x = l[o], a.hasOwnProperty(o) && g !== x && (g != null || x != null) && (o === "selected" ? (g !== x && (Ct = !0), t.selected = g && typeof g != "function" && typeof g != "symbol") : Ht(
            t,
            e,
            o,
            g,
            a,
            x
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
        for (var $ in l)
          g = l[$], l.hasOwnProperty($) && g != null && !a.hasOwnProperty($) && Ht(t, e, $, null, a, g);
        for (p in a)
          if (g = a[p], x = l[p], a.hasOwnProperty(p) && g !== x && (g != null || x != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(r(137, e));
                break;
              default:
                Ht(
                  t,
                  e,
                  p,
                  g,
                  a,
                  x
                );
            }
        return;
      default:
        if (vc(e)) {
          for (var pt in l)
            g = l[pt], l.hasOwnProperty(pt) && g !== void 0 && !a.hasOwnProperty(pt) && hf(
              t,
              e,
              pt,
              void 0,
              a,
              g
            );
          for (E in a)
            g = a[E], x = l[E], !a.hasOwnProperty(E) || g === x || g === void 0 && x === void 0 || hf(
              t,
              e,
              E,
              g,
              a,
              x
            );
          return;
        }
    }
    for (var y in l)
      g = l[y], l.hasOwnProperty(y) && g != null && !a.hasOwnProperty(y) && Ht(t, e, y, null, a, g);
    for (A in a)
      g = a[A], x = l[A], !a.hasOwnProperty(A) || g === x || g == null && x == null || Ht(t, e, A, g, a, x);
  }
  function Cm(t) {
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
  function cg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, s = n.duration;
        if (u && s && Cm(i)) {
          for (i = 0, s = n.responseEnd, a += 1; a < l.length; a++) {
            var o = l[a], p = o.startTime;
            if (p > s) break;
            var E = o.transferSize, A = o.initiatorType;
            E && Cm(A) && (o = o.responseEnd, i += E * (o < s ? 1 : (s - p) / (o - p)));
          }
          if (--a, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var vf = null, gf = null;
  function iu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Dm(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Rm(t, e) {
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
  function wm(t, e, l, a) {
    return l = iu(
      l
    ).createElement(t), l[ae] = a, l[ye] = e, se(l, t, e), Pt(l), l;
  }
  function yf(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var pf = null;
  function sg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === pf ? !1 : (pf = t, !0) : (pf = null, !1);
  }
  var bf = typeof setTimeout == "function" ? setTimeout : void 0, fg = typeof clearTimeout == "function" ? clearTimeout : void 0, Um = typeof Promise == "function" ? Promise : void 0, Hm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : bf, rg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Um < "u" ? function(t) {
    return Um.resolve(null).then(t).catch(og);
  } : bf;
  function og(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Fl(t) {
    return t === "head";
  }
  function Ym(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), pn(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Af(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Af(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, s = u.nodeName;
            u[jn] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && Af(t.ownerDocument.body);
      l = n;
    } while (l);
    pn(e);
  }
  function Bm(t, e) {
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
  function Lm(t, e, l) {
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
  function qm(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function dg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Sf(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return dg(e, l, t);
  }
  function mg(t) {
    return t.documentElement.clientHeight;
  }
  function hg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function vg(t, e, l, a, n, u, i, s, o) {
    var p = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var E = p.startViewTransition({
        update: function() {
          var g = p.defaultView, x = g.navigation && g.navigation.transition, Q = p.fonts.status;
          a();
          var $ = [];
          if (Q === "loaded" && (mg(p), p.fonts.status === "loading" && $.push(p.fonts.ready)), Q = $.length, t !== null)
            for (var pt = t.suspenseyImages, y = 0, h = 0; h < pt.length; h++) {
              var S = pt[h];
              if (!S.complete) {
                var z = S.getBoundingClientRect();
                if (0 < z.bottom && 0 < z.right && z.top < g.innerHeight && z.left < g.innerWidth) {
                  if (y += ch(S), y > Bi) {
                    $.length = Q;
                    break;
                  }
                  S = new Promise(
                    hg.bind(S)
                  ), $.push(S);
                }
              }
            }
          if (0 < $.length)
            return g = Promise.race([
              Promise.all($),
              new Promise(function(F) {
                return setTimeout(F, 500);
              })
            ]).then(n, n), (x ? Promise.allSettled([x.finished, g]) : g).then(u, u);
          if (n(), x)
            return x.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      p.__reactViewTransition = E;
      var A = [];
      return E.ready.then(
        function() {
          for (var g = p.documentElement.getAnimations({
            subtree: !0
          }), x = 0; x < g.length; x++) {
            var Q = g[x], $ = Q.effect, pt = $.pseudoElement;
            if (pt != null && pt.startsWith("::view-transition")) {
              A.push(Q), Q = $.getKeyframes();
              for (var y = pt = void 0, h = !0, S = 0; S < Q.length; S++) {
                var z = Q[S], F = z.width;
                if (pt === void 0) pt = F;
                else if (pt !== F) {
                  h = !1;
                  break;
                }
                if (F = z.height, y === void 0) y = F;
                else if (y !== F) {
                  h = !1;
                  break;
                }
                delete z.width, delete z.height, z.transform === "none" && delete z.transform;
              }
              h && pt !== void 0 && y !== void 0 && ($.setKeyframes(Q), h = getComputedStyle(
                $.target,
                $.pseudoElement
              ), h.width !== pt || h.height !== y) && (h = Q[0], h.width = pt, h.height = y, h = Q[Q.length - 1], h.width = pt, h.height = y, $.setKeyframes(Q));
            }
          }
          i();
        },
        function(g) {
          p.__reactViewTransition === E && (p.__reactViewTransition = null);
          try {
            typeof g == "object" && g !== null && g.name === "InvalidStateError" && (g.message === "View transition was skipped because document visibility state is hidden." || g.message === "Skipping view transition because document visibility state has become hidden." || g.message === "Skipping view transition because viewport size changed." || g.message === "Transition was aborted because of invalid state") && (g = null), g !== null && o(g);
          } finally {
            a(), n(), i();
          }
        }
      ), E.finished.finally(function() {
        for (var g = 0; g < A.length; g++)
          A[g].cancel();
        p.__reactViewTransition === E && (p.__reactViewTransition = null), s();
      }), E;
    } catch {
      return a(), n(), i(), null;
    }
  }
  function Na(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Na.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : P({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Na.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, Na.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Gm(t) {
    return {
      name: t,
      group: new Na("group", t),
      imagePair: new Na("image-pair", t),
      old: new Na("old", t),
      new: new Na("new", t)
    };
  }
  function Re(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Re.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Qm(u, t, e, l) === -1) {
        var i = this, s = e;
        l != null && typeof l != "boolean" && l.once === !0 && (s = function(o) {
          i.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, o) : e.handleEvent(o);
        }), a !== null && (n = i.removeEventListener.bind(
          i,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = dn(l), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: s,
          cleanup: n
        }), m(
          this._fragmentFiber.child,
          !1,
          gg,
          t,
          s,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function gg(t, e, l, a) {
    return ct(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Re.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = Qm(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var u = n.cleanup;
      n = dn(n.optionsOrUseCapture), m(
        this._fragmentFiber.child,
        !1,
        yg,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function yg(t, e, l, a) {
    return ct(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function dn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Xm(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Qm(t, e, l, a) {
    if (t.length === 0) return -1;
    a = Xm(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === l && Xm(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Re.prototype.dispatchEvent = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = ct(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            dn(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            dn(u.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Re.prototype.focus = function(t) {
    m(
      this._fragmentFiber.child,
      !0,
      Vm,
      t,
      void 0,
      void 0
    );
  };
  function Vm(t, e) {
    return t.tag === 6 ? !1 : (t = ct(t), Og(t, e));
  }
  Re.prototype.focusLast = function(t) {
    var e = [];
    m(
      this._fragmentFiber.child,
      !0,
      xf,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !Vm(e[l], t); l--) ;
  };
  function xf(t, e) {
    return e.push(t), !1;
  }
  Re.prototype.blur = function() {
    var t = j(
      this._fragmentFiber
    );
    t !== null && (t = ct(t), t = iu(t).activeElement, t !== null && m(
      this._fragmentFiber.child,
      !1,
      pg,
      t,
      void 0,
      void 0
    ));
  };
  function pg(t, e) {
    return t.tag === 6 ? !1 : (t = ct(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Re.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), m(
      this._fragmentFiber.child,
      !1,
      bg,
      t,
      void 0,
      void 0
    );
  };
  function bg(t, e) {
    return t.tag === 6 || (t = ct(t), e.observe(t)), !1;
  }
  Re.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), m(
        this._fragmentFiber.child,
        !1,
        Sg,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < We.length; l++) {
        var a = We[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : We[e++] = a;
      }
      We.length = e;
    }
  };
  function Sg(t, e) {
    return t.tag === 6 || (t = ct(t), e.unobserve(t)), !1;
  }
  var We = [], Ef = !1;
  function xg(t, e, l) {
    We.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Ef || (Ef = !0, _g(function() {
      Ef = !1;
      var a = We;
      We = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Re.prototype.getClientRects = function() {
    var t = [];
    return m(
      this._fragmentFiber.child,
      !1,
      Eg,
      t,
      void 0,
      void 0
    ), t;
  };
  function Eg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = ct(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Re.prototype.getRootNode = function(t) {
    var e = j(
      this._fragmentFiber
    );
    return e === null ? this : ct(e).getRootNode(t);
  }, Re.prototype.compareDocumentPosition = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    m(
      this._fragmentFiber.child,
      !1,
      xf,
      l,
      void 0,
      void 0
    );
    var a = ct(e);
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = w(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = ct(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = ct(l[0]), n = ct(l[l.length - 1]);
    var u = X(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = e.compareDocumentPosition(t), s = n.compareDocumentPosition(t), o = i & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s = a && u && i & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && n === t || o || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Tg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Tg(t, e, l, a, n) {
    var u = na(n);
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
        for (u = e, e = j(e); u !== null; ) {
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = Mt(
      l,
      u,
      nt
    ), e === null ? e = !1 : (m(
      e,
      !0,
      J,
      u,
      l
    ), u = T, T = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = Mt(
      a,
      u,
      nt
    ), e === null ? e = !1 : (m(
      e,
      !0,
      V,
      u,
      a
    ), u = T, I = T = null, e = u !== null)), e) : !1;
  }
  function Zm(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Re.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(r(566));
    var e = [];
    m(
      this._fragmentFiber.child,
      !1,
      xf,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = w(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || j(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = ct(a), Zm(t, l);
        return;
      }
      if (a = ct(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = ct(n), Zm(n, l)) : ct(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function jg(t, e) {
    return t = ct(t), Km(t, e), !1;
  }
  function Km(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Jm(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          dn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      for (var i = 0, s = 0; s < We.length; s++) {
        var o = We[s];
        (o.fragmentInstance !== e || o.observer !== u || o.instance !== t) && (We[i++] = o);
      }
      We.length = i, u.observe(t);
    }), Km(t, e));
  }
  function Ng(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          dn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      typeof u.rootMargin == "string" ? xg(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Tf(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Tf(l), zu(l);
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
  function zg(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[jn])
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
      if (t = Qe(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Ag(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Qe(t.nextSibling), t === null)) return null;
    return t;
  }
  function km(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Qe(t.nextSibling), t === null)) return null;
    return t;
  }
  function jf(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Nf(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Mg(t, e) {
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
  function Qe(t) {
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
  var zf = null;
  function Fm(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return Qe(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Wm(t) {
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
  function Og(t, e) {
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
  function _g(t) {
    Hm(function() {
      Hm(function(e) {
        return t(e);
      });
    });
  }
  function $m(t, e, l) {
    switch (e = iu(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(r(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(r(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(r(454));
        return t;
      default:
        throw Error(r(451));
    }
  }
  function Im(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Ht(t, e, a, null, ug, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === $e && (t.onclick = null), zu(t);
  }
  function Af(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    zu(t);
  }
  var Ve = /* @__PURE__ */ new Map(), Pm = /* @__PURE__ */ new Set();
  function cu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var El = rt.d;
  rt.d = {
    f: Cg,
    r: Dg,
    D: Rg,
    C: wg,
    L: Ug,
    m: Hg,
    X: Bg,
    S: Yg,
    M: Lg
  };
  function Cg() {
    var t = El.f(), e = Oi();
    return t || e;
  }
  function Dg(t) {
    var e = _a(t);
    e !== null && e.tag === 5 && e.type === "form" ? ed(e) : El.r(t);
  }
  var mn = typeof document > "u" ? null : document;
  function th(t, e, l) {
    var a = mn;
    if (a && typeof e == "string" && e) {
      var n = He(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Pm.has(n) || (Pm.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), se(e, "link", t), Pt(e), a.head.appendChild(e)));
    }
  }
  function Rg(t) {
    El.D(t), th("dns-prefetch", t, null);
  }
  function wg(t, e) {
    El.C(t, e), th("preconnect", t, e);
  }
  function Ug(t, e, l) {
    El.L(t, e, l);
    var a = mn;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + He(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + He(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + He(
        l.imageSizes
      ) + '"]')) : n += '[href="' + He(t) + '"]';
      var u = n;
      switch (e) {
        case "style":
          u = hn(t);
          break;
        case "script":
          u = vn(t);
      }
      if (!(Ve.has(u) || (t = P(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ve.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(su(u)) || e === "script" && a.querySelector(fu(u))))) {
        var i = a.createElement("link");
        se(i, "link", t), e === "style" && (i[Nu] = !0, i.onload = i.onerror = function() {
          dr(i);
        }), Pt(i), a.head.appendChild(i);
      }
    }
  }
  function Hg(t, e) {
    El.m(t, e);
    var l = mn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + He(a) + '"][href="' + He(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = vn(t);
      }
      if (!Ve.has(u) && (t = P({ rel: "modulepreload", href: t }, e), Ve.set(u, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(fu(u)))
              return;
        }
        a = l.createElement("link"), se(a, "link", t), Pt(a), l.head.appendChild(a);
      }
    }
  }
  function Yg(t, e, l) {
    El.S(t, e, l);
    var a = mn;
    if (a && t) {
      var n = Ca(a).hoistableStyles, u = hn(t);
      e = e || "default";
      var i = n.get(u);
      if (!i) {
        var s = { loading: 0, preload: null };
        if (i = a.querySelector(
          su(u)
        ))
          s.loading = 5;
        else {
          t = P(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ve.get(u)) && Mf(t, l);
          var o = i = a.createElement("link");
          Pt(o), se(o, "link", t), o._p = new Promise(function(p, E) {
            o.onload = p, o.onerror = E;
          }), o.addEventListener("load", function() {
            s.loading |= 1;
          }), o.addEventListener("error", function() {
            s.loading |= 2;
          }), s.loading |= 4, Hi(i, e, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: s
        }, n.set(u, i);
      }
    }
  }
  function Bg(t, e) {
    El.X(t, e);
    var l = mn;
    if (l && t) {
      var a = Ca(l).hoistableScripts, n = vn(t), u = a.get(n);
      u || (u = l.querySelector(fu(n)), u || (t = P({ src: t, async: !0 }, e), (e = Ve.get(n)) && Of(t, e), u = l.createElement("script"), Pt(u), se(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Lg(t, e) {
    El.M(t, e);
    var l = mn;
    if (l && t) {
      var a = Ca(l).hoistableScripts, n = vn(t), u = a.get(n);
      u || (u = l.querySelector(fu(n)), u || (t = P({ src: t, async: !0, type: "module" }, e), (e = Ve.get(n)) && Of(t, e), u = l.createElement("script"), Pt(u), se(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function eh(t, e, l, a) {
    var n = (n = ge.current) ? cu(n) : null;
    if (!n) throw Error(r(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = hn(l.href), e = Ca(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = hn(l.href);
          var u = Ca(
            n
          ).hoistableStyles, i = u.get(t);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, i), (u = n.querySelector(
            su(t)
          )) ? u._p || (i.instance = u, i.state.loading = 5) : (u = Ve.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ve.set(t, u)), qg(
            n,
            t,
            u,
            i.state
          ))), e && a === null)
            throw Error(r(528, ""));
          return i;
        }
        if (e && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = vn(l), e = Ca(
          n
        ).hoistableScripts, a = e.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, t));
    }
  }
  function hn(t) {
    return 'href="' + He(t) + '"';
  }
  function su(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function lh(t) {
    return P({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function qg(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Nu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Nu] = !0, e.onload = e.onerror = dr.bind(null, e), se(e, "link", l), Pt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function vn(t) {
    return '[src="' + He(t) + '"]';
  }
  function fu(t) {
    return "script[async]" + t;
  }
  function ah(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + He(l.href) + '"]'
          );
          if (a)
            return e.instance = a, Pt(a), a;
          var n = P({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Pt(a), se(a, "style", n), Hi(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = hn(l.href);
          var u = t.querySelector(
            su(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Pt(u), u;
          a = lh(l), (n = Ve.get(n)) && Mf(a, n), u = (t.ownerDocument || t).createElement("link"), Pt(u);
          var i = u;
          return i._p = new Promise(function(s, o) {
            i.onload = s, i.onerror = o;
          }), se(u, "link", a), e.state.loading |= 4, Hi(u, l.precedence, t), e.instance = u;
        case "script":
          return u = vn(l.src), (n = t.querySelector(
            fu(u)
          )) ? (e.instance = n, Pt(n), n) : (a = l, (n = Ve.get(u)) && (a = P({}, l), Of(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Pt(n), se(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(r(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Hi(a, l.precedence, t));
    return e.instance;
  }
  function Hi(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var s = a[i];
      if (s.dataset.precedence === e) u = s;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function Mf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Of(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Yi = null;
  function nh(t, e, l) {
    if (Yi === null) {
      var a = /* @__PURE__ */ new Map(), n = Yi = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Yi, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[jn] || u[ae] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(e) || "";
        i = t + i;
        var s = a.get(i);
        s ? s.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function _f(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Gg(t, e, l) {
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
  function uh(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function ih(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function ch(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function sh(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += ch(e), t.suspenseyImages.push(e)), t = Vg.bind(t), e.decode().then(t, t));
  }
  function Xg(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = hn(a.href), u = e.querySelector(
          su(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = ru.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Pt(u);
          return;
        }
        u = e.ownerDocument || e, a = lh(a), (n = Ve.get(n)) && Mf(a, n), u = u.createElement("link"), Pt(u);
        var i = u;
        i._p = new Promise(function(s, o) {
          i.onload = s, i.onerror = o;
        }), se(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = ru.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Bi = 0;
  function Qg(t, e) {
    return t.stylesheets && t.count === 0 && qi(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && qi(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Bi === 0 && (Bi = 62500 * cg());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && qi(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Bi ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function fh(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) qi(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function ru() {
    this.count--, fh(this);
  }
  function Vg() {
    this.imgCount--, fh(this);
  }
  var Li = null;
  function qi(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Li = /* @__PURE__ */ new Map(), e.forEach(Zg, t), Li = null, ru.call(t));
  }
  function Zg(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Li.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Li.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), a = i);
        }
        a && l.set(null, a);
      }
      n = e.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = ru.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var gn = {
    $$typeof: ut,
    Provider: null,
    Consumer: null,
    _currentValue: ve,
    _currentValue2: ve,
    _threadCount: 0
  };
  function Kg(t, e, l, a, n, u, i, s, o) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = fc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = fc(0), this.hiddenUpdates = fc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function rh(t, e, l, a, n, u, i, s, o, p, E, A) {
    return t = new Kg(
      t,
      e,
      l,
      i,
      o,
      p,
      E,
      A,
      s
    ), e = 1, u === !0 && (e |= 24), u = pe(3, null, null, e), t.current = u, u.stateNode = t, e = Vc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, kc(u), t;
  }
  function oh(t) {
    return t ? (t = Ga, t) : Ga;
  }
  function dh(t, e, l, a, n, u) {
    n = oh(n), a.context === null ? a.context = n : a.pendingContext = n, a = Yl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Bl(t, a, e), l !== null && (Ee(l, t, e), Gn(l, t, e));
  }
  function mh(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Cf(t, e) {
    mh(t, e), (t = t.alternate) && mh(t, e);
  }
  function hh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = sa(t, 67108864);
      e !== null && Ee(e, t, 67108864), Cf(t, 67108864);
    }
  }
  function vh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = De();
      e = rc(e);
      var l = sa(t, e);
      l !== null && Ee(l, t, e), Cf(t, e);
    }
  }
  var yn = !0;
  function Jg(t, e, l, a) {
    var n = W.T;
    W.T = null;
    var u = rt.p;
    try {
      rt.p = 2, Df(t, e, l, a);
    } finally {
      rt.p = u, W.T = n;
    }
  }
  function kg(t, e, l, a) {
    var n = W.T;
    W.T = null;
    var u = rt.p;
    try {
      rt.p = 8, Df(t, e, l, a);
    } finally {
      rt.p = u, W.T = n;
    }
  }
  function Df(t, e, l, a) {
    if (yn) {
      var n = Rf(a);
      if (n === null)
        mf(
          t,
          e,
          a,
          Gi,
          l
        ), yh(t, a);
      else if (Wg(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (yh(t, a), e & 4 && -1 < Fg.indexOf(t)) {
        for (; n !== null; ) {
          var u = _a(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = aa(u.pendingLanes);
                  if (i !== 0) {
                    var s = u;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; i; ) {
                      var o = 1 << 31 - Ne(i);
                      s.entanglements[1] |= o, i &= ~o;
                    }
                    cl(u), (Dt & 6) === 0 && (zi = Te() + 500, au(0));
                  }
                }
                break;
              case 31:
              case 13:
                s = sa(u, 2), s !== null && Ee(s, u, 2), Oi(), Cf(u, 2);
            }
          if (u = Rf(a), u === null && mf(
            t,
            e,
            a,
            Gi,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        mf(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Rf(t) {
    return t = yc(t), wf(t);
  }
  var Gi = null;
  function wf(t) {
    if (Gi = null, t = na(t), t !== null) {
      var e = M(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = B(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = U(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Gi = t, null;
  }
  function gh(t) {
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
        switch (c0()) {
          case tr:
            return 2;
          case er:
            return 8;
          case Su:
          case s0:
            return 32;
          case lr:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Uf = !1, Wl = null, $l = null, Il = null, ou = /* @__PURE__ */ new Map(), du = /* @__PURE__ */ new Map(), Pl = [], Fg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function yh(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Wl = null;
        break;
      case "dragenter":
      case "dragleave":
        $l = null;
        break;
      case "mouseover":
      case "mouseout":
        Il = null;
        break;
      case "pointerover":
      case "pointerout":
        ou.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        du.delete(e.pointerId);
    }
  }
  function mu(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = _a(e), e !== null && hh(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function Wg(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return Wl = mu(
          Wl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return $l = mu(
          $l,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Il = mu(
          Il,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return ou.set(
          u,
          mu(
            ou.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, du.set(
          u,
          mu(
            du.get(u) || null,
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
  function ph(t) {
    var e = na(t.target);
    if (e !== null) {
      var l = M(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = B(l), e !== null) {
            t.blockedOn = e, fr(t.priority, function() {
              vh(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = U(l), e !== null) {
            t.blockedOn = e, fr(t.priority, function() {
              vh(l);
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
  function Xi(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Rf(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        gc = a, l.target.dispatchEvent(a), gc = null;
      } else
        return e = _a(l), e !== null && hh(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function bh(t, e, l) {
    Xi(t) && l.delete(e);
  }
  function $g() {
    Uf = !1, Wl !== null && Xi(Wl) && (Wl = null), $l !== null && Xi($l) && ($l = null), Il !== null && Xi(Il) && (Il = null), ou.forEach(bh), du.forEach(bh);
  }
  function Qi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Uf || (Uf = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      $g
    )));
  }
  var Vi = null;
  function Sh(t) {
    Vi !== t && (Vi = t, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      function() {
        Vi === t && (Vi = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (wf(a || l) === null)
              continue;
            break;
          }
          var u = _a(l);
          u !== null && (t.splice(e, 3), e -= 3, vs(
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
  function pn(t) {
    function e(o) {
      return Qi(o, t);
    }
    Wl !== null && Qi(Wl, t), $l !== null && Qi($l, t), Il !== null && Qi(Il, t), ou.forEach(e), du.forEach(e);
    for (var l = 0; l < Pl.length; l++) {
      var a = Pl[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Pl.length && (l = Pl[0], l.blockedOn === null); )
      ph(l), l.blockedOn === null && Pl.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[ye] || null;
        if (typeof u == "function")
          i || Sh(l);
        else if (i) {
          var s = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[ye] || null)
              s = i.formAction;
            else if (wf(n) !== null) continue;
          } else s = i.action;
          typeof s == "function" ? l[a + 1] = s : (l.splice(a, 3), a -= 3), Sh(l);
        }
      }
  }
  function xh() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(i) {
            return n = i;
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
  function Hf(t) {
    this._internalRoot = t;
  }
  Zi.prototype.render = Hf.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(r(409));
    var l = e.current, a = De();
    dh(l, a, t, e, null, null);
  }, Zi.prototype.unmount = Hf.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      dh(t.current, 2, null, t, null, null), Oi(), e[Oa] = null;
    }
  };
  function Zi(t) {
    this._internalRoot = t;
  }
  Zi.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = sr();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Pl.length && e !== 0 && e < Pl[l].priority; l++) ;
      Pl.splice(l, 0, t), l === 0 && ph(t);
    }
  };
  var Eh = v.version;
  if (Eh !== "19.3.1")
    throw Error(
      r(
        527,
        Eh,
        "19.3.1"
      )
    );
  rt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = L(e), t = t !== null ? _(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Ig = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: W,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ki = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ki.isDisabled && Ki.supportsFiber)
      try {
        xn = Ki.inject(
          Ig
        ), je = Ki;
      } catch {
      }
  }
  return vu.createRoot = function(t, e) {
    if (!N(t)) throw Error(r(299));
    var l = !1, a = "", n = od, u = dd, i = md;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError)), e = rh(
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
      i,
      xh
    ), t[Oa] = e.current, df(t), new Hf(e);
  }, vu.hydrateRoot = function(t, e, l) {
    if (!N(t)) throw Error(r(299));
    var a = !1, n = "", u = od, i = dd, s = md, o = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (s = l.onRecoverableError), l.formState !== void 0 && (o = l.formState)), e = rh(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      o,
      u,
      i,
      s,
      xh
    ), e.context = oh(null), l = e.current, a = De(), a = rc(a), n = Yl(a), n.callback = null, Bl(l, n, a), l = a, e.current.lanes = l, Tn(e, l), cl(e), t[Oa] = e.current, df(t), new Zi(e);
  }, vu.version = "19.3.1", vu;
}
var Dh;
function cy() {
  if (Dh) return Lf.exports;
  Dh = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (v) {
        console.error(v);
      }
  }
  return f(), Lf.exports = iy(), Lf.exports;
}
var sy = cy(), fy = Xh();
function Qh(f) {
  try {
    return localStorage.getItem("codekar:" + f);
  } catch {
    return null;
  }
}
let Zf = Qh("theme") === "light" ? "light" : "dark";
const Kf = /* @__PURE__ */ new Set();
function ry(f) {
  return Kf.add(f), () => Kf.delete(f);
}
function Wf() {
  return R.useSyncExternalStore(ry, () => Zf);
}
function oy() {
  const f = Wf(), [v, b] = R.useState(() => Qh("dissolve") !== "false"), r = R.useRef(!1);
  R.useLayoutEffect(() => {
    document.documentElement.dataset.theme = f;
    try {
      localStorage.setItem("codekar:theme", f), localStorage.setItem("codekar:dissolve", String(v));
    } catch {
    }
  }, [f, v]);
  async function N(M) {
    if (r.current) return;
    const B = () => {
      Zf = Zf === "light" ? "dark" : "light", Kf.forEach((L) => L());
    };
    if (!v || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      B();
      return;
    }
    r.current = !0;
    const U = dy(M.getBoundingClientRect()), H = document.startViewTransition(() => fy.flushSync(B));
    try {
      await H.ready, document.documentElement.animate(U, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await H.finished;
      } finally {
        r.current = !1;
      }
    }
  }
  return [f, N, v, b];
}
function dy(f) {
  const v = innerWidth, b = innerHeight, r = Math.max(18, Math.ceil(Math.max(v, b) / 52)), N = f.left + f.width / 2, M = f.top + f.height / 2, B = Math.hypot(Math.max(N, v - N), Math.max(M, b - M)), U = 26, H = Array.from(
    { length: Math.ceil(b / r) },
    (L, _) => Array.from({ length: Math.ceil(v / r) }, (m, j) => {
      const X = Math.hypot(
        (j + 0.5) * r - N,
        (_ + 0.5) * r - M
      );
      return Math.min(1, 0.74 * X / B + 0.26 * Math.random());
    })
  );
  return Array.from({ length: U + 1 }, (L, _) => {
    let m = "M0 0Z";
    return H.forEach((j, X) => {
      let w = -1;
      for (let q = 0; q <= j.length; q++)
        q < j.length && j[q] <= _ / U ? w < 0 && (w = q) : w >= 0 && (m += "M" + w * r + " " + X * r + "H" + q * r + "v" + r + "H" + w * r + "Z", w = -1);
    }), { clipPath: 'path("' + m + '")', easing: "steps(1, end)" };
  });
}
const my = [
  [
    "Practice",
    "Choose a topic and difficulty. Your drafts stay in this browser.",
    "problems"
  ],
  [
    "Compete",
    "Same problem. Same clock. Race a friend in a local room.",
    "battles"
  ],
  [
    "Collaborate",
    "Trade a hint mid-match, then walk through each other’s approach.",
    "battles"
  ]
];
function hy({ paused: f }) {
  const v = Wf(), b = R.useRef(null);
  return R.useEffect(() => {
    const r = new IntersectionObserver(
      (N) => {
        for (const M of N)
          M.isIntersecting && (M.target.classList.add("seen"), r.unobserve(M.target));
      },
      { threshold: 0.1 }
    );
    return b.current?.querySelectorAll("section").forEach((N) => r.observe(N)), () => r.disconnect();
  }, []), /* @__PURE__ */ c.jsx("section", { className: "guide", ref: b, "data-paused": f, children: /* @__PURE__ */ c.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ c.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((r) => /* @__PURE__ */ c.jsx("li", { children: r }, r)) }),
    /* @__PURE__ */ c.jsxs("section", { children: [
      /* @__PURE__ */ c.jsx("div", { className: "kicker", children: "What is CodeKar?" }),
      /* @__PURE__ */ c.jsxs("h2", { children: [
        "Practice DSA, race a friend, ",
        /* @__PURE__ */ c.jsx("span", { children: "trade hints." })
      ] })
    ] }),
    my.map(([r, N, M], B) => /* @__PURE__ */ c.jsxs(
      "section",
      {
        className: "grid items-center gap-8 md:grid-cols-2",
        children: [
          /* @__PURE__ */ c.jsxs("div", { className: B === 1 ? "md:order-last" : "", children: [
            /* @__PURE__ */ c.jsxs("div", { className: "kicker", children: [
              "0",
              B + 1,
              " / Guest preview"
            ] }),
            /* @__PURE__ */ c.jsx("h2", { children: r }),
            /* @__PURE__ */ c.jsx("p", { children: N }),
            /* @__PURE__ */ c.jsxs("a", { href: "#" + M, children: [
              r,
              " →"
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(
            "img",
            {
              className: "shot " + v,
              loading: "lazy",
              width: 1100,
              height: 740,
              src: "assets/" + r.toLowerCase() + "-" + v + ".webp",
              alt: r + " page with sample data"
            }
          )
        ]
      },
      r
    )),
    /* @__PURE__ */ c.jsxs("section", { className: "grid items-center gap-8 md:grid-cols-2", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("h2", { children: "Why CodeKar?" }),
        /* @__PURE__ */ c.jsx("p", { children: "Getting stuck doesn't have to end the match. Ask your opponent for a hint and compare approaches after." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("div", { className: "kicker", children: "Sample chat" }),
        /* @__PURE__ */ c.jsx("p", { className: "bubble", children: "You · Stuck on Two Sum. Hint?" }),
        /* @__PURE__ */ c.jsx("p", { className: "bubble", children: "Akira · What if you kept the numbers you’ve seen in a map?" })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("section", { children: [
      /* @__PURE__ */ c.jsx("h2", { children: "How to use CodeKar" }),
      /* @__PURE__ */ c.jsx("ol", { children: [
        "Pick a problem",
        "Code in C, C++, Java, Python or JavaScript",
        "Challenge a friend",
        "Review together"
      ].map((r) => /* @__PURE__ */ c.jsx("li", { children: r }, r)) })
    ] }),
    /* @__PURE__ */ c.jsxs("section", { children: [
      /* @__PURE__ */ c.jsx("h2", { children: "Tournaments" }),
      /* @__PURE__ */ c.jsx("p", { children: "Invite four or eight players. Winners move on to a new problem each round. Try a sample bracket in Guest Mode." }),
      /* @__PURE__ */ c.jsx("a", { href: "#tournaments", children: "Explore brackets →" })
    ] }),
    /* @__PURE__ */ c.jsxs("section", { children: [
      /* @__PURE__ */ c.jsx("h2", { children: "FAQ" }),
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
      ].map(([r, N]) => /* @__PURE__ */ c.jsxs("details", { children: [
        /* @__PURE__ */ c.jsx("summary", { children: r }),
        /* @__PURE__ */ c.jsx("p", { children: N })
      ] }, r))
    ] }),
    /* @__PURE__ */ c.jsxs("section", { children: [
      /* @__PURE__ */ c.jsx("h2", { children: "One problem closer." }),
      /* @__PURE__ */ c.jsx("a", { className: "action primary", href: "#problems", children: "Start practicing →" })
    ] }),
    /* @__PURE__ */ c.jsxs("footer", { children: [
      /* @__PURE__ */ c.jsxs("a", { className: "brand", href: "#home", children: [
        /* @__PURE__ */ c.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
        " CodeKar"
      ] }),
      /* @__PURE__ */ c.jsx("a", { href: "#problems", children: "Practice" }),
      /* @__PURE__ */ c.jsx("a", { href: "#history", children: "Submissions" }),
      /* @__PURE__ */ c.jsx(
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
function vy(f, v, b) {
  const r = f.getContext("2d"), N = matchMedia("(prefers-reduced-motion: reduce)");
  let M = !1, B = !1, U, H, L = 0;
  const _ = [0, 1].map((Y) => Array.from({ length: Y ? 86 : 245 }, () => [Math.random() * 1910, Math.random() * 1e3, Math.random()]));
  function m(Y, ot) {
    const Z = ot === 1;
    r.strokeStyle = Z ? "#aadfff55" : "#86bfff33", r.lineWidth = Z ? 1.7 : 1, r.beginPath();
    for (const [at, ft, _t] of _[ot]) {
      const k = (ft + Y * ((Z ? 750 : 330) + _t * 130)) % 1e3, ut = at - k * 0.21, O = (Z ? 25 : 10) + _t * 9;
      r.moveTo(ut, k), r.lineTo(ut - O * 0.21, k + O);
    }
    if (r.stroke(), r.lineWidth = 1, !!Z)
      for (let at = 0; at < 16; at++) {
        const ft = (Y * 2.8 + at * 0.731) % 1;
        if (ft > 0.56) continue;
        const _t = 154 + at * 67 % 352, k = 854 - (_t - 154) * 0.035;
        for (const ut of [-1, 1]) w(_t + ut * ft * 12, k - 65 * ft * (0.56 - ft), 3, 2, "#c1eaff99");
      }
  }
  function j(Y) {
    for (let ot = 0; ot < 26; ot++) {
      const Z = 26 + ot % 5 * 7, at = Y * 1.6 + ot * 3, ft = (ot * 173 + Y * Z) % 980, _t = (ot * 719 + Y * Z * 1.5) % 1760 + Math.sin(at) * 13 - 44, k = 2 + Math.abs(Math.cos(at)) * 6;
      w(_t, ft, k, 4, "#ea7586bb"), w(_t + 2, ft - 2, k * 0.6, 3, "#ffced3");
    }
  }
  let X = -1;
  function w(Y, ot, Z, at, ft) {
    r.fillStyle = ft, r.fillRect(Math.round(Y), Math.round(ot), Math.round(Z), Math.round(at));
  }
  function q(Y, ot, Z, at) {
    const ft = r.createRadialGradient(Y, ot, 0, Y, ot, Z);
    ft.addColorStop(0, at), ft.addColorStop(1, "transparent"), r.fillStyle = ft, r.fillRect(Y - Z, ot - Z, Z * 2, Z * 2);
  }
  function ct(Y, ot, Z, at, ft) {
    const _t = Math.floor(Y * 12) % 6, k = Math.max(0, 1 - Math.abs(ft - Math.round(ft)) * 6), ut = k * (2 - k) * 6, O = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][_t], D = "#080e21", K = "#8296b9", it = "#253755";
    r.save(), r.translate(ot, Z), r.scale(at / 34, at / 34), w(-6, -1, 12, 1, "#0008"), r.translate(0, -ut - (_t % 3 === 0 ? 1 : 0));
    function tt(gt, vt, mt, d, C) {
      const lt = Math.max(Math.abs(mt - gt), Math.abs(d - vt));
      for (let et = 0; et <= lt; et++) w(gt + (mt - gt) * et / lt, vt + (d - vt) * et / lt, 3, 3, C);
    }
    for (const gt of [0, 2]) {
      const vt = O[gt], mt = Math.round(vt / 2) + 1, d = gt ? D : it;
      tt(-2, -8, mt, -6, d), tt(mt, -6, vt, O[gt + 1] - 3, d), w(vt, O[gt + 1] - 1, 4, 1, K);
    }
    tt(-2, -9, 1, -13, D), tt(1, -12, -6, -10, it), w(-3, -9, 6, 2, "#c23322"), w(0, -18, 7, 6, D), w(1, -19, 5, 1, K), w(1, -16, 6, 2, "#f4a55c"), w(4, -16, 2, 1, "white"), w(-1, -13, 6, 2, "#ff492a");
    for (let gt = 0; gt < 13; gt++) {
      const vt = -13 - gt * 0.21 + Math.sin(Y * 10 - gt * 0.6) * gt * 0.11;
      w(-gt, vt, 1, 2, gt < 7 ? "#ff5531" : "#dc2814");
    }
    tt(2, -11, 5, -9, it), w(6, -11, 2, 3, D), r.restore();
  }
  function T(Y, ot) {
    const Z = (Y + 8) % 24, at = Math.floor((Y + 8) / 24);
    v && Z >= 6 && X !== at && (X = at, b(at));
    const ft = 3.04 - Z * 0.19;
    if (ft < -1.65) return;
    const _t = (D) => 590 + 940 / Math.max(0.77, D), k = (D) => 710 + (D - 590) * 0.051, ut = (D) => (D - 590) * 0.205;
    function O(D, K, it, tt, gt) {
      r.fillStyle = gt, r.beginPath(), r.moveTo(D, k(D) - ut(D) * it), r.lineTo(K, k(K) - ut(K) * it), r.lineTo(K, k(K) - ut(K) * tt), r.lineTo(D, k(D) - ut(D) * tt), r.closePath(), r.fill();
    }
    r.save(), r.beginPath(), r.rect(590, 440, 903, 330), r.clip(), r.globalAlpha = Math.min(1, Z / 2);
    for (let D = 8; D >= 0; D--) {
      const K = ft + D * 0.31, it = _t(K), tt = _t(K + 0.305);
      if (tt >= 1493) continue;
      const gt = (vt) => tt + (it - tt) * vt;
      O(tt, it, 1, 0, ot ? "#acb9be" : "#475568"), O(tt, it, 1, 0.97, "#bec7ce"), O(tt, it, 0.94, 0.88, "#253040"), O(tt, it, 0.25, 0.18, "#ec4931"), O(tt, it, 0.1, 0, "#142331");
      for (let vt = 0; vt < 9; vt++) {
        const mt = gt((vt + 0.14) / 9), d = gt((vt + 0.92) / 9);
        vt % 3 === 0 && O(mt, d, 0.86, 0.12, "#273648"), O(mt, d, 0.78, 0.41, "#0c1625"), O(mt + 1, d - 1, 0.75, 0.44, ot ? "#485c74" : vt % 2 ? "#ffda98" : "#ffba77"), O(mt, d, 0.56, 0.53, "#533c4477"), O((mt + d) / 2, (mt + d) / 2 + 1, 0.77, 0.42, "#242733"), !ot && vt % 3 === 1 && O(mt + 2, d - 2, 0.53, 0.44, "#6c4540");
      }
      if (D === 0) {
        const vt = ut(it), mt = vt * 0.72, d = k(it) - vt;
        w(it, d, mt, vt, "#253340"), w(it + 2, d + 3, mt - 4, vt * 0.69, "#080f1c"), w(it + mt * 0.21, d + vt * 0.065, mt * 0.58, vt * 0.067, "#fa603f"), w(it, d + vt * 0.73, mt, vt * 0.09, "#fa4425");
        for (const C of [0.07, 0.57])
          w(it + C * mt, d + vt * 0.2, mt * 0.36, vt * 0.37, "#18283b"), w(it + C * mt, d + vt * 0.7, mt * 0.24, vt * 0.09, "#fff1cf"), q(it + (C + 0.12) * mt, d + vt * 0.75, mt * 0.38, "#ff9556cc");
      }
    }
    if (v) {
      const D = 4.25 - Z * 0.31, K = _t(ft + D * 0.31);
      D > 0 && K < 1470 && ct(Y, K, k(K) - ut(K), ut(K), D);
    }
    r.restore();
  }
  function I(Y, ot) {
    if (ot) return;
    const Z = 520 + (Y + 6) % 27 * 34, at = 205 - (Z - 520) * 0.157;
    if (!(Z >= 1220)) {
      r.save(), r.globalAlpha = Math.max(0, Math.min(1, (Z - 520) / 130, (1220 - Z) / 80));
      for (let ft = 0; ft < 12; ft++) w(Z - 9 - ft * 5, at + 2 + ft * 0.8, 5, 1, "#d2e5ff" + (85 - ft * 6).toString(16).padStart(2, "0"));
      w(Z - 10, at, 21, 3, "#111e32"), w(Z - 9, at - 4, 3, 5, "#111e32"), w(Z - 3, at - 3, 5, 9, "#111e32"), w(Z + 9, at, 3, 2, "#ffeed5"), Y % 1.8 < 0.24 && (w(Z - 10, at - 5, 3, 3, "#ff5037"), q(Z - 9, at - 4, 12, "#ff5037bb")), r.restore();
    }
  }
  function J(Y) {
    const ot = document.documentElement.dataset.theme === "light";
    r.clearRect(0, 0, 1672, 941), v && I(Y, ot), ot || m(Y, 0), T(Y, ot);
    for (let Z = 0; Z < 17; Z++) {
      const at = 739 + Math.sin(Z * 0.27 - Y * 3) * Z * 0.42;
      w(208 - Z * 2, at, 2, 12 - Z * 0.6, ot ? "#cc2716" : "#b92114"), w(208 - Z * 2, at, 2, 2, "#ff4627");
    }
    if (ot) {
      j(Y);
      for (let Z = 0; Z < 5; Z++) {
        const at = (Y * 38 + 710 + Z * 25) % 1800, ft = 145 + Math.abs(Z - 2) * 12, _t = Math.sin(Y * 6 + Z) * 6;
        r.strokeStyle = "#2f4567", r.lineWidth = 2, r.beginPath(), r.moveTo(at - 8, ft + _t), r.lineTo(at, ft), r.lineTo(at + 8, ft + _t), r.stroke(), r.lineWidth = 1;
      }
    } else {
      r.globalAlpha = 0.68 + 0.23 * Math.sin(Y * 2.4) + 0.08 * Math.sin(Y * 13), q(1474, 350, 124, "#ff301642");
      for (let Z = 0; Z < 10; Z++) {
        const at = 745 + Z * 76, ft = 741 + (at - 745) * 0.082;
        r.globalAlpha = 0.25 + 0.2 * Math.sin(Y * 3 + Z * 1.7), w(at, ft, 7, 5, "#ffc496"), w(at - 2, ft + 8, 11, 2, "#ff835c");
      }
      r.globalAlpha = 0.45 + 0.3 * Math.cos(Y * 2.3), q(307, 627, 32, "#ff472f"), q(1233, 29, 18, "#ff4828"), r.globalAlpha = 1, m(Y, 1);
    }
  }
  function V(Y) {
    Y - H >= 30 && (L += Math.min(Y - H, 90) / 1e3 * (v ? 1 : 0.5), H = Y, J(L)), U = requestAnimationFrame(V);
  }
  function nt() {
    cancelAnimationFrame(U);
    const Y = M || N.matches || !B || document.hidden;
    J(L), H = performance.now(), Y || (U = requestAnimationFrame(V));
  }
  const Mt = new IntersectionObserver(([Y]) => {
    B = Y.isIntersecting, nt();
  });
  Mt.observe(f);
  const P = new MutationObserver(nt);
  return P.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", nt), N.addEventListener("change", nt), nt(), { pause(Y) {
    M = Y, nt();
  }, dispose() {
    cancelAnimationFrame(U), Mt.disconnect(), P.disconnect(), document.removeEventListener("visibilitychange", nt), N.removeEventListener("change", nt);
  } };
}
const Rh = [
  ["two-sum", "Two Sum", "Easy"],
  ["coin-change", "Coin Change", "Medium"],
  ["minimum-window", "Minimum Window", "Hard"],
  ["mirror-check", "Mirror Check", "Easy"]
];
function Vh({
  home: f,
  paused: v,
  toggle: b
}) {
  const r = Wf(), N = R.useRef(null), M = R.useRef(null), [B, U] = R.useState(0), [H, L, _] = Rh[B % Rh.length];
  R.useEffect(() => {
    const j = vy(N.current, f, U);
    return M.current = j, () => {
      j.dispose(), M.current = null;
    };
  }, [f]), R.useEffect(() => M.current?.pause(v), [v]);
  const m = v ? "Play animation" : "Pause animation";
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: "city", "aria-hidden": "true", children: [
      /* @__PURE__ */ c.jsx(
        "img",
        {
          className: r === "light" ? "day" : "night",
          src: r === "light" ? "assets/sunrise.webp" : "assets/midnight-clean.webp",
          alt: "",
          fetchPriority: "high"
        }
      ),
      f && /* @__PURE__ */ c.jsx("span", { className: "robot-gaze" }),
      /* @__PURE__ */ c.jsx("canvas", { ref: N, id: "world", width: "1672", height: "941" })
    ] }),
    f && /* @__PURE__ */ c.jsx("a", { href: "#problem/" + H, className: "departure", children: /* @__PURE__ */ c.jsxs("span", { children: [
      "Next stop: ",
      L,
      " · ",
      _
    ] }, B) }),
    /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": m,
        title: m,
        onClick: b,
        children: v ? "▶" : "Ⅱ"
      }
    )
  ] });
}
const wh = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case."
];
function gy({ paused: f }) {
  const [v, b] = R.useState(0), [r, N] = R.useState(!1);
  return R.useEffect(() => {
    if (f) return;
    const M = matchMedia("(prefers-reduced-motion: reduce)");
    let B;
    const U = window.setInterval(() => {
      document.hidden || M.matches || (N(!0), B = window.setTimeout(() => {
        M.matches || b((H) => (H + 1) % wh.length), N(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(U), clearTimeout(B), N(!1);
    };
  }, [f]), /* @__PURE__ */ c.jsx("b", { id: "motivation", style: { opacity: r ? 0 : 1 }, children: wh[v] });
}
let Aa = "", Ii = "", $f = 0, Zh, Kh;
function Jh() {
  Aa && (Pi(), window.dispatchEvent(new Event("signed-out")));
}
function za() {
  Aa && Date.now() >= $f && Jh();
}
function yy(f) {
  try {
    const v = f.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: b } = JSON.parse(atob(v));
    if (Number.isSafeInteger(b) && b * 1e3 > Date.now()) return b * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function Pi() {
  clearTimeout(Zh), clearTimeout(Kh), $f = 0, Aa = "", Ii = "";
}
async function jl(f, v, b = !0, r = "") {
  b && za();
  const N = Aa, M = { Accept: "application/json, text/plain" };
  if (b) {
    if (!N) throw Error("Log in to continue.");
    M.Authorization = "Bearer " + N;
  }
  r && (M["X-Demo"] = r), v && (M["Content-Type"] = "application/json");
  let B;
  try {
    B = await fetch("/api/" + f, {
      method: v ? "POST" : "GET",
      body: JSON.stringify(v),
      headers: M,
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(f === "arena" && v?.action === "attempt" ? 32e3 : 15e3)
    });
  } catch {
    throw Error(f === "arena" ? "Local arena unavailable." : v && b ? "Could not confirm submission. Check My submissions before retrying." : "Could not reach CodeKar. Check your connection and try again.");
  }
  if (b && N !== Aa) throw Error("Session changed.");
  if (!B.ok)
    throw b && B.status === 401 && Jh(), Error({
      400: "Check the fields and try again.",
      401: b ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[B.status] || "The server could not complete this request.");
  if (f === "auth/logout") return;
  if (v && f !== "auth/login" && f !== "arena") {
    if (B.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
    return;
  }
  if (!B.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
  let U;
  try {
    U = await B.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (b && N !== Aa) throw Error("Session changed.");
  return U;
}
async function py(f, v) {
  const b = await jl("arena", f, !v, v);
  if (b.error) throw Error(b.error);
  return b;
}
async function kh(f, v, b = () => !0) {
  const r = await jl("auth/login", { username: f, password: v }, !1);
  if (typeof r?.token != "string" || typeof r.username != "string" || !r.username)
    throw Error("Incomplete login response.");
  if (!b()) return;
  const N = yy(r.token);
  Pi(), $f = N;
  const M = N - Date.now();
  Zh = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, M - 12e4)), Kh = setTimeout(za, M + 10), Aa = r.token, Ii = r.username;
}
const Fh = (f) => jl("auth/register", f, !1), Wh = () => jl("auth/logout", {});
function tc(f) {
  if (!f) throw Error("Unexpected data from CodeKar. Try again.");
}
const $h = (f) => Number.isSafeInteger(f) && f > 0, Ih = (f) => yu(f?.slug) && typeof f.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(f.difficulty);
async function by() {
  const f = await jl("problems");
  return tc(Array.isArray(f) && f.every(Ih)), f;
}
async function Sy() {
  const f = await jl("users/me/submissions");
  return tc(Array.isArray(f) && f.every((v) => $h(v?.id) && typeof v.language == "string" && typeof v.verdict == "string")), f;
}
async function xy(f) {
  if (!$h(f)) throw Error("Invalid submission.");
  const v = await jl("submissions/" + f);
  return tc(v?.id === f && yu(v.problemSlug) && typeof v.code == "string"), v;
}
function yu(f) {
  return typeof f == "string" && /^[a-z0-9-]{1,220}$/i.test(f);
}
async function Ey(f) {
  if (!yu(f)) throw Error("Invalid problem link.");
  const v = await jl("problems/" + f);
  return tc(Ih(v) && v.slug === f && typeof v.statement == "string"), v;
}
async function Ty(f, v, b) {
  if (!yu(f)) throw Error("Invalid problem.");
  await jl("problems/" + f + "/submissions", { language: v, code: b });
}
const jy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: py,
  checkExpiry: za,
  clearSession: Pi,
  history: Sy,
  listProblems: by,
  login: kh,
  logout: Wh,
  problem: Ey,
  register: Fh,
  submission: xy,
  submit: Ty,
  get username() {
    return Ii;
  },
  validSlug: yu
}, Symbol.toStringTag, { value: "Module" })), ki = document.documentElement.dataset.preview === "true";
function Ny({ motion: f }) {
  return /* @__PURE__ */ c.jsxs("section", { className: f.paused ? "hero still" : "hero", children: [
    /* @__PURE__ */ c.jsx(Vh, { home: !0, ...f }),
    /* @__PURE__ */ c.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ c.jsx(gy, { paused: f.paused })
      ] }),
      /* @__PURE__ */ c.jsxs("h1", { className: "hero-title", children: [
        /* @__PURE__ */ c.jsx("strong", { children: "Less scroll." }),
        " ",
        /* @__PURE__ */ c.jsx("span", { children: "More code." })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: "hero-description", children: ki ? "Practice in five languages. Try a battle against a simulated opponent." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
      /* @__PURE__ */ c.jsxs("div", { className: "hero-actions", children: [
        /* @__PURE__ */ c.jsx("a", { href: "#problems", className: "btn-primary", children: "Start practicing →" }),
        /* @__PURE__ */ c.jsx("a", { className: "btn-secondary", href: "#battles", children: "Try a battle" })
      ] })
    ] })
  ] });
}
function zy({
  signup: f,
  motion: v,
  notice: b,
  done: r
}) {
  const [N, M] = R.useState(!1), [B, U] = R.useState(!1), [H, L] = R.useState(b), _ = R.useRef(!0);
  R.useEffect(
    () => () => {
      _.current = !1;
    },
    []
  );
  async function m(j) {
    if (j.preventDefault(), N || ki) return;
    const X = Object.fromEntries(new FormData(j.currentTarget)), w = String(X.password);
    if (!w.trim() || w.length < 8 || w.length > 24 || new TextEncoder().encode(w).length > 72) {
      L(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), j.currentTarget.querySelector("#password")?.focus();
      return;
    }
    M(!0), L("");
    try {
      f ? await Fh(X) : await kh(X.username, w, () => _.current), _.current && r(f);
    } catch (q) {
      _.current && L(String(q));
    } finally {
      _.current && M(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs("section", { id: "auth", children: [
    /* @__PURE__ */ c.jsx(Vh, { home: !1, ...v }),
    /* @__PURE__ */ c.jsxs("div", { className: "auth-card", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "ticket-line", children: [
        /* @__PURE__ */ c.jsx("img", { width: "36", height: "36", src: "assets/byte.svg", alt: "" }),
        /* @__PURE__ */ c.jsx("span", { children: "Practice club" })
      ] }),
      /* @__PURE__ */ c.jsx("h1", { id: "auth-title", children: f ? "Create account" : "Welcome back." }),
      /* @__PURE__ */ c.jsx("p", { id: "intro", children: ki ? "Sign-in is unavailable on this preview. Continue as a guest." : f ? "Choose a username with letters, numbers or underscores." : "Log in to pick up where you left off." }),
      /* @__PURE__ */ c.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
        /* @__PURE__ */ c.jsx("b", { "aria-hidden": "true", children: "G" }),
        " Sign in with Google ",
        /* @__PURE__ */ c.jsx("small", { children: "Preview" })
      ] }),
      /* @__PURE__ */ c.jsxs("form", { onSubmit: m, method: "post", id: "credentials", children: [
        /* @__PURE__ */ c.jsxs("fieldset", { disabled: ki || N, children: [
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Username",
            /* @__PURE__ */ c.jsx(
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
          f && /* @__PURE__ */ c.jsxs("label", { id: "email-row", children: [
            "Email",
            /* @__PURE__ */ c.jsx(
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
          /* @__PURE__ */ c.jsx("label", { htmlFor: "password", children: "Password" }),
          /* @__PURE__ */ c.jsxs("span", { className: "password", children: [
            /* @__PURE__ */ c.jsx(
              "input",
              {
                id: "password",
                type: B ? "text" : "password",
                required: !0,
                name: "password",
                minLength: 8,
                maxLength: 24,
                placeholder: "8–24 characters",
                autoComplete: f ? "new-password" : "current-password"
              }
            ),
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                id: "show",
                "aria-controls": "password",
                onClick: () => U(!B),
                "aria-label": B ? "Hide password" : "Show password",
                children: B ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ c.jsx("button", { className: "action primary", id: "authenticate", children: N ? "Please wait…" : f ? "Create account" : "Log in" })
        ] }),
        /* @__PURE__ */ c.jsx("p", { role: "status", id: "auth-status", children: H })
      ] }),
      /* @__PURE__ */ c.jsx("span", { id: "prompt", children: f ? "Already have an account?" : "New to CodeKar?" }),
      " ",
      /* @__PURE__ */ c.jsx("a", { id: "switch", href: f ? "#login" : "#signup", children: f ? "Log in" : "Create account" }),
      /* @__PURE__ */ c.jsx("div", { className: "ticket-bottom", children: /* @__PURE__ */ c.jsx("a", { className: "action primary", href: "#guest", children: "Continue as guest ↗" }) })
    ] })
  ] });
}
const Ay = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function My({
  page: f,
  session: v
}) {
  const [b, r] = R.useState(
    null
  ), [N, M, B, U] = oy(), H = R.useRef(null), L = R.useRef(null), _ = R.useRef(null), m = R.useRef(null), [j, X] = R.useState({
    x: 0,
    visible: !1
  }), { username: w, guest: q, onLogout: ct } = v, T = b === "profile" || b === "settings", I = f === "studio" ? "problems" : f, J = () => r(null);
  return R.useEffect(J, [f, w]), R.useLayoutEffect(() => {
    const V = L.current;
    if (!V) return;
    const nt = () => {
      const P = V.querySelector(
        'a[aria-current="page"]'
      );
      if (!P || V.offsetParent === null) {
        X((ot) => ot.visible ? { x: 0, visible: !1 } : ot);
        return;
      }
      const Y = Math.round(P.offsetLeft + P.offsetWidth / 2);
      X({ x: Y, visible: !0 });
    };
    nt();
    const Mt = new ResizeObserver(nt);
    return Mt.observe(V), () => Mt.disconnect();
  }, [I]), R.useEffect(() => {
    if (!b) return;
    function V(P) {
      H.current?.contains(P.target) || J();
    }
    function nt(P) {
      P.key === "Escape" && (J(), (b === "mobile" ? _ : m).current?.focus());
    }
    const Mt = matchMedia("(max-width: 1020px)");
    return Mt.addEventListener("change", J), document.addEventListener("pointerdown", V), document.addEventListener("focusin", V), document.addEventListener("keydown", nt), () => {
      Mt.removeEventListener("change", J), document.removeEventListener("pointerdown", V), document.removeEventListener("focusin", V), document.removeEventListener("keydown", nt);
    };
  }, [b]), /* @__PURE__ */ c.jsx("header", { className: "shell", children: /* @__PURE__ */ c.jsxs(
    "nav",
    {
      ref: H,
      "aria-label": "Main",
      onClick: (V) => {
        V.target instanceof Element && V.target.closest("a") && J();
      },
      children: [
        /* @__PURE__ */ c.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ c.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            ref: _,
            className: "nav-icon mobile-toggle",
            "aria-label": "Navigation menu",
            "aria-controls": "destinations",
            "aria-expanded": b === "mobile",
            onClick: () => r(b === "mobile" ? null : "mobile"),
            children: /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ c.jsx(
              "path",
              {
                d: b === "mobile" ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"
              }
            ) })
          }
        ),
        /* @__PURE__ */ c.jsxs(
          "div",
          {
            id: "destinations",
            ref: L,
            className: "links",
            "data-open": b === "mobile",
            children: [
              Ay.map(([V, nt]) => /* @__PURE__ */ c.jsx(
                "a",
                {
                  href: "#" + V,
                  "aria-current": I === V ? "page" : void 0,
                  children: nt
                },
                V
              )),
              /* @__PURE__ */ c.jsx(
                "span",
                {
                  className: "nav-train",
                  "aria-hidden": "true",
                  "data-visible": j.visible,
                  style: { transform: `translateX(${j.x}px)` },
                  children: /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", children: [
                    /* @__PURE__ */ c.jsx(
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
                    /* @__PURE__ */ c.jsx("rect", { x: "4", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
                    /* @__PURE__ */ c.jsx("rect", { x: "9", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
                    /* @__PURE__ */ c.jsx("rect", { x: "14", y: "4", width: "4", height: "2", fill: "var(--peach)" }),
                    /* @__PURE__ */ c.jsx("rect", { x: "19", y: "5", width: "3", height: "3", fill: "var(--signal)" }),
                    /* @__PURE__ */ c.jsx("rect", { x: "5", y: "9", width: "3", height: "2", fill: "var(--mute)" }),
                    /* @__PURE__ */ c.jsx("rect", { x: "14", y: "9", width: "3", height: "2", fill: "var(--mute)" })
                  ] })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ c.jsxs("div", { className: "account", children: [
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              className: "nav-icon",
              id: "theme",
              "aria-label": "Switch to " + (N === "dark" ? "light" : "dark") + " mode",
              onClick: (V) => {
                J(), M(V.currentTarget);
              },
              children: /* @__PURE__ */ c.jsxs(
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
                    /* @__PURE__ */ c.jsxs("g", { className: "sun", children: [
                      /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "12", r: "4" }),
                      /* @__PURE__ */ c.jsx("path", { d: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" })
                    ] }),
                    /* @__PURE__ */ c.jsx(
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
          /* @__PURE__ */ c.jsxs(
            "button",
            {
              ref: m,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (w || "signed out"),
              "aria-expanded": T,
              "aria-controls": "profile-panel",
              onClick: () => r(T ? null : "profile"),
              children: [
                /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ c.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ c.jsx("span", { children: q ? "Guest" : w || "Account" }),
                /* @__PURE__ */ c.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ c.jsxs("div", { id: "profile-panel", hidden: !T, children: [
            /* @__PURE__ */ c.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": f === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !w && /* @__PURE__ */ c.jsx("a", { href: "#guest", children: "Continue as guest" }),
            /* @__PURE__ */ c.jsxs(
              "button",
              {
                type: "button",
                "aria-controls": "preferences",
                "aria-expanded": b === "settings",
                onClick: () => r(b === "settings" ? "profile" : "settings"),
                children: [
                  "Settings",
                  " ",
                  /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: b === "settings" ? "−" : "+" })
                ]
              }
            ),
            /* @__PURE__ */ c.jsxs("div", { id: "preferences", hidden: b !== "settings", children: [
              /* @__PURE__ */ c.jsxs("label", { children: [
                /* @__PURE__ */ c.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: B,
                    onChange: (V) => U(V.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              /* @__PURE__ */ c.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!w || q) && /* @__PURE__ */ c.jsx("a", { href: "#login", children: "Log in" }),
            !w && /* @__PURE__ */ c.jsx("a", { href: "#signup", children: "Create account" }),
            w && /* @__PURE__ */ c.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  J(), ct();
                },
                children: q ? "Exit guest mode" : "Log out"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const Uh = ["#ff452d", "#ffae77", "#ffcd87", "#fff5e5", "#7ee0b8"];
function Oy({
  trigger: f,
  paused: v
}) {
  const b = R.useRef(null);
  return R.useEffect(() => {
    if (!f || v) return;
    const r = matchMedia("(prefers-reduced-motion: reduce)");
    if (r.matches) return;
    const N = b.current;
    if (!N) return;
    const M = N.getContext("2d");
    if (!M) return;
    const B = () => {
      N.width = window.innerWidth, N.height = window.innerHeight;
    };
    B(), window.addEventListener("resize", B);
    const U = [], H = 5;
    for (let j = 0; j < H; j++) {
      const X = N.width * (0.2 + 0.6 * Math.random()), w = N.height * (0.18 + 0.35 * Math.random()), q = Uh[j % Uh.length];
      for (let ct = 0; ct < 24; ct++) {
        const T = Math.PI * 2 * ct / 24 + (Math.random() - 0.5) * 0.2, I = 2.2 + Math.random() * 4.2;
        U.push({
          x: X,
          y: w,
          vx: Math.cos(T) * I,
          vy: Math.sin(T) * I - 1,
          color: q,
          life: 1 + j * 0.14
        });
      }
    }
    let L = 0, _ = performance.now();
    function m(j) {
      if (v || r.matches) {
        M.clearRect(0, 0, N.width, N.height);
        return;
      }
      const X = Math.min(0.05, (j - _) / 1e3);
      _ = j, M.clearRect(0, 0, N.width, N.height);
      let w = !1;
      for (const q of U) {
        if (q.life > 1) {
          q.life -= X, w = !0;
          continue;
        }
        q.life <= 0 || (w = !0, q.x += q.vx * 60 * X, q.y += q.vy * 60 * X, q.vy += 4.5 * X, q.life -= X * 0.72, M.globalAlpha = Math.max(0, Math.min(1, q.life)), M.fillStyle = q.color, M.fillRect(Math.round(q.x / 3) * 3, Math.round(q.y / 3) * 3, 4, 4));
      }
      M.globalAlpha = 1, w ? L = requestAnimationFrame(m) : M.clearRect(0, 0, N.width, N.height);
    }
    return L = requestAnimationFrame(m), () => {
      cancelAnimationFrame(L), window.removeEventListener("resize", B), M.clearRect(0, 0, N.width, N.height);
    };
  }, [f, v]), !f || v ? null : /* @__PURE__ */ c.jsx(
    "canvas",
    {
      ref: b,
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
function gu({ label: f, title: v }) {
  return /* @__PURE__ */ c.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ c.jsx("div", { className: "kicker", children: f }),
    /* @__PURE__ */ c.jsx("h1", { children: v })
  ] });
}
function _y({
  rows: f,
  guest: v,
  ready: b
}) {
  const [r, N] = R.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [M, B] = R.useState("Number"), U = R.useRef(null), H = f.map((m, j) => ({ ...m, n: j + 1 })).filter(
    (m) => m.title.toLowerCase().includes(r.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
      (j) => !r[j] || m[j] === r[j]
    )
  ), L = ["EASY", "MEDIUM", "HARD"];
  M === "Title" && H.sort((m, j) => m.title.localeCompare(j.title)), M === "Difficulty" && H.sort(
    (m, j) => L.indexOf(m.difficulty) - L.indexOf(j.difficulty)
  );
  const _ = (m) => /* @__PURE__ */ c.jsx(c.Fragment, { children: ["topic", "difficulty", "status"].map((j) => /* @__PURE__ */ c.jsxs("fieldset", { disabled: j === "status" && !b, children: [
    /* @__PURE__ */ c.jsx("legend", { className: "capitalize font-bold", children: j }),
    ["", ...new Set(f.map((X) => X[j]))].map((X) => /* @__PURE__ */ c.jsxs("label", { className: "flex items-center gap-2 py-1", children: [
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "radio",
          name: m + j,
          checked: r[j] === X,
          onChange: () => N({ ...r, [j]: X })
        }
      ),
      X || "All"
    ] }, X))
  ] }, j)) });
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("p", { children: v ? "Guest mode · Sample progress and ungraded attempts" : b ? "Local grading · Five languages" : "Local grading offline · You can still save solutions" }),
    b && /* @__PURE__ */ c.jsxs("p", { className: "my-4", children: [
      f.filter((m) => m.status === "Solved").length,
      " / ",
      f.length,
      " ",
      "solved · ",
      f.filter((m) => m.status === "Attempted").length,
      " ",
      "attempted"
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "grid gap-6 lg:grid-cols-[14rem_1fr]", children: [
      /* @__PURE__ */ c.jsx("aside", { className: "panel hidden lg:block self-start", children: _("desktop") }),
      /* @__PURE__ */ c.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
          /* @__PURE__ */ c.jsx(
            "input",
            {
              className: "min-w-0 flex-1",
              type: "search",
              placeholder: "Search",
              "aria-label": "Search problems",
              value: r.query,
              onChange: (m) => N({ ...r, query: m.target.value })
            }
          ),
          /* @__PURE__ */ c.jsx(
            "select",
            {
              "aria-label": "Sort by",
              value: M,
              onChange: (m) => B(m.target.value),
              children: ["Number", "Title", "Difficulty"].map((m) => /* @__PURE__ */ c.jsx("option", { children: m }, m))
            }
          ),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action lg:hidden!",
              onClick: () => U.current?.showModal(),
              children: "Filters"
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("dialog", { className: "panel", "aria-label": "Filter problems", ref: U, children: [
          /* @__PURE__ */ c.jsxs("button", { className: "action", onClick: () => U.current?.close(), children: [
            "Show ",
            H.length,
            " results"
          ] }),
          _("drawer")
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "my-4 flex items-center gap-2 flex-wrap", role: "status", children: [
          H.length,
          " of ",
          f.length,
          " problems",
          Object.entries(r).map(
            ([m, j]) => j && /* @__PURE__ */ c.jsxs(
              "button",
              {
                className: "action break-all",
                onClick: () => N({ ...r, [m]: "" }),
                children: [
                  j,
                  " ×"
                ]
              },
              m
            )
          ),
          Object.values(r).some(Boolean) && /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action",
              onClick: () => N({ query: "", topic: "", difficulty: "", status: "" }),
              children: "Clear all"
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("table", { className: "w-full text-left", children: [
          /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
            /* @__PURE__ */ c.jsx("th", { "aria-label": "Status", children: "✓" }),
            /* @__PURE__ */ c.jsx("th", { children: "#" }),
            /* @__PURE__ */ c.jsx("th", { children: "Title" }),
            /* @__PURE__ */ c.jsx("th", { className: "hidden md:table-cell", children: "Topic" }),
            /* @__PURE__ */ c.jsx("th", { children: "Difficulty" })
          ] }) }),
          /* @__PURE__ */ c.jsx("tbody", { children: H.map((m) => /* @__PURE__ */ c.jsxs("tr", { children: [
            /* @__PURE__ */ c.jsx("td", { "aria-label": m.status, title: m.status, children: m.status === "Solved" ? "✓" : m.status === "Attempted" ? "◐" : "○" }),
            /* @__PURE__ */ c.jsx("td", { children: m.n }),
            /* @__PURE__ */ c.jsxs("td", { children: [
              /* @__PURE__ */ c.jsx("a", { href: "#problem/" + m.slug, children: m.title }),
              /* @__PURE__ */ c.jsx("small", { className: "block md:hidden", children: m.topic })
            ] }),
            /* @__PURE__ */ c.jsx("td", { className: "hidden md:table-cell", children: m.topic }),
            /* @__PURE__ */ c.jsx("td", { children: /* @__PURE__ */ c.jsx("span", { className: m.difficulty, children: m.difficulty }) })
          ] }, m.slug)) })
        ] }),
        !H.length && /* @__PURE__ */ c.jsx("p", { children: f.length ? "No matches. Try another title or clear filters." : "No problems published yet." })
      ] })
    ] })
  ] });
}
const Cy = (f, v, b) => "codekar:draft:" + JSON.stringify([f, v, b]), Fi = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, Wi = /* @__PURE__ */ new Map();
function Hh(f, v) {
  if (Wi.has(f)) return Wi.get(f);
  try {
    return localStorage.getItem(f) ?? v;
  } catch {
    return v;
  }
}
function Dy(f, v) {
  Wi.set(f, v);
  try {
    return localStorage.setItem(f, v), Wi.delete(f), !0;
  } catch {
    return !1;
  }
}
function Ph({ api: f, slug: v }) {
  const [b, r] = R.useState(""), [N, M] = R.useState(""), [B, U] = R.useState(""), [H, L] = R.useState(), [_, m] = R.useState(), [j, X] = R.useState(""), [w, q] = R.useState(0);
  if (R.useEffect(() => {
    let T = !0;
    async function I() {
      const J = (await f.history()).slice().sort((nt, Mt) => Mt.id - nt.id), V = [];
      for (let nt = 0; nt < J.length; nt += 4) {
        if (!T) return;
        const Mt = await Promise.all(
          J.slice(nt, nt + 4).map(async (P) => P.problemSlug && P.code !== void 0 ? P : { ...P, ...await f.submission(P.id) })
        );
        V.push(...Mt.filter((P) => !v || P.problemSlug === v)), T && V.length && m([...V]);
      }
      T && m(V);
    }
    return I().catch((J) => {
      T && X(J.message);
    }), () => {
      T = !1;
    };
  }, [f, v, w]), j)
    return /* @__PURE__ */ c.jsxs("p", { role: "alert", children: [
      j,
      " ",
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            X(""), q(w + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!_) return /* @__PURE__ */ c.jsx("p", { role: "status", children: "Loading submissions…" });
  const ct = _.filter(
    (T) => (!b || T.language === b) && (!N || T.verdict === N) && T.problemSlug?.replaceAll("-", " ").toLowerCase().includes(B.trim().toLowerCase())
  );
  return /* @__PURE__ */ c.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !v && /* @__PURE__ */ c.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: B,
          onChange: (T) => U(T.target.value)
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: b,
          onChange: (T) => r(T.target.value),
          children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "All languages" }),
            [...new Set(_.map((T) => T.language))].map((T) => /* @__PURE__ */ c.jsx("option", { value: T, children: Fi[T]?.[0] || T }, T))
          ]
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: N,
          onChange: (T) => M(T.target.value),
          children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(_.map((T) => T.verdict))].map((T) => /* @__PURE__ */ c.jsx("option", { children: T }, T))
          ]
        }
      )
    ] }),
    ct.length ? /* @__PURE__ */ c.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ c.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
        /* @__PURE__ */ c.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ c.jsx("th", { children: "Language" }),
        /* @__PURE__ */ c.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ c.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ c.jsx("tbody", { children: ct.map((T) => /* @__PURE__ */ c.jsxs(R.Fragment, { children: [
        /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("td", { children: /* @__PURE__ */ c.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": T.id === H,
              onClick: () => L(H === T.id ? void 0 : T.id),
              children: [
                "#",
                T.id,
                " ",
                T.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ c.jsx("td", { children: Fi[T.language]?.[0] || T.language }),
          /* @__PURE__ */ c.jsx("td", { children: T.verdict }),
          /* @__PURE__ */ c.jsx("td", { children: T.createdAt ? new Date(T.createdAt).toLocaleString() : "—" })
        ] }),
        T.id === H && /* @__PURE__ */ c.jsx("tr", { children: /* @__PURE__ */ c.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ c.jsx("a", { href: "#problem/" + T.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ c.jsx("pre", { children: T.code })
        ] }) })
      ] }, T.id)) })
    ] }) }) : /* @__PURE__ */ c.jsxs("p", { children: [
      _.length ? "No matching submissions." : "No submissions yet.",
      " ",
      /* @__PURE__ */ c.jsx("a", { href: "#problems", children: "Browse problems →" })
    ] })
  ] });
}
const ea = {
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
}, Ry = {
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
}, wy = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", tree: "Node*", list: "ListNode*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", tree: "Node*", list: "ListNode*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", tree: "Node", list: "ListNode" }
};
function Yh(f, v) {
  const { args: b } = ea[f];
  if (v === "JS") return "function solve(" + b + `) {
    
}`;
  if (v === "PYTHON") return "def solve(" + b + `):
    pass`;
  const [r, ...N] = Ry[f], M = v === "JAVA", B = v === "C", U = wy[v], H = b.split(", ").map((L, _) => {
    const m = N[_];
    return B && m === "array" ? "int *" + L + ", int length" : (U[m] || m) + " " + L;
  }).join(", ");
  return (M ? "public static " : "") + (U[r] || r) + " solve(" + H + `) {
    
}`;
}
let Bh;
function Uy() {
  return Bh ??= new Promise((f, v) => {
    const b = document.createElement("link");
    b.rel = "stylesheet", b.href = "assets/monaco.css", b.onload = () => f(), b.onerror = () => {
      Bh = void 0, b.remove(), v(Error("Styles unavailable"));
    }, document.head.append(b);
  });
}
function Hy(f) {
  const v = Math.floor(f / 60), b = f % 60;
  return String(v).padStart(2, "0") + ":" + String(b).padStart(2, "0");
}
function Yy({
  item: f,
  catalog: v = [],
  user: b,
  guest: r,
  api: N,
  children: M,
  submit: B
}) {
  const { slug: U } = f, [H, L] = R.useState(!1), [_, m] = R.useState(
    "code"
  ), [j, X] = R.useState(44), [w, q] = R.useState(62), [ct, T] = R.useState(!1), [I, J] = R.useState("JS"), [V, nt] = R.useState(
    "cases"
  ), [Mt, P] = R.useState(0), [Y, ot] = R.useState(""), [Z, at] = R.useState(!1), [ft, _t] = R.useState(0), [k, ut] = R.useState(null), O = R.useRef(null), D = R.useRef(0), K = Cy(r ? "guest" : "account:" + b, U, I), it = () => Object.hasOwn(ea, U) ? Yh(U, I) : "", [tt, gt] = R.useState(() => Hh(K, it())), [vt, mt] = R.useState(
    r ? "Preview: code isn't graded here. Drafts stay in this browser." : "Drafts stay in this browser."
  ), d = R.useRef(tt), C = R.useRef(null);
  R.useEffect(() => {
    const G = Object.hasOwn(ea, U) ? Yh(U, I) : "", bt = Hh(K, G);
    d.current = bt, gt(bt), C.current?.(bt);
  }, [K, U, I]), R.useEffect(() => {
    O.current?.focus({ preventScroll: !0 });
    let G = Date.now();
    const bt = () => {
      G = Date.now();
    }, Gt = ["keydown", "pointerdown", "wheel", "input"];
    Gt.forEach((Ue) => document.addEventListener(Ue, bt));
    const ge = setInterval(() => {
      !document.hidden && Date.now() - G < 6e4 && (D.current++, _t((Ue) => Ue + 1));
    }, 1e3);
    return () => {
      clearInterval(ge), Gt.forEach((Ue) => document.removeEventListener(Ue, bt));
    };
  }, []), R.useEffect(() => {
    if (!ct) return;
    const G = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar"
    );
    G.forEach((Gt) => Gt.inert = !0);
    const bt = (Gt) => {
      Gt.key === "Escape" && !Gt.defaultPrevented && T(!1);
    };
    return document.addEventListener("keydown", bt), () => {
      document.removeEventListener("keydown", bt), G.forEach((Gt) => Gt.inert = !1);
    };
  }, [ct]);
  const lt = (G) => X(Math.max(26, Math.min(62, Math.round(G)))), et = (G) => q(Math.max(32, Math.min(78, Math.round(G)))), xt = ea[U], Et = xt?.example || "", [Nt, W] = Et.includes(" → ") ? Et.split(" → ") : [Et, ""], rt = v.findIndex((G) => G.slug === U), ve = rt > 0 ? v[rt - 1] : null, Nl = rt >= 0 && rt < v.length - 1 ? v[rt + 1] : null;
  function zl(G) {
    d.current = G, gt(G), mt(
      Dy(K, G) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  async function we() {
    if (!tt.trim() || tt.length > 5e4)
      return nt("results"), m("result"), mt("Enter 1–50,000 characters.");
    const G = V === "custom" && Y.trim() ? Y.trim() : Nt;
    if (V === "custom" && Y.trim())
      try {
        JSON.parse(Y);
      } catch {
        return nt("results"), m("result"), mt("Custom input must be valid JSON.");
      }
    if (nt("results"), m("result"), r) {
      ut({
        status: "preview",
        input: G || "—",
        output: "Preview: code isn't graded here",
        expected: W || "—"
      }), mt("Preview: code isn't graded here.");
      return;
    }
    at(!0), mt("Running…");
    const bt = performance.now();
    try {
      const Gt = await B(tt, I, D.current), ge = Math.max(1, Math.round(performance.now() - bt));
      D.current = 0;
      const Ue = Gt.toUpperCase().includes("ACCEPTED");
      ut({
        status: Ue ? "pass" : "fail",
        input: G || "—",
        output: Gt,
        expected: W || "All tests pass",
        runtimeMs: ge
      }), mt(Gt);
    } catch (Gt) {
      ut({
        status: "fail",
        input: G || "—",
        output: String(Gt),
        expected: W || "—"
      }), mt(String(Gt));
    } finally {
      at(!1);
    }
  }
  async function $t() {
    if (!tt.trim() || tt.length > 5e4)
      return nt("results"), m("result"), mt("Enter 1–50,000 characters.");
    at(!0), nt("results"), m("result"), mt("Submitting…");
    const G = performance.now();
    try {
      const bt = await B(tt, I, D.current), Gt = Math.max(1, Math.round(performance.now() - G));
      if (D.current = 0, L(!1), r)
        ut({
          status: "preview",
          input: Nt || "—",
          output: "Preview: code isn't graded here",
          expected: W || "—"
        });
      else {
        const ge = bt.toUpperCase().includes("ACCEPTED");
        ut({
          status: ge ? "pass" : "fail",
          input: Nt || "—",
          output: bt,
          expected: W || "All tests pass",
          runtimeMs: Gt
        });
      }
      mt(
        bt + (d.current !== tt ? " Submitted the previous draft." : "")
      );
    } catch (bt) {
      mt(String(bt));
    } finally {
      at(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: "studio-bar", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "studio-nav", children: [
        /* @__PURE__ */ c.jsx("a", { className: "action secondary", href: "#problems", children: "Problem list" }),
        /* @__PURE__ */ c.jsxs("div", { className: "studio-pager", "aria-label": "Problem navigation", children: [
          ve ? /* @__PURE__ */ c.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + ve.slug,
              "aria-label": "Previous problem: " + ve.title,
              title: "Prev: " + ve.title,
              children: "←"
            }
          ) : /* @__PURE__ */ c.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "←" }),
          Nl ? /* @__PURE__ */ c.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + Nl.slug,
              "aria-label": "Next problem: " + Nl.title,
              title: "Next: " + Nl.title,
              children: "→"
            }
          ) : /* @__PURE__ */ c.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "→" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "studio-actions", children: [
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: "action secondary",
            id: "run",
            disabled: Z,
            onClick: we,
            children: "Run"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: "primary action",
            id: "submit",
            disabled: Z,
            onClick: $t,
            children: r ? "Save attempt" : "Submit"
          }
        )
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "studio-timer", "aria-label": "Session timer", children: /* @__PURE__ */ c.jsx("span", { children: Hy(ft) }) })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "mobile-tabs", role: "tablist", "aria-label": "Studio views", children: [
      ["problem", "Problem"],
      ["code", "Code"],
      ["result", "Result"]
    ].map(([G, bt]) => /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        className: "action",
        "aria-selected": _ === G,
        onClick: () => m(G),
        children: bt
      },
      G
    )) }),
    /* @__PURE__ */ c.jsxs(
      "div",
      {
        id: "split",
        "data-mobile-tab": _,
        style: {
          "--left": j + "%",
          "--editor-h": w + "%"
        },
        children: [
          /* @__PURE__ */ c.jsxs("article", { className: "panel studio-left", children: [
            /* @__PURE__ */ c.jsx("div", { className: "tools compact-tabs", children: ["Description", "Submissions"].map((G, bt) => /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                className: "action",
                "aria-pressed": H === !!bt,
                onClick: () => L(!!bt),
                children: G
              },
              G
            )) }),
            /* @__PURE__ */ c.jsx("h1", { ref: O, tabIndex: -1, id: "title", children: f.title }),
            H ? /* @__PURE__ */ c.jsx(Ph, { api: N, slug: U }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsxs("div", { className: "problem-tags", children: [
                /* @__PURE__ */ c.jsx("span", { className: f.difficulty, children: f.difficulty }),
                xt?.topic && /* @__PURE__ */ c.jsx("span", { className: "topic-pill", children: xt.topic }),
                /* @__PURE__ */ c.jsxs("span", { id: "limits", children: [
                  f.timeLimitMs,
                  " ms · ",
                  f.memoryLimitMb,
                  " MB"
                ] })
              ] }),
              /* @__PURE__ */ c.jsx("div", { id: "statement", children: f.statement }),
              f.examples && /* @__PURE__ */ c.jsxs("div", { className: "problem-meta", children: [
                /* @__PURE__ */ c.jsx("p", { className: "kicker", children: "Examples" }),
                /* @__PURE__ */ c.jsx("pre", { children: f.examples })
              ] }),
              f.constraints && /* @__PURE__ */ c.jsxs("div", { className: "problem-meta", children: [
                /* @__PURE__ */ c.jsx("p", { className: "kicker", children: "Constraints" }),
                /* @__PURE__ */ c.jsx("pre", { children: f.constraints })
              ] }),
              Et && !f.examples && /* @__PURE__ */ c.jsxs("p", { id: "example", children: [
                "Example · ",
                Et
              ] })
            ] }),
            /* @__PURE__ */ c.jsx("div", { id: "match", children: M })
          ] }),
          /* @__PURE__ */ c.jsx(
            "div",
            {
              role: "separator",
              tabIndex: 0,
              "aria-orientation": "vertical",
              "aria-valuemin": 26,
              "aria-valuemax": 62,
              "aria-valuenow": j,
              id: "divider",
              "aria-label": "Resize problem panel",
              onPointerDown: (G) => G.currentTarget.setPointerCapture(G.pointerId),
              onPointerMove: (G) => {
                if (!G.currentTarget.hasPointerCapture(G.pointerId)) return;
                const bt = G.currentTarget.parentElement.getBoundingClientRect();
                lt(100 * (G.clientX - bt.left) / bt.width);
              },
              onKeyDown: (G) => {
                ["ArrowLeft", "ArrowRight"].includes(G.key) && (G.preventDefault(), lt(j + (G.key === "ArrowLeft" ? -2 : 2)));
              }
            }
          ),
          /* @__PURE__ */ c.jsxs("div", { id: "right-pane", children: [
            /* @__PURE__ */ c.jsx("section", { id: "editor", className: "panel" + (ct ? " full" : ""), children: /* @__PURE__ */ c.jsx(
              By,
              {
                lang: I,
                language: J,
                slug: U,
                full: ct,
                expand: T,
                busy: Z,
                code: tt,
                edit: zl,
                initial: it,
                current: d,
                sync: C,
                notify: mt
              },
              I
            ) }),
            /* @__PURE__ */ c.jsx(
              "div",
              {
                role: "separator",
                tabIndex: 0,
                "aria-orientation": "horizontal",
                "aria-valuemin": 32,
                "aria-valuemax": 78,
                "aria-valuenow": w,
                id: "h-divider",
                "aria-label": "Resize editor and console",
                onPointerDown: (G) => G.currentTarget.setPointerCapture(G.pointerId),
                onPointerMove: (G) => {
                  if (!G.currentTarget.hasPointerCapture(G.pointerId)) return;
                  const bt = G.currentTarget.parentElement.getBoundingClientRect();
                  et(100 * (G.clientY - bt.top) / bt.height);
                },
                onKeyDown: (G) => {
                  ["ArrowUp", "ArrowDown"].includes(G.key) && (G.preventDefault(), et(w + (G.key === "ArrowUp" ? -3 : 3)));
                }
              }
            ),
            /* @__PURE__ */ c.jsxs("section", { id: "cases-panel", className: "panel", children: [
              /* @__PURE__ */ c.jsxs("div", { className: "tools compact-tabs", children: [
                /* @__PURE__ */ c.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": V === "cases",
                    onClick: () => nt("cases"),
                    children: "Test cases"
                  }
                ),
                /* @__PURE__ */ c.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": V === "custom",
                    onClick: () => nt("custom"),
                    children: "Custom input"
                  }
                ),
                /* @__PURE__ */ c.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": V === "results",
                    onClick: () => nt("results"),
                    children: "Results"
                  }
                ),
                r && /* @__PURE__ */ c.jsx("span", { className: "preview-note", children: "Preview: code isn't graded here" }),
                /* @__PURE__ */ c.jsx("a", { href: "#history", className: "ml-auto", children: "My submissions →" })
              ] }),
              V === "cases" ? /* @__PURE__ */ c.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ c.jsx("div", { className: "case-tabs", children: /* @__PURE__ */ c.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": Mt === 0,
                    onClick: () => P(0),
                    children: "Case 1"
                  }
                ) }),
                /* @__PURE__ */ c.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ c.jsxs("div", { children: [
                    /* @__PURE__ */ c.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ c.jsx("pre", { children: Nt || "—" })
                  ] }),
                  /* @__PURE__ */ c.jsxs("div", { children: [
                    /* @__PURE__ */ c.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ c.jsx("pre", { children: W || "—" })
                  ] })
                ] })
              ] }) : V === "custom" ? /* @__PURE__ */ c.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ c.jsxs("label", { className: "kicker", htmlFor: "custom-input", children: [
                  "Custom JSON input (",
                  xt?.args || "args",
                  ")"
                ] }),
                /* @__PURE__ */ c.jsx(
                  "textarea",
                  {
                    id: "custom-input",
                    rows: 3,
                    spellCheck: !1,
                    placeholder: "Enter JSON arguments...",
                    value: Y,
                    onChange: (G) => ot(G.target.value)
                  }
                )
              ] }) : /* @__PURE__ */ c.jsxs("div", { className: "case-box", children: [
                k && /* @__PURE__ */ c.jsxs("div", { className: "result-head", children: [
                  /* @__PURE__ */ c.jsx("span", { className: "verdict-pill " + k.status, children: k.status === "pass" ? "Passed" : k.status === "fail" ? "Needs fix" : "Preview" }),
                  k.runtimeMs !== void 0 && /* @__PURE__ */ c.jsxs("span", { className: "runtime-pill", children: [
                    "Runtime: ",
                    k.runtimeMs,
                    " ms"
                  ] })
                ] }),
                /* @__PURE__ */ c.jsx("p", { id: "result", role: "status", children: vt }),
                k && /* @__PURE__ */ c.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ c.jsxs("div", { children: [
                    /* @__PURE__ */ c.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ c.jsx("pre", { children: k.input })
                  ] }),
                  /* @__PURE__ */ c.jsxs("div", { children: [
                    /* @__PURE__ */ c.jsx("span", { className: "kicker", children: "Your output" }),
                    /* @__PURE__ */ c.jsx("pre", { children: k.output })
                  ] }),
                  /* @__PURE__ */ c.jsxs("div", { children: [
                    /* @__PURE__ */ c.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ c.jsx("pre", { children: k.expected })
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
function By({
  lang: f,
  language: v,
  slug: b,
  full: r,
  expand: N,
  busy: M,
  code: B,
  edit: U,
  initial: H,
  current: L,
  sync: _,
  notify: m
}) {
  const [j, X] = R.useState(!1), w = R.useRef(null), q = R.useRef(null);
  R.useEffect(() => {
    let T = !0, I;
    const J = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        J
      ),
      Uy(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([V]) => {
      if (!T) return;
      const nt = V.mount(
        w.current,
        L.current,
        f,
        U,
        () => q.current?.click()
      );
      _.current = nt.set, I = nt.dispose, X(!0);
    }).catch(() => {
      T && m("Basic editor active. Download and submit still work.");
    }), () => {
      T = !1, I?.();
    };
  }, []);
  const ct = Fi[f][1];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: "tools editor-toolbar", children: [
      /* @__PURE__ */ c.jsx(
        "select",
        {
          id: "lang",
          disabled: M,
          "aria-label": "Programming language",
          value: f,
          onChange: (T) => v(T.target.value),
          children: Object.entries(Fi).map(([T, I]) => /* @__PURE__ */ c.jsx("option", { value: T, children: I[0] }, T))
        }
      ),
      /* @__PURE__ */ c.jsxs("span", { id: "filename", children: [
        "solution.",
        ct
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "icon-group", children: [
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": "Copy code",
            title: "Copy code",
            onClick: async () => {
              try {
                await navigator.clipboard.writeText(B), m("Code copied.");
              } catch {
                m("Clipboard unavailable. Copy manually.");
              }
            },
            children: /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ c.jsx("rect", { x: "9", y: "9", width: "11", height: "11", rx: "2" }),
              /* @__PURE__ */ c.jsx("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
            ] })
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": "Reset to starter code",
            title: "Reset code",
            onClick: () => {
              confirm("Replace this draft with starter code?") && (U(H()), _.current?.(H()));
            },
            children: /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ c.jsx("path", { d: "M3 12a9 9 0 1 0 3-6.7L3 8" }),
              /* @__PURE__ */ c.jsx("path", { d: "M3 3v5h5" })
            ] })
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            ref: q,
            "aria-label": "Download solution",
            title: "Download solution",
            onClick: () => {
              const T = document.createElement("a");
              T.download = b + "." + ct, T.href = URL.createObjectURL(
                new Blob([B], { type: "text/plain" })
              ), T.click(), setTimeout(() => URL.revokeObjectURL(T.href), 1e4);
            },
            children: /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("path", { d: "M12 3v12m0 0-4-4m4 4 4-4M4 19h16" }) })
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": r ? "Exit fullscreen" : "Fullscreen editor",
            title: r ? "Exit fullscreen" : "Fullscreen",
            "aria-pressed": r,
            onClick: () => N(!r),
            children: /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: r ? /* @__PURE__ */ c.jsx("path", { d: "M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" }) : /* @__PURE__ */ c.jsx("path", { d: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" }) })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("div", { ref: w, id: "monaco", hidden: !j }),
    /* @__PURE__ */ c.jsx(
      "textarea",
      {
        id: "source",
        hidden: j,
        "aria-label": "Solution",
        spellCheck: !1,
        value: B,
        maxLength: 5e4,
        onChange: (T) => U(T.target.value)
      }
    )
  ] });
}
function Ly({
  name: f,
  self: v,
  winner: b,
  sample: r
}) {
  return /* @__PURE__ */ c.jsxs("details", { children: [
    /* @__PURE__ */ c.jsxs("summary", { children: [
      f,
      v ? " (you)" : ""
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 flex-wrap py-2", children: [
      /* @__PURE__ */ c.jsx("img", { width: 36, src: "assets/byte.svg", alt: "" }),
      /* @__PURE__ */ c.jsx("strong", { children: f }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        r ? "Sample badges" : "Match badges",
        " ·",
        " ",
        b ? "Round winner" : "Contender"
      ] })
    ] })
  ] });
}
function Lh({
  room: f,
  request: v,
  update: b,
  compact: r
}) {
  const [N, M] = R.useState(""), [B, U] = R.useState(""), [H, L] = R.useState(!1), _ = f.rounds.length - 1, m = f.rounds.findLastIndex(
    (J) => J.some((V) => V.seat >= 0)
  ), [j, X] = R.useState(null);
  R.useEffect(() => X(null), [_, f.code]);
  const w = j ?? m, q = f.rounds[w]?.find((J) => J.seat >= 0), ct = Math.max(0, Math.ceil(((q?.end || 0) - f.now) / 1e3)), T = q && !q.finished && _ === w;
  async function I(J) {
    if (!H) {
      L(!0);
      try {
        b(
          await v({
            action: "chat",
            room: f.code,
            round: w,
            help: J,
            text: J ? "Could I get a hint?" : N
          })
        ), J || M((V) => V === N ? "" : V), U("");
      } catch (V) {
        U(String(V));
      } finally {
        L(!1);
      }
    }
  }
  return /* @__PURE__ */ c.jsxs("div", { className: "match", children: [
    !r && /* @__PURE__ */ c.jsx(
      gu,
      {
        label: (f.size > 2 ? "Tournament" : "1v1 battle") + " · " + (f.sample ? "Simulation · No live players" : "Local room"),
        title: f.title || "Battle room"
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: "matchHead my-3 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ c.jsxs("strong", { children: [
        f.sample ? "Sample · " : "Room ",
        /* @__PURE__ */ c.jsx("code", { children: f.code })
      ] }),
      T && /* @__PURE__ */ c.jsxs("b", { children: [
        q.overtime ? "Overtime · " : "",
        String(Math.floor(ct / 60)).padStart(2, "0"),
        ":",
        String(ct % 60).padStart(2, "0")
      ] }),
      !r && /* @__PURE__ */ c.jsx("button", { className: "action", onClick: () => b(null), children: "Leave view" })
    ] }),
    q ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      f.finished && /* @__PURE__ */ c.jsx("h2", { children: f.champion ? f.champion + " wins!" : "Draw" }),
      f.size > 2 && !r && f.rounds.map((J, V) => /* @__PURE__ */ c.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          "Round ",
          V + 1,
          " / ",
          Math.log2(f.size),
          " ·",
          " ",
          J.length === 1 ? "Final" : J.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        J.map((nt, Mt) => /* @__PURE__ */ c.jsxs("p", { children: [
          nt.players.join(" vs "),
          " ·",
          " ",
          nt.winner ? nt.winner + (J.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          nt.seat >= 0 && /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action",
              onClick: () => X(V),
              "aria-pressed": w === V,
              children: "View round"
            }
          )
        ] }, Mt))
      ] }, V)),
      /* @__PURE__ */ c.jsx("div", { className: "scores my-6 grid grid-cols-2 gap-2", children: q.players.map((J, V) => /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(
          Ly,
          {
            name: J,
            sample: !!f.sample,
            self: q.seat === V,
            winner: q.winner === J
          }
        ),
        /* @__PURE__ */ c.jsx("br", {}),
        q.scores[V],
        " ",
        f.sample ? "sample points" : "tests passed",
        " ·",
        " ",
        q.tries[V],
        " ",
        q.tries[V] === 1 ? "try" : "tries"
      ] }, V)) }),
      T && !r && /* @__PURE__ */ c.jsxs("a", { className: "action primary", href: "#problem/" + q.slug, children: [
        "Open ",
        q.slug.replaceAll("-", " "),
        " →"
      ] }),
      r && /* @__PURE__ */ c.jsx("a", { href: f.size > 2 ? "#tournaments" : "#battles", children: f.size > 2 ? "View bracket & next round →" : "View room →" }),
      /* @__PURE__ */ c.jsx("h3", { children: T ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ c.jsxs("p", { children: [
        f.sample ? "Simulated chat · " : "",
        T ? "Ask for a nudge without leaving your code." : "Compare approaches, complexity and edge cases here."
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "messages max-h-52 overflow-auto", role: "log", children: q.messages.map((J, V) => /* @__PURE__ */ c.jsxs("p", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: J.from }),
        " ",
        J.help ? " · Hint request · " : " · ",
        J.text
      ] }, V)) }),
      /* @__PURE__ */ c.jsxs(
        "form",
        {
          onSubmit: (J) => {
            J.preventDefault(), N.trim() && I(!1);
          },
          children: [
            /* @__PURE__ */ c.jsx(
              "input",
              {
                "aria-label": "Message opponent",
                placeholder: T ? "Share an approach…" : "Discuss your solution…",
                maxLength: 320,
                value: N,
                onChange: (J) => M(J.target.value)
              }
            ),
            /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
              /* @__PURE__ */ c.jsx("button", { className: "action", disabled: H || !N.trim(), children: "Send" }),
              T && /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  className: "action",
                  disabled: H,
                  onClick: (J) => {
                    J.detail < 2 && I(!0);
                  },
                  children: "Ask for help"
                }
              )
            ] })
          ]
        }
      ),
      B && /* @__PURE__ */ c.jsx("p", { role: "alert", children: B })
    ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsxs("h2", { children: [
        "Waiting for players · ",
        f.players.length,
        "/",
        f.size
      ] }),
      /* @__PURE__ */ c.jsx("p", { children: "Share the code with another local player. The timer starts when everyone joins." }),
      /* @__PURE__ */ c.jsx("p", { children: f.players.join("  /  ") })
    ] })
  ] });
}
function qy({
  tournament: f,
  request: v,
  catalog: b,
  stats: r,
  join: N,
  recent: M
}) {
  const [B, U] = R.useState(""), [H, L] = R.useState(!1);
  async function _(j) {
    L(!0), U("");
    try {
      N(await v({ action: "event", series: j }));
    } catch (X) {
      U(String(X));
    } finally {
      L(!1);
    }
  }
  async function m(j) {
    j.preventDefault();
    const X = Object.fromEntries(new FormData(j.currentTarget));
    L(!0), U("");
    try {
      N(
        await v(
          X.room ? { action: "join", room: String(X.room).trim().toUpperCase() } : {
            ...X,
            action: "create",
            size: Number(X.size),
            minutes: Number(X.minutes)
          }
        )
      );
    } catch (w) {
      U(String(w));
    } finally {
      L(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      gu,
      {
        label: (f ? "Knockout series" : "Head to head") + " · " + r.name,
        title: f ? "Tournaments" : "1v1 battles"
      }
    ),
    r.sample && /* @__PURE__ */ c.jsx("div", { className: "sample-note", children: "Guest mode · Simulated opponents, chat and results" }),
    /* @__PURE__ */ c.jsx("p", { children: f ? "Run a four- or eight-player bracket. Each round brings a new problem." : "Same problem. Same clock. Ask your opponent for a hint whenever you need one." }),
    !f && /* @__PURE__ */ c.jsx(
      "button",
      {
        className: "action primary",
        disabled: H,
        onClick: () => _("quick"),
        children: r.sample ? "Play a sample match →" : "Find an opponent →"
      }
    ),
    f && /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("h2", { children: "Open events" }),
      /* @__PURE__ */ c.jsxs("p", { children: [
        r.sample ? "Play a simulated bracket." : "Join the next open bracket.",
        " ",
        r.sample ? "Sample events start with Mirror Check." : "The opening problem rotates each week or month.",
        " ",
        "Rounds last 15 minutes. Four players play two rounds, eight play three."
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
        /* @__PURE__ */ c.jsx(
          "button",
          {
            className: "action",
            disabled: H,
            onClick: () => _("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            className: "action",
            disabled: H,
            onClick: () => _("monthly"),
            children: "Monthly Masters · 8 players"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ c.jsxs("form", { className: "panel", onSubmit: m, children: [
        /* @__PURE__ */ c.jsx("h2", { children: f ? "Host a private cup" : "Challenge a friend" }),
        f ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Event or college name",
            /* @__PURE__ */ c.jsx(
              "input",
              {
                name: "title",
                required: !0,
                maxLength: 50,
                placeholder: "Friday campus cup"
              }
            )
          ] }),
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Players",
            /* @__PURE__ */ c.jsxs("select", { name: "size", children: [
              /* @__PURE__ */ c.jsx("option", { children: "4" }),
              /* @__PURE__ */ c.jsx("option", { children: "8" })
            ] })
          ] })
        ] }) : /* @__PURE__ */ c.jsx("input", { type: "hidden", name: "size", value: "2" }),
        /* @__PURE__ */ c.jsxs("label", { children: [
          "Opening problem",
          /* @__PURE__ */ c.jsx("select", { name: "slug", children: b.filter((j) => Object.hasOwn(ea, j.slug)).map((j) => /* @__PURE__ */ c.jsxs("option", { value: j.slug, children: [
            j.title,
            " · ",
            j.difficulty
          ] }, j.slug)) })
        ] }),
        /* @__PURE__ */ c.jsxs("label", { children: [
          "Round length",
          /* @__PURE__ */ c.jsx("select", { name: "minutes", defaultValue: "15", children: [5, 15, 30].map((j) => /* @__PURE__ */ c.jsxs("option", { value: j, children: [
            j,
            " minutes"
          ] }, j)) })
        ] }),
        /* @__PURE__ */ c.jsx("button", { className: "action primary", disabled: H, children: "Create room →" })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsxs("form", { className: "panel", onSubmit: m, children: [
          /* @__PURE__ */ c.jsx("h2", { children: "Join with a code" }),
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Room code",
            /* @__PURE__ */ c.jsx(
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
          /* @__PURE__ */ c.jsx("button", { className: "action", disabled: H, children: "Join room →" }),
          /* @__PURE__ */ c.jsx("p", { children: r.sample ? "Try CAFE2026 for a sample room. Opponents and results are simulated." : "Share your code with a signed-in player." })
        ] }),
        /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
          /* @__PURE__ */ c.jsx("h2", { children: "Match rules" }),
          /* @__PURE__ */ c.jsxs("p", { children: [
            r.sample ? "Save an attempt to preview a win. No code is graded." : "Any of the five languages. First full pass wins.",
            " ",
            "At timeout the most tests passed wins. Ties",
            " ",
            f ? "extend the round by two minutes." : "end in a draw."
          ] })
        ] })
      ] })
    ] }),
    B && /* @__PURE__ */ c.jsx("p", { role: "alert", children: B }),
    /* @__PURE__ */ c.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ c.jsxs("p", { children: [
      r.sample ? "Sample rooms" : "Your rooms",
      " · This session"
    ] }),
    M.some((j) => j.size > 2 === f) ? M.filter((j) => j.size > 2 === f).map((j) => /* @__PURE__ */ c.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: H,
        onClick: async () => {
          L(!0);
          try {
            N(await v({ action: "state", room: j.code }));
          } catch (X) {
            U(String(X));
          } finally {
            L(!1);
          }
        },
        children: [
          j.title || "Room",
          " · ",
          j.code,
          " ·",
          " ",
          j.finished ? j.champion || "Draw" : "Resume"
        ]
      },
      j.code
    )) : /* @__PURE__ */ c.jsx("p", { children: "No recent matches yet." }),
    /* @__PURE__ */ c.jsx("h2", { children: r.sample ? "Sample standings" : "Standings" }),
    r.ranking.length ? r.ranking.map((j, X) => /* @__PURE__ */ c.jsxs("div", { className: "timeRow", children: [
      "#",
      X + 1,
      " ",
      j.name,
      /* @__PURE__ */ c.jsxs("span", { children: [
        j.wins,
        " wins"
      ] }),
      X === 0 ? "Champion" : ""
    ] }, X)) : /* @__PURE__ */ c.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const Qf = (f) => Math.floor(f / 60) + "m " + Math.floor(f % 60) + "s", bn = (f) => new Date(f).toLocaleDateString("sv-SE"), Gy = (f, v) => v ? Math.round(100 * f / v) + "%" : "—", Vf = (f) => f.verdict === "ACCEPTED";
function Xy({ stats: f, catalog: v }) {
  const b = f.attempts.filter((T) => T.verdict !== "SAVED"), r = new Set(b.filter(Vf).map((T) => T.slug)), N = new Set(b.map((T) => T.slug)), M = (T) => T.reduce((I, J) => I + J.seconds, 0), B = /* @__PURE__ */ new Date(), U = /* @__PURE__ */ new Map();
  for (const T of b) U.set(bn(T.at), (U.get(bn(T.at)) || 0) + 1);
  let H = 0;
  for (U.has(bn(B)) || B.setDate(B.getDate() - 1); U.has(bn(B)); )
    H++, B.setDate(B.getDate() - 1);
  const L = v.reduce((T, I) => {
    const J = ea[I.slug]?.topic || "Other";
    return (T[J] ??= []).push(I), T;
  }, {}), _ = Object.entries(L).map(([T, I]) => {
    const J = b.filter((V) => I.some((nt) => nt.slug === V.slug));
    return {
      name: T,
      items: I,
      attempts: J,
      rate: J.filter(Vf).length / (J.length || 1)
    };
  }), m = _.filter((T) => T.attempts.length && T.rate < 1).sort((T, I) => T.rate - I.rate)[0], j = /* @__PURE__ */ new Date(), X = Array.from(
    { length: 14 },
    (T, I) => bn(
      new Date(j.getFullYear(), j.getMonth(), j.getDate() - 13 + I)
    )
  ), w = (T) => Gy(T.filter(Vf).length, T.length), q = (T) => w(
    b.filter((I) => X.slice(T, T + 7).includes(bn(I.at)))
  ), ct = [
    ["Solved", r.size + " / " + v.length],
    ["Success rate", w(b)],
    [
      "Avg. per problem",
      N.size ? Qf(M(b) / N.size) : "—"
    ],
    ["Active streak", H + (H === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(gu, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ c.jsxs("p", { children: [
      b.length ? b.length + (b.length === 1 ? " graded submission · " : " graded submissions · ") + Qf(M(b)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      f.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: ct.map(([T, I]) => /* @__PURE__ */ c.jsxs("div", { children: [
      T,
      /* @__PURE__ */ c.jsx("strong", { children: I })
    ] }, T)) }),
    /* @__PURE__ */ c.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ c.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ c.jsx("div", { className: "bars", children: X.map((T) => /* @__PURE__ */ c.jsxs("div", { title: T + " · " + (U.get(T) || 0), children: [
          /* @__PURE__ */ c.jsx("small", { children: U.get(T) || "" }),
          /* @__PURE__ */ c.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (U.get(T) || 0) / Math.max(1, ...U.values())
                )
              }
            }
          ),
          /* @__PURE__ */ c.jsx("small", { children: T.slice(-2) })
        ] }, T)) }),
        /* @__PURE__ */ c.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          q(0),
          " → latest 7 days",
          " ",
          q(7)
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("h2", { children: "Topic accuracy" }),
        _.map((T) => /* @__PURE__ */ c.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ c.jsx("span", { children: T.name }),
          /* @__PURE__ */ c.jsx("progress", { max: 1, value: T.rate }),
          w(T.attempts)
        ] }, T.name)),
        m && /* @__PURE__ */ c.jsxs(
          "a",
          {
            href: "#problem/" + (m.items.find((T) => !r.has(T.slug)) || m.items[0]).slug,
            children: [
              "Review ",
              m.name,
              " →"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("h2", { children: "Achievements" }),
    /* @__PURE__ */ c.jsx("a", { href: "#profile", children: "Badge collection →" }),
    /* @__PURE__ */ c.jsx("p", { children: [
      r.size && "First solve",
      H >= 3 && "Three-day streak",
      f.wins && "Match winner",
      f.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ c.jsx("h2", { children: "Time by problem" }),
    v.map((T) => /* @__PURE__ */ c.jsxs("a", { className: "timeRow", href: "#problem/" + T.slug, children: [
      T.title,
      /* @__PURE__ */ c.jsx("span", { children: r.has(T.slug) ? "Solved" : N.has(T.slug) ? "Attempted" : "Unsolved" }),
      Qf(M(b.filter((I) => I.slug === T.slug)))
    ] }, T.slug)),
    /* @__PURE__ */ c.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const Qy = (f) => f.verdict === "ACCEPTED";
function Vy({ stats: f, catalog: v }) {
  const b = f.custom || {}, [r, N] = R.useState(f.sample && b.name || f.name), [M, B] = R.useState(f.sample && b.icon || "byte"), U = new Set(f.attempts.filter(Qy).map((L) => L.slug)), H = [
    ["terminal", "First commit", "Submit a solution", f.attempts.length],
    ["mountain", "Summit", "Solve three problems", U.size >= 3],
    ["byte", "Duelist", "Win a match", f.wins],
    ["disk", "Cup holder", "Win a tournament", f.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      v.length && U.size === v.length
    ]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("div", { className: "kicker", children: f.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ c.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + M + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("h1", { children: r.trim() || "Guest" }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          U.size,
          " solved · ",
          f.wins,
          " wins · ",
          f.cups,
          " ",
          f.cups === 1 ? "cup" : "cups"
        ] })
      ] })
    ] }),
    f.sample && /* @__PURE__ */ c.jsxs("div", { className: "tools my-4", children: [
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Display name",
        " ",
        /* @__PURE__ */ c.jsx(
          "input",
          {
            maxLength: 22,
            value: r,
            onChange: (L) => {
              N(L.target.value), b.name = L.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((L) => /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + L,
          "aria-pressed": L === M,
          onClick: () => {
            B(L), b.icon = L;
          },
          children: /* @__PURE__ */ c.jsx("img", { alt: "", width: "26", src: "assets/" + L + ".svg" })
        },
        L
      ))
    ] }),
    /* @__PURE__ */ c.jsxs("details", { className: "panel my-4", children: [
      /* @__PURE__ */ c.jsx("summary", { children: "Public card preview" }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ c.jsx("img", { src: "assets/" + M + ".svg", alt: "", width: 48 }),
        /* @__PURE__ */ c.jsx("strong", { children: r.trim() || "Guest" })
      ] }),
      /* @__PURE__ */ c.jsxs("p", { children: [
        f.sample ? "Sample badges · " : "",
        H.filter((L) => L[3]).map((L) => L[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ c.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ c.jsxs("h2", { children: [
      "Badge collection · ",
      H.filter((L) => L[3]).length,
      "/",
      H.length
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "awards", children: H.map(([L, _, m, j]) => /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + L + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ c.jsx("h3", { children: _ }),
      /* @__PURE__ */ c.jsx("p", { children: m }),
      /* @__PURE__ */ c.jsx("strong", { children: j ? "Unlocked" : "Locked" })
    ] }, _)) }),
    /* @__PURE__ */ c.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function qh(f, { code: v, title: b, size: r, champion: N, finished: M }) {
  return [
    { code: v, title: b, size: r, champion: N, finished: M },
    ...f.filter((B) => B.code !== v)
  ].slice(0, 12);
}
const Zy = [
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
function Ky(f) {
  const v = f.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(v) ? v : Zy.find((b) => b === v) ?? "home";
}
let ec = "";
const la = [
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
let Sn = [];
function t0() {
  ec = "Guest", t1(), Jf("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), Jf("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function Jf(f, v, b, r = !1) {
  Sn.unshift({
    id: Sn.length + 1,
    problemSlug: f,
    language: v,
    code: b,
    verdict: r ? "SAMPLE" : "GUEST",
    createdAt: r ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const Jy = async () => la, ky = (f) => la.some((v) => v.slug === f);
async function e0(f) {
  const v = la.find((b) => b.slug === f);
  if (!v) throw Error("This problem is unavailable in guest mode.");
  return v;
}
async function l0(f, v, b, r = "GUEST") {
  await e0(f), Jf(f, v, b), Sn[0].verdict = r;
}
const Fy = async () => Sn.slice(), Wy = async (f) => Sn.find((v) => v.id === f), $y = () => {
}, Iy = async () => {
};
function kf() {
  ec = "", Sn = [], $i.clear(), Tl = null;
}
let Tl;
const $i = /* @__PURE__ */ new Map(), Py = [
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
function t1() {
  $i.clear();
  const f = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1].map((v, b) => ({
    slug: la[v].slug,
    seconds: 180 + b * 34,
    at: Date.now() - (13 - b) * 864e5,
    verdict: v === 3 || b % 4 === 0 ? "WRONG_ANSWER" : "ACCEPTED"
  }));
  Tl = {
    custom: {},
    sample: !0,
    name: "Guest",
    wins: 5,
    cups: 1,
    attempts: f,
    ranking: [{ name: "Akira", wins: 12 }, { name: "Mika", wins: 9 }, { name: "Guest", wins: 5 }, { name: "Kai", wins: 3 }]
  };
}
function a0(f, v, b) {
  f.rounds.push(Array.from({ length: v.length / 2 }, (r, N) => {
    const M = v.slice(N * 2, N * 2 + 2);
    return {
      players: M,
      seat: N ? -1 : 0,
      slug: b,
      end: Date.now() + f.duration,
      scores: N ? [4, 2] : [0, 2],
      tries: N ? [2, 1] : [0, 1],
      winner: N ? M[0] : null,
      finished: !!N,
      messages: N ? [] : [{ from: M[1], text: "Need a hint? Just ask." }]
    };
  }));
}
function Gh(f, v) {
  const b = f.rounds.at(-1), r = b[0];
  if (r.finished = !0, r.winner = r.players[v ? 0 : 1], v && b.length > 1) {
    const N = (la.findIndex((M) => M.slug === r.slug) + 1) % la.length;
    a0(f, b.map((M) => M.winner), la[N].slug);
  } else
    f.finished = !0, f.champion = v ? "Guest" : r.winner, v && (Tl.wins++, f.size > 2 && Tl.cups++, Tl.ranking.find((N) => N.name === "Guest").wins++, Tl.ranking.sort((N, M) => M.wins - N.wins));
}
function e1(f) {
  if (f.action === "stats") return { ...structuredClone(Tl), custom: Tl.custom };
  let v = $i.get(f.room);
  if (f.action === "join" && !v && f.room !== "CAFE2026") throw Error("Use CAFE2026 for a sample room.");
  if (["create", "event"].includes(f.action) || f.action === "join" && !v) {
    const b = f.size || (f.series === "monthly" ? 8 : f.series === "weekly" ? 4 : 2), r = ["Guest", "Akira", "Mika", "Kai", "Ren", "Aya", "Rio", "Yuki"].slice(0, b), N = f.room || crypto.randomUUID().slice(0, 8).toUpperCase();
    v = {
      sample: !0,
      size: b,
      code: N,
      players: r,
      title: f.title || (b === 2 ? "Rooftop duel" : "Midnight cup"),
      rounds: [],
      duration: (f.minutes || 15) * 6e4
    }, a0(v, r, f.slug || "mirror-check"), $i.set(N, v);
  }
  if (v && !v.finished && Date.now() >= v.rounds.at(-1)[0].end && Gh(v, !1), f.action === "attempt") {
    const b = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (v) {
      const r = v.rounds.at(-1)[0];
      if (v.finished || f.round !== v.rounds.length - 1 || f.slug !== r.slug) throw Error("Round ended. Open the bracket.");
      r.tries[0]++, r.scores[0] = 4, Gh(v, !0);
    }
    return Tl.attempts.push({ slug: f.slug, at: Date.now(), seconds: f.seconds, verdict: "SAVED" }), b;
  }
  if (!v) throw Error("Guest room expired.");
  if (f.action === "chat") {
    const b = v.rounds[f.round][0];
    b.messages.push({ from: "Guest", text: f.text, help: f.help }, {
      from: b.players[1],
      text: f.help ? Py[la.findIndex((r) => r.slug === b.slug)] : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...v, now: Date.now() });
}
const l1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: e1,
  checkExpiry: $y,
  clearSession: kf,
  history: Fy,
  listProblems: Jy,
  logout: Iy,
  problem: e0,
  startGuest: t0,
  submission: Wy,
  submit: l0,
  get username() {
    return ec;
  },
  validSlug: ky
}, Symbol.toStringTag, { value: "Module" }));
function a1(f) {
  return window.addEventListener("hashchange", f), () => window.removeEventListener("hashchange", f);
}
const Ji = () => Ky(location.hash), n1 = {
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
function u1() {
  const f = R.useSyncExternalStore(a1, Ji), v = f.startsWith("problem/") ? "studio" : f, [b, r] = R.useState(!1), [N, M] = R.useState(0), B = { paused: b, toggle: () => r((J) => !J) }, [U, H] = R.useState("visitor"), [L, _] = R.useState(""), [m, j] = R.useState(!1), X = R.useRef("problems"), w = R.useRef(null), q = v === "signup" || v === "login", ct = !q && v !== "home";
  R.useEffect(() => {
    U === "visitor" && ct && f === Ji() && (t0(), H("guest")), (v === "guest" || q && U === "account") && location.replace("#problems"), document.title = (n1[v] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), w.current?.focus({ preventScroll: !0 });
  }, [f, v, ct, q, U]), R.useEffect(() => {
    const J = () => {
      X.current = ["login", "signup", "guest", "home"].includes(Ji()) ? "problems" : Ji(), j(!1), _("Your session expired. Log in again to continue."), H("visitor"), location.replace("#login");
    }, V = () => j(!0);
    return window.addEventListener("signed-out", J), window.addEventListener("session-warning", V), window.addEventListener("pageshow", za), document.addEventListener("visibilitychange", za), () => {
      window.removeEventListener("signed-out", J), window.removeEventListener("session-warning", V), window.removeEventListener("pageshow", za), document.removeEventListener("visibilitychange", za);
    };
  }, []);
  const T = U === "guest";
  function I() {
    T && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (T ? kf() : (Wh().catch(() => {
    }), Pi()), H("visitor"), _(""), j(!1), X.current = "problems", location.replace(T ? "#home" : "#login"));
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (J) => {
          J.preventDefault(), w.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ c.jsx(
      My,
      {
        page: v,
        session: {
          username: T ? ec : Ii,
          guest: T,
          onLogout: I
        }
      }
    ),
    /* @__PURE__ */ c.jsxs("main", { ref: w, id: "main", tabIndex: -1, children: [
      m && /* @__PURE__ */ c.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      v === "home" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx(Ny, { motion: B }),
        /* @__PURE__ */ c.jsx(hy, { paused: b })
      ] }),
      q && /* @__PURE__ */ c.jsx(
        zy,
        {
          motion: B,
          signup: v === "signup",
          notice: L,
          done: (J) => {
            if (J) {
              _("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            kf(), H("account"), _(""), location.hash = X.current, X.current = "problems";
          }
        },
        v
      ),
      U !== "visitor" && /* @__PURE__ */ c.jsx(
        i1,
        {
          sample: T,
          route: f,
          page: v,
          onCelebrate: () => M((J) => J + 1)
        },
        U
      )
    ] }),
    /* @__PURE__ */ c.jsx(Oy, { trigger: N, paused: b })
  ] });
}
function i1({
  sample: f,
  route: v,
  page: b,
  onCelebrate: r
}) {
  const N = f ? l1 : jy, [M, B] = R.useState(null), [U, H] = R.useState([]), [L, _] = R.useState(""), [m, j] = R.useState(""), [X, w] = R.useState(0), [q, ct] = R.useState(), T = R.useRef(!0), I = R.useRef(/* @__PURE__ */ new Set()), J = R.useRef(!0), V = R.useRef(null);
  R.useEffect(
    () => () => {
      J.current = !1;
    },
    []
  );
  const nt = async (k) => {
    const ut = await N.arena(k, "");
    if (!J.current) throw Error("Session ended.");
    return ut;
  };
  function Mt(k) {
    const ut = k?.rounds.at(-1)?.find((D) => D.seat >= 0), O = V.current?.rounds.at(-1)?.find((D) => D.seat >= 0);
    k && ut?.finished && ut.winner === N.username && (V.current?.code !== k.code || !O?.finished) && r(), V.current = k, B(k), _(""), k && H((D) => qh(D, k));
  }
  R.useEffect(() => {
    if (!M) return;
    let k = !0, ut;
    async function O() {
      try {
        const D = await nt({ action: "state", room: M.code });
        k && Mt(D);
      } catch (D) {
        k && (_(String(D)), ut = window.setTimeout(O, 3e3));
      }
    }
    return ut = window.setTimeout(O, M.finished ? 2500 : 1e3), () => {
      k = !1, clearTimeout(ut);
    };
  }, [M]), R.useEffect(() => {
    let k = !0;
    j(""), ct(void 0);
    async function ut() {
      if (b === "studio") {
        const [O, D] = await Promise.all([
          N.problem(v.slice(8)),
          N.listProblems().catch(() => [])
        ]);
        k && ct({ route: v, item: O, catalog: D });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        b
      )) {
        const [O, D] = await Promise.all([
          N.listProblems(),
          Promise.resolve().then(() => N.arena({ action: "stats" }, "")).catch((K) => {
            if (b !== "problems") throw K;
          })
        ]);
        k && (T.current = !!D, ct({ route: v, catalog: O, stats: D }));
      }
    }
    return ut().catch((O) => {
      k && j(String(O));
    }), () => {
      k = !1;
    };
  }, [b, v, X, N]);
  const P = M?.rounds.at(-1)?.find((k) => k.seat >= 0);
  async function Y(k, ut, O) {
    const D = v.slice(8), K = M && P && !P.finished && P.slug === D;
    if (Object.hasOwn(ea, D) && (T.current || K)) {
      const it = await N.arena(
        {
          action: "attempt",
          slug: D,
          code: k,
          language: ut,
          seconds: O,
          ...K ? { room: M.code, round: M.rounds.length - 1 } : {}
        },
        ""
      );
      if (!J.current) throw Error("Session ended.");
      if (f && await l0(D, ut, k, "UNGRADED"), K)
        try {
          const tt = await nt({ action: "state", room: M.code });
          B(
            (gt) => gt?.code === tt.code && gt.now <= tt.now ? tt : gt
          ), H((gt) => qh(gt, tt));
        } catch {
          _("Waiting for a room update…");
        }
      return f ? K ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded." : (it.verdict === "ACCEPTED" && r(), it.verdict.replaceAll("_", " ") + " · " + it.passed + "/" + it.total + " tests passed.");
    }
    return await N.submit(D, ut, k), I.current.add(D), "Saved without grading.";
  }
  if (b === "history")
    return /* @__PURE__ */ c.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ c.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ c.jsx(gu, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ c.jsx("p", { children: f ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ c.jsx(Ph, { api: N })
    ] });
  if (["home", "login", "signup", "guest"].includes(b)) return null;
  if (m)
    return /* @__PURE__ */ c.jsxs("p", { className: "page", role: "alert", children: [
      m,
      " ",
      /* @__PURE__ */ c.jsx("button", { className: "action", onClick: () => w(X + 1), children: "Retry" })
    ] });
  if (!q || q.route !== v)
    return /* @__PURE__ */ c.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: ot, stats: Z, item: at } = q, ft = { request: nt, update: Mt };
  if (at)
    return /* @__PURE__ */ c.jsx("section", { id: "studio", className: "page", children: /* @__PURE__ */ c.jsx(
      Yy,
      {
        item: at,
        catalog: ot,
        api: N,
        guest: f,
        user: N.username,
        submit: Y,
        children: M && P?.slug === at.slug && /* @__PURE__ */ c.jsx(Lh, { room: M, compact: !0, ...ft })
      },
      v
    ) });
  if (b === "problems")
    return /* @__PURE__ */ c.jsxs("section", { className: "page", id: "library", children: [
      /* @__PURE__ */ c.jsx(gu, { label: "Problem library", title: "Practice" }),
      /* @__PURE__ */ c.jsx(
        _y,
        {
          guest: f,
          ready: !!Z,
          rows: ot.map((k) => {
            const ut = Z?.attempts.filter((O) => O.slug === k.slug);
            return {
              ...k,
              topic: ea[k.slug]?.topic || "Other",
              status: ut ? ut.some((O) => O.verdict === "ACCEPTED") ? "Solved" : ut.length || I.current.has(k.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!Z) return null;
  const _t = b === "tournaments";
  return /* @__PURE__ */ c.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ c.jsx("div", { id: "connection", role: "status", children: L }),
    b === "dashboard" ? /* @__PURE__ */ c.jsx(Xy, { stats: Z, catalog: ot }) : b === "profile" ? /* @__PURE__ */ c.jsx(Vy, { stats: Z, catalog: ot }) : M && M.size > 2 === _t ? /* @__PURE__ */ c.jsx(Lh, { room: M, ...ft }) : /* @__PURE__ */ c.jsx(
      qy,
      {
        request: nt,
        recent: U,
        tournament: _t,
        stats: Z,
        catalog: ot,
        join: (k) => {
          Mt(k), location.hash = k.size > 2 ? "tournaments" : "battles";
        }
      },
      b
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : sy.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ c.jsx(u1, {}));
