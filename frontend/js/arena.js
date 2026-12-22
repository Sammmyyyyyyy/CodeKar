var Bf = { exports: {} }, hu = {};
var jh;
function ey() {
  if (jh) return hu;
  jh = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), v = /* @__PURE__ */ Symbol.for("react.fragment");
  function S(r, N, O) {
    var Y = null;
    if (O !== void 0 && (Y = "" + O), N.key !== void 0 && (Y = "" + N.key), "key" in N) {
      O = {};
      for (var H in N)
        H !== "key" && (O[H] = N[H]);
    } else O = N;
    return N = O.ref, {
      $$typeof: f,
      type: r,
      key: Y,
      ref: N !== void 0 ? N : null,
      props: O
    };
  }
  return hu.Fragment = v, hu.jsx = S, hu.jsxs = S, hu;
}
var Th;
function ly() {
  return Th || (Th = 1, Bf.exports = ey()), Bf.exports;
}
var c = ly(), Yf = { exports: {} }, ht = {};
var Nh;
function ay() {
  if (Nh) return ht;
  Nh = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), v = /* @__PURE__ */ Symbol.for("react.portal"), S = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), N = /* @__PURE__ */ Symbol.for("react.profiler"), O = /* @__PURE__ */ Symbol.for("react.consumer"), Y = /* @__PURE__ */ Symbol.for("react.context"), H = /* @__PURE__ */ Symbol.for("react.forward_ref"), B = /* @__PURE__ */ Symbol.for("react.suspense"), L = /* @__PURE__ */ Symbol.for("react.memo"), _ = /* @__PURE__ */ Symbol.for("react.lazy"), m = /* @__PURE__ */ Symbol.for("react.activity"), T = /* @__PURE__ */ Symbol.for("react.view_transition"), X = Symbol.iterator;
  function U(d) {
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
  }, ut = Object.assign, b = {};
  function $(d, D, lt) {
    this.props = d, this.context = D, this.refs = b, this.updater = lt || K;
  }
  $.prototype.isReactComponent = {}, $.prototype.setState = function(d, D) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, D, "setState");
  }, $.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function nt() {
  }
  nt.prototype = $.prototype;
  function at(d, D, lt) {
    this.props = d, this.context = D, this.refs = b, this.updater = lt || K;
  }
  var ft = at.prototype = new nt();
  ft.constructor = at, ut(ft, $.prototype), ft.isPureReactComponent = !0;
  var At = Array.isArray;
  function F() {
  }
  var M = { H: null, A: null, T: null, S: null }, Q = Object.prototype.hasOwnProperty;
  function q(d, D, lt) {
    var et = lt.ref;
    return {
      $$typeof: f,
      type: d,
      key: D,
      ref: et !== void 0 ? et : null,
      props: lt
    };
  }
  function P(d, D) {
    return q(d.type, D, d.props);
  }
  function rt(d) {
    return typeof d == "object" && d !== null && d.$$typeof === f;
  }
  function Ct(d) {
    var D = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(lt) {
      return D[lt];
    });
  }
  var J = /\/+/g;
  function it(d, D) {
    return typeof d == "object" && d !== null && d.key != null ? Ct("" + d.key) : D.toString(36);
  }
  function C(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(F, F) : (d.status = "pending", d.then(
          function(D) {
            d.status === "pending" && (d.status = "fulfilled", d.value = D);
          },
          function(D) {
            d.status === "pending" && (d.status = "rejected", d.reason = D);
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
  function R(d, D, lt, et, xt) {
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
              return Nt = d._init, R(
                Nt(d._payload),
                D,
                lt,
                et,
                xt
              );
          }
      }
    if (Nt)
      return xt = xt(d), Nt = et === "" ? "." + it(d, 0) : et, At(xt) ? (lt = "", Nt != null && (lt = Nt.replace(J, "$&/") + "/"), R(xt, D, lt, "", function(ve) {
        return ve;
      })) : xt != null && (rt(xt) && (xt = P(
        xt,
        lt + (xt.key == null || d && d.key === xt.key ? "" : ("" + xt.key).replace(
          J,
          "$&/"
        ) + "/") + Nt
      )), D.push(xt)), 1;
    Nt = 0;
    var W = et === "" ? "." : et + ":";
    if (At(d))
      for (var ot = 0; ot < d.length; ot++)
        et = d[ot], Et = W + it(et, ot), Nt += R(
          et,
          D,
          lt,
          Et,
          xt
        );
    else if (ot = U(d), typeof ot == "function")
      for (d = ot.call(d), ot = 0; !(et = d.next()).done; )
        et = et.value, Et = W + it(et, ot++), Nt += R(
          et,
          D,
          lt,
          Et,
          xt
        );
    else if (Et === "object") {
      if (typeof d.then == "function")
        return R(
          C(d),
          D,
          lt,
          et,
          xt
        );
      throw D = String(d), Error(
        "Objects are not valid as a React child (found: " + (D === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : D) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Nt;
  }
  function Z(d, D, lt) {
    if (d == null) return d;
    var et = [], xt = 0;
    return R(d, et, "", "", function(Et) {
      return D.call(lt, Et, xt++);
    }), et;
  }
  function ct(d) {
    if (d._status === -1) {
      var D = d._result, lt = D();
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
      var D = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
        error: d
      });
      if (!window.dispatchEvent(D)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", d);
      return;
    }
    console.error(d);
  };
  function gt(d) {
    var D = M.T, lt = {};
    lt.types = D !== null ? D.types : null, M.T = lt;
    try {
      var et = d(), xt = M.S;
      xt !== null && xt(lt, et), typeof et == "object" && et !== null && typeof et.then == "function" && et.then(F, tt);
    } catch (Et) {
      tt(Et);
    } finally {
      D !== null && lt.types !== null && (D.types = lt.types), M.T = D;
    }
  }
  function vt(d) {
    var D = M.T;
    if (D !== null) {
      var lt = D.types;
      lt === null ? D.types = [d] : lt.indexOf(d) === -1 && lt.push(d);
    } else gt(vt.bind(null, d));
  }
  var mt = {
    map: Z,
    forEach: function(d, D, lt) {
      Z(
        d,
        function() {
          D.apply(this, arguments);
        },
        lt
      );
    },
    count: function(d) {
      var D = 0;
      return Z(d, function() {
        D++;
      }), D;
    },
    toArray: function(d) {
      return Z(d, function(D) {
        return D;
      }) || [];
    },
    only: function(d) {
      if (!rt(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return ht.Activity = m, ht.Children = mt, ht.Component = $, ht.Fragment = S, ht.Profiler = N, ht.PureComponent = at, ht.StrictMode = r, ht.Suspense = B, ht.ViewTransition = T, ht.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = M, ht.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return M.H.useMemoCache(d);
    }
  }, ht.addTransitionType = vt, ht.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, ht.cacheSignal = function() {
    return null;
  }, ht.cloneElement = function(d, D, lt) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var et = ut({}, d.props), xt = d.key;
    if (D != null)
      for (Et in D.key !== void 0 && (xt = "" + D.key), D)
        !Q.call(D, Et) || Et === "key" || Et === "__self" || Et === "__source" || Et === "ref" && D.ref === void 0 || (et[Et] = D[Et]);
    var Et = arguments.length - 2;
    if (Et === 1) et.children = lt;
    else if (1 < Et) {
      for (var Nt = Array(Et), W = 0; W < Et; W++)
        Nt[W] = arguments[W + 2];
      et.children = Nt;
    }
    return q(d.type, xt, et);
  }, ht.createContext = function(d) {
    return d = {
      $$typeof: Y,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: O,
      _context: d
    }, d;
  }, ht.createElement = function(d, D, lt) {
    var et, xt = {}, Et = null;
    if (D != null)
      for (et in D.key !== void 0 && (Et = "" + D.key), D)
        Q.call(D, et) && et !== "key" && et !== "__self" && et !== "__source" && (xt[et] = D[et]);
    var Nt = arguments.length - 2;
    if (Nt === 1) xt.children = lt;
    else if (1 < Nt) {
      for (var W = Array(Nt), ot = 0; ot < Nt; ot++)
        W[ot] = arguments[ot + 2];
      xt.children = W;
    }
    if (d && d.defaultProps)
      for (et in Nt = d.defaultProps, Nt)
        xt[et] === void 0 && (xt[et] = Nt[et]);
    return q(d, Et, xt);
  }, ht.createRef = function() {
    return { current: null };
  }, ht.forwardRef = function(d) {
    return { $$typeof: H, render: d };
  }, ht.isValidElement = rt, ht.lazy = function(d) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: d },
      _init: ct
    };
  }, ht.memo = function(d, D) {
    return {
      $$typeof: L,
      type: d,
      compare: D === void 0 ? null : D
    };
  }, ht.startTransition = gt, ht.unstable_useCacheRefresh = function() {
    return M.H.useCacheRefresh();
  }, ht.use = function(d) {
    return M.H.use(d);
  }, ht.useActionState = function(d, D, lt) {
    return M.H.useActionState(d, D, lt);
  }, ht.useCallback = function(d, D) {
    return M.H.useCallback(d, D);
  }, ht.useContext = function(d) {
    return M.H.useContext(d);
  }, ht.useDebugValue = function() {
  }, ht.useDeferredValue = function(d, D) {
    return M.H.useDeferredValue(d, D);
  }, ht.useEffect = function(d, D) {
    return M.H.useEffect(d, D);
  }, ht.useEffectEvent = function(d) {
    return M.H.useEffectEvent(d);
  }, ht.useId = function() {
    return M.H.useId();
  }, ht.useImperativeHandle = function(d, D, lt) {
    return M.H.useImperativeHandle(d, D, lt);
  }, ht.useInsertionEffect = function(d, D) {
    return M.H.useInsertionEffect(d, D);
  }, ht.useLayoutEffect = function(d, D) {
    return M.H.useLayoutEffect(d, D);
  }, ht.useMemo = function(d, D) {
    return M.H.useMemo(d, D);
  }, ht.useOptimistic = function(d, D) {
    return M.H.useOptimistic(d, D);
  }, ht.useReducer = function(d, D, lt) {
    return M.H.useReducer(d, D, lt);
  }, ht.useRef = function(d) {
    return M.H.useRef(d);
  }, ht.useState = function(d) {
    return M.H.useState(d);
  }, ht.useSyncExternalStore = function(d, D, lt) {
    return M.H.useSyncExternalStore(
      d,
      D,
      lt
    );
  }, ht.useTransition = function() {
    return M.H.useTransition();
  }, ht.version = "19.3.1", ht;
}
var Mh;
function Ff() {
  return Mh || (Mh = 1, Yf.exports = ay()), Yf.exports;
}
var w = Ff(), Lf = { exports: {} }, vu = {}, qf = { exports: {} }, Gf = {};
var zh;
function ny() {
  return zh || (zh = 1, (function(f) {
    function v(C, R) {
      var Z = C.length;
      C.push(R);
      t: for (; 0 < Z; ) {
        var ct = Z - 1 >>> 1, tt = C[ct];
        if (0 < N(tt, R))
          C[ct] = R, C[Z] = tt, Z = ct;
        else break t;
      }
    }
    function S(C) {
      return C.length === 0 ? null : C[0];
    }
    function r(C) {
      if (C.length === 0) return null;
      var R = C[0], Z = C.pop();
      if (Z !== R) {
        C[0] = Z;
        t: for (var ct = 0, tt = C.length, gt = tt >>> 1; ct < gt; ) {
          var vt = 2 * (ct + 1) - 1, mt = C[vt], d = vt + 1, D = C[d];
          if (0 > N(mt, Z))
            d < tt && 0 > N(D, mt) ? (C[ct] = D, C[d] = Z, ct = d) : (C[ct] = mt, C[vt] = Z, ct = vt);
          else if (d < tt && 0 > N(D, Z))
            C[ct] = D, C[d] = Z, ct = d;
          else break t;
        }
      }
      return R;
    }
    function N(C, R) {
      var Z = C.sortIndex - R.sortIndex;
      return Z !== 0 ? Z : C.id - R.id;
    }
    if (f.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var O = performance;
      f.unstable_now = function() {
        return O.now();
      };
    } else {
      var Y = Date, H = Y.now();
      f.unstable_now = function() {
        return Y.now() - H;
      };
    }
    var B = [], L = [], _ = 1, m = null, T = 3, X = !1, U = !1, K = !1, ut = !1, b = typeof setTimeout == "function" ? setTimeout : null, $ = typeof clearTimeout == "function" ? clearTimeout : null, nt = typeof setImmediate < "u" ? setImmediate : null;
    function at(C) {
      for (var R = S(L); R !== null; ) {
        if (R.callback === null) r(L);
        else if (R.startTime <= C)
          r(L), R.sortIndex = R.expirationTime, v(B, R);
        else break;
        R = S(L);
      }
    }
    function ft(C) {
      if (K = !1, at(C), !U)
        if (S(B) !== null)
          U = !0, At || (At = !0, rt());
        else {
          var R = S(L);
          R !== null && it(ft, R.startTime - C);
        }
    }
    var At = !1, F = -1, M = 5, Q = -1;
    function q() {
      return ut ? !0 : !(f.unstable_now() - Q < M);
    }
    function P() {
      if (ut = !1, At) {
        var C = f.unstable_now();
        Q = C;
        var R = !0;
        try {
          t: {
            U = !1, K && (K = !1, $(F), F = -1), X = !0;
            var Z = T;
            try {
              e: {
                for (at(C), m = S(B); m !== null && !(m.expirationTime > C && q()); ) {
                  var ct = m.callback;
                  if (typeof ct == "function") {
                    m.callback = null, T = m.priorityLevel;
                    var tt = ct(
                      m.expirationTime <= C
                    );
                    if (C = f.unstable_now(), typeof tt == "function") {
                      m.callback = tt, at(C), R = !0;
                      break e;
                    }
                    m === S(B) && r(B), at(C);
                  } else r(B);
                  m = S(B);
                }
                if (m !== null) R = !0;
                else {
                  var gt = S(L);
                  gt !== null && it(
                    ft,
                    gt.startTime - C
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
          R ? rt() : At = !1;
        }
      }
    }
    var rt;
    if (typeof nt == "function")
      rt = function() {
        nt(P);
      };
    else if (typeof MessageChannel < "u") {
      var Ct = new MessageChannel(), J = Ct.port2;
      Ct.port1.onmessage = P, rt = function() {
        J.postMessage(null);
      };
    } else
      rt = function() {
        b(P, 0);
      };
    function it(C, R) {
      F = b(function() {
        C(f.unstable_now());
      }, R);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(C) {
      C.callback = null;
    }, f.unstable_forceFrameRate = function(C) {
      0 > C || 125 < C ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : M = 0 < C ? Math.floor(1e3 / C) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return T;
    }, f.unstable_next = function(C) {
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
        return C();
      } finally {
        T = Z;
      }
    }, f.unstable_requestPaint = function() {
      ut = !0;
    }, f.unstable_runWithPriority = function(C, R) {
      switch (C) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          C = 3;
      }
      var Z = T;
      T = C;
      try {
        return R();
      } finally {
        T = Z;
      }
    }, f.unstable_scheduleCallback = function(C, R, Z) {
      var ct = f.unstable_now();
      switch (typeof Z == "object" && Z !== null ? (Z = Z.delay, Z = typeof Z == "number" && 0 < Z ? ct + Z : ct) : Z = ct, C) {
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
      return tt = Z + tt, C = {
        id: _++,
        callback: R,
        priorityLevel: C,
        startTime: Z,
        expirationTime: tt,
        sortIndex: -1
      }, Z > ct ? (C.sortIndex = Z, v(L, C), S(B) === null && C === S(L) && (K ? ($(F), F = -1) : K = !0, it(ft, Z - ct))) : (C.sortIndex = tt, v(B, C), U || X || (U = !0, At || (At = !0, rt()))), C;
    }, f.unstable_shouldYield = q, f.unstable_wrapCallback = function(C) {
      var R = T;
      return function() {
        var Z = T;
        T = R;
        try {
          return C.apply(this, arguments);
        } finally {
          T = Z;
        }
      };
    };
  })(Gf)), Gf;
}
var Ah;
function uy() {
  return Ah || (Ah = 1, qf.exports = ny()), qf.exports;
}
var Xf = { exports: {} }, fe = {};
var Oh;
function iy() {
  if (Oh) return fe;
  Oh = 1;
  var f = Ff();
  function v(_) {
    var m = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var T = 2; T < arguments.length; T++)
        m += "&args[]=" + encodeURIComponent(arguments[T]);
    }
    return "Minified React error #" + _ + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function S() {
  }
  var r = {
    d: {
      f: S,
      r: function() {
        throw Error(v(522));
      },
      D: S,
      C: S,
      L: S,
      m: S,
      X: S,
      S,
      M: S
    },
    p: 0,
    findDOMNode: null
  }, N = /* @__PURE__ */ Symbol.for("react.portal"), O = /* @__PURE__ */ Symbol.for("react.recoverable"), Y = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function H(_, m, T) {
    var X = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: N,
      key: X == null ? null : X === Y ? Y : "" + X,
      children: _,
      containerInfo: m,
      implementation: T
    };
  }
  var B = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function L(_, m) {
    if (_ === "font") return "";
    if (typeof m == "string")
      return m === "use-credentials" ? m : "";
  }
  return fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, fe.browser = function(_) {
    return { $$typeof: O, _reason: _ };
  }, fe.createPortal = function(_, m) {
    var T = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11)
      throw Error(v(299));
    return H(_, m, null, T);
  }, fe.flushSync = function(_) {
    var m = B.T, T = r.p;
    try {
      if (B.T = null, r.p = 2, _) return _();
    } finally {
      B.T = m, r.p = T, r.d.f();
    }
  }, fe.preconnect = function(_, m) {
    typeof _ == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, r.d.C(_, m));
  }, fe.prefetchDNS = function(_) {
    typeof _ == "string" && r.d.D(_);
  }, fe.preinit = function(_, m) {
    if (typeof _ == "string" && m && typeof m.as == "string") {
      var T = m.as, X = L(T, m.crossOrigin), U = typeof m.integrity == "string" ? m.integrity : void 0, K = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
      T === "style" ? r.d.S(
        _,
        typeof m.precedence == "string" ? m.precedence : void 0,
        {
          crossOrigin: X,
          integrity: U,
          fetchPriority: K
        }
      ) : T === "script" && r.d.X(_, {
        crossOrigin: X,
        integrity: U,
        fetchPriority: K,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0
      });
    }
  }, fe.preinitModule = function(_, m) {
    if (typeof _ == "string")
      if (typeof m == "object" && m !== null) {
        if (m.as == null || m.as === "script") {
          var T = L(
            m.as,
            m.crossOrigin
          );
          r.d.M(_, {
            crossOrigin: T,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
            nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
          });
        }
      } else m == null && r.d.M(_);
  }, fe.preload = function(_, m) {
    if (typeof _ == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
      var T = m.as, X = L(T, m.crossOrigin);
      r.d.L(_, T, {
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
        var T = L(m.as, m.crossOrigin);
        r.d.m(_, {
          as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
          crossOrigin: T,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
        });
      } else r.d.m(_);
  }, fe.requestFormReset = function(_) {
    r.d.r(_);
  }, fe.unstable_batchedUpdates = function(_, m) {
    return _(m);
  }, fe.useFormState = function(_, m, T) {
    return B.H.useFormState(_, m, T);
  }, fe.useFormStatus = function() {
    return B.H.useHostTransitionStatus();
  }, fe.version = "19.3.1", fe;
}
var Ch;
function Qh() {
  if (Ch) return Xf.exports;
  Ch = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (v) {
        console.error(v);
      }
  }
  return f(), Xf.exports = iy(), Xf.exports;
}
var _h;
function cy() {
  if (_h) return vu;
  _h = 1;
  var f = uy(), v = Ff(), S = Qh();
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
  function O(t) {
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
  function B(t) {
    if (O(t) !== t)
      throw Error(r(188));
  }
  function L(t) {
    var e = t.alternate;
    if (!e) {
      if (e = O(t), e === null) throw Error(r(188));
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
          if (u === l) return B(n), t;
          if (u === a) return B(n), e;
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
  function U(t) {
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
        throw Error(r(559));
    }
  }
  var b = null, $ = null;
  function nt(t, e, l) {
    return t === l ? !0 : t === e ? (b = t, !0) : !1;
  }
  function at(t, e, l) {
    return t === l ? ($ = t, !1) : t === e ? ($ !== null && (b = t), !0) : !1;
  }
  function ft(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function At(t, e, l) {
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
  var F = Object.assign, M = /* @__PURE__ */ Symbol.for("react.element"), Q = /* @__PURE__ */ Symbol.for("react.transitional.element"), q = /* @__PURE__ */ Symbol.for("react.portal"), P = /* @__PURE__ */ Symbol.for("react.fragment"), rt = /* @__PURE__ */ Symbol.for("react.strict_mode"), Ct = /* @__PURE__ */ Symbol.for("react.profiler"), J = /* @__PURE__ */ Symbol.for("react.consumer"), it = /* @__PURE__ */ Symbol.for("react.context"), C = /* @__PURE__ */ Symbol.for("react.forward_ref"), R = /* @__PURE__ */ Symbol.for("react.suspense"), Z = /* @__PURE__ */ Symbol.for("react.suspense_list"), ct = /* @__PURE__ */ Symbol.for("react.memo"), tt = /* @__PURE__ */ Symbol.for("react.lazy"), gt = /* @__PURE__ */ Symbol.for("react.activity"), vt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), mt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), d = /* @__PURE__ */ Symbol.for("react.view_transition"), D = /* @__PURE__ */ Symbol.for("react.recoverable"), lt = Symbol.iterator;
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
      case P:
        return "Fragment";
      case Ct:
        return "Profiler";
      case rt:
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
        case q:
          return "Portal";
        case it:
          return t.displayName || "Context";
        case J:
          return (t._context.displayName || "Context") + ".Consumer";
        case C:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case ct:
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
  var Nt = Array.isArray, W = v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ot = S.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ve = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Nl = [], Ml = -1;
  function we(t) {
    return { current: t };
  }
  function $t(t) {
    0 > Ml || (t.current = Nl[Ml], Nl[Ml] = null, Ml--);
  }
  function G(t, e) {
    Ml++, Nl[Ml] = t.current, t.current = e;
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
  function Aa() {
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
  function zl(t) {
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
                } catch (V) {
                  var g = V;
                }
                Reflect.construct(t, [], A);
              } else {
                try {
                  A.call();
                } catch (V) {
                  g = V;
                }
                A = !1;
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
                  }), A = !0, new t();
                } finally {
                  A && (E !== void 0 ? Object.defineProperty(t.prototype, "props", E) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (V) {
                g = V;
              }
              (A = t()) && typeof A.catch == "function" && A.catch(function() {
              });
            }
          } catch (V) {
            if (V && g && typeof V.stack == "string")
              return [V.stack, g.stack];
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
                  var j = `
` + o[a].replace(" at new ", " at ");
                  return t.displayName && j.includes("<anonymous>") && (j = j.replace("<anonymous>", t.displayName)), j;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      nc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? zl(l) : "";
  }
  function u0(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return zl(t.type);
      case 16:
        return zl("Lazy");
      case 13:
        return t.child !== e && e !== null ? zl("Suspense Fallback") : zl("Suspense");
      case 19:
        return zl("SuspenseList");
      case 0:
      case 15:
        return uc(t.type, !1);
      case 11:
        return uc(t.type.render, !1);
      case 1:
        return uc(t.type, !0);
      case 31:
        return zl("Activity");
      case 30:
        return zl("ViewTransition");
      default:
        return "";
    }
  }
  function Pf(t) {
    try {
      var e = "", l = null;
      do
        e += u0(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var ic = Object.prototype.hasOwnProperty, cc = f.unstable_scheduleCallback, sc = f.unstable_cancelCallback, i0 = f.unstable_shouldYield, c0 = f.unstable_requestPaint, je = f.unstable_now, s0 = f.unstable_getCurrentPriorityLevel, tr = f.unstable_ImmediatePriority, er = f.unstable_UserBlockingPriority, Su = f.unstable_NormalPriority, f0 = f.unstable_LowPriority, lr = f.unstable_IdlePriority, r0 = f.log, o0 = f.unstable_setDisableYieldValue, xn = null, Te = null;
  function Al(t) {
    if (typeof r0 == "function" && o0(t), Te && typeof Te.setStrictMode == "function")
      try {
        Te.setStrictMode(xn, t);
      } catch {
      }
  }
  var Ne = Math.clz32 ? Math.clz32 : h0, d0 = Math.log, m0 = Math.LN2;
  function h0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (d0(t) / m0 | 0) | 0;
  }
  var xu = 256, Eu = 262144, ju = 4194304;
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
  function Tu(t, e, l) {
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
  function v0(t, e) {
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
    var t = ju;
    return ju <<= 1, (ju & 62914560) === 0 && (ju = 4194304), t;
  }
  function fc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function jn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function g0(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var s = t.entanglements, o = t.expirationTimes, p = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var j = 31 - Ne(l), A = 1 << j;
      s[j] = 0, o[j] = -1;
      var g = p[j];
      if (g !== null)
        for (p[j] = null, j = 0; j < g.length; j++) {
          var E = g[j];
          E !== null && (E.lane &= -536870913);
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
    var t = ot.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : gh(t.type));
  }
  function fr(t, e) {
    var l = ot.p;
    try {
      return ot.p = t, e();
    } finally {
      ot.p = l;
    }
  }
  var sl = Math.random().toString(36).slice(2), ae = "__reactFiber$" + sl, ye = "__reactProps$" + sl, Oa = "__reactContainer$" + sl, rr = "__reactEvents$" + sl, y0 = "__reactListeners$" + sl, p0 = "__reactHandles$" + sl, or = "__reactResources$" + sl, Tn = "__reactMarker$" + sl, Nu = "__reactLoad$" + sl;
  function Mu(t) {
    delete t[ae], delete t[ye], delete t[y0], delete t[p0];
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
  function Ca(t) {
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
  function _a(t) {
    var e = t[or];
    return e || (e = t[or] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Pt(t) {
    t[Tn] = !0;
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
  var b0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), vr = {}, gr = {};
  function S0(t) {
    return ic.call(gr, t) ? !0 : ic.call(vr, t) ? !1 : b0.test(t) ? gr[t] = !0 : (vr[t] = !0, !1);
  }
  var _t = !1;
  function yr() {
    var t = _t;
    return _t = !1, t;
  }
  function zu(t, e, l) {
    if (S0(e))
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
  function Au(t, e, l) {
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
  function Me(t) {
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
  function x0(t, e, l) {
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
      t._valueTracker = x0(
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
  var E0 = /[\n"\\]/g;
  function He(t) {
    return t.replace(
      E0,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function mc(t, e, l, a, n, u, i, s) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Me(e)) : t.value !== "" + Me(e) && (t.value = "" + Me(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? i === "number" && t.value == e ? hc(t, Me(t.value)) : hc(t, Me(e)) : l != null ? hc(t, Me(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.name = "" + Me(s) : t.removeAttribute("name");
  }
  function Sr(t, e, l, a, n, u, i, s) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        dc(t);
        return;
      }
      l = l != null ? "" + Me(l) : "", e = e != null ? "" + Me(e) : l, s || e === t.value || (t.value = e), t.defaultValue = e;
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
      for (l = "" + Me(l), e = null, n = 0; n < t.length; n++) {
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
    if (e != null && (e = "" + Me(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Me(l) : "";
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
    l = Me(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), dc(t);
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
  var j0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function jr(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || j0.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Tr(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(r(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", _t = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (jr(t, n, a), _t = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && jr(t, u, e[u]);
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
  ]), N0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ou(t) {
    return N0.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function $e() {
  }
  var gc = null;
  function yc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ua = null, Ha = null;
  function Nr(t) {
    var e = Ca(t);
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
  function Mr(t, e, l) {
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
  function Mn(t, e) {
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
      var zn = {};
      Object.defineProperty(zn, "passive", {
        get: function() {
          bc = !0;
        }
      }), window.addEventListener("test", zn, zn), window.removeEventListener("test", zn, zn);
    } catch {
      bc = !1;
    }
  var Ol = null, Sc = null, Cu = null;
  function zr() {
    if (Cu) return Cu;
    var t, e = Sc, l = e.length, a, n = "value" in Ol ? Ol.value : Ol.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === n[u - a]; a++) ;
    return Cu = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function _u(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Du() {
    return !0;
  }
  function Ar() {
    return !1;
  }
  function oe(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var s in t)
        t.hasOwnProperty(s) && (l = t[s], this[s] = l ? l(u) : u[s]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Du : Ar, this.isPropagationStopped = Ar, this;
    }
    return F(e.prototype, {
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
  var Cl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ru = oe(Cl), An = F({}, Cl, { view: 0, detail: 0 }), M0 = oe(An), xc, Ec, On, wu = F({}, An, {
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
    getModifierState: Tc,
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
  }), Or = oe(wu), z0 = F({}, wu, { dataTransfer: 0 }), A0 = oe(z0), O0 = F({}, An, { relatedTarget: 0 }), jc = oe(O0), C0 = F({}, Cl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), _0 = oe(C0), D0 = F({}, Cl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), R0 = oe(D0), w0 = F({}, Cl, { data: 0 }), Cr = oe(w0), U0 = {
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
  }, H0 = {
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
  }, B0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Y0(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = B0[t]) ? !!e[t] : !1;
  }
  function Tc() {
    return Y0;
  }
  var L0 = F({}, An, {
    key: function(t) {
      if (t.key) {
        var e = U0[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = _u(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? H0[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Tc,
    charCode: function(t) {
      return t.type === "keypress" ? _u(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? _u(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), q0 = oe(L0), G0 = F({}, wu, {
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
  }), _r = oe(G0), X0 = F({}, Cl, { submitter: 0 }), Q0 = oe(X0), V0 = F({}, An, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Tc
  }), Z0 = oe(V0), K0 = F({}, Cl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), J0 = oe(K0), k0 = F({}, wu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), F0 = oe(k0), W0 = F({}, Cl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), $0 = oe(W0), I0 = [9, 13, 27, 32], Nc = rl && "CompositionEvent" in window, Cn = null;
  rl && "documentMode" in document && (Cn = document.documentMode);
  var P0 = rl && "TextEvent" in window && !Cn, Dr = rl && (!Nc || Cn && 8 < Cn && 11 >= Cn), Rr = " ", wr = !1;
  function Ur(t, e) {
    switch (t) {
      case "keyup":
        return I0.indexOf(e.keyCode) !== -1;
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
  var Ba = !1;
  function tv(t, e) {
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
  function ev(t, e) {
    if (Ba)
      return t === "compositionend" || !Nc && Ur(t, e) ? (t = zr(), Cu = Sc = Ol = null, Ba = !1, t) : null;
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
  var lv = {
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
  function Br(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!lv[t.type] : e === "textarea";
  }
  function Yr(t, e, l, a) {
    Ua ? Ha ? Ha.push(a) : Ha = [a] : Ua = a, e = Ui(e, "onChange"), 0 < e.length && (l = new Ru(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var _n = null, Dn = null;
  function av(t) {
    Mm(t, 0);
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
    var Mc;
    if (rl) {
      var zc = "oninput" in document;
      if (!zc) {
        var Gr = document.createElement("div");
        Gr.setAttribute("oninput", "return;"), zc = typeof Gr.oninput == "function";
      }
      Mc = zc;
    } else Mc = !1;
    qr = Mc && (!document.documentMode || 9 < document.documentMode);
  }
  function Xr() {
    _n && (_n.detachEvent("onpropertychange", Qr), Dn = _n = null);
  }
  function Qr(t) {
    if (t.propertyName === "value" && Uu(Dn)) {
      var e = [];
      Yr(
        e,
        Dn,
        t,
        yc(t)
      ), Mr(av, e);
    }
  }
  function nv(t, e, l) {
    t === "focusin" ? (Xr(), _n = e, Dn = l, _n.attachEvent("onpropertychange", Qr)) : t === "focusout" && Xr();
  }
  function uv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Uu(Dn);
  }
  function iv(t, e) {
    if (t === "click") return Uu(e);
  }
  function cv(t, e) {
    if (t === "input" || t === "change")
      return Uu(e);
  }
  function sv(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var ze = typeof Object.is == "function" ? Object.is : sv;
  function Rn(t, e) {
    if (ze(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!ic.call(e, n) || !ze(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function Ac(t) {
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
    for (var e = Ac(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Ac(t.document);
    }
    return e;
  }
  function Oc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var fv = rl && "documentMode" in document && 11 >= document.documentMode, Ya = null, Cc = null, wn = null, _c = !1;
  function kr(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    _c || Ya == null || Ya !== Ac(a) || (a = Ya, "selectionStart" in a && Oc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), wn && Rn(wn, a) || (wn = a, a = Ui(Cc, "onSelect"), 0 < a.length && (e = new Ru(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = Ya)));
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
  var Wr = ca("animationend"), $r = ca("animationiteration"), Ir = ca("animationstart"), rv = ca("transitionrun"), ov = ca("transitionstart"), dv = ca("transitioncancel"), Pr = ca("transitionend"), to = /* @__PURE__ */ new Map(), Rc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Rc.push("scrollEnd");
  function Ze(t, e) {
    to.set(t, e), ua(e, [t]);
  }
  var mv = 0;
  function ol(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Fe.identifierPrefix;
    var l = mv++;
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
  }, Be = [], qa = 0, wc = 0;
  function Bu() {
    for (var t = qa, e = wc = qa = 0; e < t; ) {
      var l = Be[e];
      Be[e++] = null;
      var a = Be[e];
      Be[e++] = null;
      var n = Be[e];
      Be[e++] = null;
      var u = Be[e];
      if (Be[e++] = null, a !== null && n !== null) {
        var i = a.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n;
      }
      u !== 0 && lo(l, n, u);
    }
  }
  function Yu(t, e, l, a) {
    Be[qa++] = t, Be[qa++] = e, Be[qa++] = l, Be[qa++] = a, wc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Uc(t, e, l, a) {
    return Yu(t, e, l, a), Lu(t);
  }
  function sa(t, e) {
    return Yu(t, null, null, e), Lu(t);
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
      throw lu = 0, Ai = null, Error(r(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ga = {};
  function hv(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function pe(t, e, l, a) {
    return new hv(t, e, l, a);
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
      i = Xg(
        t,
        l,
        bt.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case gt:
          return t = pe(31, l, e, n), t.elementType = gt, t.lanes = u, t;
        case P:
          return fa(l.children, n, u, e);
        case rt:
          i = 8, n |= 24;
          break;
        case Ct:
          return t = pe(12, l, e, n | 2), t.elementType = Ct, t.lanes = u, t;
        case R:
          return t = pe(13, l, e, n), t.elementType = R, t.lanes = u, t;
        case Z:
          return t = pe(19, l, e, n), t.elementType = Z, t.lanes = u, t;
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
              case it:
                i = 10;
                break t;
              case J:
                i = 9;
                break t;
              case C:
                i = 11;
                break t;
              case ct:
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
  function Bc(t, e, l) {
    return t = pe(6, t, null, e), t.lanes = l, t;
  }
  function no(t) {
    var e = pe(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Yc(t, e, l) {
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
  function Ye(t, e) {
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
  var Xa = [], Qa = 0, Gu = null, Un = 0, Le = [], qe = 0, _l = null, Ie = 1, Pe = "";
  function hl(t, e) {
    Xa[Qa++] = Un, Xa[Qa++] = Gu, Gu = t, Un = e;
  }
  function io(t, e, l) {
    Le[qe++] = Ie, Le[qe++] = Pe, Le[qe++] = _l, _l = t;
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
    for (; t === _l; )
      _l = Le[--qe], Le[qe] = null, Pe = Le[--qe], Le[qe] = null, Ie = Le[--qe], Le[qe] = null;
  }
  function co(t, e) {
    Le[qe++] = Ie, Le[qe++] = Pe, Le[qe++] = _l, Ie = e.id, Pe = e.overflow, _l = t;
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
    throw Hn(Ye(e, t)), qc;
  }
  function so(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[ae] = t, e[ye] = a, l) {
      case "dialog":
        Tt("cancel", e), Tt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Tt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < nu.length; l++)
          Tt(nu[l], e);
        break;
      case "source":
        Tt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Tt("error", e), Tt("load", e);
        break;
      case "details":
        Tt("toggle", e);
        break;
      case "input":
        Tt("invalid", e), Sr(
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
        Tt("invalid", e);
        break;
      case "textarea":
        Tt("invalid", e), Er(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || Cm(e.textContent, l) ? (a.popover != null && (Tt("beforetoggle", e), Tt("toggle", e)), a.onScroll != null && Tt("scroll", e), a.onScrollEnd != null && Tt("scrollend", e), a.onClick != null && (e.onclick = $e), e = !0) : e = !1, e || Rl(t, !0);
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
      e === 27 ? (e = Lt, Fl(t.type) ? (t = Mf, Mf = null, Lt = t) : Lt = e) : Lt = te ? Qe(t.stateNode.nextSibling) : null;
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
          ze(n.pendingProps.value, i.value) || (t !== null ? t.push(s) : t = [s]);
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
      if (!ze(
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
  var vv = typeof AbortController < "u" ? AbortController : function() {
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
  }, gv = f.unstable_scheduleCallback, yv = f.unstable_NormalPriority, Jt = {
    $$typeof: it,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Vc() {
    return {
      controller: new vv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Bn(t) {
    t.refCount--, t.refCount === 0 && gv(yv, function() {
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
  var Yn = null;
  function pv(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Ln = null, Zc = 0, ha = 0, Za = null;
  function bv(t, e) {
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
    if (--Zc === 0 && (Yn = null, Ln !== null)) {
      Za !== null && (Za.status = "fulfilled");
      var t = Ln;
      Ln = null, ha = 0, Za = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Sv(t, e) {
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
    if (um = je(), typeof e == "object" && e !== null && typeof e.then == "function" && bv(t, e), Yn !== null)
      for (var l = rn; l !== null; )
        ro(l, Yn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = rn; a !== null; )
        ro(a, l), a = a.next;
      if (ha !== 0) {
        a = Yn, a === null && (a = Yn = []);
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
    return t !== null ? t : Yt.pooledCache;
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
          if (t = Yt, t !== null && 100 < t.shellSuspendCounter)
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
    throw e.$$typeof === M ? Error(r(525)) : (t = Object.prototype.toString.call(e), Error(
      r(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function bo(t) {
    function e(y, h) {
      if (t) {
        var x = y.deletions;
        x === null ? (y.deletions = [h], y.flags |= 16) : x.push(h);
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
    function u(y, h, x) {
      return y.index = x, t ? (x = y.alternate, x !== null ? (x = x.index, x < h ? (y.flags |= 2, h) : x) : (y.flags |= 134217730, h)) : (y.flags |= 1048576, h);
    }
    function i(y) {
      return t && y.alternate === null && (y.flags |= 134217730), y;
    }
    function s(y, h, x, z) {
      return h === null || h.tag !== 6 ? (h = Bc(x, y.mode, z), h.return = y, h) : (h = n(h, x), h.return = y, h);
    }
    function o(y, h, x, z) {
      var k = x.type;
      return k === P ? (y = j(
        y,
        h,
        x.props.children,
        z,
        x.key
      ), Ul(y, x), y) : h !== null && (h.elementType === k || typeof k == "object" && k !== null && k.$$typeof === tt && ga(k) === h.type) ? (h = n(h, x.props), Ul(h, x), h.return = y, h) : (h = qu(
        x.type,
        x.key,
        x.props,
        null,
        y.mode,
        z
      ), Ul(h, x), h.return = y, h);
    }
    function p(y, h, x, z) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== x.containerInfo || h.stateNode.implementation !== x.implementation ? (h = Yc(x, y.mode, z), h.return = y, h) : (h = n(h, x.children || []), h.return = y, h);
    }
    function j(y, h, x, z, k) {
      return h === null || h.tag !== 7 ? (h = fa(
        x,
        y.mode,
        z,
        k
      ), h.return = y, h) : (h = n(h, x), h.return = y, h);
    }
    function A(y, h, x) {
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return h = Bc(
          "" + h,
          y.mode,
          x
        ), h.return = y, h;
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Q:
            return x = qu(
              h.type,
              h.key,
              h.props,
              null,
              y.mode,
              x
            ), Ul(x, h), x.return = y, x;
          case q:
            return h = Yc(
              h,
              y.mode,
              x
            ), h.return = y, h;
          case tt:
            return h = ga(h), A(y, h, x);
        }
        if (Nt(h) || et(h))
          return h = fa(
            h,
            y.mode,
            x,
            null
          ), h.return = y, h;
        if (typeof h.then == "function")
          return A(y, Wu(h), x);
        if (h.$$typeof === it)
          return A(
            y,
            Ku(y, h),
            x
          );
        $u(y, h);
      }
      return null;
    }
    function g(y, h, x, z) {
      var k = h !== null ? h.key : null;
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return k !== null ? null : s(y, h, "" + x, z);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Q:
            return x.key === k ? o(y, h, x, z) : null;
          case q:
            return x.key === k ? p(y, h, x, z) : null;
          case tt:
            return x = ga(x), g(y, h, x, z);
        }
        if (Nt(x) || et(x))
          return k !== null ? null : j(y, h, x, z, null);
        if (typeof x.then == "function")
          return g(
            y,
            h,
            Wu(x),
            z
          );
        if (x.$$typeof === it)
          return g(
            y,
            h,
            Ku(y, x),
            z
          );
        $u(y, x);
      }
      return null;
    }
    function E(y, h, x, z, k) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return y = y.get(x) || null, s(h, y, "" + z, k);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case Q:
            return y = y.get(
              z.key === null ? x : z.key
            ) || null, o(h, y, z, k);
          case q:
            return y = y.get(
              z.key === null ? x : z.key
            ) || null, p(h, y, z, k);
          case tt:
            return z = ga(z), E(
              y,
              h,
              x,
              z,
              k
            );
        }
        if (Nt(z) || et(z))
          return y = y.get(x) || null, j(h, y, z, k, null);
        if (typeof z.then == "function")
          return E(
            y,
            h,
            x,
            Wu(z),
            k
          );
        if (z.$$typeof === it)
          return E(
            y,
            h,
            x,
            Ku(h, z),
            k
          );
        $u(h, z);
      }
      return null;
    }
    function V(y, h, x, z) {
      for (var k = null, zt = null, st = h, dt = h = 0, Wt = null; st !== null && dt < x.length; dt++) {
        st.index > dt ? (Wt = st, st = null) : Wt = st.sibling;
        var Ot = g(
          y,
          st,
          x[dt],
          z
        );
        if (Ot === null) {
          st === null && (st = Wt);
          break;
        }
        t && st && Ot.alternate === null && e(y, st), h = u(Ot, h, dt), zt === null ? k = Ot : zt.sibling = Ot, zt = Ot, st = Wt;
      }
      if (dt === x.length)
        return l(y, st), St && hl(y, dt), k;
      if (st === null) {
        for (; dt < x.length; dt++)
          st = A(y, x[dt], z), st !== null && (h = u(
            st,
            h,
            dt
          ), zt === null ? k = st : zt.sibling = st, zt = st);
        return St && hl(y, dt), k;
      }
      for (st = a(st); dt < x.length; dt++)
        Wt = E(
          st,
          y,
          dt,
          x[dt],
          z
        ), Wt !== null && (t && (Ot = Wt.alternate, Ot !== null && st.delete(Ot.key === null ? dt : Ot.key)), h = u(
          Wt,
          h,
          dt
        ), zt === null ? k = Wt : zt.sibling = Wt, zt = Wt);
      return t && st.forEach(function(ta) {
        return e(y, ta);
      }), St && hl(y, dt), k;
    }
    function I(y, h, x, z) {
      if (x == null) throw Error(r(151));
      for (var k = null, zt = null, st = h, dt = h = 0, Wt = null, Ot = x.next(); st !== null && !Ot.done; dt++, Ot = x.next()) {
        st.index > dt ? (Wt = st, st = null) : Wt = st.sibling;
        var ta = g(y, st, Ot.value, z);
        if (ta === null) {
          st === null && (st = Wt);
          break;
        }
        t && st && ta.alternate === null && e(y, st), h = u(ta, h, dt), zt === null ? k = ta : zt.sibling = ta, zt = ta, st = Wt;
      }
      if (Ot.done)
        return l(y, st), St && hl(y, dt), k;
      if (st === null) {
        for (; !Ot.done; dt++, Ot = x.next())
          Ot = A(y, Ot.value, z), Ot !== null && (h = u(Ot, h, dt), zt === null ? k = Ot : zt.sibling = Ot, zt = Ot);
        return St && hl(y, dt), k;
      }
      for (st = a(st); !Ot.done; dt++, Ot = x.next())
        Ot = E(st, y, dt, Ot.value, z), Ot !== null && (t && (Wt = Ot.alternate, Wt !== null && st.delete(
          Wt.key === null ? dt : Wt.key
        )), h = u(Ot, h, dt), zt === null ? k = Ot : zt.sibling = Ot, zt = Ot);
      return t && st.forEach(function(ty) {
        return e(y, ty);
      }), St && hl(y, dt), k;
    }
    function pt(y, h, x, z) {
      if (typeof x == "object" && x !== null && x.type === P && x.key === null && x.props.ref === void 0 && (x = x.props.children), typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Q:
            t: {
              for (var k = x.key; h !== null; ) {
                if (h.key === k) {
                  if (k = x.type, k === P) {
                    if (h.tag === 7) {
                      l(
                        y,
                        h.sibling
                      ), z = n(
                        h,
                        x.props.children
                      ), Ul(z, x), z.return = y, y = z;
                      break t;
                    }
                  } else if (h.elementType === k || typeof k == "object" && k !== null && k.$$typeof === tt && ga(k) === h.type) {
                    l(
                      y,
                      h.sibling
                    ), z = n(h, x.props), Ul(z, x), z.return = y, y = z;
                    break t;
                  }
                  l(y, h);
                  break;
                } else e(y, h);
                h = h.sibling;
              }
              x.type === P ? (z = fa(
                x.props.children,
                y.mode,
                z,
                x.key
              ), Ul(z, x), z.return = y, y = z) : (z = qu(
                x.type,
                x.key,
                x.props,
                null,
                y.mode,
                z
              ), Ul(z, x), z.return = y, y = z);
            }
            return i(y);
          case q:
            t: {
              for (k = x.key; h !== null; ) {
                if (h.key === k)
                  if (h.tag === 4 && h.stateNode.containerInfo === x.containerInfo && h.stateNode.implementation === x.implementation) {
                    l(
                      y,
                      h.sibling
                    ), z = n(h, x.children || []), z.return = y, y = z;
                    break t;
                  } else {
                    l(y, h);
                    break;
                  }
                else e(y, h);
                h = h.sibling;
              }
              z = Yc(x, y.mode, z), z.return = y, y = z;
            }
            return i(y);
          case tt:
            return x = ga(x), pt(
              y,
              h,
              x,
              z
            );
        }
        if (Nt(x))
          return V(
            y,
            h,
            x,
            z
          );
        if (et(x)) {
          if (k = et(x), typeof k != "function") throw Error(r(150));
          return x = k.call(x), I(
            y,
            h,
            x,
            z
          );
        }
        if (typeof x.then == "function")
          return pt(
            y,
            h,
            Wu(x),
            z
          );
        if (x.$$typeof === it)
          return pt(
            y,
            h,
            Ku(y, x),
            z
          );
        $u(y, x);
      }
      return typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint" ? (x = "" + x, h !== null && h.tag === 6 ? (l(y, h.sibling), z = n(h, x), z.return = y, y = z) : (l(y, h), z = Bc(x, y.mode, z), z.return = y, y = z), i(y)) : l(y, h);
    }
    return function(y, h, x, z) {
      try {
        qn = 0;
        var k = pt(
          y,
          h,
          x,
          z
        );
        return Ja = null, k;
      } catch (st) {
        if (st === Ka || st === ku) throw st;
        var zt = pe(29, st, null, y.mode);
        return zt.lanes = z, zt.return = y, zt;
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
  function Bl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Yl(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Dt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Lu(t), lo(t, null, l), e;
    }
    return Yu(t, a, e, l), Lu(t);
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
      var j = t.alternate;
      j !== null && (j = j.updateQueue, s = j.lastBaseUpdate, s !== i && (s === null ? j.firstBaseUpdate = p : s.next = p, j.lastBaseUpdate = o));
    }
    if (u !== null) {
      var A = n.baseState;
      i = 0, j = p = o = null, s = u;
      do {
        var g = s.lane & -536870913, E = g !== s.lane;
        if (E ? (Mt & g) === g : (a & g) === g) {
          g !== 0 && g === ha && ($c = !0), j !== null && (j = j.next = {
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          });
          t: {
            var V = t, I = s;
            g = e;
            var pt = l;
            switch (I.tag) {
              case 1:
                if (V = I.payload, typeof V == "function") {
                  A = V.call(pt, A, g);
                  break t;
                }
                A = V;
                break t;
              case 3:
                V.flags = V.flags & -65537 | 128;
              case 0:
                if (V = I.payload, g = typeof V == "function" ? V.call(pt, A, g) : V, g == null) break t;
                A = F({}, A, g);
                break t;
              case 2:
                Hl = !0;
            }
          }
          g = s.callback, g !== null && (t.flags |= 64, E && (t.flags |= 8192), E = n.callbacks, E === null ? n.callbacks = [g] : E.push(g));
        } else
          E = {
            lane: g,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, j === null ? (p = j = E, o = A) : j = j.next = E, i |= g;
        if (s = s.next, s === null) {
          if (s = n.shared.pending, s === null)
            break;
          E = s, s = E.next, E.next = null, n.lastBaseUpdate = E, n.shared.pending = null;
        }
      } while (!0);
      j === null && (o = A), n.baseState = o, n.firstBaseUpdate = p, n.lastBaseUpdate = j, u === null && (n.shared.lanes = 0), Zl |= i, t.lanes = i, t.memoizedState = A;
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
  function jo(t, e) {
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
  function To(t) {
    t.tag === 22 ? (G(ie, ie.current), G(ue, t), re === null && (re = t)) : Gl();
  }
  function Gl() {
    G(ie, ie.current), G(ue, ue.current);
  }
  function Ae(t) {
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
        if (l !== null && (l = l.dehydrated, l === null || Tf(l) || Nf(l)))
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
  var yl = 0, yt = null, Bt = null, kt = null, ti = !1, ka = !1, ba = !1, ei = 0, Zn = 0, Fa = null, xv = 0;
  function Vt() {
    throw Error(r(321));
  }
  function ls(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!ze(t[l], e[l])) return !1;
    return !0;
  }
  function as(t, e, l, a, n, u) {
    return yl = u, yt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, W.H = t === null || t.memoizedState === null ? cd : sd, ba = !1, u = l(a, n), ba = !1, ka && (u = Mo(
      e,
      l,
      a,
      n
    )), No(t), u;
  }
  function No(t) {
    W.H = si;
    var e = Bt !== null && Bt.next !== null;
    if (yl = 0, kt = Bt = yt = null, ti = !1, Zn = 0, Fa = null, e) throw Error(r(300));
    t === null || Ft || (t = t.dependencies, t !== null && Zu(t) && (Ft = !0));
  }
  function Mo(t, e, l, a) {
    yt = t;
    var n = 0;
    do {
      if (ka && (Fa = null), Zn = 0, ka = !1, 25 <= n) throw Error(r(301));
      if (n += 1, kt = Bt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      W.H = Ov, u = e(l, a);
    } while (ka);
    return u;
  }
  function Ev() {
    var t = W.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Kn(e) : e, t = t.useState()[0], (Bt !== null ? Bt.memoizedState : null) !== t && (yt.flags |= 1024), e;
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
    yl = 0, kt = Bt = yt = null, ka = !1, Zn = ei = 0, Fa = null;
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
    if (Bt === null) {
      var t = yt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Bt.next;
    var e = kt === null ? yt.memoizedState : kt.next;
    if (e !== null)
      kt = e, Bt = t;
    else {
      if (t === null)
        throw yt.alternate === null ? Error(r(467)) : Error(r(310));
      Bt = t, t = {
        memoizedState: Bt.memoizedState,
        baseState: Bt.baseState,
        baseQueue: Bt.baseQueue,
        queue: Bt.queue,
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
      if (t.$$typeof === D) return;
      if (t.$$typeof === it) return ne(t);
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
    return ss(e, Bt, t);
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
      var s = i = null, o = null, p = e, j = !1;
      do {
        var A = p.lane & -536870913;
        if (A !== p.lane ? (Mt & A) === A : (yl & A) === A) {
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
            }), A === ha && (j = !0);
          else if ((yl & g) === g) {
            p = p.next, g === ha && (j = !0);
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
      if (o === null ? i = u : o.next = s, !ze(u, t.memoizedState) && (Ft = !0, j && (l = Za, l !== null)))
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
      ze(u, e.memoizedState) || (Ft = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function zo(t, e, l) {
    var a = yt, n = Kt(), u = St;
    if (u) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = e();
    var i = !ze(
      (Bt || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, Ft = !0), n = n.queue, ds(Co.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || i || kt !== null && (kt.memoizedState.tag & 1) !== 0, Wa(
      t ? 9 : 8,
      { destroy: void 0 },
      Oo.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Yt === null) throw Error(r(349));
      u || (yl & 127) !== 0 || Ao(a, e, l);
    }
    return l;
  }
  function Ao(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = yt.updateQueue, e === null ? (e = li(), yt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Oo(t, e, l, a) {
    e.value = l, e.getSnapshot = a, _o(e) && Do(t);
  }
  function Co(t, e, l) {
    return l(function() {
      _o(e) && Do(t);
    });
  }
  function _o(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !ze(t, l);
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
        Al(!0);
        try {
          l();
        } finally {
          Al(!1);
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
      Bt,
      typeof a == "function" ? a : pl
    );
  }
  function jv(t, e, l, a, n) {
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
    e.status = "fulfilled", e.value = l, Bo(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, wo(t, l)));
  }
  function os(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Bo(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Bo(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Yo(t, e) {
    return e;
  }
  function Lo(t, e) {
    if (St) {
      var l = Yt.formState;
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
      lastRenderedReducer: Yo,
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
    }, a.queue = n, l = jv.bind(
      null,
      yt,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function qo(t) {
    var e = Kt();
    return Go(e, Bt, t);
  }
  function Go(t, e, l) {
    if (e = ss(
      t,
      e,
      Yo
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
    var e = Kt(), l = Bt;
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
    Bt !== null && a !== null && ls(a, Bt.memoizedState.deps) ? n.memoizedState = Wa(e, u, l, a) : (yt.flags |= t, n.memoizedState = Wa(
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
  function Nv(t) {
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
    return Nv({ ref: e, nextImpl: t }), function() {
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
      Al(!0);
      try {
        t();
      } finally {
        Al(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function hs(t, e, l) {
    return l === void 0 || (yl & 1073741824) !== 0 && (Mt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = cm(), yt.lanes |= t, Zl |= t, l);
  }
  function Io(t, e, l, a) {
    return ze(l, e) ? l : Ll.current !== null ? (t = hs(t, l, a), ze(t, e) || (Ft = !0), t) : (yl & 106) === 0 || (yl & 1073741824) !== 0 && (Mt & 261930) === 0 ? (Ft = !0, t.memoizedState = l) : (t = cm(), yt.lanes |= t, Zl |= t, e);
  }
  function Po(t, e, l, a, n) {
    var u = ot.p;
    ot.p = u !== 0 && 8 > u ? u : 8;
    var i = W.T, s = {};
    s.types = i !== null ? i.types : null, W.T = s, ys(t, !1, e, l);
    try {
      var o = n(), p = W.S;
      if (p !== null && p(s, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var j = Sv(
          o,
          a
        );
        Jn(
          t,
          e,
          j,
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
      ot.p = u, i !== null && s.types !== null && (i.types = s.types), W.T = i;
    }
  }
  function Mv() {
  }
  function vs(t, e, l, a) {
    if (t.tag !== 5) throw Error(r(476));
    var n = td(t).queue;
    Po(
      t,
      n,
      e,
      ve,
      l === null ? Mv : function() {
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
          t = Bl(l);
          var a = Yl(e, t, l);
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
          if (n.hasEagerState = !0, n.eagerState = s, ze(s, i))
            return Yu(t, e, n, 0), Yt === null && Bu(), !1;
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
        Al(!0);
        try {
          t();
        } finally {
          Al(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = de();
      if (l !== void 0) {
        var n = l(e);
        if (ba) {
          Al(!0);
          try {
            l(e);
          } finally {
            Al(!1);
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
        if (l = e(), Yt === null)
          throw Error(r(349));
        (Mt & 127) !== 0 || Ao(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Vo(Co.bind(null, a, u, t), [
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
      var t = de(), e = Yt.identifierPrefix;
      if (St) {
        var l = Pe, a = Ie;
        l = (a & ~(1 << 32 - Ne(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = ei++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = xv++, e = "_" + e + "r_" + l.toString(32) + "_";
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
        Bt.memoizedState,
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
    useSyncExternalStore: zo,
    useId: ld,
    useHostTransitionStatus: gs,
    useFormState: qo,
    useActionState: qo,
    useOptimistic: function(t, e) {
      var l = Kt();
      return Ro(l, Bt, t, e);
    },
    useMemoCache: cs,
    useCacheRefresh: ad,
    useEffectEvent: Zo
  }, Ov = {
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
      return Bt === null ? hs(l, t, e) : Io(
        l,
        Bt.memoizedState,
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
    useSyncExternalStore: zo,
    useId: ld,
    useHostTransitionStatus: gs,
    useFormState: Xo,
    useActionState: Xo,
    useOptimistic: function(t, e) {
      var l = Kt();
      return Bt !== null ? Ro(l, Bt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: cs,
    useCacheRefresh: ad,
    useEffectEvent: Zo
  };
  function ps(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : F({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var bs = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = De(), n = Bl(a);
      n.payload = e, l != null && (n.callback = l), e = Yl(t, n, a), e !== null && (Ee(e, t, a), Gn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = De(), n = Bl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Yl(t, n, a), e !== null && (Ee(e, t, a), Gn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = De(), a = Bl(l);
      a.tag = 2, e != null && (a.callback = e), e = Yl(t, a, l), e !== null && (Ee(e, t, l), Gn(e, t, l));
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
      l === e && (l = F({}, l));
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
    return l = Bl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      fi(t, e);
    }, l;
  }
  function vd(t) {
    return t = Bl(t), t.tag = 3, t;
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
  function Cv(t, e, l, a, n) {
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
            return re === null ? Ci() : l.alternate === null && Zt === 0 && (Zt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Fu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), nf(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Fu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), nf(t, a, n)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return nf(t, a, n), Ci(), !1;
    }
    if (St)
      return e = ue.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== qc && (t = Error(r(422), { cause: a }), Hn(Ye(t, l)))) : (a !== qc && (e = Error(r(423), {
        cause: a
      }), Hn(
        Ye(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Ye(a, l), n = Ss(
        t.stateNode,
        a,
        n
      ), Wc(t, n), Zt !== 4 && (Zt = 2)), !1;
    var u = Error(r(520), { cause: a });
    if (u = Ye(u, l), eu === null ? eu = [u] : eu.push(u), Zt !== 4 && (Zt = 2), e === null) return !0;
    a = Ye(a, l), l = e;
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
        ), u !== null ? jo(e, u) : Ic(), To(e);
      else
        return a = e.lanes = 536870912, xd(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (Ju(e, u.cachePool), jo(e, u), Gl(), e.memoizedState = null) : (t !== null && Ju(e, null), Ic(), Gl());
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
    }, t !== null && Ju(e, null), Ic(), To(e), t !== null && da(t, e, a, !0), e.childLanes = n, null;
  }
  function ri(t, e) {
    return e = oi(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ed(t, e, l) {
    return pa(e, t.child, null, l), t = ri(e, e.pendingProps), t.flags |= 2, Ae(e), e.memoizedState = null, t;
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
          treeContext: _l !== null ? { id: Ie, overflow: Pe } : null,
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
          if (a = Yt, a !== null && (i = cr(a, l), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, sa(t, i), Ee(a, t, i), xs;
          Ci();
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
  function jd(t, e, l, a, n, u) {
    return ma(e), e.updateQueue = null, l = Mo(
      e,
      a,
      l,
      n
    ), No(t), a = ns(), t !== null && !Ft ? (us(t, e, u), bl(t, e, u)) : (St && a && Xu(e), e.flags |= 1, It(t, e, l, u), e.child);
  }
  function Td(t, e, l, a, n) {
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
      var p = u.context, j = l.contextType;
      i = Ga, typeof j == "object" && j !== null && (i = ne(j));
      var A = l.getDerivedStateFromProps;
      j = typeof A == "function" || typeof u.getSnapshotBeforeUpdate == "function", s = e.pendingProps !== s, j || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s || p !== i) && rd(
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
      )) ? (j || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = p), u.props = a, u.state = p, u.context = i, a = o) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Fc(t, e), i = e.memoizedProps, j = Sa(l, i), u.props = j, A = e.pendingProps, g = u.context, p = l.contextType, o = Ga, typeof p == "object" && p !== null && (o = ne(p)), s = l.getDerivedStateFromProps, (p = typeof s == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== A || g !== o) && rd(
        e,
        u,
        a,
        o
      ), Hl = !1, g = e.memoizedState, u.state = g, Qn(e, a, u, n), Xn();
      var E = e.memoizedState;
      i !== A || g !== E || Hl || t !== null && t.dependencies !== null && Zu(t.dependencies) ? (typeof s == "function" && (ps(
        e,
        l,
        s,
        a
      ), E = e.memoizedState), (j = Hl || fd(
        e,
        l,
        j,
        a,
        g,
        E,
        o
      ) || t !== null && t.dependencies !== null && Zu(t.dependencies)) ? (p || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, E, o), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        E,
        o
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = E), u.props = a, u.state = E, u.context = o, a = j) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), a = !1);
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
  var js = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Ts(t) {
    return { baseLanes: t, cachePool: ho() };
  }
  function Ns(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= _e), t;
  }
  function Md(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (ie.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (St) {
        if (n ? ql(e) : Gl(), (t = Lt) ? (t = km(
          t,
          Ge
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: _l !== null ? { id: Ie, overflow: Pe } : null,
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
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = Ts(l), a.childLanes = Ns(
        t,
        i,
        l
      ), e.memoizedState = js, kn(null, a)) : (ql(e), Ms(e, u));
    }
    var s = t.memoizedState;
    if (s !== null) {
      var o = s.dehydrated;
      if (o !== null)
        return Dv(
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
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, kn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = Ts(l) : (u = n.cachePool, u !== null ? (s = Jt._currentValue, u = u.parent !== s ? { parent: s, pool: s } : u) : u = ho(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = Ns(
      t,
      i,
      l
    ), e.memoizedState = js, kn(t.child, a)) : (ql(e), l = t.child, t = l.sibling, l = ml(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Ms(t, e) {
    return e = oi(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function oi(t, e) {
    return t = pe(22, t, null, e), t.lanes = 0, t;
  }
  function di(t, e, l) {
    return pa(e, t.child, null, l), t = Ms(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Dv(t, e, l, a, n, u, i, s) {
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
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, pa(e, t.child, null, s), n = e.child, n.memoizedState = Ts(s), n.childLanes = Ns(
        t,
        a,
        s
      ), e.memoizedState = js, kn(null, n));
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
      if (a = Yt, a !== null && (n = cr(
        a,
        s
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, sa(t, n), Ee(a, t, n), xs;
      return Tf(u) || Ci(), di(
        t,
        e,
        s
      );
    }
    return Tf(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, Lt = Qe(u.nextSibling), te = e, St = !0, Dl = null, Ge = !1, t !== null && co(e, t), e = Ms(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function zd(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Vu(t.return, e, l);
  }
  function Ad(t) {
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
  function zs(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function As(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = ie.current;
    if (e.flags & 128)
      return Vn(e, i), null;
    var s = (i & 2) !== 0;
    if (s ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, Vn(e, i), n === "backwards" && t !== null ? (zs(t), It(t, e, a, l), zs(t)) : It(t, e, a, l), a = St ? Un : 0, !s && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && zd(t, l, e);
        else if (t.tag === 19)
          zd(t, l, e);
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
        l = Ad(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, zs(e)), mi(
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
        l = Ad(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), mi(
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
  function Rv(t, e, l) {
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
          return a || (l & n) !== 0 ? Md(t, e, l) : (ql(e), t = bl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        ql(e);
        break;
      case 19:
        if (e.flags & 128)
          return As(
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
            return As(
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
  function Cd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Ft = !0;
      else {
        if (!Os(t, l) && (e.flags & 128) === 0)
          return Ft = !1, Rv(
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
            Hc(t) ? (a = Sa(t, a), e.tag = 1, e = Td(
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
              if (n === C) {
                e.tag = 11, e = yd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === ct) {
                e.tag = 14, e = pd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === it) {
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
        ), Td(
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
              n = Ye(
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
        ), te = e, Ge = !0, n = Lt, Fl(e.type) ? (Mf = n, Lt = Qe(a.firstChild)) : Lt = n), It(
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
          Ev,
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
        return Md(t, e, l);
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
        return As(t, e, l);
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
        return ma(e), a = ne(Jt), t === null ? (n = Kc(), n === null && (n = Yt, u = Vc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, kc(e), wl(e, Jt, n)) : ((t.lanes & l) !== 0 && (Fc(t, e), Qn(e, null, null, l), Xn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), wl(e, Jt, a)) : (a = u.cache, wl(e, Jt, a), a !== n.cache && Qc(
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
  function Cs(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? uh(e, a) : uh(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (om()) t.flags |= 8192;
        else
          throw ya = Fu, Jc;
    } else t.flags &= -16777217;
  }
  function _d(t, e) {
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
  function wv(t, e, l) {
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
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), gl(Jt), Aa(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Va(e) ? Sl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Gc())), qt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (Sl(e), u !== null ? (qt(e), _d(e, u)) : (qt(e), Cs(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (Sl(e), qt(e), _d(e, u)) : (qt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Sl(e), qt(e), Cs(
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
        return qt(e), e.subtreeFlags &= -33554433, Cs(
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
            t[ae] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Cm(t.nodeValue, l)), t || Rl(e, !0);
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
            return e.flags & 256 ? (Ae(e), e) : (Ae(e), null);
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
            return e.flags & 256 ? (Ae(e), e) : (Ae(e), null);
        }
        return Ae(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), hi(e, e.updateQueue), qt(e), null);
      case 4:
        return Aa(), t === null && df(e.stateNode.containerInfo), e.flags |= 67108864, qt(e), null;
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
            a.tail !== null && je() > Mi && (e.flags |= 128, n = !0, Fn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Pu(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, hi(e, t), Fn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !St)
                return qt(e), null;
            } else
              2 * je() - a.renderingStartTime > Mi && l !== 536870912 && (e.flags |= 128, n = !0, Fn(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = je(), t.sibling = null, u = ie.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || St ? Vn(e, u) : (l = u, G(ue, e), G(ie, l), re === null && (re = e)), St && hl(e, a.treeForkCount), t;
        }
        return qt(e), null;
      case 22:
      case 23:
        return Ae(e), Pc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (qt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : qt(e), l = e.updateQueue, l !== null && hi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && $t(va), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), gl(Jt), qt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, qt(e), null;
    }
    throw Error(r(156, e.tag));
  }
  function Uv(t, e) {
    switch (Lc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return gl(Jt), Aa(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return bu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Ae(e), e.alternate === null)
            throw Error(r(340));
          ra();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Ae(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(r(340));
          ra();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return es(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Aa(), null;
      case 10:
        return gl(e.type), null;
      case 22:
      case 23:
        return Ae(e), Pc(), t !== null && $t(va), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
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
        gl(Jt), Aa();
        break;
      case 26:
      case 27:
      case 5:
        bu(e);
        break;
      case 4:
        Aa();
        break;
      case 31:
        e.memoizedState !== null && Ae(e);
        break;
      case 13:
        Ae(e);
        break;
      case 19:
        es(e);
        break;
      case 10:
        gl(e.type);
        break;
      case 22:
      case 23:
        Ae(e), Pc(), t !== null && $t(va);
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
              } catch (j) {
                Ut(
                  n,
                  o,
                  j
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (j) {
      Ut(e, e.return, j);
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
                Ng,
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
    for (var e = t.return; e !== null && (Ds(e) && Jm(t.stateNode, e.stateNode), !_s(e)); )
      e = e.return;
  }
  function $n(t) {
    for (var e = t.return; e !== null && (Ds(e) && Mg(t.stateNode, e.stateNode), !_s(e)); )
      e = e.return;
  }
  function _s(t) {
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
      cg(a, t.type, l, e), a[ye] = e;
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
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = $e)), vi(t, a), _t = !0;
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
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), vi(t, a), _t = !0;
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
  function Bd(t) {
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
  function Yd(t) {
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
  function Bs(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = ol(a, l), u = dl(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? Ia(t, n, u, null, !1) ? (pi(t), l.paired || e || cn(t, a.onEnter)) : ll(t.child, !1) : pi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Bs(t, e), t = t.sibling;
    else pi(t);
  }
  function Ys(t) {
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
            Ys(t);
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
      n !== "none" && (Ia(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, Oe.delete(l), cn(t, e.onShare)) : cn(t, e.onExit) : ll(t.child, !1)), Oe !== null && Ys(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ls(t), t = t.sibling;
    else
      Oe !== null && Ys(t);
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
          var p = u[be], j = Sf(o);
          (p.view || j.view) && (s = !0);
          var A;
          if (A = (t.flags & 4) === 0)
            if (j.clip) A = !0;
            else {
              A = p.rect;
              var g = j.rect;
              A = A.y !== g.y || A.x !== g.x || A.height !== g.height || A.width !== g.width;
            }
          A && (t.flags |= 4), j.abs ? j = !p.abs : (p = p.rect, j = j.rect, j = p.height !== j.height || p.width !== j.width), j && (t.flags |= 32);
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
  function Hv(t, e, l) {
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
            var s = 0, o = -1, p = -1, j = 0, A = 0, g = t, E = null;
            e: for (; ; ) {
              for (var V; g !== a || u !== 0 && g.nodeType !== 3 || (o = s + u), g !== i || n !== 0 && g.nodeType !== 3 || (p = s + n), g.nodeType === 3 && (s += g.nodeValue.length), (V = g.firstChild) !== null; )
                E = g, g = V;
              for (; ; ) {
                if (g === t) break e;
                if (E === a && ++j === u && (o = s), E === i && ++A === n && (p = s), (V = g.nextSibling) !== null) break;
                g = E, E = g.parentNode;
              }
              g = V;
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
        l && Yd(t), xi(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Ls(a), xi(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Yd(t), xi(l);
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
              jf(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  jf(a);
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
        e === null && a & 4 && Bd(l);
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
        ul(t, l), a & 4 && Wd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = kv.bind(
          null,
          l
        ), Og(t, l))));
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
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, _t = !0;
        } catch (o) {
          Ut(t, t.return, o);
        }
        break;
      case 18:
        try {
          var s = t.stateNode;
          e ? Ym(s, !0) : Ym(t.stateNode, !1);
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
    e !== null && (t.alternate = null, Jd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Mu(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Xt = null, Se = !1;
  function Ke(t, e, l) {
    for (l = l.child; l !== null; )
      kd(t, e, l), l = l.sibling;
  }
  function kd(t, e, l) {
    if (Te && typeof Te.onCommitFiberUnmount == "function")
      try {
        Te.onCommitFiberUnmount(xn, l);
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
              (Xt.nodeType === 9 ? Xt.body : Xt.nodeName === "HTML" ? Xt.ownerDocument.body : Xt).removeChild(l.stateNode), _t = !0;
            } catch (u) {
              Ut(
                l,
                e,
                u
              );
            }
          else
            try {
              Xt.removeChild(l.stateNode), _t = !0;
            } catch (u) {
              Ut(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Xt !== null && (Se ? (t = Xt, Bm(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), pn(t)) : Bm(Xt, l.stateNode));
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
  function Bv(t) {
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
    var l = Bv(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Fv.bind(null, t, a);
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
                        a = n.getElementsByTagName("title")[0], (!a || a[Tn] || a[ae] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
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
                ee || Cf(u, t.type, t.stateNode);
            else
              t.stateNode = ah(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || Rt || e.parentNode.removeChild(e)) : n.count--, l === null ? ee || Cf(u, t.type, t.stateNode) : ah(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && ws(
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
            wa(e, ""), _t = !0;
          } catch (j) {
            Ut(t, t.return, j);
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
            l.nodeValue = e, _t = !0;
          } catch (j) {
            Ut(t, t.return, j);
          }
        }
        break;
      case 3:
        if (_t = !1, Bi = null, u = Je, Je = cu(e.containerInfo), me(e, t, l), Je = u, he(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            pn(e.containerInfo);
          } catch (j) {
            Ut(t, t.return, j);
          }
        Xs && (Xs = !1, Id(t)), _t = !1;
        break;
      case 4:
        n = al, al = ee, a = yr(), u = Je, Je = cu(
          t.stateNode.containerInfo
        ), me(e, t, l), he(t), Je = u, _t && In && (Si = !0), _t = a, al = n;
        break;
      case 12:
        me(e, t, l), he(t);
        break;
      case 31:
        me(e, t, l), he(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 13:
        me(e, t, l), he(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ni = je()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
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
        ) !== "none", me(e, t, l), he(t), i && a !== null && _t && (t.flags |= 4), In = u, _t = n;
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
          if (_s(n)) break;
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
            var j = Us(t);
            gi(
              t,
              j,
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
      } catch (E) {
        Ut(t, t.return, E);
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
    if (l === null) Bs(t, !1);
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
          t.memoizedState === null && (l.memoizedState !== null ? Bs(t, !1) : Pa(e, t));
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
            } catch (j) {
              Ut(a, a.return, j);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var o = a.stateNode;
            try {
              var p = n.shared.hiddenCallbacks;
              if (p !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < p.length; n++)
                  xo(p[n], o);
            } catch (j) {
              Ut(a, a.return, j);
            }
          }
          s && i & 64 && Rd(u), tl(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && Bd(u);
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
          o = u.stateNode, u.memoizedState !== null || o === null || ee || Cf(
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
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Bn(l));
  }
  function Js(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Bn(t));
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
        ), n && Qs && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Bn(u)));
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
          var j = i.stateNode;
          i.memoizedState !== null ? j._visibility & 2 ? tn(
            u,
            i,
            s,
            o,
            n
          ) : Pn(
            u,
            i
          ) : (j._visibility |= 2, tn(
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
        ), t.flags & xa && (t.memoizedState !== null ? Qg(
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
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, ji(t)) : tu(t);
        break;
      default:
        tu(t);
    }
  }
  function ji(t) {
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
          Xl(8, e, e.return), ji(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, ji(e));
          break;
        default:
          ji(e);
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
          Bn(l.memoizedState.cache);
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
  }, Lv = typeof WeakMap == "function" ? WeakMap : Map, Dt = 0, Yt = null, jt = null, Mt = 0, wt = 0, Ce = null, Vl = !1, en = !1, ks = !1, xl = 0, Zt = 0, Zl = 0, ja = 0, Ti = 0, _e = 0, ln = 0, eu = null, xe = null, Fs = !1, Ni = 0, um = 0, Mi = 1 / 0, zi = null, Kl = null, Qt = 0, Fe = null, Ta = null, il = 0, Ws = 0, $s = null, im = null, an = null, nn = null, un = null, lu = 0, Ai = null;
  function De() {
    return (Dt & 2) !== 0 && Mt !== 0 ? Mt & -Mt : W.T !== null ? sf() : sr();
  }
  function cm() {
    if (_e === 0)
      if ((Mt & 536870912) === 0 || St) {
        var t = Eu;
        Eu <<= 1, (Eu & 3932160) === 0 && (Eu = 262144), _e = t;
      } else _e = 536870912;
    return t = ue.current, t !== null && (t.flags |= 32), _e;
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
    (t === Yt && (wt === 2 || wt === 9) || t.cancelPendingCommit !== null) && (sn(t, 0), Jl(
      t,
      Mt,
      _e,
      !1
    )), jn(t, l), ((Dt & 2) === 0 || t !== Yt) && (t === Yt && ((Dt & 2) === 0 && (ja |= l), Zt === 4 && Jl(
      t,
      Mt,
      _e,
      !1
    )), cl(t));
  }
  function sm(t, e, l) {
    if ((Dt & 6) !== 0) throw Error(r(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || En(t, e), n = a ? Xv(t, e) : Ps(t, e, !0), u = a;
    do {
      if (n === 0) {
        en && !a && Jl(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !qv(l)) {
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
                  s.errorRecoveryDisabledLanes |= u, ja |= u, n = 4;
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
                _e,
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
          if ((e & 62914560) === e && (n = Ni + 300 - je(), 10 < n)) {
            if (Jl(
              a,
              e,
              _e,
              !Vl
            ), Tu(a, 0, !0) !== 0) break t;
            il = e, a.timeoutHandle = bf(
              fm.bind(
                null,
                a,
                l,
                xe,
                zi,
                Fs,
                e,
                _e,
                ja,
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
            zi,
            Fs,
            e,
            _e,
            ja,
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
  function fm(t, e, l, a, n, u, i, s, o, p, j, A, g, E) {
    t.timeoutHandle = -1;
    var V = e.subtreeFlags, I = (u & 335544064) === u;
    if (A = null, (I || V & 8192 || (V & 16785408) === 16785408) && (A = {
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
    ), I && (V = A, I = t.containerInfo, I = (I.nodeType === 9 ? I : I.ownerDocument).__reactViewTransition, I != null && (V.count++, V.waitingForViewTransition = !0, V = ru.bind(V), I.finished.then(V, V))), V = (u & 62914560) === u ? Ni - je() : (u & 4194048) === u ? um - je() : 0, V = Vg(
      A,
      V
    ), V !== null)) {
      il = u, t.cancelPendingCommit = V(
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
          j,
          A,
          null,
          g,
          E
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
      j,
      A
    );
  }
  function qv(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!ze(u(), n)) return !1;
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
    e = ar(t, e), e &= ~Ti, e &= ~ja, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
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
    if (jt !== null) {
      if (wt === 0)
        var t = jt.return;
      else
        t = jt, vl = oa = null, is(t), Ja = null, qn = 0, t = jt;
      for (; t !== null; )
        Dd(t.alternate, t), t = t.return;
      jt = null;
    }
  }
  function sn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, rg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), il = 0, Is(), Yt = t, jt = l = ml(t.current, null), Mt = e, wt = 0, Ce = null, Vl = !1, en = En(t, e), ks = !1, ln = _e = Ti = ja = Zl = Zt = 0, xe = eu = null, Fs = !1, xl = ar(t, e), Bu(), l;
  }
  function rm(t, e) {
    yt = null, W.H = si, e === Ka || e === ku ? (e = yo(), wt = 3) : e === Jc ? (e = yo(), wt = 4) : wt = e === xs ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ce = e, jt === null && (Zt = 1, fi(
      t,
      Ye(e, t.current)
    ));
  }
  function om() {
    var t = ue.current;
    return t === null ? !0 : (Mt & 4194048) === Mt ? re === null : (Mt & 62914560) === Mt || (Mt & 536870912) !== 0 ? t === re : !1;
  }
  function dm() {
    var t = W.H;
    return W.H = si, t === null ? si : t;
  }
  function mm() {
    var t = W.A;
    return W.A = Yv, t;
  }
  function Ci() {
    Zt = 4, Vl || (Mt & 4194048) !== Mt && ue.current !== null || (en = !0), (Zl & 134217727) === 0 && (ja & 134217727) === 0 || Yt === null || Jl(
      Yt,
      Mt,
      _e,
      !1
    );
  }
  function Ps(t, e, l) {
    var a = Dt;
    Dt |= 2;
    var n = dm(), u = mm();
    (Yt !== t || Mt !== e) && (zi = null, sn(t, e)), e = !1;
    var i = Zt;
    t: do
      try {
        if (wt !== 0 && jt !== null) {
          var s = jt, o = Ce;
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
              if (wt = 0, Ce = null, fn(t, s, o, p), l && en) {
                i = 0;
                break t;
              }
              break;
            default:
              p = wt, wt = 0, Ce = null, fn(t, s, o, p);
          }
        }
        Gv(), i = Zt;
        break;
      } catch (j) {
        rm(t, j);
      }
    while (!0);
    return e && t.shellSuspendCounter++, vl = oa = null, Dt = a, W.H = n, W.A = u, jt === null && (Yt = null, Mt = 0, Bu()), i;
  }
  function Gv() {
    for (; jt !== null; ) hm(jt);
  }
  function Xv(t, e) {
    var l = Dt;
    Dt |= 2;
    var a = dm(), n = mm();
    Yt !== t || Mt !== e ? (zi = null, Mi = je() + 500, sn(t, e)) : en = En(
      t,
      e
    );
    t: do
      try {
        if (wt !== 0 && jt !== null) {
          e = jt;
          var u = Ce;
          e: switch (wt) {
            case 1:
              wt = 0, Ce = null, fn(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (vo(u)) {
                wt = 0, Ce = null, vm(e);
                break;
              }
              e = function() {
                wt !== 2 && wt !== 9 || Yt !== t || (wt = 7), cl(t);
              }, u.then(e, e);
              break t;
            case 3:
              wt = 7;
              break t;
            case 4:
              wt = 5;
              break t;
            case 7:
              vo(u) ? (wt = 0, Ce = null, vm(e)) : (wt = 0, Ce = null, fn(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (jt.tag) {
                case 26:
                  i = jt.memoizedState;
                case 5:
                case 27:
                  var s = jt;
                  if (i ? ih(i) : s.stateNode.complete) {
                    wt = 0, Ce = null;
                    var o = s.sibling;
                    if (o !== null) jt = o;
                    else {
                      var p = s.return;
                      p !== null ? (jt = p, _i(p)) : jt = null;
                    }
                    break e;
                  }
              }
              wt = 0, Ce = null, fn(t, e, u, 5);
              break;
            case 6:
              wt = 0, Ce = null, fn(t, e, u, 6);
              break;
            case 8:
              Is(), Zt = 6;
              break t;
            default:
              throw Error(r(462));
          }
        }
        Qv();
        break;
      } catch (j) {
        rm(t, j);
      }
    while (!0);
    return vl = oa = null, W.H = a, W.A = n, Dt = l, jt !== null ? 0 : (Yt = null, Mt = 0, Bu(), Zt);
  }
  function Qv() {
    for (; jt !== null && !i0(); )
      hm(jt);
  }
  function hm(t) {
    var e = Cd(t.alternate, t, xl);
    t.memoizedProps = t.pendingProps, e === null ? _i(t) : jt = e;
  }
  function vm(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = jd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          Mt
        );
        break;
      case 11:
        e = jd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Mt
        );
        break;
      case 5:
        is(e);
        var a = e;
        a === te && (St ? (Qu(a), a.tag === 5 && a.stateNode != null && (Lt = a.stateNode)) : (Qu(a), St = !0));
      default:
        Dd(l, e), e = jt = ao(e, xl), e = Cd(l, e, xl);
    }
    t.memoizedProps = t.pendingProps, e === null ? _i(t) : jt = e;
  }
  function fn(t, e, l, a) {
    vl = oa = null, is(e), Ja = null, qn = 0;
    var n = e.return;
    try {
      if (Cv(
        t,
        n,
        e,
        l,
        Mt
      )) {
        Zt = 1, fi(
          t,
          Ye(l, t.current)
        ), jt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw jt = n, u;
      Zt = 1, fi(
        t,
        Ye(l, t.current)
      ), jt = null;
      return;
    }
    e.flags & 32768 ? (St || a === 1 ? t = !0 : en || (Mt & 536870912) !== 0 ? t = !1 : (Vl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ue.current, a !== null && a.tag === 13 && (a.flags |= 16384))), gm(e, t)) : _i(e);
  }
  function _i(t) {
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
      var l = wv(
        e.alternate,
        e,
        xl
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
    Zt === 0 && (Zt = 5);
  }
  function gm(t, e) {
    do {
      var l = Uv(t.alternate, t);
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
    Zt = 6, jt = null;
  }
  function ym(t, e, l, a, n, u, i, s, o, p, j, A) {
    t.cancelPendingCommit = null;
    do
      Di();
    while (Qt !== 0);
    if ((Dt & 6) !== 0) throw Error(r(327));
    if (e !== null) {
      if (e === t.current) throw Error(r(177));
      t === Yt && (jt = Yt = null, Mt = 0), Ta = e, Fe = t, il = l, $s = n, im = a, Vv(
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
  function Vv(t, e, l, a, n, u, i) {
    var s = e.lanes | e.childLanes;
    if (Ws = s, s |= wc, g0(
      t,
      l,
      s,
      a,
      n,
      u
    ), nn = null, (l & 335544064) === l ? (un = pv(t), a = 10262) : (un = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Wv(Su, function() {
      return af(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), yi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = W.T, W.T = null, n = ot.p, ot.p = 2, u = Dt, Dt |= 4;
      try {
        Hv(t, e, l);
      } finally {
        Dt = u, ot.p = n, W.T = a;
      }
    }
    Qt = 1, yi ? an = gg(
      i,
      t.containerInfo,
      un,
      tf,
      ef,
      Kv,
      lf,
      af,
      Zv
    ) : (tf(), ef(), lf());
  }
  function Zv(t) {
    if (Qt !== 0) {
      var e = Fe.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Kv() {
    Qt === 3 && (Qt = 0, Pd(Ta, Fe), Qt = 4);
  }
  function tf() {
    if (Qt === 1) {
      Qt = 0;
      var t = Fe, e = Ta, l = il, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = W.T, W.T = null;
        var n = ot.p;
        ot.p = 2;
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
              var p = o.start, j = o.end;
              if (j === void 0 && (j = p), "selectionStart" in s)
                s.selectionStart = p, s.selectionEnd = Math.min(
                  j,
                  s.value.length
                );
              else {
                var A = s.ownerDocument || document, g = A && A.defaultView || window;
                if (g.getSelection) {
                  var E = g.getSelection(), V = s.textContent.length, I = Math.min(o.start, V), pt = o.end === void 0 ? I : Math.min(o.end, V);
                  !E.extend && I > pt && (i = pt, pt = I, I = i);
                  var y = Zr(
                    s,
                    I
                  ), h = Zr(
                    s,
                    pt
                  );
                  if (y && h && (E.rangeCount !== 1 || E.anchorNode !== y.node || E.anchorOffset !== y.offset || E.focusNode !== h.node || E.focusOffset !== h.offset)) {
                    var x = A.createRange();
                    x.setStart(y.node, y.offset), E.removeAllRanges(), I > pt ? (E.addRange(x), E.extend(h.node, h.offset)) : (x.setEnd(h.node, h.offset), E.addRange(x));
                  }
                }
              }
            }
            for (A = [], E = s; E = E.parentNode; )
              E.nodeType === 1 && A.push({
                element: E,
                left: E.scrollLeft,
                top: E.scrollTop
              });
            for (typeof s.focus == "function" && s.focus(), s = 0; s < A.length; s++) {
              var z = A[s];
              z.element.scrollLeft = z.left, z.element.scrollTop = z.top;
            }
          }
          yn = !!vf, gf = vf = null;
        } finally {
          Dt = u, ot.p = n, W.T = a;
        }
      }
      t.current = e, Qt = 2;
    }
  }
  function ef() {
    if (Qt === 2) {
      Qt = 0;
      var t = Fe, e = Ta, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = W.T, W.T = null;
        var a = ot.p;
        ot.p = 2;
        var n = Dt;
        Dt |= 4;
        try {
          Zd(t, e.alternate, e);
        } finally {
          Dt = n, ot.p = a, W.T = l;
        }
      }
      Qt = 3;
    }
  }
  function lf() {
    if (Qt === 4 || Qt === 3) {
      Qt = 0;
      var t = an;
      an = null, c0();
      var e = Fe, l = Ta, a = il, n = im, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Qt = 5 : (Qt = 0, Ta = Fe = null, pm(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Kl = null), oc(a), l = l.stateNode, Te && typeof Te.onCommitFiberRoot == "function")
        try {
          Te.onCommitFiberRoot(
            xn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = W.T, u = ot.p, ot.p = 2, W.T = null;
        try {
          for (var i = e.onRecoverableError, s = 0; s < n.length; s++) {
            var o = n[s];
            i(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          W.T = l, ot.p = u;
        }
      }
      if (n = nn, i = un, un = null, n !== null && (nn = null, i === null && (i = []), t !== null))
        for (o = 0; o < n.length; o++)
          l = (0, n[o])(
            i
          ), l !== void 0 && t.finished.finally(l);
      (il & 3) !== 0 && Di(), cl(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === Ai ? lu++ : (lu = 0, Ai = e) : (lu = 0, Ai = null), au(0);
    }
  }
  function pm(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Bn(e)));
  }
  function Di() {
    return an !== null && (an.skipTransition(), an = null), tf(), ef(), lf(), af();
  }
  function af() {
    if (Qt !== 5) return !1;
    var t = Fe, e = Ws;
    Ws = 0;
    var l = oc(il), a = W.T, n = ot.p;
    try {
      ot.p = 32 > l ? 32 : l, W.T = null, l = $s, $s = null;
      var u = Fe, i = il;
      if (Qt = 0, Ta = Fe = null, il = 0, (Dt & 6) !== 0) throw Error(r(331));
      var s = Dt;
      if (Dt |= 4, am(u.current), tm(
        u,
        u.current,
        i,
        l
      ), Dt = s, au(0, !1), Te && typeof Te.onPostCommitFiberRoot == "function")
        try {
          Te.onPostCommitFiberRoot(xn, u);
        } catch {
        }
      return !0;
    } finally {
      ot.p = n, W.T = a, pm(t, e);
    }
  }
  function bm(t, e, l) {
    e = Ye(l, e), e = Ss(t.stateNode, e, 2), t = Yl(t, e, 2), t !== null && (jn(t, 2), cl(t));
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
            t = Ye(l, t), l = vd(2), a = Yl(e, l, 2), a !== null && (gd(
              l,
              a,
              e,
              t
            ), jn(a, 2), cl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function nf(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Lv();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (ks = !0, n.add(l), t = Jv.bind(null, t, e, l), e.then(t, t));
  }
  function Jv(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Yt === t && (Mt & l) === l && ((Zt === 4 || Zt === 3 && (Mt & 62914560) === Mt && 300 > je() - Ni) && (Dt & 2) === 0 ? sn(t, 0) : Ti |= l, ln === Mt && (ln = 0)), cl(t);
  }
  function Sm(t, e) {
    e === 0 && (e = nr()), t = sa(t, e), t !== null && (jn(t, e), cl(t));
  }
  function kv(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), Sm(t, l);
  }
  function Fv(t, e) {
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
  function Wv(t, e) {
    return cc(t, e);
  }
  var rn = null, on = null, uf = !1, Ri = !1, cf = !1, kl = 0;
  function cl(t) {
    t !== on && t.next === null && (on === null ? rn = on = t : on = on.next = t), Ri = !0, uf || (uf = !0, Iv());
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
            u !== 0 && (l = !0, Tm(a, u));
          } else
            u = Mt, u = Tu(
              a,
              a === Yt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || En(a, u) || (l = !0, Tm(a, u));
          a = a.next;
        }
      while (l);
      cf = !1;
    }
  }
  function $v() {
    xm();
  }
  function xm() {
    Ri = uf = !1;
    var t = 0;
    kl !== 0 && fg() && (t = kl);
    for (var e = je(), l = null, a = rn; a !== null; ) {
      var n = a.next, u = Em(a, e);
      u === 0 ? (a.next = null, l === null ? rn = n : l.next = n, n === null && (on = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Ri = !0)), a = n;
    }
    Qt !== 0 && Qt !== 5 || au(t), kl !== 0 && (kl = 0);
  }
  function Em(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - Ne(u), s = 1 << i, o = n[i];
      o === -1 ? ((s & l) === 0 || (s & a) !== 0) && (n[i] = v0(s, e)) : o <= e && (t.expiredLanes |= s), u &= ~s;
    }
    if (e = Yt, l = Mt, l = Tu(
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
      return a = jm.bind(null, t), l = cc(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && sc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function jm(t, e) {
    if (Qt !== 0 && Qt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Di() && t.callbackNode !== l)
      return null;
    var a = Mt;
    return a = Tu(
      t,
      t === Yt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (sm(t, a, e), Em(t, je()), t.callbackNode != null && t.callbackNode === l ? jm.bind(null, t) : null);
  }
  function Tm(t, e) {
    if (Di()) return null;
    sm(t, e, !0);
  }
  function Iv() {
    og(function() {
      (Dt & 6) !== 0 ? cc(
        tr,
        $v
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
  function Pv(t, e, l, a, n) {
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
    var rf = Rc[ff], tg = rf.toLowerCase(), eg = rf[0].toUpperCase() + rf.slice(1);
    Ze(
      tg,
      "on" + eg
    );
  }
  Ze(Wr, "onAnimationEnd"), Ze($r, "onAnimationIteration"), Ze(Ir, "onAnimationStart"), Ze("dblclick", "onDoubleClick"), Ze("focusin", "onFocus"), Ze("focusout", "onBlur"), Ze(rv, "onTransitionRun"), Ze(ov, "onTransitionStart"), Ze(dv, "onTransitionCancel"), Ze(Pr, "onTransitionEnd"), Da("onMouseEnter", ["mouseout", "mouseover"]), Da("onMouseLeave", ["mouseout", "mouseover"]), Da("onPointerEnter", ["pointerout", "pointerover"]), Da("onPointerLeave", ["pointerout", "pointerover"]), ua(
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
  ), lg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nu)
  );
  function Mm(t, e) {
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
            } catch (j) {
              Hu(j);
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
            } catch (j) {
              Hu(j);
            }
            n.currentTarget = null, u = o;
          }
      }
    }
  }
  function Tt(t, e) {
    var l = e[rr];
    l === void 0 && (l = e[rr] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (zm(e, t, 2, !1), l.add(a));
  }
  function of(t, e, l) {
    var a = 0;
    e && (a |= 4), zm(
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
        l !== "selectionchange" && (lg.has(l) || of(l, !1, t), of(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[wi] || (e[wi] = !0, of("selectionchange", !1, e));
    }
  }
  function zm(t, e, l, a) {
    switch (gh(e)) {
      case 2:
        var n = kg;
        break;
      case 8:
        n = Fg;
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
    Mr(function() {
      var p = u, j = yc(l), A = [];
      t: {
        var g = to.get(t);
        if (g !== void 0) {
          var E = Ru, V = t;
          switch (t) {
            case "keypress":
              if (_u(l) === 0) break t;
            case "keydown":
            case "keyup":
              E = q0;
              break;
            case "focusin":
              V = "focus", E = jc;
              break;
            case "focusout":
              V = "blur", E = jc;
              break;
            case "beforeblur":
            case "afterblur":
              E = jc;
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
              E = Or;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              E = A0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              E = Z0;
              break;
            case Wr:
            case $r:
            case Ir:
              E = _0;
              break;
            case Pr:
              E = J0;
              break;
            case "scroll":
            case "scrollend":
              E = M0;
              break;
            case "wheel":
              E = F0;
              break;
            case "copy":
            case "cut":
            case "paste":
              E = R0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              E = _r;
              break;
            case "submit":
              E = Q0;
              break;
            case "toggle":
            case "beforetoggle":
              E = $0;
          }
          var I = (e & 4) !== 0, pt = !I && (t === "scroll" || t === "scrollend"), y = I ? g !== null ? g + "Capture" : null : g;
          I = [];
          for (var h = p, x; h !== null; ) {
            var z = h;
            if (x = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || x === null || y === null || (z = Mn(h, y), z != null && I.push(
              uu(h, z, x)
            )), pt) break;
            h = h.return;
          }
          0 < I.length && (g = new E(
            g,
            V,
            null,
            l,
            j
          ), A.push({ event: g, listeners: I }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (E = t === "mouseover" || t === "pointerover", g = t === "mouseout" || t === "pointerout", E && l !== gc && (V = l.relatedTarget || l.fromElement) && (na(V) || V[Oa]))
            break t;
          (g || E) && (V = j.window === j ? j : (E = j.ownerDocument) ? E.defaultView || E.parentWindow : window, g ? (E = l.relatedTarget || l.toElement, g = p, E = E ? na(E) : null, E !== null && (pt = O(E), I = E.tag, E !== pt || I !== 5 && I !== 27 && I !== 6) && (E = null)) : (g = null, E = p), g !== E && (I = Or, z = "onMouseLeave", y = "onMouseEnter", h = "mouse", (t === "pointerout" || t === "pointerover") && (I = _r, z = "onPointerLeave", y = "onPointerEnter", h = "pointer"), pt = g == null ? V : Nn(g), x = E == null ? V : Nn(E), V = new I(
            z,
            h + "leave",
            g,
            l,
            j
          ), V.target = pt, V.relatedTarget = x, z = null, na(j) === p && (I = new I(
            y,
            h + "enter",
            E,
            l,
            j
          ), I.target = x, I.relatedTarget = pt, z = I), pt = z, I = g && E ? At(
            g,
            E,
            ag
          ) : null, g !== null && Am(
            A,
            V,
            g,
            I,
            !1
          ), E !== null && pt !== null && Am(
            A,
            pt,
            E,
            I,
            !0
          )));
        }
        t: {
          if (g = p ? Nn(p) : window, E = g.nodeName && g.nodeName.toLowerCase(), E === "select" || E === "input" && g.type === "file")
            var k = Lr;
          else if (Br(g))
            if (qr)
              k = cv;
            else {
              k = uv;
              var zt = nv;
            }
          else
            E = g.nodeName, !E || E.toLowerCase() !== "input" || g.type !== "checkbox" && g.type !== "radio" ? p && vc(p.elementType) && (k = Lr) : k = iv;
          if (k && (k = k(t, p))) {
            Yr(
              A,
              k,
              l,
              j
            );
            break t;
          }
          zt && zt(t, g, p);
        }
        switch (zt = p ? Nn(p) : window, t) {
          case "focusin":
            (Br(zt) || zt.contentEditable === "true") && (Ya = zt, Cc = p, wn = null);
            break;
          case "focusout":
            wn = Cc = Ya = null;
            break;
          case "mousedown":
            _c = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            _c = !1, kr(A, l, j);
            break;
          case "selectionchange":
            if (fv) break;
          case "keydown":
          case "keyup":
            kr(A, l, j);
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
          Ba ? Ur(t, l) && (dt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (dt = "onCompositionStart");
        dt && (Dr && l.locale !== "ko" && (Ba || dt !== "onCompositionStart" ? dt === "onCompositionEnd" && Ba && (st = zr()) : (Ol = j, Sc = "value" in Ol ? Ol.value : Ol.textContent, Ba = !0)), zt = Ui(p, dt), 0 < zt.length && (dt = new Cr(
          dt,
          t,
          null,
          l,
          j
        ), A.push({ event: dt, listeners: zt }), st ? dt.data = st : (st = Hr(l), st !== null && (dt.data = st)))), (st = P0 ? tv(t, l) : ev(t, l)) && (dt = Ui(p, "onBeforeInput"), 0 < dt.length && (zt = new Cr(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          j
        ), A.push({
          event: zt,
          listeners: dt
        }), zt.data = st)), Pv(
          A,
          t,
          p,
          l,
          j
        );
      }
      Mm(A, e);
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
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = Mn(t, l), n != null && a.unshift(
        uu(t, n, u)
      ), n = Mn(t, e), n != null && a.push(
        uu(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function ag(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Am(t, e, l, a, n) {
    for (var u = e._reactName, i = []; l !== null && l !== a; ) {
      var s = l, o = s.alternate, p = s.stateNode;
      if (s = s.tag, o !== null && o === a) break;
      s !== 5 && s !== 26 && s !== 27 || p === null || (o = p, n ? (p = Mn(l, u), p != null && i.unshift(
        uu(l, p, o)
      )) : n || (p = Mn(l, u), p != null && i.push(
        uu(l, p, o)
      ))), l = l.return;
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var ng = /\r\n?/g, ug = /\u0000|\uFFFD/g;
  function Om(t) {
    return (typeof t == "string" ? t : "" + t).replace(ng, `
`).replace(ug, "");
  }
  function Cm(t, e) {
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
        Au(t, "class", a);
        break;
      case "tabIndex":
        Au(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Au(t, l, a);
        break;
      case "style":
        Tr(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          Au(t, "data", a);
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
        a != null && Tt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Tt("scrollend", t);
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
        Tt("beforetoggle", t), Tt("toggle", t), zu(t, "popover", a);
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
        zu(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = T0.get(l) || l, zu(t, l, a);
        else return;
    }
    _t = !0;
  }
  function hf(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        Tr(t, a, u);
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
        a != null && Tt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Tt("scrollend", t);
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
            _t = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : zu(t, l, a);
          }
        return;
    }
    _t = !0;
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
        Tt("error", t), Tt("load", t);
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
        Tt("invalid", t);
        var s = u = i = n = null, o = null, p = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var j = l[a];
            if (j != null)
              switch (a) {
                case "name":
                  n = j;
                  break;
                case "type":
                  i = j;
                  break;
                case "checked":
                  o = j;
                  break;
                case "defaultChecked":
                  p = j;
                  break;
                case "value":
                  u = j;
                  break;
                case "defaultValue":
                  s = j;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (j != null)
                    throw Error(r(137, e));
                  break;
                default:
                  Ht(t, e, a, j, l, null);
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
        Tt("invalid", t), a = i = u = null;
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
        Tt("invalid", t), u = n = a = null;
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
        Tt("beforetoggle", t), Tt("toggle", t), Tt("cancel", t), Tt("close", t);
        break;
      case "iframe":
      case "object":
        Tt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < nu.length; a++)
          Tt(nu[a], t);
        break;
      case "image":
        Tt("error", t), Tt("load", t);
        break;
      case "details":
        Tt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Tt("error", t), Tt("load", t);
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
          for (j in l)
            l.hasOwnProperty(j) && (a = l[j], a !== void 0 && hf(
              t,
              e,
              j,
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
  var ig = {};
  function cg(t, e, l, a) {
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
        var n = null, u = null, i = null, s = null, o = null, p = null, j = null;
        for (E in l) {
          var A = l[E];
          if (l.hasOwnProperty(E) && A != null)
            switch (E) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = A;
              default:
                a.hasOwnProperty(E) || Ht(t, e, E, null, a, A);
            }
        }
        for (var g in a) {
          var E = a[g];
          if (A = l[g], a.hasOwnProperty(g) && (E != null || A != null))
            switch (g) {
              case "type":
                E !== A && (_t = !0), u = E;
                break;
              case "name":
                E !== A && (_t = !0), n = E;
                break;
              case "checked":
                E !== A && (_t = !0), p = E;
                break;
              case "defaultChecked":
                E !== A && (_t = !0), j = E;
                break;
              case "value":
                E !== A && (_t = !0), i = E;
                break;
              case "defaultValue":
                E !== A && (_t = !0), s = E;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(r(137, e));
                break;
              default:
                E !== A && Ht(
                  t,
                  e,
                  g,
                  E,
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
          j,
          u,
          n
        );
        return;
      case "select":
        E = i = s = g = null;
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
                u !== o && (_t = !0), g = u;
                break;
              case "defaultValue":
                u !== o && (_t = !0), s = u;
                break;
              case "multiple":
                u !== o && (_t = !0), i = u;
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
        e = s, l = i, a = E, g != null ? Ra(t, !!l, g, !1) : !!a != !!l && (e != null ? Ra(t, !!l, e, !0) : Ra(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        E = g = null;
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
                n !== u && (_t = !0), g = n;
                break;
              case "defaultValue":
                n !== u && (_t = !0), E = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(r(91));
                break;
              default:
                n !== u && Ht(t, e, i, n, a, u);
            }
        xr(t, g, E);
        return;
      case "option":
        for (var V in l)
          g = l[V], l.hasOwnProperty(V) && g != null && !a.hasOwnProperty(V) && (V === "selected" ? t.selected = !1 : Ht(
            t,
            e,
            V,
            null,
            a,
            g
          ));
        for (o in a)
          g = a[o], E = l[o], a.hasOwnProperty(o) && g !== E && (g != null || E != null) && (o === "selected" ? (g !== E && (_t = !0), t.selected = g && typeof g != "function" && typeof g != "symbol") : Ht(
            t,
            e,
            o,
            g,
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
          g = l[I], l.hasOwnProperty(I) && g != null && !a.hasOwnProperty(I) && Ht(t, e, I, null, a, g);
        for (p in a)
          if (g = a[p], E = l[p], a.hasOwnProperty(p) && g !== E && (g != null || E != null))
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
                  E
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
          for (j in a)
            g = a[j], E = l[j], !a.hasOwnProperty(j) || g === E || g === void 0 && E === void 0 || hf(
              t,
              e,
              j,
              g,
              a,
              E
            );
          return;
        }
    }
    for (var y in l)
      g = l[y], l.hasOwnProperty(y) && g != null && !a.hasOwnProperty(y) && Ht(t, e, y, null, a, g);
    for (A in a)
      g = a[A], E = l[A], !a.hasOwnProperty(A) || g === E || g == null && E == null || Ht(t, e, A, g, a, E);
  }
  function _m(t) {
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
  function sg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, s = n.duration;
        if (u && s && _m(i)) {
          for (i = 0, s = n.responseEnd, a += 1; a < l.length; a++) {
            var o = l[a], p = o.startTime;
            if (p > s) break;
            var j = o.transferSize, A = o.initiatorType;
            j && _m(A) && (o = o.responseEnd, i += j * (o < s ? 1 : (s - p) / (o - p)));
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
  function fg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === pf ? !1 : (pf = t, !0) : (pf = null, !1);
  }
  var bf = typeof setTimeout == "function" ? setTimeout : void 0, rg = typeof clearTimeout == "function" ? clearTimeout : void 0, Um = typeof Promise == "function" ? Promise : void 0, Hm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : bf, og = typeof queueMicrotask == "function" ? queueMicrotask : typeof Um < "u" ? function(t) {
    return Um.resolve(null).then(t).catch(dg);
  } : bf;
  function dg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Fl(t) {
    return t === "head";
  }
  function Bm(t, e) {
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
          zf(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, zf(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, s = u.nodeName;
            u[Tn] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && zf(t.ownerDocument.body);
      l = n;
    } while (l);
    pn(e);
  }
  function Ym(t, e) {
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
  function mg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Sf(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return mg(e, l, t);
  }
  function hg(t) {
    return t.documentElement.clientHeight;
  }
  function vg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function gg(t, e, l, a, n, u, i, s, o) {
    var p = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var j = p.startViewTransition({
        update: function() {
          var g = p.defaultView, E = g.navigation && g.navigation.transition, V = p.fonts.status;
          a();
          var I = [];
          if (V === "loaded" && (hg(p), p.fonts.status === "loading" && I.push(p.fonts.ready)), V = I.length, t !== null)
            for (var pt = t.suspenseyImages, y = 0, h = 0; h < pt.length; h++) {
              var x = pt[h];
              if (!x.complete) {
                var z = x.getBoundingClientRect();
                if (0 < z.bottom && 0 < z.right && z.top < g.innerHeight && z.left < g.innerWidth) {
                  if (y += ch(x), y > Yi) {
                    I.length = V;
                    break;
                  }
                  x = new Promise(
                    vg.bind(x)
                  ), I.push(x);
                }
              }
            }
          if (0 < I.length)
            return g = Promise.race([
              Promise.all(I),
              new Promise(function(k) {
                return setTimeout(k, 500);
              })
            ]).then(n, n), (E ? Promise.allSettled([E.finished, g]) : g).then(u, u);
          if (n(), E)
            return E.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      p.__reactViewTransition = j;
      var A = [];
      return j.ready.then(
        function() {
          for (var g = p.documentElement.getAnimations({
            subtree: !0
          }), E = 0; E < g.length; E++) {
            var V = g[E], I = V.effect, pt = I.pseudoElement;
            if (pt != null && pt.startsWith("::view-transition")) {
              A.push(V), V = I.getKeyframes();
              for (var y = pt = void 0, h = !0, x = 0; x < V.length; x++) {
                var z = V[x], k = z.width;
                if (pt === void 0) pt = k;
                else if (pt !== k) {
                  h = !1;
                  break;
                }
                if (k = z.height, y === void 0) y = k;
                else if (y !== k) {
                  h = !1;
                  break;
                }
                delete z.width, delete z.height, z.transform === "none" && delete z.transform;
              }
              h && pt !== void 0 && y !== void 0 && (I.setKeyframes(V), h = getComputedStyle(
                I.target,
                I.pseudoElement
              ), h.width !== pt || h.height !== y) && (h = V[0], h.width = pt, h.height = y, h = V[V.length - 1], h.width = pt, h.height = y, I.setKeyframes(V));
            }
          }
          i();
        },
        function(g) {
          p.__reactViewTransition === j && (p.__reactViewTransition = null);
          try {
            typeof g == "object" && g !== null && g.name === "InvalidStateError" && (g.message === "View transition was skipped because document visibility state is hidden." || g.message === "Skipping view transition because document visibility state has become hidden." || g.message === "Skipping view transition because viewport size changed." || g.message === "Transition was aborted because of invalid state") && (g = null), g !== null && o(g);
          } finally {
            a(), n(), i();
          }
        }
      ), j.finished.finally(function() {
        for (var g = 0; g < A.length; g++)
          A[g].cancel();
        p.__reactViewTransition === j && (p.__reactViewTransition = null), s();
      }), j;
    } catch {
      return a(), n(), i(), null;
    }
  }
  function Na(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Na.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : F({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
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
          yg,
          t,
          s,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function yg(t, e, l, a) {
    return ut(t).addEventListener(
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
        pg,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function pg(t, e, l, a) {
    return ut(t).removeEventListener(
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
    return t.tag === 6 ? !1 : (t = ut(t), Cg(t, e));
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
    var t = T(
      this._fragmentFiber
    );
    t !== null && (t = ut(t), t = iu(t).activeElement, t !== null && m(
      this._fragmentFiber.child,
      !1,
      bg,
      t,
      void 0,
      void 0
    ));
  };
  function bg(t, e) {
    return t.tag === 6 ? !1 : (t = ut(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Re.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), m(
      this._fragmentFiber.child,
      !1,
      Sg,
      t,
      void 0,
      void 0
    );
  };
  function Sg(t, e) {
    return t.tag === 6 || (t = ut(t), e.observe(t)), !1;
  }
  Re.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), m(
        this._fragmentFiber.child,
        !1,
        xg,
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
  function xg(t, e) {
    return t.tag === 6 || (t = ut(t), e.unobserve(t)), !1;
  }
  var We = [], Ef = !1;
  function Eg(t, e, l) {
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
      jg,
      t,
      void 0,
      void 0
    ), t;
  };
  function jg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = ut(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Re.prototype.getRootNode = function(t) {
    var e = T(
      this._fragmentFiber
    );
    return e === null ? this : ut(e).getRootNode(t);
  }, Re.prototype.compareDocumentPosition = function(t) {
    var e = T(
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = U(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = ut(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = ut(l[0]), n = ut(l[l.length - 1]);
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = At(
      l,
      u,
      ft
    ), e === null ? e = !1 : (m(
      e,
      !0,
      nt,
      u,
      l
    ), u = b, b = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = At(
      a,
      u,
      ft
    ), e === null ? e = !1 : (m(
      e,
      !0,
      at,
      u,
      a
    ), u = b, $ = b = null, e = u !== null)), e) : !1;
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
      var a = U(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || T(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = ut(a), Zm(t, l);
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
      n.tag === 6 ? (n = ut(n), Zm(n, l)) : ut(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function Ng(t, e) {
    return t = ut(t), Km(t, e), !1;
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
  function Mg(t, e) {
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
      typeof u.rootMargin == "string" ? Eg(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function jf(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          jf(l), Mu(l);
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
        if (!t[Tn])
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
  function Tf(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Nf(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Og(t, e) {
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
  var Mf = null;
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
  function Cg(t, e) {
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
      l.hasOwnProperty(a) && n != null && Ht(t, e, a, null, ig, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === $e && (t.onclick = null), Mu(t);
  }
  function zf(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Mu(t);
  }
  var Ve = /* @__PURE__ */ new Map(), Pm = /* @__PURE__ */ new Set();
  function cu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var El = ot.d;
  ot.d = {
    f: Dg,
    r: Rg,
    D: wg,
    C: Ug,
    L: Hg,
    m: Bg,
    X: Lg,
    S: Yg,
    M: qg
  };
  function Dg() {
    var t = El.f(), e = Oi();
    return t || e;
  }
  function Rg(t) {
    var e = Ca(t);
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
  function wg(t) {
    El.D(t), th("dns-prefetch", t, null);
  }
  function Ug(t, e) {
    El.C(t, e), th("preconnect", t, e);
  }
  function Hg(t, e, l) {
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
      if (!(Ve.has(u) || (t = F(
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
  function Bg(t, e) {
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
      if (!Ve.has(u) && (t = F({ rel: "modulepreload", href: t }, e), Ve.set(u, t), l.querySelector(n) === null)) {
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
      var n = _a(a).hoistableStyles, u = hn(t);
      e = e || "default";
      var i = n.get(u);
      if (!i) {
        var s = { loading: 0, preload: null };
        if (i = a.querySelector(
          su(u)
        ))
          s.loading = 5;
        else {
          t = F(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ve.get(u)) && Af(t, l);
          var o = i = a.createElement("link");
          Pt(o), se(o, "link", t), o._p = new Promise(function(p, j) {
            o.onload = p, o.onerror = j;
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
  function Lg(t, e) {
    El.X(t, e);
    var l = mn;
    if (l && t) {
      var a = _a(l).hoistableScripts, n = vn(t), u = a.get(n);
      u || (u = l.querySelector(fu(n)), u || (t = F({ src: t, async: !0 }, e), (e = Ve.get(n)) && Of(t, e), u = l.createElement("script"), Pt(u), se(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function qg(t, e) {
    El.M(t, e);
    var l = mn;
    if (l && t) {
      var a = _a(l).hoistableScripts, n = vn(t), u = a.get(n);
      u || (u = l.querySelector(fu(n)), u || (t = F({ src: t, async: !0, type: "module" }, e), (e = Ve.get(n)) && Of(t, e), u = l.createElement("script"), Pt(u), se(u, "link", t), l.head.appendChild(u)), u = {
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
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = hn(l.href), e = _a(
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
          var u = _a(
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
          }, Ve.set(t, u)), Gg(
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
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = vn(l), e = _a(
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
    return F({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Gg(t, e, l, a) {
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
          var n = F({}, l, {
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
          a = lh(l), (n = Ve.get(n)) && Af(a, n), u = (t.ownerDocument || t).createElement("link"), Pt(u);
          var i = u;
          return i._p = new Promise(function(s, o) {
            i.onload = s, i.onerror = o;
          }), se(u, "link", a), e.state.loading |= 4, Hi(u, l.precedence, t), e.instance = u;
        case "script":
          return u = vn(l.src), (n = t.querySelector(
            fu(u)
          )) ? (e.instance = n, Pt(n), n) : (a = l, (n = Ve.get(u)) && (a = F({}, l), Of(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Pt(n), se(n, "link", a), t.head.appendChild(n), e.instance = n);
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
  function Af(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Of(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Bi = null;
  function nh(t, e, l) {
    if (Bi === null) {
      var a = /* @__PURE__ */ new Map(), n = Bi = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Bi, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[Tn] || u[ae] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(e) || "";
        i = t + i;
        var s = a.get(i);
        s ? s.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function Cf(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Xg(t, e, l) {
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
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += ch(e), t.suspenseyImages.push(e)), t = Zg.bind(t), e.decode().then(t, t));
  }
  function Qg(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = hn(a.href), u = e.querySelector(
          su(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = ru.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Pt(u);
          return;
        }
        u = e.ownerDocument || e, a = lh(a), (n = Ve.get(n)) && Af(a, n), u = u.createElement("link"), Pt(u);
        var i = u;
        i._p = new Promise(function(s, o) {
          i.onload = s, i.onerror = o;
        }), se(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = ru.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Yi = 0;
  function Vg(t, e) {
    return t.stylesheets && t.count === 0 && qi(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && qi(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Yi === 0 && (Yi = 62500 * sg());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && qi(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Yi ? 50 : 800) + e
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
  function Zg() {
    this.imgCount--, fh(this);
  }
  var Li = null;
  function qi(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Li = /* @__PURE__ */ new Map(), e.forEach(Kg, t), Li = null, ru.call(t));
  }
  function Kg(t, e) {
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
    $$typeof: it,
    Provider: null,
    Consumer: null,
    _currentValue: ve,
    _currentValue2: ve,
    _threadCount: 0
  };
  function Jg(t, e, l, a, n, u, i, s, o) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = fc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = fc(0), this.hiddenUpdates = fc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function rh(t, e, l, a, n, u, i, s, o, p, j, A) {
    return t = new Jg(
      t,
      e,
      l,
      i,
      o,
      p,
      j,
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
    n = oh(n), a.context === null ? a.context = n : a.pendingContext = n, a = Bl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Yl(t, a, e), l !== null && (Ee(l, t, e), Gn(l, t, e));
  }
  function mh(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function _f(t, e) {
    mh(t, e), (t = t.alternate) && mh(t, e);
  }
  function hh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = sa(t, 67108864);
      e !== null && Ee(e, t, 67108864), _f(t, 67108864);
    }
  }
  function vh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = De();
      e = rc(e);
      var l = sa(t, e);
      l !== null && Ee(l, t, e), _f(t, e);
    }
  }
  var yn = !0;
  function kg(t, e, l, a) {
    var n = W.T;
    W.T = null;
    var u = ot.p;
    try {
      ot.p = 2, Df(t, e, l, a);
    } finally {
      ot.p = u, W.T = n;
    }
  }
  function Fg(t, e, l, a) {
    var n = W.T;
    W.T = null;
    var u = ot.p;
    try {
      ot.p = 8, Df(t, e, l, a);
    } finally {
      ot.p = u, W.T = n;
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
      else if ($g(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (yh(t, a), e & 4 && -1 < Wg.indexOf(t)) {
        for (; n !== null; ) {
          var u = Ca(n);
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
                    cl(u), (Dt & 6) === 0 && (Mi = je() + 500, au(0));
                  }
                }
                break;
              case 31:
              case 13:
                s = sa(u, 2), s !== null && Ee(s, u, 2), Oi(), _f(u, 2);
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
      var e = O(t);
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
        switch (s0()) {
          case tr:
            return 2;
          case er:
            return 8;
          case Su:
          case f0:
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
  var Uf = !1, Wl = null, $l = null, Il = null, ou = /* @__PURE__ */ new Map(), du = /* @__PURE__ */ new Map(), Pl = [], Wg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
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
    }, e !== null && (e = Ca(e), e !== null && hh(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function $g(t, e, l, a, n) {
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
      var l = O(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = Y(l), e !== null) {
            t.blockedOn = e, fr(t.priority, function() {
              vh(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = H(l), e !== null) {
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
        return e = Ca(l), e !== null && hh(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function bh(t, e, l) {
    Xi(t) && l.delete(e);
  }
  function Ig() {
    Uf = !1, Wl !== null && Xi(Wl) && (Wl = null), $l !== null && Xi($l) && ($l = null), Il !== null && Xi(Il) && (Il = null), ou.forEach(bh), du.forEach(bh);
  }
  function Qi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Uf || (Uf = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      Ig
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
          var u = Ca(l);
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
  ot.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = L(e), t = t !== null ? _(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Pg = {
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
          Pg
        ), Te = Ki;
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
    ), e.context = oh(null), l = e.current, a = De(), a = rc(a), n = Bl(a), n.callback = null, Yl(l, n, a), l = a, e.current.lanes = l, jn(e, l), cl(e), t[Oa] = e.current, df(t), new Zi(e);
  }, vu.version = "19.3.1", vu;
}
var Dh;
function sy() {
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
  return f(), Lf.exports = cy(), Lf.exports;
}
var fy = sy(), ry = Qh();
function Vh(f) {
  try {
    return localStorage.getItem("codekar:" + f);
  } catch {
    return null;
  }
}
let Zf = Vh("theme") === "light" ? "light" : "dark";
const Kf = /* @__PURE__ */ new Set();
function oy(f) {
  return Kf.add(f), () => Kf.delete(f);
}
function Wf() {
  return w.useSyncExternalStore(oy, () => Zf);
}
function dy() {
  const f = Wf(), [v, S] = w.useState(() => Vh("dissolve") !== "false"), r = w.useRef(!1);
  w.useLayoutEffect(() => {
    document.documentElement.dataset.theme = f;
    try {
      localStorage.setItem("codekar:theme", f), localStorage.setItem("codekar:dissolve", String(v));
    } catch {
    }
  }, [f, v]);
  async function N(O) {
    if (r.current) return;
    const Y = () => {
      Zf = Zf === "light" ? "dark" : "light", Kf.forEach((L) => L());
    };
    if (!v || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      Y();
      return;
    }
    r.current = !0;
    const H = my(O.getBoundingClientRect()), B = document.startViewTransition(() => ry.flushSync(Y));
    try {
      await B.ready, document.documentElement.animate(H, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await B.finished;
      } finally {
        r.current = !1;
      }
    }
  }
  return [f, N, v, S];
}
function my(f) {
  const v = innerWidth, S = innerHeight, r = Math.max(18, Math.ceil(Math.max(v, S) / 52)), N = f.left + f.width / 2, O = f.top + f.height / 2, Y = Math.hypot(Math.max(N, v - N), Math.max(O, S - O)), H = 26, B = Array.from(
    { length: Math.ceil(S / r) },
    (L, _) => Array.from({ length: Math.ceil(v / r) }, (m, T) => {
      const X = Math.hypot(
        (T + 0.5) * r - N,
        (_ + 0.5) * r - O
      );
      return Math.min(1, 0.74 * X / Y + 0.26 * Math.random());
    })
  );
  return Array.from({ length: H + 1 }, (L, _) => {
    let m = "M0 0Z";
    return B.forEach((T, X) => {
      let U = -1;
      for (let K = 0; K <= T.length; K++)
        K < T.length && T[K] <= _ / H ? U < 0 && (U = K) : U >= 0 && (m += "M" + U * r + " " + X * r + "H" + K * r + "v" + r + "H" + U * r + "Z", U = -1);
    }), { clipPath: 'path("' + m + '")', easing: "steps(1, end)" };
  });
}
const hy = [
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
function vy({ paused: f }) {
  const v = Wf(), S = w.useRef(null);
  return w.useEffect(() => {
    const r = new IntersectionObserver(
      (N) => {
        for (const O of N)
          O.isIntersecting && (O.target.classList.add("seen"), r.unobserve(O.target));
      },
      { threshold: 0.1 }
    );
    return S.current?.querySelectorAll("section").forEach((N) => r.observe(N)), () => r.disconnect();
  }, []), /* @__PURE__ */ c.jsx("section", { className: "guide", ref: S, "data-paused": f, children: /* @__PURE__ */ c.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ c.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((r) => /* @__PURE__ */ c.jsx("li", { children: r }, r)) }),
    /* @__PURE__ */ c.jsxs("section", { children: [
      /* @__PURE__ */ c.jsx("div", { className: "kicker", children: "What is CodeKar?" }),
      /* @__PURE__ */ c.jsxs("h2", { children: [
        "Practice DSA, race a friend, ",
        /* @__PURE__ */ c.jsx("span", { children: "trade hints." })
      ] })
    ] }),
    hy.map(([r, N, O], Y) => /* @__PURE__ */ c.jsxs(
      "section",
      {
        className: "grid items-center gap-8 md:grid-cols-2",
        children: [
          /* @__PURE__ */ c.jsxs("div", { className: Y === 1 ? "md:order-last" : "", children: [
            /* @__PURE__ */ c.jsxs("div", { className: "kicker", children: [
              "0",
              Y + 1,
              " / Guest preview"
            ] }),
            /* @__PURE__ */ c.jsx("h2", { children: r }),
            /* @__PURE__ */ c.jsx("p", { children: N }),
            /* @__PURE__ */ c.jsxs("a", { href: "#" + O, children: [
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
function gy(f, v, S) {
  const r = f.getContext("2d"), N = matchMedia("(prefers-reduced-motion: reduce)");
  let O = !1, Y = !1, H, B, L = 0;
  const _ = [0, 1].map((M) => Array.from({ length: M ? 86 : 245 }, () => [Math.random() * 1910, Math.random() * 1e3, Math.random()]));
  function m(M, Q) {
    const q = Q === 1;
    r.strokeStyle = q ? "#aadfff55" : "#86bfff33", r.lineWidth = q ? 1.7 : 1, r.beginPath();
    for (const [P, rt, Ct] of _[Q]) {
      const J = (rt + M * ((q ? 750 : 330) + Ct * 130)) % 1e3, it = P - J * 0.21, C = (q ? 25 : 10) + Ct * 9;
      r.moveTo(it, J), r.lineTo(it - C * 0.21, J + C);
    }
    if (r.stroke(), r.lineWidth = 1, !!q)
      for (let P = 0; P < 16; P++) {
        const rt = (M * 2.8 + P * 0.731) % 1;
        if (rt > 0.56) continue;
        const Ct = 154 + P * 67 % 352, J = 854 - (Ct - 154) * 0.035;
        for (const it of [-1, 1]) U(Ct + it * rt * 12, J - 65 * rt * (0.56 - rt), 3, 2, "#c1eaff99");
      }
  }
  function T(M) {
    for (let Q = 0; Q < 26; Q++) {
      const q = 26 + Q % 5 * 7, P = M * 1.6 + Q * 3, rt = (Q * 173 + M * q) % 980, Ct = (Q * 719 + M * q * 1.5) % 1760 + Math.sin(P) * 13 - 44, J = 2 + Math.abs(Math.cos(P)) * 6;
      U(Ct, rt, J, 4, "#ea7586bb"), U(Ct + 2, rt - 2, J * 0.6, 3, "#ffced3");
    }
  }
  let X = -1;
  function U(M, Q, q, P, rt) {
    r.fillStyle = rt, r.fillRect(Math.round(M), Math.round(Q), Math.round(q), Math.round(P));
  }
  function K(M, Q, q, P) {
    const rt = r.createRadialGradient(M, Q, 0, M, Q, q);
    rt.addColorStop(0, P), rt.addColorStop(1, "transparent"), r.fillStyle = rt, r.fillRect(M - q, Q - q, q * 2, q * 2);
  }
  function ut(M, Q, q, P, rt) {
    const Ct = Math.floor(M * 12) % 6, J = Math.max(0, 1 - Math.abs(rt - Math.round(rt)) * 6), it = J * (2 - J) * 6, C = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][Ct], R = "#080e21", Z = "#8296b9", ct = "#253755";
    r.save(), r.translate(Q, q), r.scale(P / 34, P / 34), U(-6, -1, 12, 1, "#0008"), r.translate(0, -it - (Ct % 3 === 0 ? 1 : 0));
    function tt(gt, vt, mt, d, D) {
      const lt = Math.max(Math.abs(mt - gt), Math.abs(d - vt));
      for (let et = 0; et <= lt; et++) U(gt + (mt - gt) * et / lt, vt + (d - vt) * et / lt, 3, 3, D);
    }
    for (const gt of [0, 2]) {
      const vt = C[gt], mt = Math.round(vt / 2) + 1, d = gt ? R : ct;
      tt(-2, -8, mt, -6, d), tt(mt, -6, vt, C[gt + 1] - 3, d), U(vt, C[gt + 1] - 1, 4, 1, Z);
    }
    tt(-2, -9, 1, -13, R), tt(1, -12, -6, -10, ct), U(-3, -9, 6, 2, "#c23322"), U(0, -18, 7, 6, R), U(1, -19, 5, 1, Z), U(1, -16, 6, 2, "#f4a55c"), U(4, -16, 2, 1, "white"), U(-1, -13, 6, 2, "#ff492a");
    for (let gt = 0; gt < 13; gt++) {
      const vt = -13 - gt * 0.21 + Math.sin(M * 10 - gt * 0.6) * gt * 0.11;
      U(-gt, vt, 1, 2, gt < 7 ? "#ff5531" : "#dc2814");
    }
    tt(2, -11, 5, -9, ct), U(6, -11, 2, 3, R), r.restore();
  }
  function b(M, Q) {
    const q = (M + 8) % 24, P = Math.floor((M + 8) / 24);
    v && q >= 6 && X !== P && (X = P, S(P));
    const rt = 3.04 - q * 0.19;
    if (rt < -1.65) return;
    const Ct = (R) => 590 + 940 / Math.max(0.77, R), J = (R) => 710 + (R - 590) * 0.051, it = (R) => (R - 590) * 0.205;
    function C(R, Z, ct, tt, gt) {
      r.fillStyle = gt, r.beginPath(), r.moveTo(R, J(R) - it(R) * ct), r.lineTo(Z, J(Z) - it(Z) * ct), r.lineTo(Z, J(Z) - it(Z) * tt), r.lineTo(R, J(R) - it(R) * tt), r.closePath(), r.fill();
    }
    r.save(), r.beginPath(), r.rect(590, 440, 903, 330), r.clip(), r.globalAlpha = Math.min(1, q / 2);
    for (let R = 8; R >= 0; R--) {
      const Z = rt + R * 0.31, ct = Ct(Z), tt = Ct(Z + 0.305);
      if (tt >= 1493) continue;
      const gt = (vt) => tt + (ct - tt) * vt;
      C(tt, ct, 1, 0, Q ? "#acb9be" : "#475568"), C(tt, ct, 1, 0.97, "#bec7ce"), C(tt, ct, 0.94, 0.88, "#253040"), C(tt, ct, 0.25, 0.18, "#ec4931"), C(tt, ct, 0.1, 0, "#142331");
      for (let vt = 0; vt < 9; vt++) {
        const mt = gt((vt + 0.14) / 9), d = gt((vt + 0.92) / 9);
        vt % 3 === 0 && C(mt, d, 0.86, 0.12, "#273648"), C(mt, d, 0.78, 0.41, "#0c1625"), C(mt + 1, d - 1, 0.75, 0.44, Q ? "#485c74" : vt % 2 ? "#ffda98" : "#ffba77"), C(mt, d, 0.56, 0.53, "#533c4477"), C((mt + d) / 2, (mt + d) / 2 + 1, 0.77, 0.42, "#242733"), !Q && vt % 3 === 1 && C(mt + 2, d - 2, 0.53, 0.44, "#6c4540");
      }
      if (R === 0) {
        const vt = it(ct), mt = vt * 0.72, d = J(ct) - vt;
        U(ct, d, mt, vt, "#253340"), U(ct + 2, d + 3, mt - 4, vt * 0.69, "#080f1c"), U(ct + mt * 0.21, d + vt * 0.065, mt * 0.58, vt * 0.067, "#fa603f"), U(ct, d + vt * 0.73, mt, vt * 0.09, "#fa4425");
        for (const D of [0.07, 0.57])
          U(ct + D * mt, d + vt * 0.2, mt * 0.36, vt * 0.37, "#18283b"), U(ct + D * mt, d + vt * 0.7, mt * 0.24, vt * 0.09, "#fff1cf"), K(ct + (D + 0.12) * mt, d + vt * 0.75, mt * 0.38, "#ff9556cc");
      }
    }
    if (v) {
      const R = 4.25 - q * 0.31, Z = Ct(rt + R * 0.31);
      R > 0 && Z < 1470 && ut(M, Z, J(Z) - it(Z), it(Z), R);
    }
    r.restore();
  }
  function $(M, Q) {
    if (Q) return;
    const q = 520 + (M + 6) % 27 * 34, P = 205 - (q - 520) * 0.157;
    if (!(q >= 1220)) {
      r.save(), r.globalAlpha = Math.max(0, Math.min(1, (q - 520) / 130, (1220 - q) / 80));
      for (let rt = 0; rt < 12; rt++) U(q - 9 - rt * 5, P + 2 + rt * 0.8, 5, 1, "#d2e5ff" + (85 - rt * 6).toString(16).padStart(2, "0"));
      U(q - 10, P, 21, 3, "#111e32"), U(q - 9, P - 4, 3, 5, "#111e32"), U(q - 3, P - 3, 5, 9, "#111e32"), U(q + 9, P, 3, 2, "#ffeed5"), M % 1.8 < 0.24 && (U(q - 10, P - 5, 3, 3, "#ff5037"), K(q - 9, P - 4, 12, "#ff5037bb")), r.restore();
    }
  }
  function nt(M) {
    const Q = document.documentElement.dataset.theme === "light";
    r.clearRect(0, 0, 1672, 941), v && $(M, Q), Q || m(M, 0), b(M, Q);
    for (let q = 0; q < 17; q++) {
      const P = 739 + Math.sin(q * 0.27 - M * 3) * q * 0.42;
      U(208 - q * 2, P, 2, 12 - q * 0.6, Q ? "#cc2716" : "#b92114"), U(208 - q * 2, P, 2, 2, "#ff4627");
    }
    if (Q) {
      T(M);
      for (let q = 0; q < 5; q++) {
        const P = (M * 38 + 710 + q * 25) % 1800, rt = 145 + Math.abs(q - 2) * 12, Ct = Math.sin(M * 6 + q) * 6;
        r.strokeStyle = "#2f4567", r.lineWidth = 2, r.beginPath(), r.moveTo(P - 8, rt + Ct), r.lineTo(P, rt), r.lineTo(P + 8, rt + Ct), r.stroke(), r.lineWidth = 1;
      }
    } else {
      r.globalAlpha = 0.68 + 0.23 * Math.sin(M * 2.4) + 0.08 * Math.sin(M * 13), K(1474, 350, 124, "#ff301642");
      for (let q = 0; q < 10; q++) {
        const P = 745 + q * 76, rt = 741 + (P - 745) * 0.082;
        r.globalAlpha = 0.25 + 0.2 * Math.sin(M * 3 + q * 1.7), U(P, rt, 7, 5, "#ffc496"), U(P - 2, rt + 8, 11, 2, "#ff835c");
      }
      r.globalAlpha = 0.45 + 0.3 * Math.cos(M * 2.3), K(307, 627, 32, "#ff472f"), K(1233, 29, 18, "#ff4828"), r.globalAlpha = 1, m(M, 1);
    }
  }
  function at(M) {
    M - B >= 30 && (L += Math.min(M - B, 90) / 1e3 * (v ? 1 : 0.5), B = M, nt(L)), H = requestAnimationFrame(at);
  }
  function ft() {
    cancelAnimationFrame(H);
    const M = O || N.matches || !Y || document.hidden;
    nt(L), B = performance.now(), M || (H = requestAnimationFrame(at));
  }
  const At = new IntersectionObserver(([M]) => {
    Y = M.isIntersecting, ft();
  });
  At.observe(f);
  const F = new MutationObserver(ft);
  return F.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", ft), N.addEventListener("change", ft), ft(), { pause(M) {
    O = M, ft();
  }, dispose() {
    cancelAnimationFrame(H), At.disconnect(), F.disconnect(), document.removeEventListener("visibilitychange", ft), N.removeEventListener("change", ft);
  } };
}
const Rh = [
  ["two-sum", "Two Sum", "Easy"],
  ["coin-change", "Coin Change", "Medium"],
  ["minimum-window", "Minimum Window", "Hard"],
  ["mirror-check", "Mirror Check", "Easy"]
];
function Zh({
  home: f,
  paused: v,
  toggle: S
}) {
  const r = Wf(), N = w.useRef(null), O = w.useRef(null), [Y, H] = w.useState(0), [B, L, _] = Rh[Y % Rh.length];
  w.useEffect(() => {
    const T = gy(N.current, f, H);
    return O.current = T, () => {
      T.dispose(), O.current = null;
    };
  }, [f]), w.useEffect(() => O.current?.pause(v), [v]);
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
    f && /* @__PURE__ */ c.jsx("a", { href: "#problem/" + B, className: "departure", children: /* @__PURE__ */ c.jsxs("span", { children: [
      "Next stop: ",
      L,
      " · ",
      _
    ] }, Y) }),
    /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": m,
        title: m,
        onClick: S,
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
function yy({ paused: f }) {
  const [v, S] = w.useState(0), [r, N] = w.useState(!1);
  return w.useEffect(() => {
    if (f) return;
    const O = matchMedia("(prefers-reduced-motion: reduce)");
    let Y;
    const H = window.setInterval(() => {
      document.hidden || O.matches || (N(!0), Y = window.setTimeout(() => {
        O.matches || S((B) => (B + 1) % wh.length), N(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(H), clearTimeout(Y), N(!1);
    };
  }, [f]), /* @__PURE__ */ c.jsx("b", { id: "motivation", style: { opacity: r ? 0 : 1 }, children: wh[v] });
}
let za = "", Ii = "", $f = 0, Kh, Jh;
function kh() {
  za && (Pi(), window.dispatchEvent(new Event("signed-out")));
}
function Ma() {
  za && Date.now() >= $f && kh();
}
function py(f) {
  try {
    const v = f.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: S } = JSON.parse(atob(v));
    if (Number.isSafeInteger(S) && S * 1e3 > Date.now()) return S * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function Pi() {
  clearTimeout(Kh), clearTimeout(Jh), $f = 0, za = "", Ii = "";
}
async function Tl(f, v, S = !0, r = "") {
  S && Ma();
  const N = za, O = { Accept: "application/json, text/plain" };
  if (S) {
    if (!N) throw Error("Log in to continue.");
    O.Authorization = "Bearer " + N;
  }
  r && (O["X-Demo"] = r), v && (O["Content-Type"] = "application/json");
  let Y;
  try {
    Y = await fetch("/api/" + f, {
      method: v ? "POST" : "GET",
      body: JSON.stringify(v),
      headers: O,
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(f === "arena" && v?.action === "attempt" ? 32e3 : 15e3)
    });
  } catch {
    throw Error(f === "arena" ? "Local arena unavailable." : v && S ? "Could not confirm submission. Check My submissions before retrying." : "Could not reach CodeKar. Check your connection and try again.");
  }
  if (S && N !== za) throw Error("Session changed.");
  if (!Y.ok)
    throw S && Y.status === 401 && kh(), Error({
      400: "Check the fields and try again.",
      401: S ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[Y.status] || "The server could not complete this request.");
  if (f === "auth/logout") return;
  if (v && f !== "auth/login" && f !== "arena") {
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
  if (S && N !== za) throw Error("Session changed.");
  return H;
}
async function by(f, v) {
  const S = await Tl("arena", f, !v, v);
  if (S.error) throw Error(S.error);
  return S;
}
async function Fh(f, v, S = () => !0) {
  const r = await Tl("auth/login", { username: f, password: v }, !1);
  if (typeof r?.token != "string" || typeof r.username != "string" || !r.username)
    throw Error("Incomplete login response.");
  if (!S()) return;
  const N = py(r.token);
  Pi(), $f = N;
  const O = N - Date.now();
  Kh = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, O - 12e4)), Jh = setTimeout(Ma, O + 10), za = r.token, Ii = r.username;
}
const Wh = (f) => Tl("auth/register", f, !1), $h = () => Tl("auth/logout", {});
function tc(f) {
  if (!f) throw Error("Unexpected data from CodeKar. Try again.");
}
const Ih = (f) => Number.isSafeInteger(f) && f > 0, Ph = (f) => yu(f?.slug) && typeof f.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(f.difficulty);
async function Sy() {
  const f = await Tl("problems");
  return tc(Array.isArray(f) && f.every(Ph)), f;
}
async function xy() {
  const f = await Tl("users/me/submissions");
  return tc(Array.isArray(f) && f.every((v) => Ih(v?.id) && typeof v.language == "string" && typeof v.verdict == "string")), f;
}
async function Ey(f) {
  if (!Ih(f)) throw Error("Invalid submission.");
  const v = await Tl("submissions/" + f);
  return tc(v?.id === f && yu(v.problemSlug) && typeof v.code == "string"), v;
}
function yu(f) {
  return typeof f == "string" && /^[a-z0-9-]{1,220}$/i.test(f);
}
async function jy(f) {
  if (!yu(f)) throw Error("Invalid problem link.");
  const v = await Tl("problems/" + f);
  return tc(Ph(v) && v.slug === f && typeof v.statement == "string"), v;
}
async function Ty(f, v, S) {
  if (!yu(f)) throw Error("Invalid problem.");
  await Tl("problems/" + f + "/submissions", { language: v, code: S });
}
const Ny = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: by,
  checkExpiry: Ma,
  clearSession: Pi,
  history: xy,
  listProblems: Sy,
  login: Fh,
  logout: $h,
  problem: jy,
  register: Wh,
  submission: Ey,
  submit: Ty,
  get username() {
    return Ii;
  },
  validSlug: yu
}, Symbol.toStringTag, { value: "Module" })), ki = document.documentElement.dataset.preview === "true";
function My({ motion: f }) {
  return /* @__PURE__ */ c.jsxs("section", { className: f.paused ? "hero still" : "hero", children: [
    /* @__PURE__ */ c.jsx(Zh, { home: !0, ...f }),
    /* @__PURE__ */ c.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ c.jsx(yy, { paused: f.paused })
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
  notice: S,
  done: r
}) {
  const [N, O] = w.useState(!1), [Y, H] = w.useState(!1), [B, L] = w.useState(S), _ = w.useRef(!0);
  w.useEffect(
    () => () => {
      _.current = !1;
    },
    []
  );
  async function m(T) {
    if (T.preventDefault(), N || ki) return;
    const X = Object.fromEntries(new FormData(T.currentTarget)), U = String(X.password);
    if (!U.trim() || U.length < 8 || U.length > 24 || new TextEncoder().encode(U).length > 72) {
      L(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), T.currentTarget.querySelector("#password")?.focus();
      return;
    }
    O(!0), L("");
    try {
      f ? await Wh(X) : await Fh(X.username, U, () => _.current), _.current && r(f);
    } catch (K) {
      _.current && L(String(K));
    } finally {
      _.current && O(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs("section", { id: "auth", children: [
    /* @__PURE__ */ c.jsx(Zh, { home: !1, ...v }),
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
                type: Y ? "text" : "password",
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
                onClick: () => H(!Y),
                "aria-label": Y ? "Hide password" : "Show password",
                children: Y ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ c.jsx("button", { className: "action primary", id: "authenticate", children: N ? "Please wait…" : f ? "Create account" : "Log in" })
        ] }),
        /* @__PURE__ */ c.jsx("p", { role: "status", id: "auth-status", children: B })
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
function Oy({
  page: f,
  session: v
}) {
  const [S, r] = w.useState(
    null
  ), [N, O, Y, H] = dy(), B = w.useRef(null), L = w.useRef(null), _ = w.useRef(null), m = w.useRef(null), [T, X] = w.useState({
    x: 0,
    visible: !1
  }), { username: U, guest: K, onLogout: ut } = v, b = S === "profile" || S === "settings", $ = f === "studio" ? "problems" : f, nt = () => r(null);
  return w.useEffect(nt, [f, U]), w.useLayoutEffect(() => {
    const at = L.current;
    if (!at) return;
    const ft = () => {
      const F = at.querySelector(
        'a[aria-current="page"]'
      );
      if (!F || at.offsetParent === null) {
        X((Q) => Q.visible ? { x: 0, visible: !1 } : Q);
        return;
      }
      const M = Math.round(F.offsetLeft + F.offsetWidth / 2);
      X({ x: M, visible: !0 });
    };
    ft();
    const At = new ResizeObserver(ft);
    return At.observe(at), () => At.disconnect();
  }, [$]), w.useEffect(() => {
    if (!S) return;
    function at(F) {
      B.current?.contains(F.target) || nt();
    }
    function ft(F) {
      F.key === "Escape" && (nt(), (S === "mobile" ? _ : m).current?.focus());
    }
    const At = matchMedia("(max-width: 1020px)");
    return At.addEventListener("change", nt), document.addEventListener("pointerdown", at), document.addEventListener("focusin", at), document.addEventListener("keydown", ft), () => {
      At.removeEventListener("change", nt), document.removeEventListener("pointerdown", at), document.removeEventListener("focusin", at), document.removeEventListener("keydown", ft);
    };
  }, [S]), /* @__PURE__ */ c.jsx("header", { className: "shell", children: /* @__PURE__ */ c.jsxs(
    "nav",
    {
      ref: B,
      "aria-label": "Main",
      onClick: (at) => {
        at.target instanceof Element && at.target.closest("a") && nt();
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
            "aria-expanded": S === "mobile",
            onClick: () => r(S === "mobile" ? null : "mobile"),
            children: /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ c.jsx(
              "path",
              {
                d: S === "mobile" ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"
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
            "data-open": S === "mobile",
            children: [
              Ay.map(([at, ft]) => /* @__PURE__ */ c.jsx(
                "a",
                {
                  href: "#" + at,
                  "aria-current": $ === at ? "page" : void 0,
                  children: ft
                },
                at
              )),
              /* @__PURE__ */ c.jsx(
                "span",
                {
                  className: "nav-train",
                  "aria-hidden": "true",
                  "data-visible": T.visible,
                  style: { transform: `translateX(${T.x}px)` },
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
              onClick: (at) => {
                nt(), O(at.currentTarget);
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
              "aria-label": "Profile menu, " + (U || "signed out"),
              "aria-expanded": b,
              "aria-controls": "profile-panel",
              onClick: () => r(b ? null : "profile"),
              children: [
                /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ c.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ c.jsx("span", { children: K ? "Guest" : U || "Account" }),
                /* @__PURE__ */ c.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ c.jsxs("div", { id: "profile-panel", hidden: !b, children: [
            /* @__PURE__ */ c.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": f === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !U && /* @__PURE__ */ c.jsx("a", { href: "#guest", children: "Continue as guest" }),
            /* @__PURE__ */ c.jsxs(
              "button",
              {
                type: "button",
                "aria-controls": "preferences",
                "aria-expanded": S === "settings",
                onClick: () => r(S === "settings" ? "profile" : "settings"),
                children: [
                  "Settings",
                  " ",
                  /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: S === "settings" ? "−" : "+" })
                ]
              }
            ),
            /* @__PURE__ */ c.jsxs("div", { id: "preferences", hidden: S !== "settings", children: [
              /* @__PURE__ */ c.jsxs("label", { children: [
                /* @__PURE__ */ c.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: Y,
                    onChange: (at) => H(at.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              /* @__PURE__ */ c.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!U || K) && /* @__PURE__ */ c.jsx("a", { href: "#login", children: "Log in" }),
            !U && /* @__PURE__ */ c.jsx("a", { href: "#signup", children: "Create account" }),
            U && /* @__PURE__ */ c.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  nt(), ut();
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
const Uh = ["#ff452d", "#ffae77", "#ffcd87", "#fff5e5", "#7ee0b8"];
function Cy({
  trigger: f,
  paused: v
}) {
  const S = w.useRef(null);
  return w.useEffect(() => {
    if (!f || v) return;
    const r = matchMedia("(prefers-reduced-motion: reduce)");
    if (r.matches) return;
    const N = S.current;
    if (!N) return;
    const O = N.getContext("2d");
    if (!O) return;
    const Y = () => {
      N.width = window.innerWidth, N.height = window.innerHeight;
    };
    Y(), window.addEventListener("resize", Y);
    const H = [], B = 5;
    for (let T = 0; T < B; T++) {
      const X = N.width * (0.2 + 0.6 * Math.random()), U = N.height * (0.18 + 0.35 * Math.random()), K = Uh[T % Uh.length];
      for (let ut = 0; ut < 24; ut++) {
        const b = Math.PI * 2 * ut / 24 + (Math.random() - 0.5) * 0.2, $ = 2.2 + Math.random() * 4.2;
        H.push({
          x: X,
          y: U,
          vx: Math.cos(b) * $,
          vy: Math.sin(b) * $ - 1,
          color: K,
          life: 1 + T * 0.14
        });
      }
    }
    let L = 0, _ = performance.now();
    function m(T) {
      if (v || r.matches) {
        O.clearRect(0, 0, N.width, N.height);
        return;
      }
      const X = Math.min(0.05, (T - _) / 1e3);
      _ = T, O.clearRect(0, 0, N.width, N.height);
      let U = !1;
      for (const K of H) {
        if (K.life > 1) {
          K.life -= X, U = !0;
          continue;
        }
        K.life <= 0 || (U = !0, K.x += K.vx * 60 * X, K.y += K.vy * 60 * X, K.vy += 4.5 * X, K.life -= X * 0.72, O.globalAlpha = Math.max(0, Math.min(1, K.life)), O.fillStyle = K.color, O.fillRect(Math.round(K.x / 3) * 3, Math.round(K.y / 3) * 3, 4, 4));
      }
      O.globalAlpha = 1, U ? L = requestAnimationFrame(m) : O.clearRect(0, 0, N.width, N.height);
    }
    return L = requestAnimationFrame(m), () => {
      cancelAnimationFrame(L), window.removeEventListener("resize", Y), O.clearRect(0, 0, N.width, N.height);
    };
  }, [f, v]), !f || v ? null : /* @__PURE__ */ c.jsx(
    "canvas",
    {
      ref: S,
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
  ready: S
}) {
  const [r, N] = w.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [O, Y] = w.useState("Number"), H = w.useRef(null), B = f.map((m, T) => ({ ...m, n: T + 1 })).filter(
    (m) => m.title.toLowerCase().includes(r.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
      (T) => !r[T] || m[T] === r[T]
    )
  ), L = ["EASY", "MEDIUM", "HARD"];
  O === "Title" && B.sort((m, T) => m.title.localeCompare(T.title)), O === "Difficulty" && B.sort(
    (m, T) => L.indexOf(m.difficulty) - L.indexOf(T.difficulty)
  );
  const _ = (m) => /* @__PURE__ */ c.jsx(c.Fragment, { children: ["topic", "difficulty", "status"].map((T) => /* @__PURE__ */ c.jsxs("fieldset", { disabled: T === "status" && !S, children: [
    /* @__PURE__ */ c.jsx("legend", { className: "capitalize font-bold", children: T }),
    ["", ...new Set(f.map((X) => X[T]))].map((X) => /* @__PURE__ */ c.jsxs("label", { className: "flex items-center gap-2 py-1", children: [
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "radio",
          name: m + T,
          checked: r[T] === X,
          onChange: () => N({ ...r, [T]: X })
        }
      ),
      X || "All"
    ] }, X))
  ] }, T)) });
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("p", { children: v ? "Guest mode · Sample progress and ungraded attempts" : S ? "Local grading · Five languages" : "Local grading offline · You can still save solutions" }),
    S && /* @__PURE__ */ c.jsxs("p", { className: "my-4", children: [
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
              value: O,
              onChange: (m) => Y(m.target.value),
              children: ["Number", "Title", "Difficulty"].map((m) => /* @__PURE__ */ c.jsx("option", { children: m }, m))
            }
          ),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action lg:hidden!",
              onClick: () => H.current?.showModal(),
              children: "Filters"
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("dialog", { className: "panel", "aria-label": "Filter problems", ref: H, children: [
          /* @__PURE__ */ c.jsxs("button", { className: "action", onClick: () => H.current?.close(), children: [
            "Show ",
            B.length,
            " results"
          ] }),
          _("drawer")
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "my-4 flex items-center gap-2 flex-wrap", role: "status", children: [
          B.length,
          " of ",
          f.length,
          " problems",
          Object.entries(r).map(
            ([m, T]) => T && /* @__PURE__ */ c.jsxs(
              "button",
              {
                className: "action break-all",
                onClick: () => N({ ...r, [m]: "" }),
                children: [
                  T,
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
          /* @__PURE__ */ c.jsx("tbody", { children: B.map((m) => /* @__PURE__ */ c.jsxs("tr", { children: [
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
        !B.length && /* @__PURE__ */ c.jsx("p", { children: f.length ? "No matches. Try another title or clear filters." : "No problems published yet." })
      ] })
    ] })
  ] });
}
const Dy = (f, v, S) => "codekar:draft:" + JSON.stringify([f, v, S]), Fi = {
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
function Ry(f, v) {
  Wi.set(f, v);
  try {
    return localStorage.setItem(f, v), Wi.delete(f), !0;
  } catch {
    return !1;
  }
}
function t0({ api: f, slug: v }) {
  const [S, r] = w.useState(""), [N, O] = w.useState(""), [Y, H] = w.useState(""), [B, L] = w.useState(), [_, m] = w.useState(), [T, X] = w.useState(""), [U, K] = w.useState(0);
  if (w.useEffect(() => {
    let b = !0;
    async function $() {
      const nt = (await f.history()).slice().sort((ft, At) => At.id - ft.id), at = [];
      for (let ft = 0; ft < nt.length; ft += 4) {
        if (!b) return;
        const At = await Promise.all(
          nt.slice(ft, ft + 4).map(async (F) => F.problemSlug && F.code !== void 0 ? F : { ...F, ...await f.submission(F.id) })
        );
        at.push(...At.filter((F) => !v || F.problemSlug === v)), b && at.length && m([...at]);
      }
      b && m(at);
    }
    return $().catch((nt) => {
      b && X(nt.message);
    }), () => {
      b = !1;
    };
  }, [f, v, U]), T)
    return /* @__PURE__ */ c.jsxs("p", { role: "alert", children: [
      T,
      " ",
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            X(""), K(U + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!_) return /* @__PURE__ */ c.jsx("p", { role: "status", children: "Loading submissions…" });
  const ut = _.filter(
    (b) => (!S || b.language === S) && (!N || b.verdict === N) && b.problemSlug?.replaceAll("-", " ").toLowerCase().includes(Y.trim().toLowerCase())
  );
  return /* @__PURE__ */ c.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !v && /* @__PURE__ */ c.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: Y,
          onChange: (b) => H(b.target.value)
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: S,
          onChange: (b) => r(b.target.value),
          children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "All languages" }),
            [...new Set(_.map((b) => b.language))].map((b) => /* @__PURE__ */ c.jsx("option", { value: b, children: Fi[b]?.[0] || b }, b))
          ]
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: N,
          onChange: (b) => O(b.target.value),
          children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(_.map((b) => b.verdict))].map((b) => /* @__PURE__ */ c.jsx("option", { children: b }, b))
          ]
        }
      )
    ] }),
    ut.length ? /* @__PURE__ */ c.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ c.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
        /* @__PURE__ */ c.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ c.jsx("th", { children: "Language" }),
        /* @__PURE__ */ c.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ c.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ c.jsx("tbody", { children: ut.map((b) => /* @__PURE__ */ c.jsxs(w.Fragment, { children: [
        /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("td", { children: /* @__PURE__ */ c.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": b.id === B,
              onClick: () => L(B === b.id ? void 0 : b.id),
              children: [
                "#",
                b.id,
                " ",
                b.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ c.jsx("td", { children: Fi[b.language]?.[0] || b.language }),
          /* @__PURE__ */ c.jsx("td", { children: b.verdict }),
          /* @__PURE__ */ c.jsx("td", { children: b.createdAt ? new Date(b.createdAt).toLocaleString() : "—" })
        ] }),
        b.id === B && /* @__PURE__ */ c.jsx("tr", { children: /* @__PURE__ */ c.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ c.jsx("a", { href: "#problem/" + b.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ c.jsx("pre", { children: b.code })
        ] }) })
      ] }, b.id)) })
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
}, wy = {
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
}, Uy = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", tree: "Node*", list: "ListNode*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", tree: "Node*", list: "ListNode*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", tree: "Node", list: "ListNode" }
};
function Bh(f, v) {
  const { args: S } = ea[f];
  if (v === "JS") return "function solve(" + S + `) {
    
}`;
  if (v === "PYTHON") return "def solve(" + S + `):
    pass`;
  const [r, ...N] = wy[f], O = v === "JAVA", Y = v === "C", H = Uy[v], B = S.split(", ").map((L, _) => {
    const m = N[_];
    return Y && m === "array" ? "int *" + L + ", int length" : (H[m] || m) + " " + L;
  }).join(", ");
  return (O ? "public static " : "") + (H[r] || r) + " solve(" + B + `) {
    
}`;
}
let Yh;
function Hy() {
  return Yh ??= new Promise((f, v) => {
    const S = document.createElement("link");
    S.rel = "stylesheet", S.href = "assets/monaco.css", S.onload = () => f(), S.onerror = () => {
      Yh = void 0, S.remove(), v(Error("Styles unavailable"));
    }, document.head.append(S);
  });
}
function By(f) {
  const v = Math.floor(f / 60), S = f % 60;
  return String(v).padStart(2, "0") + ":" + String(S).padStart(2, "0");
}
function Yy({
  item: f,
  catalog: v = [],
  user: S,
  guest: r,
  api: N,
  children: O,
  submit: Y
}) {
  const { slug: H } = f, [B, L] = w.useState(!1), [_, m] = w.useState(
    "code"
  ), [T, X] = w.useState(44), [U, K] = w.useState(62), [ut, b] = w.useState(!1), [$, nt] = w.useState("JS"), [at, ft] = w.useState(
    "cases"
  ), [At, F] = w.useState(0), [M, Q] = w.useState(""), [q, P] = w.useState(!1), [rt, Ct] = w.useState(0), [J, it] = w.useState(null), C = w.useRef(null), R = w.useRef(0), Z = Dy(r ? "guest" : "account:" + S, H, $), ct = () => Object.hasOwn(ea, H) ? Bh(H, $) : "", [tt, gt] = w.useState(() => Hh(Z, ct())), [vt, mt] = w.useState(
    r ? "Preview: code isn't graded here. Drafts stay in this browser." : "Drafts stay in this browser."
  ), d = w.useRef(tt), D = w.useRef(null);
  w.useEffect(() => {
    const G = Object.hasOwn(ea, H) ? Bh(H, $) : "", bt = Hh(Z, G);
    d.current = bt, gt(bt), D.current?.(bt);
  }, [Z, H, $]), w.useEffect(() => {
    C.current?.focus({ preventScroll: !0 });
    let G = Date.now();
    const bt = () => {
      G = Date.now();
    }, Gt = ["keydown", "pointerdown", "wheel", "input"];
    Gt.forEach((Ue) => document.addEventListener(Ue, bt));
    const ge = setInterval(() => {
      !document.hidden && Date.now() - G < 6e4 && (R.current++, Ct((Ue) => Ue + 1));
    }, 1e3);
    return () => {
      clearInterval(ge), Gt.forEach((Ue) => document.removeEventListener(Ue, bt));
    };
  }, []), w.useEffect(() => {
    if (!ut) return;
    const G = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar"
    );
    G.forEach((Gt) => Gt.inert = !0);
    const bt = (Gt) => {
      Gt.key === "Escape" && !Gt.defaultPrevented && b(!1);
    };
    return document.addEventListener("keydown", bt), () => {
      document.removeEventListener("keydown", bt), G.forEach((Gt) => Gt.inert = !1);
    };
  }, [ut]);
  const lt = (G) => X(Math.max(26, Math.min(62, Math.round(G)))), et = (G) => K(Math.max(32, Math.min(78, Math.round(G)))), xt = ea[H], Et = xt?.example || "", [Nt, W] = Et.includes(" → ") ? Et.split(" → ") : [Et, ""], ot = v.findIndex((G) => G.slug === H), ve = ot > 0 ? v[ot - 1] : null, Nl = ot >= 0 && ot < v.length - 1 ? v[ot + 1] : null;
  function Ml(G) {
    d.current = G, gt(G), mt(
      Ry(Z, G) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  async function we() {
    if (!tt.trim() || tt.length > 5e4)
      return ft("results"), m("result"), mt("Enter 1–50,000 characters.");
    const G = at === "custom" && M.trim() ? M.trim() : Nt;
    if (at === "custom" && M.trim())
      try {
        JSON.parse(M);
      } catch {
        return ft("results"), m("result"), mt("Custom input must be valid JSON.");
      }
    if (ft("results"), m("result"), r) {
      it({
        status: "preview",
        input: G || "—",
        output: "Preview: code isn't graded here",
        expected: W || "—"
      }), mt("Preview: code isn't graded here.");
      return;
    }
    P(!0), mt("Running…");
    const bt = performance.now();
    try {
      const Gt = await Y(tt, $, R.current), ge = Math.max(1, Math.round(performance.now() - bt));
      R.current = 0;
      const Ue = Gt.toUpperCase().includes("ACCEPTED");
      it({
        status: Ue ? "pass" : "fail",
        input: G || "—",
        output: Gt,
        expected: W || "All tests pass",
        runtimeMs: ge
      }), mt(Gt);
    } catch (Gt) {
      it({
        status: "fail",
        input: G || "—",
        output: String(Gt),
        expected: W || "—"
      }), mt(String(Gt));
    } finally {
      P(!1);
    }
  }
  async function $t() {
    if (!tt.trim() || tt.length > 5e4)
      return ft("results"), m("result"), mt("Enter 1–50,000 characters.");
    P(!0), ft("results"), m("result"), mt("Submitting…");
    const G = performance.now();
    try {
      const bt = await Y(tt, $, R.current), Gt = Math.max(1, Math.round(performance.now() - G));
      if (R.current = 0, L(!1), r)
        it({
          status: "preview",
          input: Nt || "—",
          output: "Preview: code isn't graded here",
          expected: W || "—"
        });
      else {
        const ge = bt.toUpperCase().includes("ACCEPTED");
        it({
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
      P(!1);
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
            disabled: q,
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
            disabled: q,
            onClick: $t,
            children: r ? "Save attempt" : "Submit"
          }
        )
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "studio-timer", "aria-label": "Session timer", children: /* @__PURE__ */ c.jsx("span", { children: By(rt) }) })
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
          "--left": T + "%",
          "--editor-h": U + "%"
        },
        children: [
          /* @__PURE__ */ c.jsxs("article", { className: "panel studio-left", children: [
            /* @__PURE__ */ c.jsx("div", { className: "tools compact-tabs", children: ["Description", "Submissions"].map((G, bt) => /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                className: "action",
                "aria-pressed": B === !!bt,
                onClick: () => L(!!bt),
                children: G
              },
              G
            )) }),
            /* @__PURE__ */ c.jsx("h1", { ref: C, tabIndex: -1, id: "title", children: f.title }),
            B ? /* @__PURE__ */ c.jsx(t0, { api: N, slug: H }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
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
            /* @__PURE__ */ c.jsx("div", { id: "match", children: O })
          ] }),
          /* @__PURE__ */ c.jsx(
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
              onPointerDown: (G) => G.currentTarget.setPointerCapture(G.pointerId),
              onPointerMove: (G) => {
                if (!G.currentTarget.hasPointerCapture(G.pointerId)) return;
                const bt = G.currentTarget.parentElement.getBoundingClientRect();
                lt(100 * (G.clientX - bt.left) / bt.width);
              },
              onKeyDown: (G) => {
                ["ArrowLeft", "ArrowRight"].includes(G.key) && (G.preventDefault(), lt(T + (G.key === "ArrowLeft" ? -2 : 2)));
              }
            }
          ),
          /* @__PURE__ */ c.jsxs("div", { id: "right-pane", children: [
            /* @__PURE__ */ c.jsx("section", { id: "editor", className: "panel" + (ut ? " full" : ""), children: /* @__PURE__ */ c.jsx(
              Ly,
              {
                lang: $,
                language: nt,
                slug: H,
                full: ut,
                expand: b,
                busy: q,
                code: tt,
                edit: Ml,
                initial: ct,
                current: d,
                sync: D,
                notify: mt
              },
              $
            ) }),
            /* @__PURE__ */ c.jsx(
              "div",
              {
                role: "separator",
                tabIndex: 0,
                "aria-orientation": "horizontal",
                "aria-valuemin": 32,
                "aria-valuemax": 78,
                "aria-valuenow": U,
                id: "h-divider",
                "aria-label": "Resize editor and console",
                onPointerDown: (G) => G.currentTarget.setPointerCapture(G.pointerId),
                onPointerMove: (G) => {
                  if (!G.currentTarget.hasPointerCapture(G.pointerId)) return;
                  const bt = G.currentTarget.parentElement.getBoundingClientRect();
                  et(100 * (G.clientY - bt.top) / bt.height);
                },
                onKeyDown: (G) => {
                  ["ArrowUp", "ArrowDown"].includes(G.key) && (G.preventDefault(), et(U + (G.key === "ArrowUp" ? -3 : 3)));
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
                    "aria-pressed": at === "cases",
                    onClick: () => ft("cases"),
                    children: "Test cases"
                  }
                ),
                /* @__PURE__ */ c.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": at === "custom",
                    onClick: () => ft("custom"),
                    children: "Custom input"
                  }
                ),
                /* @__PURE__ */ c.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": at === "results",
                    onClick: () => ft("results"),
                    children: "Results"
                  }
                ),
                r && /* @__PURE__ */ c.jsx("span", { className: "preview-note", children: "Preview: code isn't graded here" }),
                /* @__PURE__ */ c.jsx("a", { href: "#history", className: "ml-auto", children: "My submissions →" })
              ] }),
              at === "cases" ? /* @__PURE__ */ c.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ c.jsx("div", { className: "case-tabs", children: /* @__PURE__ */ c.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": At === 0,
                    onClick: () => F(0),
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
              ] }) : at === "custom" ? /* @__PURE__ */ c.jsxs("div", { className: "case-box", children: [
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
                    value: M,
                    onChange: (G) => Q(G.target.value)
                  }
                )
              ] }) : /* @__PURE__ */ c.jsxs("div", { className: "case-box", children: [
                J && /* @__PURE__ */ c.jsxs("div", { className: "result-head", children: [
                  /* @__PURE__ */ c.jsx("span", { className: "verdict-pill " + J.status, children: J.status === "pass" ? "Passed" : J.status === "fail" ? "Needs fix" : "Preview" }),
                  J.runtimeMs !== void 0 && /* @__PURE__ */ c.jsxs("span", { className: "runtime-pill", children: [
                    "Runtime: ",
                    J.runtimeMs,
                    " ms"
                  ] })
                ] }),
                /* @__PURE__ */ c.jsx("p", { id: "result", role: "status", children: vt }),
                J && /* @__PURE__ */ c.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ c.jsxs("div", { children: [
                    /* @__PURE__ */ c.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ c.jsx("pre", { children: J.input })
                  ] }),
                  /* @__PURE__ */ c.jsxs("div", { children: [
                    /* @__PURE__ */ c.jsx("span", { className: "kicker", children: "Your output" }),
                    /* @__PURE__ */ c.jsx("pre", { children: J.output })
                  ] }),
                  /* @__PURE__ */ c.jsxs("div", { children: [
                    /* @__PURE__ */ c.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ c.jsx("pre", { children: J.expected })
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
function Ly({
  lang: f,
  language: v,
  slug: S,
  full: r,
  expand: N,
  busy: O,
  code: Y,
  edit: H,
  initial: B,
  current: L,
  sync: _,
  notify: m
}) {
  const [T, X] = w.useState(!1), U = w.useRef(null), K = w.useRef(null);
  w.useEffect(() => {
    let b = !0, $;
    const nt = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        nt
      ),
      Hy(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([at]) => {
      if (!b) return;
      const ft = at.mount(
        U.current,
        L.current,
        f,
        H,
        () => K.current?.click()
      );
      _.current = ft.set, $ = ft.dispose, X(!0);
    }).catch(() => {
      b && m("Basic editor active. Download and submit still work.");
    }), () => {
      b = !1, $?.();
    };
  }, []);
  const ut = Fi[f][1];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: "tools editor-toolbar", children: [
      /* @__PURE__ */ c.jsx(
        "select",
        {
          id: "lang",
          disabled: O,
          "aria-label": "Programming language",
          value: f,
          onChange: (b) => v(b.target.value),
          children: Object.entries(Fi).map(([b, $]) => /* @__PURE__ */ c.jsx("option", { value: b, children: $[0] }, b))
        }
      ),
      /* @__PURE__ */ c.jsxs("span", { id: "filename", children: [
        "solution.",
        ut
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
                await navigator.clipboard.writeText(Y), m("Code copied.");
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
              confirm("Replace this draft with starter code?") && (H(B()), _.current?.(B()));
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
            ref: K,
            "aria-label": "Download solution",
            title: "Download solution",
            onClick: () => {
              const b = document.createElement("a");
              b.download = S + "." + ut, b.href = URL.createObjectURL(
                new Blob([Y], { type: "text/plain" })
              ), b.click(), setTimeout(() => URL.revokeObjectURL(b.href), 1e4);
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
    /* @__PURE__ */ c.jsx("div", { ref: U, id: "monaco", hidden: !T }),
    /* @__PURE__ */ c.jsx(
      "textarea",
      {
        id: "source",
        hidden: T,
        "aria-label": "Solution",
        spellCheck: !1,
        value: Y,
        maxLength: 5e4,
        onChange: (b) => H(b.target.value)
      }
    )
  ] });
}
function qy({
  name: f,
  self: v,
  winner: S,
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
        S ? "Round winner" : "Contender"
      ] })
    ] })
  ] });
}
function Lh({ accent: f }) {
  return /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ c.jsx("rect", { x: "2", y: "2", width: "18", height: "7", rx: "1", fill: "currentColor" }),
    /* @__PURE__ */ c.jsx("rect", { x: "4", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
    /* @__PURE__ */ c.jsx("rect", { x: "9", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
    /* @__PURE__ */ c.jsx(
      "rect",
      {
        x: "14",
        y: "4",
        width: "4",
        height: "2",
        fill: f ? "var(--signal)" : "var(--peach)"
      }
    ),
    /* @__PURE__ */ c.jsx(
      "rect",
      {
        x: "19",
        y: "5",
        width: "3",
        height: "3",
        fill: f ? "var(--signal)" : "var(--primary-color)"
      }
    )
  ] });
}
function qh({
  room: f,
  request: v,
  update: S,
  compact: r
}) {
  const [N, O] = w.useState(""), [Y, H] = w.useState(""), [B, L] = w.useState(!1), [_, m] = w.useState(!1), T = f.rounds.length - 1, X = f.rounds.findLastIndex(
    (M) => M.some((Q) => Q.seat >= 0)
  ), [U, K] = w.useState(null);
  w.useEffect(() => K(null), [T, f.code]);
  const ut = U ?? X, b = f.rounds[ut]?.find((M) => M.seat >= 0), $ = Math.max(0, Math.ceil(((b?.end || 0) - f.now) / 1e3)), nt = b && !b.finished && T === ut;
  async function at(M) {
    if (!B) {
      L(!0);
      try {
        S(
          await v({
            action: "chat",
            room: f.code,
            round: ut,
            help: M,
            text: M ? "Could I get a hint?" : N
          })
        ), M || O((Q) => Q === N ? "" : Q), H("");
      } catch (Q) {
        H(String(Q));
      } finally {
        L(!1);
      }
    }
  }
  const ft = b ? Math.max(4, ...b.scores) : 4, At = (M) => b ? b.winner === b.players[M] ? 92 : Math.min(
    88,
    Math.max(8, Math.round(b.scores[M] / ft * 84) + 8)
  ) : 8, F = b && /* @__PURE__ */ c.jsxs("div", { className: "chat-drawer-body", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "chat-drawer-head", children: [
      /* @__PURE__ */ c.jsx("h3", { children: nt ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ c.jsx(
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
    /* @__PURE__ */ c.jsxs("p", { className: "chat-subtitle", children: [
      f.sample ? "Simulated chat · " : "",
      nt ? "Ask for a nudge without leaving your code." : "Compare approaches, complexity and edge cases here."
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "messages max-h-52 overflow-auto", role: "log", children: [
      b.messages.length === 0 && /* @__PURE__ */ c.jsx("p", { className: "empty-chat", children: "No messages yet. Ask for a hint to start." }),
      b.messages.map((M, Q) => /* @__PURE__ */ c.jsxs("p", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: M.from }),
        " ",
        M.help ? " · Hint request · " : " · ",
        M.text
      ] }, Q))
    ] }),
    /* @__PURE__ */ c.jsxs(
      "form",
      {
        onSubmit: (M) => {
          M.preventDefault(), N.trim() && at(!1);
        },
        children: [
          /* @__PURE__ */ c.jsx(
            "input",
            {
              "aria-label": "Message opponent",
              placeholder: nt ? "Share an approach…" : "Discuss your solution…",
              maxLength: 320,
              value: N,
              onChange: (M) => O(M.target.value)
            }
          ),
          /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
            /* @__PURE__ */ c.jsx("button", { className: "action", disabled: B || !N.trim(), children: "Send" }),
            nt && /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                className: "action",
                disabled: B,
                onClick: (M) => {
                  M.detail < 2 && at(!0);
                },
                children: "Ask for help"
              }
            )
          ] })
        ]
      }
    ),
    Y && /* @__PURE__ */ c.jsx("p", { role: "alert", children: Y })
  ] });
  return r && b ? /* @__PURE__ */ c.jsxs("div", { className: "match-compact-strip", children: [
    /* @__PURE__ */ c.jsx("div", { className: "match-trains", "aria-label": "Match progress", children: b.players.map((M, Q) => /* @__PURE__ */ c.jsxs("div", { className: "train-lane", children: [
      /* @__PURE__ */ c.jsxs("span", { className: "train-label", children: [
        M,
        b.seat === Q ? " (you)" : "",
        " · ",
        b.scores[Q]
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "train-track", children: /* @__PURE__ */ c.jsx(
        "span",
        {
          className: "train-runner",
          style: { left: At(Q) + "%" },
          children: /* @__PURE__ */ c.jsx(Lh, { accent: b.seat === Q })
        }
      ) })
    ] }, M)) }),
    /* @__PURE__ */ c.jsxs("div", { className: "match-strip-actions", children: [
      nt && /* @__PURE__ */ c.jsxs("b", { className: "match-clock", children: [
        b.overtime ? "OT · " : "",
        String(Math.floor($ / 60)).padStart(2, "0"),
        ":",
        String($ % 60).padStart(2, "0")
      ] }),
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: "action secondary",
          "aria-expanded": _,
          onClick: () => m((M) => !M),
          children: [
            "Hint chat (",
            b.messages.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ c.jsx("a", { href: f.size > 2 ? "#tournaments" : "#battles", children: f.size > 2 ? "Bracket →" : "Room →" })
    ] }),
    _ && /* @__PURE__ */ c.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: F })
  ] }) : /* @__PURE__ */ c.jsxs("div", { className: "match", children: [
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
      nt && /* @__PURE__ */ c.jsxs("b", { children: [
        b.overtime ? "Overtime · " : "",
        String(Math.floor($ / 60)).padStart(2, "0"),
        ":",
        String($ % 60).padStart(2, "0")
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
        b && /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            className: "action secondary",
            "aria-expanded": _,
            onClick: () => m((M) => !M),
            children: [
              nt ? "Hint chat" : "Discussion",
              " (",
              b.messages.length,
              ")"
            ]
          }
        ),
        !r && /* @__PURE__ */ c.jsx("button", { className: "action", onClick: () => S(null), children: "Leave view" })
      ] })
    ] }),
    b ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      f.finished && /* @__PURE__ */ c.jsxs("div", { className: "match-end-banner", children: [
        /* @__PURE__ */ c.jsx("h2", { children: f.champion ? f.champion + " wins!" : "Draw" }),
        /* @__PURE__ */ c.jsx("p", { children: "Final scores and post-match discussion below." })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "match-trains", "aria-label": "Race progress", children: b.players.map((M, Q) => /* @__PURE__ */ c.jsxs("div", { className: "train-lane", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "train-label", children: [
          M,
          b.seat === Q ? " (you)" : "",
          " · ",
          b.scores[Q],
          " ",
          f.sample ? "pts" : "passed"
        ] }),
        /* @__PURE__ */ c.jsx("div", { className: "train-track", children: /* @__PURE__ */ c.jsx(
          "span",
          {
            className: "train-runner",
            style: { left: At(Q) + "%" },
            children: /* @__PURE__ */ c.jsx(Lh, { accent: b.seat === Q })
          }
        ) })
      ] }, M)) }),
      f.size > 2 && !r && f.rounds.map((M, Q) => /* @__PURE__ */ c.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          "Round ",
          Q + 1,
          " / ",
          Math.log2(f.size),
          " ·",
          " ",
          M.length === 1 ? "Final" : M.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        M.map((q, P) => /* @__PURE__ */ c.jsxs("p", { children: [
          q.players.join(" vs "),
          " ·",
          " ",
          q.winner ? q.winner + (M.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          q.seat >= 0 && /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action",
              onClick: () => K(Q),
              "aria-pressed": ut === Q,
              children: "View round"
            }
          )
        ] }, P))
      ] }, Q)),
      /* @__PURE__ */ c.jsx("div", { className: "scores my-6 grid grid-cols-2 gap-2", children: b.players.map((M, Q) => /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(
          qy,
          {
            name: M,
            sample: !!f.sample,
            self: b.seat === Q,
            winner: b.winner === M
          }
        ),
        /* @__PURE__ */ c.jsx("br", {}),
        b.scores[Q],
        " ",
        f.sample ? "sample points" : "tests passed",
        " ·",
        " ",
        b.tries[Q],
        " ",
        b.tries[Q] === 1 ? "try" : "tries"
      ] }, Q)) }),
      nt && !r && /* @__PURE__ */ c.jsx("a", { className: "action primary", href: "#problem/" + b.slug, children: "Solve problem →" }),
      _ ? /* @__PURE__ */ c.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: F }) : /* @__PURE__ */ c.jsx("section", { className: "panel match-chat-inline", children: F })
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
function Gy({
  tournament: f,
  request: v,
  catalog: S,
  stats: r,
  join: N,
  recent: O
}) {
  const [Y, H] = w.useState(""), [B, L] = w.useState(!1);
  async function _(T) {
    L(!0), H("");
    try {
      N(await v({ action: "event", series: T }));
    } catch (X) {
      H(String(X));
    } finally {
      L(!1);
    }
  }
  async function m(T) {
    T.preventDefault();
    const X = Object.fromEntries(new FormData(T.currentTarget));
    L(!0), H("");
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
    } catch (U) {
      H(String(U));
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
    !f && /* @__PURE__ */ c.jsxs("ol", { className: "how-steps", "aria-label": "How it works", children: [
      /* @__PURE__ */ c.jsxs("li", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: "1. Create or join" }),
        /* @__PURE__ */ c.jsx("span", { children: "Start a room or enter a friend's code." })
      ] }),
      /* @__PURE__ */ c.jsxs("li", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: "2. Solve" }),
        /* @__PURE__ */ c.jsx("span", { children: "Race on the same problem and clock." })
      ] }),
      /* @__PURE__ */ c.jsxs("li", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: "3. Trade hints" }),
        /* @__PURE__ */ c.jsx("span", { children: "Ask for a nudge mid-match and compare after." })
      ] })
    ] }),
    !f && /* @__PURE__ */ c.jsx(
      "button",
      {
        className: "action primary",
        disabled: B,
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
            disabled: B,
            onClick: () => _("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            className: "action",
            disabled: B,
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
          /* @__PURE__ */ c.jsx("select", { name: "slug", children: S.filter((T) => Object.hasOwn(ea, T.slug)).map((T) => /* @__PURE__ */ c.jsxs("option", { value: T.slug, children: [
            T.title,
            " · ",
            T.difficulty
          ] }, T.slug)) })
        ] }),
        /* @__PURE__ */ c.jsxs("label", { children: [
          "Round length",
          /* @__PURE__ */ c.jsx("select", { name: "minutes", defaultValue: "15", children: [5, 15, 30].map((T) => /* @__PURE__ */ c.jsxs("option", { value: T, children: [
            T,
            " minutes"
          ] }, T)) })
        ] }),
        /* @__PURE__ */ c.jsx("button", { className: "action primary", disabled: B, children: "Create room →" })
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
          /* @__PURE__ */ c.jsx("button", { className: "action", disabled: B, children: "Join room →" }),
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
    Y && /* @__PURE__ */ c.jsx("p", { role: "alert", children: Y }),
    /* @__PURE__ */ c.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ c.jsxs("p", { children: [
      r.sample ? "Sample rooms" : "Your rooms",
      " · This session"
    ] }),
    O.some((T) => T.size > 2 === f) ? O.filter((T) => T.size > 2 === f).map((T) => /* @__PURE__ */ c.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: B,
        onClick: async () => {
          L(!0);
          try {
            N(await v({ action: "state", room: T.code }));
          } catch (X) {
            H(String(X));
          } finally {
            L(!1);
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
    )) : /* @__PURE__ */ c.jsx("p", { children: "No recent matches yet." }),
    /* @__PURE__ */ c.jsx("h2", { children: r.sample ? "Sample standings" : "Standings" }),
    r.ranking.length ? r.ranking.map((T, X) => /* @__PURE__ */ c.jsxs("div", { className: "timeRow", children: [
      "#",
      X + 1,
      " ",
      T.name,
      /* @__PURE__ */ c.jsxs("span", { children: [
        T.wins,
        " wins"
      ] }),
      X === 0 ? "Champion" : ""
    ] }, X)) : /* @__PURE__ */ c.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const Qf = (f) => Math.floor(f / 60) + "m " + Math.floor(f % 60) + "s", bn = (f) => new Date(f).toLocaleDateString("sv-SE"), Xy = (f, v) => v ? Math.round(100 * f / v) + "%" : "—", Vf = (f) => f.verdict === "ACCEPTED";
function Qy({ stats: f, catalog: v }) {
  const S = f.attempts.filter((b) => b.verdict !== "SAVED"), r = new Set(S.filter(Vf).map((b) => b.slug)), N = new Set(S.map((b) => b.slug)), O = (b) => b.reduce(($, nt) => $ + nt.seconds, 0), Y = /* @__PURE__ */ new Date(), H = /* @__PURE__ */ new Map();
  for (const b of S) H.set(bn(b.at), (H.get(bn(b.at)) || 0) + 1);
  let B = 0;
  for (H.has(bn(Y)) || Y.setDate(Y.getDate() - 1); H.has(bn(Y)); )
    B++, Y.setDate(Y.getDate() - 1);
  const L = v.reduce((b, $) => {
    const nt = ea[$.slug]?.topic || "Other";
    return (b[nt] ??= []).push($), b;
  }, {}), _ = Object.entries(L).map(([b, $]) => {
    const nt = S.filter((at) => $.some((ft) => ft.slug === at.slug));
    return {
      name: b,
      items: $,
      attempts: nt,
      rate: nt.filter(Vf).length / (nt.length || 1)
    };
  }), m = _.filter((b) => b.attempts.length && b.rate < 1).sort((b, $) => b.rate - $.rate)[0], T = /* @__PURE__ */ new Date(), X = Array.from(
    { length: 14 },
    (b, $) => bn(
      new Date(T.getFullYear(), T.getMonth(), T.getDate() - 13 + $)
    )
  ), U = (b) => Xy(b.filter(Vf).length, b.length), K = (b) => U(
    S.filter(($) => X.slice(b, b + 7).includes(bn($.at)))
  ), ut = [
    ["Solved", r.size + " / " + v.length],
    ["Success rate", U(S)],
    [
      "Avg. per problem",
      N.size ? Qf(O(S) / N.size) : "—"
    ],
    ["Active streak", B + (B === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(gu, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ c.jsxs("p", { children: [
      S.length ? S.length + (S.length === 1 ? " graded submission · " : " graded submissions · ") + Qf(O(S)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      f.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: ut.map(([b, $]) => /* @__PURE__ */ c.jsxs("div", { children: [
      b,
      /* @__PURE__ */ c.jsx("strong", { children: $ })
    ] }, b)) }),
    /* @__PURE__ */ c.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ c.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ c.jsx("div", { className: "bars", children: X.map((b) => /* @__PURE__ */ c.jsxs("div", { title: b + " · " + (H.get(b) || 0), children: [
          /* @__PURE__ */ c.jsx("small", { children: H.get(b) || "" }),
          /* @__PURE__ */ c.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (H.get(b) || 0) / Math.max(1, ...H.values())
                )
              }
            }
          ),
          /* @__PURE__ */ c.jsx("small", { children: b.slice(-2) })
        ] }, b)) }),
        /* @__PURE__ */ c.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          K(0),
          " → latest 7 days",
          " ",
          K(7)
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("h2", { children: "Topic accuracy" }),
        _.map((b) => /* @__PURE__ */ c.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ c.jsx("span", { children: b.name }),
          /* @__PURE__ */ c.jsx("progress", { max: 1, value: b.rate }),
          U(b.attempts)
        ] }, b.name)),
        m && /* @__PURE__ */ c.jsxs(
          "a",
          {
            href: "#problem/" + (m.items.find((b) => !r.has(b.slug)) || m.items[0]).slug,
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
      B >= 3 && "Three-day streak",
      f.wins && "Match winner",
      f.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ c.jsx("h2", { children: "Time by problem" }),
    v.map((b) => /* @__PURE__ */ c.jsxs("a", { className: "timeRow", href: "#problem/" + b.slug, children: [
      b.title,
      /* @__PURE__ */ c.jsx("span", { children: r.has(b.slug) ? "Solved" : N.has(b.slug) ? "Attempted" : "Unsolved" }),
      Qf(O(S.filter(($) => $.slug === b.slug)))
    ] }, b.slug)),
    /* @__PURE__ */ c.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const Vy = (f) => f.verdict === "ACCEPTED";
function Zy({ stats: f, catalog: v }) {
  const S = f.custom || {}, [r, N] = w.useState(f.sample && S.name || f.name), [O, Y] = w.useState(f.sample && S.icon || "byte"), H = new Set(f.attempts.filter(Vy).map((L) => L.slug)), B = [
    ["terminal", "First commit", "Submit a solution", f.attempts.length],
    ["mountain", "Summit", "Solve three problems", H.size >= 3],
    ["byte", "Duelist", "Win a match", f.wins],
    ["disk", "Cup holder", "Win a tournament", f.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      v.length && H.size === v.length
    ]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("div", { className: "kicker", children: f.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ c.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + O + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("h1", { children: r.trim() || "Guest" }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          H.size,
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
              N(L.target.value), S.name = L.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((L) => /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + L,
          "aria-pressed": L === O,
          onClick: () => {
            Y(L), S.icon = L;
          },
          children: /* @__PURE__ */ c.jsx("img", { alt: "", width: "26", src: "assets/" + L + ".svg" })
        },
        L
      ))
    ] }),
    /* @__PURE__ */ c.jsxs("details", { className: "panel my-4", children: [
      /* @__PURE__ */ c.jsx("summary", { children: "Public card preview" }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ c.jsx("img", { src: "assets/" + O + ".svg", alt: "", width: 48 }),
        /* @__PURE__ */ c.jsx("strong", { children: r.trim() || "Guest" })
      ] }),
      /* @__PURE__ */ c.jsxs("p", { children: [
        f.sample ? "Sample badges · " : "",
        B.filter((L) => L[3]).map((L) => L[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ c.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ c.jsxs("h2", { children: [
      "Badge collection · ",
      B.filter((L) => L[3]).length,
      "/",
      B.length
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "awards", children: B.map(([L, _, m, T]) => /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + L + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ c.jsx("h3", { children: _ }),
      /* @__PURE__ */ c.jsx("p", { children: m }),
      /* @__PURE__ */ c.jsx("strong", { children: T ? "Unlocked" : "Locked" })
    ] }, _)) }),
    /* @__PURE__ */ c.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function Gh(f, { code: v, title: S, size: r, champion: N, finished: O }) {
  return [
    { code: v, title: S, size: r, champion: N, finished: O },
    ...f.filter((Y) => Y.code !== v)
  ].slice(0, 12);
}
const Ky = [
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
function Jy(f) {
  const v = f.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(v) ? v : Ky.find((S) => S === v) ?? "home";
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
function e0() {
  ec = "Guest", e1(), Jf("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), Jf("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function Jf(f, v, S, r = !1) {
  Sn.unshift({
    id: Sn.length + 1,
    problemSlug: f,
    language: v,
    code: S,
    verdict: r ? "SAMPLE" : "GUEST",
    createdAt: r ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const ky = async () => la, Fy = (f) => la.some((v) => v.slug === f);
async function l0(f) {
  const v = la.find((S) => S.slug === f);
  if (!v) throw Error("This problem is unavailable in guest mode.");
  return v;
}
async function a0(f, v, S, r = "GUEST") {
  await l0(f), Jf(f, v, S), Sn[0].verdict = r;
}
const Wy = async () => Sn.slice(), $y = async (f) => Sn.find((v) => v.id === f), Iy = () => {
}, Py = async () => {
};
function kf() {
  ec = "", Sn = [], $i.clear(), jl = null;
}
let jl;
const $i = /* @__PURE__ */ new Map(), t1 = [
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
function e1() {
  $i.clear();
  const f = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1].map((v, S) => ({
    slug: la[v].slug,
    seconds: 180 + S * 34,
    at: Date.now() - (13 - S) * 864e5,
    verdict: v === 3 || S % 4 === 0 ? "WRONG_ANSWER" : "ACCEPTED"
  }));
  jl = {
    custom: {},
    sample: !0,
    name: "Guest",
    wins: 5,
    cups: 1,
    attempts: f,
    ranking: [{ name: "Akira", wins: 12 }, { name: "Mika", wins: 9 }, { name: "Guest", wins: 5 }, { name: "Kai", wins: 3 }]
  };
}
function n0(f, v, S) {
  f.rounds.push(Array.from({ length: v.length / 2 }, (r, N) => {
    const O = v.slice(N * 2, N * 2 + 2);
    return {
      players: O,
      seat: N ? -1 : 0,
      slug: S,
      end: Date.now() + f.duration,
      scores: N ? [4, 2] : [0, 2],
      tries: N ? [2, 1] : [0, 1],
      winner: N ? O[0] : null,
      finished: !!N,
      messages: N ? [] : [{ from: O[1], text: "Need a hint? Just ask." }]
    };
  }));
}
function Xh(f, v) {
  const S = f.rounds.at(-1), r = S[0];
  if (r.finished = !0, r.winner = r.players[v ? 0 : 1], v && S.length > 1) {
    const N = (la.findIndex((O) => O.slug === r.slug) + 1) % la.length;
    n0(f, S.map((O) => O.winner), la[N].slug);
  } else
    f.finished = !0, f.champion = v ? "Guest" : r.winner, v && (jl.wins++, f.size > 2 && jl.cups++, jl.ranking.find((N) => N.name === "Guest").wins++, jl.ranking.sort((N, O) => O.wins - N.wins));
}
function l1(f) {
  if (f.action === "stats") return { ...structuredClone(jl), custom: jl.custom };
  let v = $i.get(f.room);
  if (f.action === "join" && !v && f.room !== "CAFE2026") throw Error("Use CAFE2026 for a sample room.");
  if (["create", "event"].includes(f.action) || f.action === "join" && !v) {
    const S = f.size || (f.series === "monthly" ? 8 : f.series === "weekly" ? 4 : 2), r = ["Guest", "Akira", "Mika", "Kai", "Ren", "Aya", "Rio", "Yuki"].slice(0, S), N = f.room || crypto.randomUUID().slice(0, 8).toUpperCase();
    v = {
      sample: !0,
      size: S,
      code: N,
      players: r,
      title: f.title || (S === 2 ? "Rooftop duel" : "Midnight cup"),
      rounds: [],
      duration: (f.minutes || 15) * 6e4
    }, n0(v, r, f.slug || "mirror-check"), $i.set(N, v);
  }
  if (v && !v.finished && Date.now() >= v.rounds.at(-1)[0].end && Xh(v, !1), f.action === "attempt") {
    const S = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (v) {
      const r = v.rounds.at(-1)[0];
      if (v.finished || f.round !== v.rounds.length - 1 || f.slug !== r.slug) throw Error("Round ended. Open the bracket.");
      r.tries[0]++, r.scores[0] = 4, Xh(v, !0);
    }
    return jl.attempts.push({ slug: f.slug, at: Date.now(), seconds: f.seconds, verdict: "SAVED" }), S;
  }
  if (!v) throw Error("Guest room expired.");
  if (f.action === "chat") {
    const S = v.rounds[f.round][0];
    S.messages.push({ from: "Guest", text: f.text, help: f.help }, {
      from: S.players[1],
      text: f.help ? t1[la.findIndex((r) => r.slug === S.slug)] : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...v, now: Date.now() });
}
const a1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: l1,
  checkExpiry: Iy,
  clearSession: kf,
  history: Wy,
  listProblems: ky,
  logout: Py,
  problem: l0,
  startGuest: e0,
  submission: $y,
  submit: a0,
  get username() {
    return ec;
  },
  validSlug: Fy
}, Symbol.toStringTag, { value: "Module" }));
function n1(f) {
  return window.addEventListener("hashchange", f), () => window.removeEventListener("hashchange", f);
}
const Ji = () => Jy(location.hash), u1 = {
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
function i1() {
  const f = w.useSyncExternalStore(n1, Ji), v = f.startsWith("problem/") ? "studio" : f, [S, r] = w.useState(!1), [N, O] = w.useState(0), Y = { paused: S, toggle: () => r((nt) => !nt) }, [H, B] = w.useState("visitor"), [L, _] = w.useState(""), [m, T] = w.useState(!1), X = w.useRef("problems"), U = w.useRef(null), K = v === "signup" || v === "login", ut = !K && v !== "home";
  w.useEffect(() => {
    H === "visitor" && ut && f === Ji() && (e0(), B("guest")), (v === "guest" || K && H === "account") && location.replace("#problems"), document.title = (u1[v] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), U.current?.focus({ preventScroll: !0 });
  }, [f, v, ut, K, H]), w.useEffect(() => {
    const nt = () => {
      X.current = ["login", "signup", "guest", "home"].includes(Ji()) ? "problems" : Ji(), T(!1), _("Your session expired. Log in again to continue."), B("visitor"), location.replace("#login");
    }, at = () => T(!0);
    return window.addEventListener("signed-out", nt), window.addEventListener("session-warning", at), window.addEventListener("pageshow", Ma), document.addEventListener("visibilitychange", Ma), () => {
      window.removeEventListener("signed-out", nt), window.removeEventListener("session-warning", at), window.removeEventListener("pageshow", Ma), document.removeEventListener("visibilitychange", Ma);
    };
  }, []);
  const b = H === "guest";
  function $() {
    b && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (b ? kf() : ($h().catch(() => {
    }), Pi()), B("visitor"), _(""), T(!1), X.current = "problems", location.replace(b ? "#home" : "#login"));
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (nt) => {
          nt.preventDefault(), U.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ c.jsx(
      Oy,
      {
        page: v,
        session: {
          username: b ? ec : Ii,
          guest: b,
          onLogout: $
        }
      }
    ),
    /* @__PURE__ */ c.jsxs("main", { ref: U, id: "main", tabIndex: -1, children: [
      m && /* @__PURE__ */ c.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      v === "home" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx(My, { motion: Y }),
        /* @__PURE__ */ c.jsx(vy, { paused: S })
      ] }),
      K && /* @__PURE__ */ c.jsx(
        zy,
        {
          motion: Y,
          signup: v === "signup",
          notice: L,
          done: (nt) => {
            if (nt) {
              _("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            kf(), B("account"), _(""), location.hash = X.current, X.current = "problems";
          }
        },
        v
      ),
      H !== "visitor" && /* @__PURE__ */ c.jsx(
        c1,
        {
          sample: b,
          route: f,
          page: v,
          onCelebrate: () => O((nt) => nt + 1)
        },
        H
      )
    ] }),
    /* @__PURE__ */ c.jsx(Cy, { trigger: N, paused: S })
  ] });
}
function c1({
  sample: f,
  route: v,
  page: S,
  onCelebrate: r
}) {
  const N = f ? a1 : Ny, [O, Y] = w.useState(null), [H, B] = w.useState([]), [L, _] = w.useState(""), [m, T] = w.useState(""), [X, U] = w.useState(0), [K, ut] = w.useState(), b = w.useRef(!0), $ = w.useRef(/* @__PURE__ */ new Set()), nt = w.useRef(!0), at = w.useRef(null);
  w.useEffect(
    () => () => {
      nt.current = !1;
    },
    []
  );
  const ft = async (J) => {
    const it = await N.arena(J, "");
    if (!nt.current) throw Error("Session ended.");
    return it;
  };
  function At(J) {
    const it = J?.rounds.at(-1)?.find((R) => R.seat >= 0), C = at.current?.rounds.at(-1)?.find((R) => R.seat >= 0);
    J && it?.finished && it.winner === N.username && (at.current?.code !== J.code || !C?.finished) && r(), at.current = J, Y(J), _(""), J && B((R) => Gh(R, J));
  }
  w.useEffect(() => {
    if (!O) return;
    let J = !0, it;
    async function C() {
      try {
        const R = await ft({ action: "state", room: O.code });
        J && At(R);
      } catch (R) {
        J && (_(String(R)), it = window.setTimeout(C, 3e3));
      }
    }
    return it = window.setTimeout(C, O.finished ? 2500 : 1e3), () => {
      J = !1, clearTimeout(it);
    };
  }, [O]), w.useEffect(() => {
    let J = !0;
    T(""), ut(void 0);
    async function it() {
      if (S === "studio") {
        const [C, R] = await Promise.all([
          N.problem(v.slice(8)),
          N.listProblems().catch(() => [])
        ]);
        J && ut({ route: v, item: C, catalog: R });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        S
      )) {
        const [C, R] = await Promise.all([
          N.listProblems(),
          Promise.resolve().then(() => N.arena({ action: "stats" }, "")).catch((Z) => {
            if (S !== "problems") throw Z;
          })
        ]);
        J && (b.current = !!R, ut({ route: v, catalog: C, stats: R }));
      }
    }
    return it().catch((C) => {
      J && T(String(C));
    }), () => {
      J = !1;
    };
  }, [S, v, X, N]);
  const F = O?.rounds.at(-1)?.find((J) => J.seat >= 0);
  async function M(J, it, C) {
    const R = v.slice(8), Z = O && F && !F.finished && F.slug === R;
    if (Object.hasOwn(ea, R) && (b.current || Z)) {
      const ct = await N.arena(
        {
          action: "attempt",
          slug: R,
          code: J,
          language: it,
          seconds: C,
          ...Z ? { room: O.code, round: O.rounds.length - 1 } : {}
        },
        ""
      );
      if (!nt.current) throw Error("Session ended.");
      if (f && await a0(R, it, J, "UNGRADED"), Z)
        try {
          const tt = await ft({ action: "state", room: O.code });
          Y(
            (gt) => gt?.code === tt.code && gt.now <= tt.now ? tt : gt
          ), B((gt) => Gh(gt, tt));
        } catch {
          _("Waiting for a room update…");
        }
      return f ? Z ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded." : (ct.verdict === "ACCEPTED" && r(), ct.verdict.replaceAll("_", " ") + " · " + ct.passed + "/" + ct.total + " tests passed.");
    }
    return await N.submit(R, it, J), $.current.add(R), "Saved without grading.";
  }
  if (S === "history")
    return /* @__PURE__ */ c.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ c.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ c.jsx(gu, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ c.jsx("p", { children: f ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ c.jsx(t0, { api: N })
    ] });
  if (["home", "login", "signup", "guest"].includes(S)) return null;
  if (m)
    return /* @__PURE__ */ c.jsxs("p", { className: "page", role: "alert", children: [
      m,
      " ",
      /* @__PURE__ */ c.jsx("button", { className: "action", onClick: () => U(X + 1), children: "Retry" })
    ] });
  if (!K || K.route !== v)
    return /* @__PURE__ */ c.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: Q, stats: q, item: P } = K, rt = { request: ft, update: At };
  if (P)
    return /* @__PURE__ */ c.jsx("section", { id: "studio", className: "page", children: /* @__PURE__ */ c.jsx(
      Yy,
      {
        item: P,
        catalog: Q,
        api: N,
        guest: f,
        user: N.username,
        submit: M,
        children: O && F?.slug === P.slug && /* @__PURE__ */ c.jsx(qh, { room: O, compact: !0, ...rt })
      },
      v
    ) });
  if (S === "problems")
    return /* @__PURE__ */ c.jsxs("section", { className: "page", id: "library", children: [
      /* @__PURE__ */ c.jsx(gu, { label: "Problem library", title: "Practice" }),
      /* @__PURE__ */ c.jsx(
        _y,
        {
          guest: f,
          ready: !!q,
          rows: Q.map((J) => {
            const it = q?.attempts.filter((C) => C.slug === J.slug);
            return {
              ...J,
              topic: ea[J.slug]?.topic || "Other",
              status: it ? it.some((C) => C.verdict === "ACCEPTED") ? "Solved" : it.length || $.current.has(J.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!q) return null;
  const Ct = S === "tournaments";
  return /* @__PURE__ */ c.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ c.jsx("div", { id: "connection", role: "status", children: L }),
    S === "dashboard" ? /* @__PURE__ */ c.jsx(Qy, { stats: q, catalog: Q }) : S === "profile" ? /* @__PURE__ */ c.jsx(Zy, { stats: q, catalog: Q }) : O && O.size > 2 === Ct ? /* @__PURE__ */ c.jsx(qh, { room: O, ...rt }) : /* @__PURE__ */ c.jsx(
      Gy,
      {
        request: ft,
        recent: H,
        tournament: Ct,
        stats: q,
        catalog: Q,
        join: (J) => {
          At(J), location.hash = J.size > 2 ? "tournaments" : "battles";
        }
      },
      S
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : fy.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ c.jsx(i1, {}));
