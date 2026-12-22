var Bs = { exports: {} }, du = {};
var ph;
function Jg() {
  if (ph) return du;
  ph = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), y = /* @__PURE__ */ Symbol.for("react.fragment");
  function v(o, N, M) {
    var H = null;
    if (M !== void 0 && (H = "" + M), N.key !== void 0 && (H = "" + N.key), "key" in N) {
      M = {};
      for (var Z in N)
        Z !== "key" && (M[Z] = N[Z]);
    } else M = N;
    return N = M.ref, {
      $$typeof: s,
      type: o,
      key: H,
      ref: N !== void 0 ? N : null,
      props: M
    };
  }
  return du.Fragment = y, du.jsx = v, du.jsxs = v, du;
}
var Eh;
function Fg() {
  return Eh || (Eh = 1, Bs.exports = Jg()), Bs.exports;
}
var c = Fg(), Ys = { exports: {} }, st = {};
var Th;
function kg() {
  if (Th) return st;
  Th = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), y = /* @__PURE__ */ Symbol.for("react.portal"), v = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), N = /* @__PURE__ */ Symbol.for("react.profiler"), M = /* @__PURE__ */ Symbol.for("react.consumer"), H = /* @__PURE__ */ Symbol.for("react.context"), Z = /* @__PURE__ */ Symbol.for("react.forward_ref"), q = /* @__PURE__ */ Symbol.for("react.suspense"), B = /* @__PURE__ */ Symbol.for("react.memo"), z = /* @__PURE__ */ Symbol.for("react.lazy"), d = /* @__PURE__ */ Symbol.for("react.activity"), j = /* @__PURE__ */ Symbol.for("react.view_transition"), V = Symbol.iterator;
  function J(h) {
    return h === null || typeof h != "object" ? null : (h = V && h[V] || h["@@iterator"], typeof h == "function" ? h : null);
  }
  var k = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, P = Object.assign, T = {};
  function tt(h, C, at) {
    this.props = h, this.context = C, this.refs = T, this.updater = at || k;
  }
  tt.prototype.isReactComponent = {}, tt.prototype.setState = function(h, C) {
    if (typeof h != "object" && typeof h != "function" && h != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, h, C, "setState");
  }, tt.prototype.forceUpdate = function(h) {
    this.updater.enqueueForceUpdate(this, h, "forceUpdate");
  };
  function $() {
  }
  $.prototype = tt.prototype;
  function U(h, C, at) {
    this.props = h, this.context = C, this.refs = T, this.updater = at || k;
  }
  var Q = U.prototype = new $();
  Q.constructor = U, P(Q, tt.prototype), Q.isPureReactComponent = !0;
  var w = Array.isArray;
  function _() {
  }
  var Y = { H: null, A: null, T: null, S: null }, rt = Object.prototype.hasOwnProperty;
  function gt(h, C, at) {
    var nt = at.ref;
    return {
      $$typeof: s,
      type: h,
      key: C,
      ref: nt !== void 0 ? nt : null,
      props: at
    };
  }
  function Et(h, C) {
    return gt(h.type, C, h.props);
  }
  function K(h) {
    return typeof h == "object" && h !== null && h.$$typeof === s;
  }
  function ut(h) {
    var C = { "=": "=0", ":": "=2" };
    return "$" + h.replace(/[=:]/g, function(at) {
      return C[at];
    });
  }
  var ot = /\/+/g;
  function ct(h, C) {
    return typeof h == "object" && h !== null && h.key != null ? ut("" + h.key) : C.toString(36);
  }
  function R(h) {
    switch (h.status) {
      case "fulfilled":
        return h.value;
      case "rejected":
        throw h.reason;
      default:
        switch (typeof h.status == "string" ? h.then(_, _) : (h.status = "pending", h.then(
          function(C) {
            h.status === "pending" && (h.status = "fulfilled", h.value = C);
          },
          function(C) {
            h.status === "pending" && (h.status = "rejected", h.reason = C);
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
  function D(h, C, at, nt, xt) {
    var jt = typeof h;
    (jt === "undefined" || jt === "boolean") && (h = null);
    var zt = !1;
    if (h === null) zt = !0;
    else
      switch (jt) {
        case "bigint":
        case "string":
        case "number":
          zt = !0;
          break;
        case "object":
          switch (h.$$typeof) {
            case s:
            case y:
              zt = !0;
              break;
            case z:
              return zt = h._init, D(
                zt(h._payload),
                C,
                at,
                nt,
                xt
              );
          }
      }
    if (zt)
      return xt = xt(h), zt = nt === "" ? "." + ct(h, 0) : nt, w(xt) ? (at = "", zt != null && (at = zt.replace(ot, "$&/") + "/"), D(xt, C, at, "", function(nl) {
        return nl;
      })) : xt != null && (K(xt) && (xt = Et(
        xt,
        at + (xt.key == null || h && h.key === xt.key ? "" : ("" + xt.key).replace(
          ot,
          "$&/"
        ) + "/") + zt
      )), C.push(xt)), 1;
    zt = 0;
    var I = nt === "" ? "." : nt + ":";
    if (w(h))
      for (var ft = 0; ft < h.length; ft++)
        nt = h[ft], jt = I + ct(nt, ft), zt += D(
          nt,
          C,
          at,
          jt,
          xt
        );
    else if (ft = J(h), typeof ft == "function")
      for (h = ft.call(h), ft = 0; !(nt = h.next()).done; )
        nt = nt.value, jt = I + ct(nt, ft++), zt += D(
          nt,
          C,
          at,
          jt,
          xt
        );
    else if (jt === "object") {
      if (typeof h.then == "function")
        return D(
          R(h),
          C,
          at,
          nt,
          xt
        );
      throw C = String(h), Error(
        "Objects are not valid as a React child (found: " + (C === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : C) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return zt;
  }
  function G(h, C, at) {
    if (h == null) return h;
    var nt = [], xt = 0;
    return D(h, nt, "", "", function(jt) {
      return C.call(at, jt, xt++);
    }), nt;
  }
  function lt(h) {
    if (h._status === -1) {
      var C = h._result, at = C();
      at.then(
        function(nt) {
          (h._status === 0 || h._status === -1) && (h._status = 1, h._result = nt, at.status === void 0 && (at.status = "fulfilled", at.value = nt));
        },
        function(nt) {
          (h._status === 0 || h._status === -1) && (h._status = 2, h._result = nt, at.status === void 0 && (at.status = "rejected", at.reason = nt));
        }
      ), h._status === -1 && (h._status = 0, h._result = at);
    }
    if (h._status === 1) return h._result.default;
    throw h._result;
  }
  var ht = typeof reportError == "function" ? reportError : function(h) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var C = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof h == "object" && h !== null && typeof h.message == "string" ? String(h.message) : String(h),
        error: h
      });
      if (!window.dispatchEvent(C)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", h);
      return;
    }
    console.error(h);
  };
  function ge(h) {
    var C = Y.T, at = {};
    at.types = C !== null ? C.types : null, Y.T = at;
    try {
      var nt = h(), xt = Y.S;
      xt !== null && xt(at, nt), typeof nt == "object" && nt !== null && typeof nt.then == "function" && nt.then(_, ht);
    } catch (jt) {
      ht(jt);
    } finally {
      C !== null && at.types !== null && (C.types = at.types), Y.T = C;
    }
  }
  function ye(h) {
    var C = Y.T;
    if (C !== null) {
      var at = C.types;
      at === null ? C.types = [h] : at.indexOf(h) === -1 && at.push(h);
    } else ge(ye.bind(null, h));
  }
  var _e = {
    map: G,
    forEach: function(h, C, at) {
      G(
        h,
        function() {
          C.apply(this, arguments);
        },
        at
      );
    },
    count: function(h) {
      var C = 0;
      return G(h, function() {
        C++;
      }), C;
    },
    toArray: function(h) {
      return G(h, function(C) {
        return C;
      }) || [];
    },
    only: function(h) {
      if (!K(h))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return h;
    }
  };
  return st.Activity = d, st.Children = _e, st.Component = tt, st.Fragment = v, st.Profiler = N, st.PureComponent = U, st.StrictMode = o, st.Suspense = q, st.ViewTransition = j, st.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Y, st.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(h) {
      return Y.H.useMemoCache(h);
    }
  }, st.addTransitionType = ye, st.cache = function(h) {
    return function() {
      return h.apply(null, arguments);
    };
  }, st.cacheSignal = function() {
    return null;
  }, st.cloneElement = function(h, C, at) {
    if (h == null)
      throw Error(
        "The argument must be a React element, but you passed " + h + "."
      );
    var nt = P({}, h.props), xt = h.key;
    if (C != null)
      for (jt in C.key !== void 0 && (xt = "" + C.key), C)
        !rt.call(C, jt) || jt === "key" || jt === "__self" || jt === "__source" || jt === "ref" && C.ref === void 0 || (nt[jt] = C[jt]);
    var jt = arguments.length - 2;
    if (jt === 1) nt.children = at;
    else if (1 < jt) {
      for (var zt = Array(jt), I = 0; I < jt; I++)
        zt[I] = arguments[I + 2];
      nt.children = zt;
    }
    return gt(h.type, xt, nt);
  }, st.createContext = function(h) {
    return h = {
      $$typeof: H,
      _currentValue: h,
      _currentValue2: h,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, h.Provider = h, h.Consumer = {
      $$typeof: M,
      _context: h
    }, h;
  }, st.createElement = function(h, C, at) {
    var nt, xt = {}, jt = null;
    if (C != null)
      for (nt in C.key !== void 0 && (jt = "" + C.key), C)
        rt.call(C, nt) && nt !== "key" && nt !== "__self" && nt !== "__source" && (xt[nt] = C[nt]);
    var zt = arguments.length - 2;
    if (zt === 1) xt.children = at;
    else if (1 < zt) {
      for (var I = Array(zt), ft = 0; ft < zt; ft++)
        I[ft] = arguments[ft + 2];
      xt.children = I;
    }
    if (h && h.defaultProps)
      for (nt in zt = h.defaultProps, zt)
        xt[nt] === void 0 && (xt[nt] = zt[nt]);
    return gt(h, jt, xt);
  }, st.createRef = function() {
    return { current: null };
  }, st.forwardRef = function(h) {
    return { $$typeof: Z, render: h };
  }, st.isValidElement = K, st.lazy = function(h) {
    return {
      $$typeof: z,
      _payload: { _status: -1, _result: h },
      _init: lt
    };
  }, st.memo = function(h, C) {
    return {
      $$typeof: B,
      type: h,
      compare: C === void 0 ? null : C
    };
  }, st.startTransition = ge, st.unstable_useCacheRefresh = function() {
    return Y.H.useCacheRefresh();
  }, st.use = function(h) {
    return Y.H.use(h);
  }, st.useActionState = function(h, C, at) {
    return Y.H.useActionState(h, C, at);
  }, st.useCallback = function(h, C) {
    return Y.H.useCallback(h, C);
  }, st.useContext = function(h) {
    return Y.H.useContext(h);
  }, st.useDebugValue = function() {
  }, st.useDeferredValue = function(h, C) {
    return Y.H.useDeferredValue(h, C);
  }, st.useEffect = function(h, C) {
    return Y.H.useEffect(h, C);
  }, st.useEffectEvent = function(h) {
    return Y.H.useEffectEvent(h);
  }, st.useId = function() {
    return Y.H.useId();
  }, st.useImperativeHandle = function(h, C, at) {
    return Y.H.useImperativeHandle(h, C, at);
  }, st.useInsertionEffect = function(h, C) {
    return Y.H.useInsertionEffect(h, C);
  }, st.useLayoutEffect = function(h, C) {
    return Y.H.useLayoutEffect(h, C);
  }, st.useMemo = function(h, C) {
    return Y.H.useMemo(h, C);
  }, st.useOptimistic = function(h, C) {
    return Y.H.useOptimistic(h, C);
  }, st.useReducer = function(h, C, at) {
    return Y.H.useReducer(h, C, at);
  }, st.useRef = function(h) {
    return Y.H.useRef(h);
  }, st.useState = function(h) {
    return Y.H.useState(h);
  }, st.useSyncExternalStore = function(h, C, at) {
    return Y.H.useSyncExternalStore(
      h,
      C,
      at
    );
  }, st.useTransition = function() {
    return Y.H.useTransition();
  }, st.version = "19.3.1", st;
}
var xh;
function Js() {
  return xh || (xh = 1, Ys.exports = kg()), Ys.exports;
}
var L = Js(), qs = { exports: {} }, mu = {}, Gs = { exports: {} }, Ls = {};
var jh;
function Wg() {
  return jh || (jh = 1, (function(s) {
    function y(R, D) {
      var G = R.length;
      R.push(D);
      t: for (; 0 < G; ) {
        var lt = G - 1 >>> 1, ht = R[lt];
        if (0 < N(ht, D))
          R[lt] = D, R[G] = ht, G = lt;
        else break t;
      }
    }
    function v(R) {
      return R.length === 0 ? null : R[0];
    }
    function o(R) {
      if (R.length === 0) return null;
      var D = R[0], G = R.pop();
      if (G !== D) {
        R[0] = G;
        t: for (var lt = 0, ht = R.length, ge = ht >>> 1; lt < ge; ) {
          var ye = 2 * (lt + 1) - 1, _e = R[ye], h = ye + 1, C = R[h];
          if (0 > N(_e, G))
            h < ht && 0 > N(C, _e) ? (R[lt] = C, R[h] = G, lt = h) : (R[lt] = _e, R[ye] = G, lt = ye);
          else if (h < ht && 0 > N(C, G))
            R[lt] = C, R[h] = G, lt = h;
          else break t;
        }
      }
      return D;
    }
    function N(R, D) {
      var G = R.sortIndex - D.sortIndex;
      return G !== 0 ? G : R.id - D.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var M = performance;
      s.unstable_now = function() {
        return M.now();
      };
    } else {
      var H = Date, Z = H.now();
      s.unstable_now = function() {
        return H.now() - Z;
      };
    }
    var q = [], B = [], z = 1, d = null, j = 3, V = !1, J = !1, k = !1, P = !1, T = typeof setTimeout == "function" ? setTimeout : null, tt = typeof clearTimeout == "function" ? clearTimeout : null, $ = typeof setImmediate < "u" ? setImmediate : null;
    function U(R) {
      for (var D = v(B); D !== null; ) {
        if (D.callback === null) o(B);
        else if (D.startTime <= R)
          o(B), D.sortIndex = D.expirationTime, y(q, D);
        else break;
        D = v(B);
      }
    }
    function Q(R) {
      if (k = !1, U(R), !J)
        if (v(q) !== null)
          J = !0, w || (w = !0, K());
        else {
          var D = v(B);
          D !== null && ct(Q, D.startTime - R);
        }
    }
    var w = !1, _ = -1, Y = 5, rt = -1;
    function gt() {
      return P ? !0 : !(s.unstable_now() - rt < Y);
    }
    function Et() {
      if (P = !1, w) {
        var R = s.unstable_now();
        rt = R;
        var D = !0;
        try {
          t: {
            J = !1, k && (k = !1, tt(_), _ = -1), V = !0;
            var G = j;
            try {
              e: {
                for (U(R), d = v(q); d !== null && !(d.expirationTime > R && gt()); ) {
                  var lt = d.callback;
                  if (typeof lt == "function") {
                    d.callback = null, j = d.priorityLevel;
                    var ht = lt(
                      d.expirationTime <= R
                    );
                    if (R = s.unstable_now(), typeof ht == "function") {
                      d.callback = ht, U(R), D = !0;
                      break e;
                    }
                    d === v(q) && o(q), U(R);
                  } else o(q);
                  d = v(q);
                }
                if (d !== null) D = !0;
                else {
                  var ge = v(B);
                  ge !== null && ct(
                    Q,
                    ge.startTime - R
                  ), D = !1;
                }
              }
              break t;
            } finally {
              d = null, j = G, V = !1;
            }
            D = void 0;
          }
        } finally {
          D ? K() : w = !1;
        }
      }
    }
    var K;
    if (typeof $ == "function")
      K = function() {
        $(Et);
      };
    else if (typeof MessageChannel < "u") {
      var ut = new MessageChannel(), ot = ut.port2;
      ut.port1.onmessage = Et, K = function() {
        ot.postMessage(null);
      };
    } else
      K = function() {
        T(Et, 0);
      };
    function ct(R, D) {
      _ = T(function() {
        R(s.unstable_now());
      }, D);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(R) {
      R.callback = null;
    }, s.unstable_forceFrameRate = function(R) {
      0 > R || 125 < R ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Y = 0 < R ? Math.floor(1e3 / R) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, s.unstable_next = function(R) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var D = 3;
          break;
        default:
          D = j;
      }
      var G = j;
      j = D;
      try {
        return R();
      } finally {
        j = G;
      }
    }, s.unstable_requestPaint = function() {
      P = !0;
    }, s.unstable_runWithPriority = function(R, D) {
      switch (R) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          R = 3;
      }
      var G = j;
      j = R;
      try {
        return D();
      } finally {
        j = G;
      }
    }, s.unstable_scheduleCallback = function(R, D, G) {
      var lt = s.unstable_now();
      switch (typeof G == "object" && G !== null ? (G = G.delay, G = typeof G == "number" && 0 < G ? lt + G : lt) : G = lt, R) {
        case 1:
          var ht = -1;
          break;
        case 2:
          ht = 250;
          break;
        case 5:
          ht = 1073741823;
          break;
        case 4:
          ht = 1e4;
          break;
        default:
          ht = 5e3;
      }
      return ht = G + ht, R = {
        id: z++,
        callback: D,
        priorityLevel: R,
        startTime: G,
        expirationTime: ht,
        sortIndex: -1
      }, G > lt ? (R.sortIndex = G, y(B, R), v(q) === null && R === v(B) && (k ? (tt(_), _ = -1) : k = !0, ct(Q, G - lt))) : (R.sortIndex = ht, y(q, R), J || V || (J = !0, w || (w = !0, K()))), R;
    }, s.unstable_shouldYield = gt, s.unstable_wrapCallback = function(R) {
      var D = j;
      return function() {
        var G = j;
        j = D;
        try {
          return R.apply(this, arguments);
        } finally {
          j = G;
        }
      };
    };
  })(Ls)), Ls;
}
var Nh;
function $g() {
  return Nh || (Nh = 1, Gs.exports = Wg()), Gs.exports;
}
var Xs = { exports: {} }, ne = {};
var zh;
function Ig() {
  if (zh) return ne;
  zh = 1;
  var s = Js();
  function y(z) {
    var d = "https://react.dev/errors/" + z;
    if (1 < arguments.length) {
      d += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        d += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + z + "; visit " + d + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function v() {
  }
  var o = {
    d: {
      f: v,
      r: function() {
        throw Error(y(522));
      },
      D: v,
      C: v,
      L: v,
      m: v,
      X: v,
      S: v,
      M: v
    },
    p: 0,
    findDOMNode: null
  }, N = /* @__PURE__ */ Symbol.for("react.portal"), M = /* @__PURE__ */ Symbol.for("react.recoverable"), H = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function Z(z, d, j) {
    var V = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: N,
      key: V == null ? null : V === H ? H : "" + V,
      children: z,
      containerInfo: d,
      implementation: j
    };
  }
  var q = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function B(z, d) {
    if (z === "font") return "";
    if (typeof d == "string")
      return d === "use-credentials" ? d : "";
  }
  return ne.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ne.browser = function(z) {
    return { $$typeof: M, _reason: z };
  }, ne.createPortal = function(z, d) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!d || d.nodeType !== 1 && d.nodeType !== 9 && d.nodeType !== 11)
      throw Error(y(299));
    return Z(z, d, null, j);
  }, ne.flushSync = function(z) {
    var d = q.T, j = o.p;
    try {
      if (q.T = null, o.p = 2, z) return z();
    } finally {
      q.T = d, o.p = j, o.d.f();
    }
  }, ne.preconnect = function(z, d) {
    typeof z == "string" && (d ? (d = d.crossOrigin, d = typeof d == "string" ? d === "use-credentials" ? d : "" : void 0) : d = null, o.d.C(z, d));
  }, ne.prefetchDNS = function(z) {
    typeof z == "string" && o.d.D(z);
  }, ne.preinit = function(z, d) {
    if (typeof z == "string" && d && typeof d.as == "string") {
      var j = d.as, V = B(j, d.crossOrigin), J = typeof d.integrity == "string" ? d.integrity : void 0, k = typeof d.fetchPriority == "string" ? d.fetchPriority : void 0;
      j === "style" ? o.d.S(
        z,
        typeof d.precedence == "string" ? d.precedence : void 0,
        {
          crossOrigin: V,
          integrity: J,
          fetchPriority: k
        }
      ) : j === "script" && o.d.X(z, {
        crossOrigin: V,
        integrity: J,
        fetchPriority: k,
        nonce: typeof d.nonce == "string" ? d.nonce : void 0
      });
    }
  }, ne.preinitModule = function(z, d) {
    if (typeof z == "string")
      if (typeof d == "object" && d !== null) {
        if (d.as == null || d.as === "script") {
          var j = B(
            d.as,
            d.crossOrigin
          );
          o.d.M(z, {
            crossOrigin: j,
            integrity: typeof d.integrity == "string" ? d.integrity : void 0,
            nonce: typeof d.nonce == "string" ? d.nonce : void 0,
            fetchPriority: typeof d.fetchPriority == "string" ? d.fetchPriority : void 0
          });
        }
      } else d == null && o.d.M(z);
  }, ne.preload = function(z, d) {
    if (typeof z == "string" && typeof d == "object" && d !== null && typeof d.as == "string") {
      var j = d.as, V = B(j, d.crossOrigin);
      o.d.L(z, j, {
        crossOrigin: V,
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
  }, ne.preloadModule = function(z, d) {
    if (typeof z == "string")
      if (d) {
        var j = B(d.as, d.crossOrigin);
        o.d.m(z, {
          as: typeof d.as == "string" && d.as !== "script" ? d.as : void 0,
          crossOrigin: j,
          integrity: typeof d.integrity == "string" ? d.integrity : void 0,
          nonce: typeof d.nonce == "string" ? d.nonce : void 0,
          fetchPriority: typeof d.fetchPriority == "string" ? d.fetchPriority : void 0
        });
      } else o.d.m(z);
  }, ne.requestFormReset = function(z) {
    o.d.r(z);
  }, ne.unstable_batchedUpdates = function(z, d) {
    return z(d);
  }, ne.useFormState = function(z, d, j) {
    return q.H.useFormState(z, d, j);
  }, ne.useFormStatus = function() {
    return q.H.useHostTransitionStatus();
  }, ne.version = "19.3.1", ne;
}
var Ah;
function wh() {
  if (Ah) return Xs.exports;
  Ah = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (y) {
        console.error(y);
      }
  }
  return s(), Xs.exports = Ig(), Xs.exports;
}
var Oh;
function Pg() {
  if (Oh) return mu;
  Oh = 1;
  var s = $g(), y = Js(), v = wh();
  function o(t) {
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
  function H(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function Z(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function q(t) {
    if (M(t) !== t)
      throw Error(o(188));
  }
  function B(t) {
    var e = t.alternate;
    if (!e) {
      if (e = M(t), e === null) throw Error(o(188));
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
          if (u === l) return q(n), t;
          if (u === a) return q(n), e;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var i = !1, f = n.child; f; ) {
          if (f === l) {
            i = !0, l = n, a = u;
            break;
          }
          if (f === a) {
            i = !0, a = n, l = u;
            break;
          }
          f = f.sibling;
        }
        if (!i) {
          for (f = u.child; f; ) {
            if (f === l) {
              i = !0, l = u, a = n;
              break;
            }
            if (f === a) {
              i = !0, a = u, l = n;
              break;
            }
            f = f.sibling;
          }
          if (!i) throw Error(o(189));
        }
      }
      if (l.alternate !== a) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
    return l.stateNode.current === l ? t : e;
  }
  function z(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = z(t), e !== null) return e;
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
  function j(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function V(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function J(t) {
    var e = [null, null], l = j(t);
    return l === null || k(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function k(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && k(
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
  var T = null, tt = null;
  function $(t, e, l) {
    return t === l ? !0 : t === e ? (T = t, !0) : !1;
  }
  function U(t, e, l) {
    return t === l ? (tt = t, !1) : t === e ? (tt !== null && (T = t), !0) : !1;
  }
  function Q(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function w(t, e, l) {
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
  var _ = Object.assign, Y = /* @__PURE__ */ Symbol.for("react.element"), rt = /* @__PURE__ */ Symbol.for("react.transitional.element"), gt = /* @__PURE__ */ Symbol.for("react.portal"), Et = /* @__PURE__ */ Symbol.for("react.fragment"), K = /* @__PURE__ */ Symbol.for("react.strict_mode"), ut = /* @__PURE__ */ Symbol.for("react.profiler"), ot = /* @__PURE__ */ Symbol.for("react.consumer"), ct = /* @__PURE__ */ Symbol.for("react.context"), R = /* @__PURE__ */ Symbol.for("react.forward_ref"), D = /* @__PURE__ */ Symbol.for("react.suspense"), G = /* @__PURE__ */ Symbol.for("react.suspense_list"), lt = /* @__PURE__ */ Symbol.for("react.memo"), ht = /* @__PURE__ */ Symbol.for("react.lazy"), ge = /* @__PURE__ */ Symbol.for("react.activity"), ye = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), _e = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), h = /* @__PURE__ */ Symbol.for("react.view_transition"), C = /* @__PURE__ */ Symbol.for("react.recoverable"), at = Symbol.iterator;
  function nt(t) {
    return t === null || typeof t != "object" ? null : (t = at && t[at] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var xt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function jt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === xt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Et:
        return "Fragment";
      case ut:
        return "Profiler";
      case K:
        return "StrictMode";
      case D:
        return "Suspense";
      case G:
        return "SuspenseList";
      case ge:
        return "Activity";
      case h:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case gt:
          return "Portal";
        case ct:
          return t.displayName || "Context";
        case ot:
          return (t._context.displayName || "Context") + ".Consumer";
        case R:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case lt:
          return e = t.displayName || null, e !== null ? e : jt(t.type) || "Memo";
        case ht:
          e = t._payload, t = t._init;
          try {
            return jt(t(e));
          } catch {
          }
      }
    return null;
  }
  var zt = Array.isArray, I = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ft = v.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, nl = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ec = [], ja = -1;
  function Ze(t) {
    return { current: t };
  }
  function $t(t) {
    0 > ja || (t.current = ec[ja], ec[ja] = null, ja--);
  }
  function Ut(t, e) {
    ja++, ec[ja] = t.current, t.current = e;
  }
  var Ke = Ze(null), Sn = Ze(null), Tl = Ze(null), yu = Ze(null);
  function Su(t, e) {
    switch (Ut(Tl, e), Ut(Sn, t), Ut(Ke, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? _m(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = _m(e), t = Mm(e, t);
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
    $t(Ke), Ut(Ke, t);
  }
  function Na() {
    $t(Ke), $t(Sn), $t(Tl);
  }
  function lc(t) {
    var e = t.memoizedState;
    e !== null && (mn._currentValue = e.memoizedState, Ut(yu, t)), e = Ke.current;
    var l = Mm(e, t.type);
    e !== l && (Ut(Sn, t), Ut(Ke, l));
  }
  function bu(t) {
    Sn.current === t && ($t(Ke), $t(Sn)), yu.current === t && ($t(yu), mn._currentValue = nl);
  }
  var ac, ks;
  function xl(t) {
    if (ac === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ac = e && e[1] || "", ks = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ac + t + ks;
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
                } catch (X) {
                  var g = X;
                }
                Reflect.construct(t, [], O);
              } else {
                try {
                  O.call();
                } catch (X) {
                  g = X;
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
              } catch (X) {
                g = X;
              }
              (O = t()) && typeof O.catch == "function" && O.catch(function() {
              });
            }
          } catch (X) {
            if (X && g && typeof X.stack == "string")
              return [X.stack, g.stack];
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
      var u = a.DetermineComponentFrameRoot(), i = u[0], f = u[1];
      if (i && f) {
        var r = i.split(`
`), b = f.split(`
`);
        for (n = a = 0; a < r.length && !r[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < b.length && !b[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === r.length || n === b.length)
          for (a = r.length - 1, n = b.length - 1; 1 <= a && 0 <= n && r[a] !== b[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (r[a] !== b[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || r[a] !== b[n]) {
                  var x = `
` + r[a].replace(" at new ", " at ");
                  return t.displayName && x.includes("<anonymous>") && (x = x.replace("<anonymous>", t.displayName)), x;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      nc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? xl(l) : "";
  }
  function $h(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return xl(t.type);
      case 16:
        return xl("Lazy");
      case 13:
        return t.child !== e && e !== null ? xl("Suspense Fallback") : xl("Suspense");
      case 19:
        return xl("SuspenseList");
      case 0:
      case 15:
        return uc(t.type, !1);
      case 11:
        return uc(t.type.render, !1);
      case 1:
        return uc(t.type, !0);
      case 31:
        return xl("Activity");
      case 30:
        return xl("ViewTransition");
      default:
        return "";
    }
  }
  function Ws(t) {
    try {
      var e = "", l = null;
      do
        e += $h(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var ic = Object.prototype.hasOwnProperty, cc = s.unstable_scheduleCallback, fc = s.unstable_cancelCallback, Ih = s.unstable_shouldYield, Ph = s.unstable_requestPaint, Se = s.unstable_now, t0 = s.unstable_getCurrentPriorityLevel, $s = s.unstable_ImmediatePriority, Is = s.unstable_UserBlockingPriority, pu = s.unstable_NormalPriority, e0 = s.unstable_LowPriority, Ps = s.unstable_IdlePriority, l0 = s.log, a0 = s.unstable_setDisableYieldValue, bn = null, be = null;
  function jl(t) {
    if (typeof l0 == "function" && a0(t), be && typeof be.setStrictMode == "function")
      try {
        be.setStrictMode(bn, t);
      } catch {
      }
  }
  var pe = Math.clz32 ? Math.clz32 : i0, n0 = Math.log, u0 = Math.LN2;
  function i0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (n0(t) / u0 | 0) | 0;
  }
  var Eu = 256, Tu = 262144, xu = 4194304;
  function Il(t) {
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
    var f = a & 134217727;
    return f !== 0 ? (a = f & ~u, a !== 0 ? n = Il(a) : (i &= f, i !== 0 ? n = Il(i) : l || (l = f & ~t, l !== 0 && (n = Il(l))))) : (f = a & ~u, f !== 0 ? n = Il(f) : i !== 0 ? n = Il(i) : l || (l = a & ~t, l !== 0 && (n = Il(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function pn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function to(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - pe(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function c0(t, e) {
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
  function eo() {
    var t = xu;
    return xu <<= 1, (xu & 62914560) === 0 && (xu = 4194304), t;
  }
  function sc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function En(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function f0(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var f = t.entanglements, r = t.expirationTimes, b = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var x = 31 - pe(l), O = 1 << x;
      f[x] = 0, r[x] = -1;
      var g = b[x];
      if (g !== null)
        for (b[x] = null, x = 0; x < g.length; x++) {
          var E = g[x];
          E !== null && (E.lane &= -536870913);
        }
      l &= ~O;
    }
    a !== 0 && lo(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function lo(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - pe(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function ao(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - pe(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function no(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : oc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function oc(t) {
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
  function rc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function uo() {
    var t = ft.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : mh(t.type));
  }
  function io(t, e) {
    var l = ft.p;
    try {
      return ft.p = t, e();
    } finally {
      ft.p = l;
    }
  }
  var ul = Math.random().toString(36).slice(2), It = "__reactFiber$" + ul, oe = "__reactProps$" + ul, za = "__reactContainer$" + ul, co = "__reactEvents$" + ul, s0 = "__reactListeners$" + ul, o0 = "__reactHandles$" + ul, fo = "__reactResources$" + ul, Tn = "__reactMarker$" + ul, Nu = "__reactLoad$" + ul;
  function zu(t) {
    delete t[It], delete t[oe], delete t[s0], delete t[o0];
  }
  function Pl(t) {
    var e;
    if (e = t[It]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[za] || l[It]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Jm(t); t !== null; ) {
            if (l = t[It]) return l;
            t = Jm(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Aa(t) {
    if (t = t[It] || t[za]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function xn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function Oa(t) {
    var e = t[fo];
    return e || (e = t[fo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Jt(t) {
    t[Tn] = !0;
  }
  function so(t) {
    t[Nu] = void 0;
  }
  var oo = /* @__PURE__ */ new Set(), ro = {};
  function ta(t, e) {
    _a(t, e), _a(t + "Capture", e);
  }
  function _a(t, e) {
    for (ro[t] = e, t = 0; t < e.length; t++)
      oo.add(e[t]);
  }
  var r0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), mo = {}, ho = {};
  function d0(t) {
    return ic.call(ho, t) ? !0 : ic.call(mo, t) ? !1 : r0.test(t) ? ho[t] = !0 : (mo[t] = !0, !1);
  }
  var Nt = !1;
  function vo() {
    var t = Nt;
    return Nt = !1, t;
  }
  function Au(t, e, l) {
    if (d0(e))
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
  function Ou(t, e, l) {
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
  function il(t, e, l, a) {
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
  function Ee(t) {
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
  function go(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function m0(t, e, l) {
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
      var e = go(t) ? "checked" : "value";
      t._valueTracker = m0(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function yo(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = go(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var h0 = /[\n"\\]/g;
  function Me(t) {
    return t.replace(
      h0,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function mc(t, e, l, a, n, u, i, f) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ee(e)) : t.value !== "" + Ee(e) && (t.value = "" + Ee(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? i === "number" && t.value == e ? hc(t, Ee(t.value)) : hc(t, Ee(e)) : l != null ? hc(t, Ee(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.name = "" + Ee(f) : t.removeAttribute("name");
  }
  function So(t, e, l, a, n, u, i, f) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        dc(t);
        return;
      }
      l = l != null ? "" + Ee(l) : "", e = e != null ? "" + Ee(e) : l, f || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = f ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), dc(t);
  }
  function hc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Ma(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Ee(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function bo(t, e, l) {
    if (e != null && (e = "" + Ee(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ee(l) : "";
  }
  function po(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (zt(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = Ee(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), dc(t);
  }
  function Ca(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var v0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Eo(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || v0.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function To(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Nt = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (Eo(t, n, a), Nt = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && Eo(t, u, e[u]);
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
  var g0 = /* @__PURE__ */ new Map([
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
  ]), y0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function _u(t) {
    return y0.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Je() {
  }
  var gc = null;
  function yc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Da = null, Ra = null;
  function xo(t) {
    var e = Aa(t);
    if (e && (t = e.stateNode)) {
      var l = t[oe] || null;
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
              'input[name="' + Me(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[oe] || null;
                if (!n) throw Error(o(90));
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
              a = l[e], a.form === t.form && yo(a);
          }
          break t;
        case "textarea":
          bo(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ma(t, !!l.multiple, e, !1);
      }
    }
  }
  var Sc = !1;
  function jo(t, e, l) {
    if (Sc) return t(e, l);
    Sc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (Sc = !1, (Da !== null || Ra !== null) && (_i(), Da && (e = Da, t = Ra, Ra = Da = null, xo(e), t)))
        for (e = 0; e < t.length; e++) xo(t[e]);
    }
  }
  function jn(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[oe] || null;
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
  var cl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), bc = !1;
  if (cl)
    try {
      var Nn = {};
      Object.defineProperty(Nn, "passive", {
        get: function() {
          bc = !0;
        }
      }), window.addEventListener("test", Nn, Nn), window.removeEventListener("test", Nn, Nn);
    } catch {
      bc = !1;
    }
  var Nl = null, pc = null, Mu = null;
  function No() {
    if (Mu) return Mu;
    var t, e = pc, l = e.length, a, n = "value" in Nl ? Nl.value : Nl.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === n[u - a]; a++) ;
    return Mu = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Cu(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Du() {
    return !0;
  }
  function zo() {
    return !1;
  }
  function ie(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var f in t)
        t.hasOwnProperty(f) && (l = t[f], this[f] = l ? l(u) : u[f]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Du : zo, this.isPropagationStopped = zo, this;
    }
    return _(e.prototype, {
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
  var zl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ru = ie(zl), zn = _({}, zl, { view: 0, detail: 0 }), S0 = ie(zn), Ec, Tc, An, Uu = _({}, zn, {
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
      return "movementX" in t ? t.movementX : (t !== An && (An && t.type === "mousemove" ? (Ec = t.screenX - An.screenX, Tc = t.screenY - An.screenY) : Tc = Ec = 0, An = t), Ec);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Tc;
    }
  }), Ao = ie(Uu), b0 = _({}, Uu, { dataTransfer: 0 }), p0 = ie(b0), E0 = _({}, zn, { relatedTarget: 0 }), xc = ie(E0), T0 = _({}, zl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), x0 = ie(T0), j0 = _({}, zl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), N0 = ie(j0), z0 = _({}, zl, { data: 0 }), Oo = ie(z0), A0 = {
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
  }, O0 = {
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
  }, _0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function M0(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = _0[t]) ? !!e[t] : !1;
  }
  function jc() {
    return M0;
  }
  var C0 = _({}, zn, {
    key: function(t) {
      if (t.key) {
        var e = A0[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Cu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? O0[t.keyCode] || "Unidentified" : "";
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
  }), D0 = ie(C0), R0 = _({}, Uu, {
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
  }), _o = ie(R0), U0 = _({}, zl, { submitter: 0 }), H0 = ie(U0), w0 = _({}, zn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: jc
  }), B0 = ie(w0), Y0 = _({}, zl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), q0 = ie(Y0), G0 = _({}, Uu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), L0 = ie(G0), X0 = _({}, zl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Q0 = ie(X0), V0 = [9, 13, 27, 32], Nc = cl && "CompositionEvent" in window, On = null;
  cl && "documentMode" in document && (On = document.documentMode);
  var Z0 = cl && "TextEvent" in window && !On, Mo = cl && (!Nc || On && 8 < On && 11 >= On), Co = " ", Do = !1;
  function Ro(t, e) {
    switch (t) {
      case "keyup":
        return V0.indexOf(e.keyCode) !== -1;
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
  function Uo(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ua = !1;
  function K0(t, e) {
    switch (t) {
      case "compositionend":
        return Uo(e);
      case "keypress":
        return e.which !== 32 ? null : (Do = !0, Co);
      case "textInput":
        return t = e.data, t === Co && Do ? null : t;
      default:
        return null;
    }
  }
  function J0(t, e) {
    if (Ua)
      return t === "compositionend" || !Nc && Ro(t, e) ? (t = No(), Mu = pc = Nl = null, Ua = !1, t) : null;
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
        return Mo && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var F0 = {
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
  function Ho(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!F0[t.type] : e === "textarea";
  }
  function wo(t, e, l, a) {
    Da ? Ra ? Ra.push(a) : Ra = [a] : Da = a, e = Hi(e, "onChange"), 0 < e.length && (l = new Ru(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var _n = null, Mn = null;
  function k0(t) {
    xm(t, 0);
  }
  function Hu(t) {
    var e = xn(t);
    if (yo(e)) return t;
  }
  function Bo(t, e) {
    if (t === "change") return e;
  }
  var Yo = !1;
  if (cl) {
    var zc;
    if (cl) {
      var Ac = "oninput" in document;
      if (!Ac) {
        var qo = document.createElement("div");
        qo.setAttribute("oninput", "return;"), Ac = typeof qo.oninput == "function";
      }
      zc = Ac;
    } else zc = !1;
    Yo = zc && (!document.documentMode || 9 < document.documentMode);
  }
  function Go() {
    _n && (_n.detachEvent("onpropertychange", Lo), Mn = _n = null);
  }
  function Lo(t) {
    if (t.propertyName === "value" && Hu(Mn)) {
      var e = [];
      wo(
        e,
        Mn,
        t,
        yc(t)
      ), jo(k0, e);
    }
  }
  function W0(t, e, l) {
    t === "focusin" ? (Go(), _n = e, Mn = l, _n.attachEvent("onpropertychange", Lo)) : t === "focusout" && Go();
  }
  function $0(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Hu(Mn);
  }
  function I0(t, e) {
    if (t === "click") return Hu(e);
  }
  function P0(t, e) {
    if (t === "input" || t === "change")
      return Hu(e);
  }
  function tv(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Te = typeof Object.is == "function" ? Object.is : tv;
  function Cn(t, e) {
    if (Te(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!ic.call(e, n) || !Te(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function Oc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Xo(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Qo(t, e) {
    var l = Xo(t);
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
      l = Xo(l);
    }
  }
  function Vo(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Vo(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Zo(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Oc(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Oc(t.document);
    }
    return e;
  }
  function _c(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var ev = cl && "documentMode" in document && 11 >= document.documentMode, Ha = null, Mc = null, Dn = null, Cc = !1;
  function Ko(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Cc || Ha == null || Ha !== Oc(a) || (a = Ha, "selectionStart" in a && _c(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Dn && Cn(Dn, a) || (Dn = a, a = Hi(Mc, "onSelect"), 0 < a.length && (e = new Ru(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = Ha)));
  }
  function ea(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var wa = {
    animationend: ea("Animation", "AnimationEnd"),
    animationiteration: ea("Animation", "AnimationIteration"),
    animationstart: ea("Animation", "AnimationStart"),
    transitionrun: ea("Transition", "TransitionRun"),
    transitionstart: ea("Transition", "TransitionStart"),
    transitioncancel: ea("Transition", "TransitionCancel"),
    transitionend: ea("Transition", "TransitionEnd")
  }, Dc = {}, Jo = {};
  cl && (Jo = document.createElement("div").style, "AnimationEvent" in window || (delete wa.animationend.animation, delete wa.animationiteration.animation, delete wa.animationstart.animation), "TransitionEvent" in window || delete wa.transitionend.transition);
  function la(t) {
    if (Dc[t]) return Dc[t];
    if (!wa[t]) return t;
    var e = wa[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Jo)
        return Dc[t] = e[l];
    return t;
  }
  var Fo = la("animationend"), ko = la("animationiteration"), Wo = la("animationstart"), lv = la("transitionrun"), av = la("transitionstart"), nv = la("transitioncancel"), $o = la("transitionend"), Io = /* @__PURE__ */ new Map(), Rc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Rc.push("scrollEnd");
  function qe(t, e) {
    Io.set(t, e), ta(e, [t]);
  }
  var uv = 0;
  function fl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Qe.identifierPrefix;
    var l = uv++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function Po(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = ln;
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
  function sl(t, e) {
    return t = Po(t), e = Po(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var wu = typeof reportError == "function" ? reportError : function(t) {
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
  }, Ce = [], Ba = 0, Uc = 0;
  function Bu() {
    for (var t = Ba, e = Uc = Ba = 0; e < t; ) {
      var l = Ce[e];
      Ce[e++] = null;
      var a = Ce[e];
      Ce[e++] = null;
      var n = Ce[e];
      Ce[e++] = null;
      var u = Ce[e];
      if (Ce[e++] = null, a !== null && n !== null) {
        var i = a.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n;
      }
      u !== 0 && tr(l, n, u);
    }
  }
  function Yu(t, e, l, a) {
    Ce[Ba++] = t, Ce[Ba++] = e, Ce[Ba++] = l, Ce[Ba++] = a, Uc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Hc(t, e, l, a) {
    return Yu(t, e, l, a), qu(t);
  }
  function aa(t, e) {
    return Yu(t, null, null, e), qu(t);
  }
  function tr(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - pe(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function qu(t) {
    if (50 < tu)
      throw tu = 0, Oi = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ya = {};
  function iv(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function re(t, e, l, a) {
    return new iv(t, e, l, a);
  }
  function wc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function ol(t, e) {
    var l = t.alternate;
    return l === null ? (l = re(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function er(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Gu(t, e, l, a, n, u) {
    var i = 0;
    if (a = t, typeof a == "function") wc(a) && (i = 1);
    else if (typeof a == "string")
      i = Ug(
        t,
        l,
        Ke.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case ge:
          return t = re(31, l, e, n), t.elementType = ge, t.lanes = u, t;
        case Et:
          return na(l.children, n, u, e);
        case K:
          i = 8, n |= 24;
          break;
        case ut:
          return t = re(12, l, e, n | 2), t.elementType = ut, t.lanes = u, t;
        case D:
          return t = re(13, l, e, n), t.elementType = D, t.lanes = u, t;
        case G:
          return t = re(19, l, e, n), t.elementType = G, t.lanes = u, t;
        case ye:
        case h:
          return t = n | 32, t = re(30, l, e, t), t.elementType = h, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case ct:
                i = 10;
                break t;
              case ot:
                i = 9;
                break t;
              case R:
                i = 11;
                break t;
              case lt:
                i = 14;
                break t;
              case ht:
                i = 16, a = null;
                break t;
            }
          i = 29, l = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = re(i, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function na(t, e, l, a) {
    return t = re(7, t, a, e), t.lanes = l, t;
  }
  function Bc(t, e, l) {
    return t = re(6, t, null, e), t.lanes = l, t;
  }
  function lr(t) {
    var e = re(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Yc(t, e, l) {
    return e = re(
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
  var ar = /* @__PURE__ */ new WeakMap();
  function De(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = ar.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Ws(e)
      }, ar.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Ws(e)
    };
  }
  var qa = [], Ga = 0, Lu = null, Rn = 0, Re = [], Ue = 0, Al = null, Fe = 1, ke = "";
  function rl(t, e) {
    qa[Ga++] = Rn, qa[Ga++] = Lu, Lu = t, Rn = e;
  }
  function nr(t, e, l) {
    Re[Ue++] = Fe, Re[Ue++] = ke, Re[Ue++] = Al, Al = t;
    var a = Fe;
    t = ke;
    var n = 32 - pe(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - pe(e) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, Fe = 1 << 32 - pe(e) + n | l << n | a, ke = u + t;
    } else
      Fe = 1 << u | l << n | a, ke = t;
  }
  function Xu(t) {
    t.return !== null && (rl(t, 1), nr(t, 1, 0));
  }
  function qc(t) {
    for (; t === Lu; )
      Lu = qa[--Ga], qa[Ga] = null, Rn = qa[--Ga], qa[Ga] = null;
    for (; t === Al; )
      Al = Re[--Ue], Re[Ue] = null, ke = Re[--Ue], Re[Ue] = null, Fe = Re[--Ue], Re[Ue] = null;
  }
  function ur(t, e) {
    Re[Ue++] = Fe, Re[Ue++] = ke, Re[Ue++] = Al, Fe = e.id, ke = e.overflow, Al = t;
  }
  var Ft = null, Ht = null, vt = !1, Ol = null, He = !1, Gc = Error(o(519));
  function _l(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Un(De(e, t)), Gc;
  }
  function ir(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[It] = t, e[oe] = a, l) {
      case "dialog":
        St("cancel", e), St("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        St("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < lu.length; l++)
          St(lu[l], e);
        break;
      case "source":
        St("error", e);
        break;
      case "img":
      case "image":
      case "link":
        St("error", e), St("load", e);
        break;
      case "details":
        St("toggle", e);
        break;
      case "input":
        St("invalid", e), So(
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
        St("invalid", e);
        break;
      case "textarea":
        St("invalid", e), po(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || Am(e.textContent, l) ? (a.popover != null && (St("beforetoggle", e), St("toggle", e)), a.onScroll != null && St("scroll", e), a.onScrollEnd != null && St("scrollend", e), a.onClick != null && (e.onclick = Je), e = !0) : e = !1, e || _l(t, !0);
  }
  function Qu(t) {
    for (Ft = t.return; Ft; )
      switch (Ft.tag) {
        case 5:
        case 31:
        case 13:
          He = !1;
          return;
        case 27:
        case 3:
          He = !0;
          return;
        default:
          Ft = Ft.return;
      }
  }
  function La(t) {
    if (t !== Ft) return !1;
    if (!vt) return Qu(t), vt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || ys(t.type, t.memoizedProps)), l = !l), l && Ht && _l(t), Qu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Ht = Km(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Ht = Km(t);
    } else
      e === 27 ? (e = Ht, Zl(t.type) ? (t = zs, zs = null, Ht = t) : Ht = e) : Ht = Ft ? Be(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ua() {
    Ht = Ft = null, vt = !1;
  }
  function Lc() {
    var t = Ol;
    return t !== null && (he === null ? he = t : he.push.apply(
      he,
      t
    ), Ol = null), t;
  }
  function Un(t) {
    Ol === null ? Ol = [t] : Ol.push(t);
  }
  var Xc = Ze(null), ia = null, dl = null;
  function Ml(t, e, l) {
    Ut(Xc, e._currentValue), e._currentValue = l;
  }
  function ml(t) {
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
          var f = u;
          u = n;
          for (var r = 0; r < e.length; r++)
            if (f.context === e[r]) {
              u.lanes |= l, f = u.alternate, f !== null && (f.lanes |= l), Vu(
                u.return,
                l,
                t
              ), a || (i = null);
              break t;
            }
          u = f.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(o(341));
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
  function ca(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(o(387));
        if (i = i.memoizedProps, i !== null) {
          var f = n.type;
          Te(n.pendingProps.value, i.value) || (t !== null ? t.push(f) : t = [f]);
        }
      } else if (n === yu.current) {
        if (i = n.alternate, i === null) throw Error(o(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(mn) : t = [mn]);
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
      if (!Te(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function fa(t) {
    ia = t, dl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Pt(t) {
    return cr(ia, t);
  }
  function Ku(t, e) {
    return ia === null && fa(t), cr(t, e);
  }
  function cr(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, dl === null) {
      if (t === null) throw Error(o(308));
      dl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else dl = dl.next = e;
    return l;
  }
  var cv = typeof AbortController < "u" ? AbortController : function() {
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
  }, fv = s.unstable_scheduleCallback, sv = s.unstable_NormalPriority, Xt = {
    $$typeof: ct,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Vc() {
    return {
      controller: new cv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Hn(t) {
    t.refCount--, t.refCount === 0 && fv(sv, function() {
      t.controller.abort();
    });
  }
  function fr(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var wn = null;
  function ov(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Bn = null, Zc = 0, sa = 0, Xa = null;
  function rv(t, e) {
    if (Bn === null) {
      var l = Bn = [];
      Zc = 0, sa = fs(), Xa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Zc++, e.then(sr, sr), e;
  }
  function sr() {
    if (--Zc === 0 && (wn = null, Bn !== null)) {
      Xa !== null && (Xa.status = "fulfilled");
      var t = Bn;
      Bn = null, sa = 0, Xa = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function dv(t, e) {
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
  var or = I.S;
  I.S = function(t, e) {
    if (lm = Se(), typeof e == "object" && e !== null && typeof e.then == "function" && rv(t, e), wn !== null)
      for (var l = cn; l !== null; )
        fr(l, wn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = cn; a !== null; )
        fr(a, l), a = a.next;
      if (sa !== 0) {
        a = wn, a === null && (a = wn = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    or !== null && or(t, e);
  };
  var oa = Ze(null);
  function Kc() {
    var t = oa.current;
    return t !== null ? t : Rt.pooledCache;
  }
  function Ju(t, e) {
    e === null ? Ut(oa, oa.current) : Ut(oa, e.pool);
  }
  function rr() {
    var t = Kc();
    return t === null ? null : { parent: Xt._currentValue, pool: t };
  }
  var Qa = Error(o(460)), Jc = Error(o(474)), Fu = Error(o(542)), ku = { then: function() {
  } };
  function dr(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function mr(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Je, Je), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, vr(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
      default:
        if (typeof e.status == "string") e.then(Je, Je);
        else {
          if (t = Rt, t !== null && 100 < t.shellSuspendCounter)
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
            throw t = e.reason, vr(t), t;
        }
        throw da = e, Qa;
    }
  }
  function ra(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (da = l, Qa) : l;
    }
  }
  var da = null;
  function hr() {
    if (da === null) throw Error(o(459));
    var t = da;
    return da = null, t;
  }
  function vr(t) {
    if (t === Qa || t === Fu)
      throw Error(o(483));
  }
  var Va = null, Yn = 0;
  function Wu(t) {
    var e = Yn;
    return Yn += 1, Va === null && (Va = []), mr(Va, t, e);
  }
  function Cl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function $u(t, e) {
    throw e.$$typeof === Y ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function gr(t) {
    function e(S, m) {
      if (t) {
        var p = S.deletions;
        p === null ? (S.deletions = [m], S.flags |= 16) : p.push(m);
      }
    }
    function l(S, m) {
      if (!t) return null;
      for (; m !== null; )
        e(S, m), m = m.sibling;
      return null;
    }
    function a(S) {
      for (var m = /* @__PURE__ */ new Map(); S !== null; )
        S.key === null ? m.set(S.index, S) : m.set(S.key, S), S = S.sibling;
      return m;
    }
    function n(S, m) {
      return S = ol(S, m), S.index = 0, S.sibling = null, S;
    }
    function u(S, m, p) {
      return S.index = p, t ? (p = S.alternate, p !== null ? (p = p.index, p < m ? (S.flags |= 2, m) : p) : (S.flags |= 134217730, m)) : (S.flags |= 1048576, m);
    }
    function i(S) {
      return t && S.alternate === null && (S.flags |= 134217730), S;
    }
    function f(S, m, p, A) {
      return m === null || m.tag !== 6 ? (m = Bc(p, S.mode, A), m.return = S, m) : (m = n(m, p), m.return = S, m);
    }
    function r(S, m, p, A) {
      var F = p.type;
      return F === Et ? (S = x(
        S,
        m,
        p.props.children,
        A,
        p.key
      ), Cl(S, p), S) : m !== null && (m.elementType === F || typeof F == "object" && F !== null && F.$$typeof === ht && ra(F) === m.type) ? (m = n(m, p.props), Cl(m, p), m.return = S, m) : (m = Gu(
        p.type,
        p.key,
        p.props,
        null,
        S.mode,
        A
      ), Cl(m, p), m.return = S, m);
    }
    function b(S, m, p, A) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== p.containerInfo || m.stateNode.implementation !== p.implementation ? (m = Yc(p, S.mode, A), m.return = S, m) : (m = n(m, p.children || []), m.return = S, m);
    }
    function x(S, m, p, A, F) {
      return m === null || m.tag !== 7 ? (m = na(
        p,
        S.mode,
        A,
        F
      ), m.return = S, m) : (m = n(m, p), m.return = S, m);
    }
    function O(S, m, p) {
      if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
        return m = Bc(
          "" + m,
          S.mode,
          p
        ), m.return = S, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case rt:
            return p = Gu(
              m.type,
              m.key,
              m.props,
              null,
              S.mode,
              p
            ), Cl(p, m), p.return = S, p;
          case gt:
            return m = Yc(
              m,
              S.mode,
              p
            ), m.return = S, m;
          case ht:
            return m = ra(m), O(S, m, p);
        }
        if (zt(m) || nt(m))
          return m = na(
            m,
            S.mode,
            p,
            null
          ), m.return = S, m;
        if (typeof m.then == "function")
          return O(S, Wu(m), p);
        if (m.$$typeof === ct)
          return O(
            S,
            Ku(S, m),
            p
          );
        $u(S, m);
      }
      return null;
    }
    function g(S, m, p, A) {
      var F = m !== null ? m.key : null;
      if (typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint")
        return F !== null ? null : f(S, m, "" + p, A);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case rt:
            return p.key === F ? r(S, m, p, A) : null;
          case gt:
            return p.key === F ? b(S, m, p, A) : null;
          case ht:
            return p = ra(p), g(S, m, p, A);
        }
        if (zt(p) || nt(p))
          return F !== null ? null : x(S, m, p, A, null);
        if (typeof p.then == "function")
          return g(
            S,
            m,
            Wu(p),
            A
          );
        if (p.$$typeof === ct)
          return g(
            S,
            m,
            Ku(S, p),
            A
          );
        $u(S, p);
      }
      return null;
    }
    function E(S, m, p, A, F) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return S = S.get(p) || null, f(m, S, "" + A, F);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case rt:
            return S = S.get(
              A.key === null ? p : A.key
            ) || null, r(m, S, A, F);
          case gt:
            return S = S.get(
              A.key === null ? p : A.key
            ) || null, b(m, S, A, F);
          case ht:
            return A = ra(A), E(
              S,
              m,
              p,
              A,
              F
            );
        }
        if (zt(A) || nt(A))
          return S = S.get(p) || null, x(m, S, A, F, null);
        if (typeof A.then == "function")
          return E(
            S,
            m,
            p,
            Wu(A),
            F
          );
        if (A.$$typeof === ct)
          return E(
            S,
            m,
            p,
            Ku(m, A),
            F
          );
        $u(m, A);
      }
      return null;
    }
    function X(S, m, p, A) {
      for (var F = null, pt = null, et = m, it = m = 0, Zt = null; et !== null && it < p.length; it++) {
        et.index > it ? (Zt = et, et = null) : Zt = et.sibling;
        var Tt = g(
          S,
          et,
          p[it],
          A
        );
        if (Tt === null) {
          et === null && (et = Zt);
          break;
        }
        t && et && Tt.alternate === null && e(S, et), m = u(Tt, m, it), pt === null ? F = Tt : pt.sibling = Tt, pt = Tt, et = Zt;
      }
      if (it === p.length)
        return l(S, et), vt && rl(S, it), F;
      if (et === null) {
        for (; it < p.length; it++)
          et = O(S, p[it], A), et !== null && (m = u(
            et,
            m,
            it
          ), pt === null ? F = et : pt.sibling = et, pt = et);
        return vt && rl(S, it), F;
      }
      for (et = a(et); it < p.length; it++)
        Zt = E(
          et,
          S,
          it,
          p[it],
          A
        ), Zt !== null && (t && (Tt = Zt.alternate, Tt !== null && et.delete(Tt.key === null ? it : Tt.key)), m = u(
          Zt,
          m,
          it
        ), pt === null ? F = Zt : pt.sibling = Zt, pt = Zt);
      return t && et.forEach(function(Wl) {
        return e(S, Wl);
      }), vt && rl(S, it), F;
    }
    function W(S, m, p, A) {
      if (p == null) throw Error(o(151));
      for (var F = null, pt = null, et = m, it = m = 0, Zt = null, Tt = p.next(); et !== null && !Tt.done; it++, Tt = p.next()) {
        et.index > it ? (Zt = et, et = null) : Zt = et.sibling;
        var Wl = g(S, et, Tt.value, A);
        if (Wl === null) {
          et === null && (et = Zt);
          break;
        }
        t && et && Wl.alternate === null && e(S, et), m = u(Wl, m, it), pt === null ? F = Wl : pt.sibling = Wl, pt = Wl, et = Zt;
      }
      if (Tt.done)
        return l(S, et), vt && rl(S, it), F;
      if (et === null) {
        for (; !Tt.done; it++, Tt = p.next())
          Tt = O(S, Tt.value, A), Tt !== null && (m = u(Tt, m, it), pt === null ? F = Tt : pt.sibling = Tt, pt = Tt);
        return vt && rl(S, it), F;
      }
      for (et = a(et); !Tt.done; it++, Tt = p.next())
        Tt = E(et, S, it, Tt.value, A), Tt !== null && (t && (Zt = Tt.alternate, Zt !== null && et.delete(
          Zt.key === null ? it : Zt.key
        )), m = u(Tt, m, it), pt === null ? F = Tt : pt.sibling = Tt, pt = Tt);
      return t && et.forEach(function(Kg) {
        return e(S, Kg);
      }), vt && rl(S, it), F;
    }
    function mt(S, m, p, A) {
      if (typeof p == "object" && p !== null && p.type === Et && p.key === null && p.props.ref === void 0 && (p = p.props.children), typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case rt:
            t: {
              for (var F = p.key; m !== null; ) {
                if (m.key === F) {
                  if (F = p.type, F === Et) {
                    if (m.tag === 7) {
                      l(
                        S,
                        m.sibling
                      ), A = n(
                        m,
                        p.props.children
                      ), Cl(A, p), A.return = S, S = A;
                      break t;
                    }
                  } else if (m.elementType === F || typeof F == "object" && F !== null && F.$$typeof === ht && ra(F) === m.type) {
                    l(
                      S,
                      m.sibling
                    ), A = n(m, p.props), Cl(A, p), A.return = S, S = A;
                    break t;
                  }
                  l(S, m);
                  break;
                } else e(S, m);
                m = m.sibling;
              }
              p.type === Et ? (A = na(
                p.props.children,
                S.mode,
                A,
                p.key
              ), Cl(A, p), A.return = S, S = A) : (A = Gu(
                p.type,
                p.key,
                p.props,
                null,
                S.mode,
                A
              ), Cl(A, p), A.return = S, S = A);
            }
            return i(S);
          case gt:
            t: {
              for (F = p.key; m !== null; ) {
                if (m.key === F)
                  if (m.tag === 4 && m.stateNode.containerInfo === p.containerInfo && m.stateNode.implementation === p.implementation) {
                    l(
                      S,
                      m.sibling
                    ), A = n(m, p.children || []), A.return = S, S = A;
                    break t;
                  } else {
                    l(S, m);
                    break;
                  }
                else e(S, m);
                m = m.sibling;
              }
              A = Yc(p, S.mode, A), A.return = S, S = A;
            }
            return i(S);
          case ht:
            return p = ra(p), mt(
              S,
              m,
              p,
              A
            );
        }
        if (zt(p))
          return X(
            S,
            m,
            p,
            A
          );
        if (nt(p)) {
          if (F = nt(p), typeof F != "function") throw Error(o(150));
          return p = F.call(p), W(
            S,
            m,
            p,
            A
          );
        }
        if (typeof p.then == "function")
          return mt(
            S,
            m,
            Wu(p),
            A
          );
        if (p.$$typeof === ct)
          return mt(
            S,
            m,
            Ku(S, p),
            A
          );
        $u(S, p);
      }
      return typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint" ? (p = "" + p, m !== null && m.tag === 6 ? (l(S, m.sibling), A = n(m, p), A.return = S, S = A) : (l(S, m), A = Bc(p, S.mode, A), A.return = S, S = A), i(S)) : l(S, m);
    }
    return function(S, m, p, A) {
      try {
        Yn = 0;
        var F = mt(
          S,
          m,
          p,
          A
        );
        return Va = null, F;
      } catch (et) {
        if (et === Qa || et === Fu) throw et;
        var pt = re(29, et, null, S.mode);
        return pt.lanes = A, pt.return = S, pt;
      }
    };
  }
  var ma = gr(!0), yr = gr(!1), Dl = !1;
  function Fc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function kc(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Rl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ul(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (At & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = qu(t), tr(t, null, l), e;
    }
    return Yu(t, a, e, l), qu(t);
  }
  function qn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, ao(t, l);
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
  function Gn() {
    if ($c) {
      var t = Xa;
      if (t !== null) throw t;
    }
  }
  function Ln(t, e, l, a) {
    $c = !1;
    var n = t.updateQueue;
    Dl = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, f = n.shared.pending;
    if (f !== null) {
      n.shared.pending = null;
      var r = f, b = r.next;
      r.next = null, i === null ? u = b : i.next = b, i = r;
      var x = t.alternate;
      x !== null && (x = x.updateQueue, f = x.lastBaseUpdate, f !== i && (f === null ? x.firstBaseUpdate = b : f.next = b, x.lastBaseUpdate = r));
    }
    if (u !== null) {
      var O = n.baseState;
      i = 0, x = b = r = null, f = u;
      do {
        var g = f.lane & -536870913, E = g !== f.lane;
        if (E ? (bt & g) === g : (a & g) === g) {
          g !== 0 && g === sa && ($c = !0), x !== null && (x = x.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          t: {
            var X = t, W = f;
            g = e;
            var mt = l;
            switch (W.tag) {
              case 1:
                if (X = W.payload, typeof X == "function") {
                  O = X.call(mt, O, g);
                  break t;
                }
                O = X;
                break t;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = W.payload, g = typeof X == "function" ? X.call(mt, O, g) : X, g == null) break t;
                O = _({}, O, g);
                break t;
              case 2:
                Dl = !0;
            }
          }
          g = f.callback, g !== null && (t.flags |= 64, E && (t.flags |= 8192), E = n.callbacks, E === null ? n.callbacks = [g] : E.push(g));
        } else
          E = {
            lane: g,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, x === null ? (b = x = E, r = O) : x = x.next = E, i |= g;
        if (f = f.next, f === null) {
          if (f = n.shared.pending, f === null)
            break;
          E = f, f = E.next, E.next = null, n.lastBaseUpdate = E, n.shared.pending = null;
        }
      } while (!0);
      x === null && (r = O), n.baseState = r, n.firstBaseUpdate = b, n.lastBaseUpdate = x, u === null && (n.shared.lanes = 0), Ll |= i, t.lanes = i, t.memoizedState = O;
    }
  }
  function Sr(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function br(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        Sr(l[t], e);
  }
  var Hl = Ze(null), Iu = Ze(0);
  function pr(t, e) {
    t = Sl, Ut(Iu, t), Ut(Hl, e), Sl = t | e.baseLanes;
  }
  function Ic() {
    Ut(Iu, Sl), Ut(Hl, Hl.current);
  }
  function Pc() {
    Sl = Iu.current, $t(Hl), $t(Iu);
  }
  var te = Ze(null), ue = null;
  function wl(t) {
    var e = t.alternate;
    Ut(ee, ee.current & 1), Ut(te, t), ue === null && (e === null || Hl.current !== null || e.memoizedState !== null) && (ue = t);
  }
  function tf(t) {
    Ut(ee, ee.current), Ut(te, t), ue === null && (ue = t);
  }
  function Er(t) {
    t.tag === 22 ? (Ut(ee, ee.current), Ut(te, t), ue === null && (ue = t)) : Bl();
  }
  function Bl() {
    Ut(ee, ee.current), Ut(te, te.current);
  }
  function xe(t) {
    $t(te), ue === t && (ue = null), $t(ee);
  }
  var ee = Ze(0);
  function Xn(t, e) {
    Ut(te, te.current), Ut(ee, e);
  }
  function ef(t) {
    $t(ee), $t(te), ue === t && (ue = null);
  }
  function Pu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || js(l) || Ns(l)))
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
  var hl = 0, dt = null, Dt = null, Qt = null, ti = !1, Za = !1, ha = !1, ei = 0, Qn = 0, Ka = null, mv = 0;
  function qt() {
    throw Error(o(321));
  }
  function lf(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Te(t[l], e[l])) return !1;
    return !0;
  }
  function af(t, e, l, a, n, u) {
    return hl = u, dt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, I.H = t === null || t.memoizedState === null ? nd : ud, ha = !1, u = l(a, n), ha = !1, Za && (u = xr(
      e,
      l,
      a,
      n
    )), Tr(t), u;
  }
  function Tr(t) {
    I.H = fi;
    var e = Dt !== null && Dt.next !== null;
    if (hl = 0, Qt = Dt = dt = null, ti = !1, Qn = 0, Ka = null, e) throw Error(o(300));
    t === null || Vt || (t = t.dependencies, t !== null && Zu(t) && (Vt = !0));
  }
  function xr(t, e, l, a) {
    dt = t;
    var n = 0;
    do {
      if (Za && (Ka = null), Qn = 0, Za = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Qt = Dt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      I.H = Ev, u = e(l, a);
    } while (Za);
    return u;
  }
  function hv() {
    var t = I.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Vn(e) : e, t = t.useState()[0], (Dt !== null ? Dt.memoizedState : null) !== t && (dt.flags |= 1024), e;
  }
  function nf() {
    var t = ei !== 0;
    return ei = 0, t;
  }
  function uf(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function cf(t) {
    if (ti) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      ti = !1;
    }
    hl = 0, Qt = Dt = dt = null, Za = !1, Qn = ei = 0, Ka = null;
  }
  function ce() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Qt === null ? dt.memoizedState = Qt = t : Qt = Qt.next = t, Qt;
  }
  function Lt() {
    if (Dt === null) {
      var t = dt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Dt.next;
    var e = Qt === null ? dt.memoizedState : Qt.next;
    if (e !== null)
      Qt = e, Dt = t;
    else {
      if (t === null)
        throw dt.alternate === null ? Error(o(467)) : Error(o(310));
      Dt = t, t = {
        memoizedState: Dt.memoizedState,
        baseState: Dt.baseState,
        baseQueue: Dt.baseQueue,
        queue: Dt.queue,
        next: null
      }, Qt === null ? dt.memoizedState = Qt = t : Qt = Qt.next = t;
    }
    return Qt;
  }
  function li() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Vn(t) {
    var e = Qn;
    return Qn += 1, Ka === null && (Ka = []), t = mr(Ka, t, e), e = dt, (Qt === null ? e.memoizedState : Qt.next) === null && (e = e.alternate, I.H = e === null || e.memoizedState === null ? nd : ud), t;
  }
  function ai(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Vn(t);
      if (t.$$typeof === C) return;
      if (t.$$typeof === ct) return Pt(t);
    }
    throw Error(o(438, String(t)));
  }
  function ff(t) {
    var e = null, l = dt.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = dt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = li(), dt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = _e;
    return e.index++, l;
  }
  function vl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ni(t) {
    var e = Lt();
    return sf(e, Dt, t);
  }
  function sf(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(o(311));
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
      var f = i = null, r = null, b = e, x = !1;
      do {
        var O = b.lane & -536870913;
        if (O !== b.lane ? (bt & O) === O : (hl & O) === O) {
          var g = b.revertLane;
          if (g === 0)
            r !== null && (r = r.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }), O === sa && (x = !0);
          else if ((hl & g) === g) {
            b = b.next, g === sa && (x = !0);
            continue;
          } else
            O = {
              lane: 0,
              revertLane: b.revertLane,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }, r === null ? (f = r = O, i = u) : r = r.next = O, dt.lanes |= g, Ll |= g;
          O = b.action, ha && l(u, O), u = b.hasEagerState ? b.eagerState : l(u, O);
        } else
          g = {
            lane: O,
            revertLane: b.revertLane,
            gesture: b.gesture,
            action: b.action,
            hasEagerState: b.hasEagerState,
            eagerState: b.eagerState,
            next: null
          }, r === null ? (f = r = g, i = u) : r = r.next = g, dt.lanes |= O, Ll |= O;
        b = b.next;
      } while (b !== null && b !== e);
      if (r === null ? i = u : r.next = f, !Te(u, t.memoizedState) && (Vt = !0, x && (l = Xa, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = i, t.baseQueue = r, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function of(t) {
    var e = Lt(), l = e.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = t(u, i.action), i = i.next;
      while (i !== n);
      Te(u, e.memoizedState) || (Vt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function jr(t, e, l) {
    var a = dt, n = Lt(), u = vt;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = e();
    var i = !Te(
      (Dt || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, Vt = !0), n = n.queue, mf(Ar.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || i || Qt !== null && (Qt.memoizedState.tag & 1) !== 0, Ja(
      t ? 9 : 8,
      { destroy: void 0 },
      zr.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Rt === null) throw Error(o(349));
      u || (hl & 127) !== 0 || Nr(a, e, l);
    }
    return l;
  }
  function Nr(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = dt.updateQueue, e === null ? (e = li(), dt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function zr(t, e, l, a) {
    e.value = l, e.getSnapshot = a, Or(e) && _r(t);
  }
  function Ar(t, e, l) {
    return l(function() {
      Or(e) && _r(t);
    });
  }
  function Or(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Te(t, l);
    } catch {
      return !0;
    }
  }
  function _r(t) {
    var e = aa(t, 2);
    e !== null && ve(e, t, 2);
  }
  function rf(t) {
    var e = ce();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), ha) {
        jl(!0);
        try {
          l();
        } finally {
          jl(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: vl,
      lastRenderedState: t
    }, e;
  }
  function Mr(t, e, l, a) {
    return t.baseState = l, sf(
      t,
      Dt,
      typeof a == "function" ? a : vl
    );
  }
  function vv(t, e, l, a, n) {
    if (ci(t)) throw Error(o(485));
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
      I.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, Cr(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function Cr(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = I.T, i = {};
      i.types = u !== null ? u.types : null, I.T = i;
      try {
        var f = l(n, a), r = I.S;
        r !== null && r(i, f), Dr(t, e, f);
      } catch (b) {
        df(t, e, b);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), I.T = u;
      }
    } else
      try {
        u = l(n, a), Dr(t, e, u);
      } catch (b) {
        df(t, e, b);
      }
  }
  function Dr(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Rr(t, e, a);
      },
      function(a) {
        return df(t, e, a);
      }
    ) : Rr(t, e, l);
  }
  function Rr(t, e, l) {
    e.status = "fulfilled", e.value = l, Ur(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Cr(t, l)));
  }
  function df(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Ur(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Ur(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Hr(t, e) {
    return e;
  }
  function wr(t, e) {
    if (vt) {
      var l = Rt.formState;
      if (l !== null) {
        t: {
          var a = dt;
          if (vt) {
            if (Ht) {
              e: {
                for (var n = Ht, u = He; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (n = Be(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                Ht = Be(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            _l(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = ce(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Hr,
      lastRenderedState: e
    }, l.queue = a, l = ed.bind(
      null,
      dt,
      a
    ), a.dispatch = l, a = rf(!1), u = Sf.bind(
      null,
      dt,
      !1,
      a.queue
    ), a = ce(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = vv.bind(
      null,
      dt,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Br(t) {
    var e = Lt();
    return Yr(e, Dt, t);
  }
  function Yr(t, e, l) {
    if (e = sf(
      t,
      e,
      Hr
    )[0], t = ni(vl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Vn(e);
      } catch (i) {
        throw i === Qa ? Fu : i;
      }
    else a = e;
    e = Lt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (dt.flags |= 2048, Ja(
      9,
      { destroy: void 0 },
      gv.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function gv(t, e) {
    t.action = e;
  }
  function qr(t) {
    var e = Lt(), l = Dt;
    if (l !== null)
      return Yr(e, l, t);
    Lt(), e = e.memoizedState, l = Lt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function Ja(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = dt.updateQueue, e === null && (e = li(), dt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Gr() {
    return Lt().memoizedState;
  }
  function ui(t, e, l, a) {
    var n = ce();
    dt.flags |= t, n.memoizedState = Ja(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function ii(t, e, l, a) {
    var n = Lt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Dt !== null && a !== null && lf(a, Dt.memoizedState.deps) ? n.memoizedState = Ja(e, u, l, a) : (dt.flags |= t, n.memoizedState = Ja(
      1 | e,
      u,
      l,
      a
    ));
  }
  function Lr(t, e) {
    ui(8390656, 8, t, e);
  }
  function mf(t, e) {
    ii(2048, 8, t, e);
  }
  function yv(t) {
    dt.flags |= 4;
    var e = dt.updateQueue;
    if (e === null)
      e = li(), dt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Xr(t) {
    var e = Lt().memoizedState;
    return yv({ ref: e, nextImpl: t }), function() {
      if ((At & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Qr(t, e) {
    return ii(4, 2, t, e);
  }
  function Vr(t, e) {
    return ii(4, 4, t, e);
  }
  function Zr(t, e) {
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
  function Kr(t, e, l) {
    l = l != null ? l.concat([t]) : null, ii(4, 4, Zr.bind(null, e, t), l);
  }
  function hf() {
  }
  function Jr(t, e) {
    var l = Lt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && lf(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function Fr(t, e) {
    var l = Lt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && lf(e, a[1]))
      return a[0];
    if (a = t(), ha) {
      jl(!0);
      try {
        t();
      } finally {
        jl(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function vf(t, e, l) {
    return l === void 0 || (hl & 1073741824) !== 0 && (bt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = nm(), dt.lanes |= t, Ll |= t, l);
  }
  function kr(t, e, l, a) {
    return Te(l, e) ? l : Hl.current !== null ? (t = vf(t, l, a), Te(t, e) || (Vt = !0), t) : (hl & 106) === 0 || (hl & 1073741824) !== 0 && (bt & 261930) === 0 ? (Vt = !0, t.memoizedState = l) : (t = nm(), dt.lanes |= t, Ll |= t, e);
  }
  function Wr(t, e, l, a, n) {
    var u = ft.p;
    ft.p = u !== 0 && 8 > u ? u : 8;
    var i = I.T, f = {};
    f.types = i !== null ? i.types : null, I.T = f, Sf(t, !1, e, l);
    try {
      var r = n(), b = I.S;
      if (b !== null && b(f, r), r !== null && typeof r == "object" && typeof r.then == "function") {
        var x = dv(
          r,
          a
        );
        Zn(
          t,
          e,
          x,
          Ae(t)
        );
      } else
        Zn(
          t,
          e,
          a,
          Ae(t)
        );
    } catch (O) {
      Zn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: O },
        Ae()
      );
    } finally {
      ft.p = u, i !== null && f.types !== null && (i.types = f.types), I.T = i;
    }
  }
  function Sv() {
  }
  function gf(t, e, l, a) {
    if (t.tag !== 5) throw Error(o(476));
    var n = $r(t).queue;
    Wr(
      t,
      n,
      e,
      nl,
      l === null ? Sv : function() {
        return Ir(t), l(a);
      }
    );
  }
  function $r(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: nl,
      baseState: nl,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: vl,
        lastRenderedState: nl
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
        lastRenderedReducer: vl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Ir(t) {
    var e = $r(t);
    e.next === null && (e = t.alternate.memoizedState), Zn(
      t,
      e.next.queue,
      {},
      Ae()
    );
  }
  function yf() {
    return Pt(mn);
  }
  function Pr() {
    return Lt().memoizedState;
  }
  function td() {
    return Lt().memoizedState;
  }
  function bv(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Ae();
          t = Rl(l);
          var a = Ul(e, t, l);
          a !== null && (ve(a, e, l), qn(a, e, l)), e = { cache: Vc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function pv(t, e, l) {
    var a = Ae();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ci(t) ? ld(e, l) : (l = Hc(t, e, l, a), l !== null && (ve(l, t, a), ad(l, e, a)));
  }
  function ed(t, e, l) {
    var a = Ae();
    Zn(t, e, l, a);
  }
  function Zn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ci(t)) ld(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, f = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = f, Te(f, i))
            return Yu(t, e, n, 0), Rt === null && Bu(), !1;
        } catch {
        }
      if (l = Hc(t, e, n, a), l !== null)
        return ve(l, t, a), ad(l, e, a), !0;
    }
    return !1;
  }
  function Sf(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: fs(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ci(t)) {
      if (e) throw Error(o(479));
    } else
      e = Hc(
        t,
        l,
        a,
        2
      ), e !== null && ve(e, t, 2);
  }
  function ci(t) {
    var e = t.alternate;
    return t === dt || e !== null && e === dt;
  }
  function ld(t, e) {
    Za = ti = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function ad(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, ao(t, l);
    }
  }
  var fi = {
    readContext: Pt,
    use: ai,
    useCallback: qt,
    useContext: qt,
    useEffect: qt,
    useImperativeHandle: qt,
    useLayoutEffect: qt,
    useInsertionEffect: qt,
    useMemo: qt,
    useReducer: qt,
    useRef: qt,
    useState: qt,
    useDebugValue: qt,
    useDeferredValue: qt,
    useTransition: qt,
    useSyncExternalStore: qt,
    useId: qt,
    useHostTransitionStatus: qt,
    useFormState: qt,
    useActionState: qt,
    useOptimistic: qt,
    useMemoCache: qt,
    useCacheRefresh: qt,
    useEffectEvent: qt
  }, nd = {
    readContext: Pt,
    use: ai,
    useCallback: function(t, e) {
      return ce().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Pt,
    useEffect: Lr,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, ui(
        4194308,
        4,
        Zr.bind(null, e, t),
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
      var l = ce();
      e = e === void 0 ? null : e;
      var a = t();
      if (ha) {
        jl(!0);
        try {
          t();
        } finally {
          jl(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = ce();
      if (l !== void 0) {
        var n = l(e);
        if (ha) {
          jl(!0);
          try {
            l(e);
          } finally {
            jl(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = pv.bind(
        null,
        dt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = ce();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = rf(t);
      var e = t.queue, l = ed.bind(null, dt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: hf,
    useDeferredValue: function(t, e) {
      var l = ce();
      return vf(l, t, e);
    },
    useTransition: function() {
      var t = rf(!1);
      return t = Wr.bind(
        null,
        dt,
        t.queue,
        !0,
        !1
      ), ce().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = dt, n = ce();
      if (vt) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = e(), Rt === null)
          throw Error(o(349));
        (bt & 127) !== 0 || Nr(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Lr(Ar.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, Ja(
        9,
        { destroy: void 0 },
        zr.bind(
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
      var t = ce(), e = Rt.identifierPrefix;
      if (vt) {
        var l = ke, a = Fe;
        l = (a & ~(1 << 32 - pe(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = ei++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = mv++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: yf,
    useFormState: wr,
    useActionState: wr,
    useOptimistic: function(t) {
      var e = ce();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Sf.bind(
        null,
        dt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: ff,
    useCacheRefresh: function() {
      return ce().memoizedState = bv.bind(
        null,
        dt
      );
    },
    useEffectEvent: function(t) {
      var e = ce(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((At & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, ud = {
    readContext: Pt,
    use: ai,
    useCallback: Jr,
    useContext: Pt,
    useEffect: mf,
    useImperativeHandle: Kr,
    useInsertionEffect: Qr,
    useLayoutEffect: Vr,
    useMemo: Fr,
    useReducer: ni,
    useRef: Gr,
    useState: function() {
      return ni(vl);
    },
    useDebugValue: hf,
    useDeferredValue: function(t, e) {
      var l = Lt();
      return kr(
        l,
        Dt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ni(vl)[0], e = Lt().memoizedState;
      return [
        typeof t == "boolean" ? t : Vn(t),
        e
      ];
    },
    useSyncExternalStore: jr,
    useId: Pr,
    useHostTransitionStatus: yf,
    useFormState: Br,
    useActionState: Br,
    useOptimistic: function(t, e) {
      var l = Lt();
      return Mr(l, Dt, t, e);
    },
    useMemoCache: ff,
    useCacheRefresh: td,
    useEffectEvent: Xr
  }, Ev = {
    readContext: Pt,
    use: ai,
    useCallback: Jr,
    useContext: Pt,
    useEffect: mf,
    useImperativeHandle: Kr,
    useInsertionEffect: Qr,
    useLayoutEffect: Vr,
    useMemo: Fr,
    useReducer: of,
    useRef: Gr,
    useState: function() {
      return of(vl);
    },
    useDebugValue: hf,
    useDeferredValue: function(t, e) {
      var l = Lt();
      return Dt === null ? vf(l, t, e) : kr(
        l,
        Dt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = of(vl)[0], e = Lt().memoizedState;
      return [
        typeof t == "boolean" ? t : Vn(t),
        e
      ];
    },
    useSyncExternalStore: jr,
    useId: Pr,
    useHostTransitionStatus: yf,
    useFormState: qr,
    useActionState: qr,
    useOptimistic: function(t, e) {
      var l = Lt();
      return Dt !== null ? Mr(l, Dt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: ff,
    useCacheRefresh: td,
    useEffectEvent: Xr
  };
  function bf(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : _({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var pf = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = Ae(), n = Rl(a);
      n.payload = e, l != null && (n.callback = l), e = Ul(t, n, a), e !== null && (ve(e, t, a), qn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = Ae(), n = Rl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Ul(t, n, a), e !== null && (ve(e, t, a), qn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Ae(), a = Rl(l);
      a.tag = 2, e != null && (a.callback = e), e = Ul(t, a, l), e !== null && (ve(e, t, l), qn(e, t, l));
    }
  };
  function id(t, e, l, a, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : e.prototype && e.prototype.isPureReactComponent ? !Cn(l, a) || !Cn(n, u) : !0;
  }
  function cd(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && pf.enqueueReplaceState(e, e.state, null);
  }
  function va(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = _({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function fd(t) {
    wu(t);
  }
  function sd(t) {
    console.error(t);
  }
  function od(t) {
    wu(t);
  }
  function si(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function rd(t, e, l) {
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
  function Ef(t, e, l) {
    return l = Rl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      si(t, e);
    }, l;
  }
  function dd(t) {
    return t = Rl(t), t.tag = 3, t;
  }
  function md(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        rd(e, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      rd(e, l, a), typeof n != "function" && (Xl === null ? Xl = /* @__PURE__ */ new Set([this]) : Xl.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function Tv(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && ca(
        e,
        l,
        n,
        !0
      ), l = te.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ue === null ? Mi() : l.alternate === null && Gt === 0 && (Gt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === ku ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), us(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === ku ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), us(t, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return us(t, a, n), Mi(), !1;
    }
    if (vt)
      return e = te.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Gc && (t = Error(o(422), { cause: a }), Un(De(t, l)))) : (a !== Gc && (e = Error(o(423), {
        cause: a
      }), Un(
        De(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = De(a, l), n = Ef(
        t.stateNode,
        a,
        n
      ), Wc(t, n), Gt !== 4 && (Gt = 2)), !1;
    var u = Error(o(520), { cause: a });
    if (u = De(u, l), Pn === null ? Pn = [u] : Pn.push(u), Gt !== 4 && (Gt = 2), e === null) return !0;
    a = De(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = Ef(l.stateNode, a, t), Wc(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Xl === null || !Xl.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = dd(n), md(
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
  var Tf = Error(o(461)), Vt = !1;
  function Kt(t, e, l, a) {
    e.child = t === null ? yr(e, null, l, a) : ma(
      e,
      t.child,
      l,
      a
    );
  }
  function hd(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var i = {};
      for (var f in a)
        f !== "ref" && (i[f] = a[f]);
    } else i = a;
    return fa(e), a = af(
      t,
      e,
      l,
      i,
      u,
      n
    ), f = nf(), t !== null && !Vt ? (uf(t, e, n), gl(t, e, n)) : (vt && f && Xu(e), e.flags |= 1, Kt(t, e, a, n), e.child);
  }
  function vd(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !wc(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, gd(
        t,
        e,
        u,
        a,
        n
      )) : (t = Gu(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Mf(t, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Cn, l(i, a) && t.ref === e.ref)
        return gl(t, e, n);
    }
    return e.flags |= 1, t = ol(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function gd(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Cn(u, a) && t.ref === e.ref)
        if (Vt = !1, e.pendingProps = a = u, Mf(t, n))
          (t.flags & 131072) !== 0 && (Vt = !0);
        else
          return e.lanes = t.lanes, gl(t, e, n);
    }
    return xf(
      t,
      e,
      l,
      a,
      n
    );
  }
  function yd(t, e, l, a) {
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
        return Sd(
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
        ), u !== null ? pr(e, u) : Ic(), Er(e);
      else
        return a = e.lanes = 536870912, Sd(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (Ju(e, u.cachePool), pr(e, u), Bl(), e.memoizedState = null) : (t !== null && Ju(e, null), Ic(), Bl());
    return Kt(t, e, n, l), e.child;
  }
  function Kn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Sd(t, e, l, a, n) {
    var u = Kc();
    return u = u === null ? null : { parent: Xt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && Ju(e, null), Ic(), Er(e), t !== null && ca(t, e, a, !0), e.childLanes = n, null;
  }
  function oi(t, e) {
    return e = ri(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function bd(t, e, l) {
    return ma(e, t.child, null, l), t = oi(e, e.pendingProps), t.flags |= 2, xe(e), e.memoizedState = null, t;
  }
  function xv(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (vt) {
        if (a.mode === "hidden")
          return t = oi(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Kn(null, t);
        if (tf(e), (t = Ht) ? (t = Zm(
          t,
          He
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Al !== null ? { id: Fe, overflow: ke } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = lr(t), l.return = e, e.child = l, Ft = e, Ht = null)) : t = null, t === null) throw _l(e);
        return e.lanes = 536870912, null;
      }
      return oi(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (tf(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = bd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Vt || ca(t, e, l, !1), n = (l & t.childLanes) !== 0, Vt || n) {
        if (Hl.current === null) {
          if (a = Rt, a !== null && (i = no(a, l), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, aa(t, i), ve(a, t, i), Tf;
          Mi();
        }
        e = bd(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, Ht = Be(i.nextSibling), Ft = e, vt = !0, Ol = null, He = !1, t !== null && ur(e, t), e = oi(e, a), e.flags |= 134221824;
      return e;
    }
    return t = ol(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Fa(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(o(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function xf(t, e, l, a, n) {
    return fa(e), l = af(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = nf(), t !== null && !Vt ? (uf(t, e, n), gl(t, e, n)) : (vt && a && Xu(e), e.flags |= 1, Kt(t, e, l, n), e.child);
  }
  function pd(t, e, l, a, n, u) {
    return fa(e), e.updateQueue = null, l = xr(
      e,
      a,
      l,
      n
    ), Tr(t), a = nf(), t !== null && !Vt ? (uf(t, e, u), gl(t, e, u)) : (vt && a && Xu(e), e.flags |= 1, Kt(t, e, l, u), e.child);
  }
  function Ed(t, e, l, a, n) {
    if (fa(e), e.stateNode === null) {
      var u = Ya, i = l.contextType;
      typeof i == "object" && i !== null && (u = Pt(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = pf, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, Fc(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? Pt(i) : Ya, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (bf(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && pf.enqueueReplaceState(u, u.state, null), Ln(e, a, u, n), Gn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var f = e.memoizedProps, r = va(l, f);
      u.props = r;
      var b = u.context, x = l.contextType;
      i = Ya, typeof x == "object" && x !== null && (i = Pt(x));
      var O = l.getDerivedStateFromProps;
      x = typeof O == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = e.pendingProps !== f, x || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || b !== i) && cd(
        e,
        u,
        a,
        i
      ), Dl = !1;
      var g = e.memoizedState;
      u.state = g, Ln(e, a, u, n), Gn(), b = e.memoizedState, f || g !== b || Dl ? (typeof O == "function" && (bf(
        e,
        l,
        O,
        a
      ), b = e.memoizedState), (r = Dl || id(
        e,
        l,
        r,
        a,
        g,
        b,
        i
      )) ? (x || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = b), u.props = a, u.state = b, u.context = i, a = r) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, kc(t, e), i = e.memoizedProps, x = va(l, i), u.props = x, O = e.pendingProps, g = u.context, b = l.contextType, r = Ya, typeof b == "object" && b !== null && (r = Pt(b)), f = l.getDerivedStateFromProps, (b = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== O || g !== r) && cd(
        e,
        u,
        a,
        r
      ), Dl = !1, g = e.memoizedState, u.state = g, Ln(e, a, u, n), Gn();
      var E = e.memoizedState;
      i !== O || g !== E || Dl || t !== null && t.dependencies !== null && Zu(t.dependencies) ? (typeof f == "function" && (bf(
        e,
        l,
        f,
        a
      ), E = e.memoizedState), (x = Dl || id(
        e,
        l,
        x,
        a,
        g,
        E,
        r
      ) || t !== null && t.dependencies !== null && Zu(t.dependencies)) ? (b || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, E, r), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        E,
        r
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = E), u.props = a, u.state = E, u.context = r, a = x) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, Fa(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = ma(
      e,
      t.child,
      null,
      n
    ), e.child = ma(
      e,
      null,
      l,
      n
    )) : Kt(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = gl(
      t,
      e,
      n
    ), t;
  }
  function Td(t, e, l, a) {
    return ua(), e.flags |= 256, Kt(t, e, l, a), e.child;
  }
  var jf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Nf(t) {
    return { baseLanes: t, cachePool: rr() };
  }
  function zf(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= ze), t;
  }
  function xd(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (ee.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (vt) {
        if (n ? wl(e) : Bl(), (t = Ht) ? (t = Zm(
          t,
          He
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Al !== null ? { id: Fe, overflow: ke } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = lr(t), l.return = e, e.child = l, Ft = e, Ht = null)) : t = null, t === null) throw _l(e);
        return Ns(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Bl(), n = e.mode, u = ri(
        { mode: "hidden", children: u },
        n
      ), a = na(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = Nf(l), a.childLanes = zf(
        t,
        i,
        l
      ), e.memoizedState = jf, Kn(null, a)) : (wl(e), Af(e, u));
    }
    var f = t.memoizedState;
    if (f !== null) {
      var r = f.dehydrated;
      if (r !== null)
        return jv(
          t,
          e,
          u,
          i,
          a,
          r,
          f,
          l
        );
    }
    return n ? (Bl(), n = a.fallback, u = e.mode, f = t.child, r = f.sibling, a = ol(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, r !== null ? n = ol(r, n) : (n = na(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Kn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = Nf(l) : (u = n.cachePool, u !== null ? (f = Xt._currentValue, u = u.parent !== f ? { parent: f, pool: f } : u) : u = rr(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = zf(
      t,
      i,
      l
    ), e.memoizedState = jf, Kn(t.child, a)) : (wl(e), l = t.child, t = l.sibling, l = ol(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Af(t, e) {
    return e = ri(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function ri(t, e) {
    return t = re(22, t, null, e), t.lanes = 0, t;
  }
  function di(t, e, l) {
    return ma(e, t.child, null, l), t = Af(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function jv(t, e, l, a, n, u, i, f) {
    if (l)
      return e.flags & 256 ? (wl(e), e.flags &= -257, di(
        t,
        e,
        f
      )) : e.memoizedState !== null ? (Bl(), e.child = t.child, e.flags |= 128, null) : (Bl(), u = n.fallback, i = e.mode, n = ri(
        { mode: "visible", children: n.children },
        i
      ), u = na(
        u,
        i,
        f,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, ma(e, t.child, null, f), n = e.child, n.memoizedState = Nf(f), n.childLanes = zf(
        t,
        a,
        f
      ), e.memoizedState = jf, Kn(null, n));
    if (wl(e), Ns(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var r = a.dgst;
      return a = r, a !== "" && (n = Error(o(419)), n.stack = "", n.digest = a, Un({ value: n, source: null, stack: null })), di(
        t,
        e,
        f
      );
    }
    if (Vt || ca(t, e, f, !1), a = (f & t.childLanes) !== 0, Vt || a) {
      if (Hl.current !== null)
        return di(
          t,
          e,
          f
        );
      if (a = Rt, a !== null && (n = no(
        a,
        f
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, aa(t, n), ve(a, t, n), Tf;
      return js(u) || Mi(), di(
        t,
        e,
        f
      );
    }
    return js(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, Ht = Be(u.nextSibling), Ft = e, vt = !0, Ol = null, He = !1, t !== null && ur(e, t), e = Af(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function jd(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Vu(t.return, e, l);
  }
  function Nd(t) {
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
  function Of(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function _f(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = ee.current;
    if (e.flags & 128)
      return Xn(e, i), null;
    var f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, Xn(e, i), n === "backwards" && t !== null ? (Of(t), Kt(t, e, a, l), Of(t)) : Kt(t, e, a, l), a = vt ? Rn : 0, !f && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && jd(t, l, e);
        else if (t.tag === 19)
          jd(t, l, e);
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
        l = Nd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, Of(e)), mi(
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
        l = Nd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), mi(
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
  function zd(t, e, l) {
    var a = e.pendingProps;
    return Ml(e, e.type, a.value), Kt(t, e, a.children, l), e.child;
  }
  function gl(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Ll |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (ca(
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
      for (t = e.child, l = ol(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = ol(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Mf(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Zu(t)));
  }
  function Nv(t, e, l) {
    switch (e.tag) {
      case 3:
        Su(e, e.stateNode.containerInfo), Ml(e, Xt, t.memoizedState.cache), ua();
        break;
      case 27:
      case 5:
        lc(e);
        break;
      case 4:
        Su(e, e.stateNode.containerInfo);
        break;
      case 10:
        Ml(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, tf(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return wl(e), e.flags |= 128, null;
          a = ca(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? xd(t, e, l) : (wl(e), t = gl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        wl(e);
        break;
      case 19:
        if (e.flags & 128)
          return _f(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (ca(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return _f(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Xn(e, ee.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, yd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Ml(e, Xt, t.memoizedState.cache);
    }
    return gl(t, e, l);
  }
  function Ad(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Vt = !0;
      else {
        if (!Mf(t, l) && (e.flags & 128) === 0)
          return Vt = !1, Nv(
            t,
            e,
            l
          );
        Vt = (t.flags & 131072) !== 0;
      }
    else
      Vt = !1, vt && (e.flags & 1048576) !== 0 && nr(e, Rn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = ra(e.elementType), e.type = t, typeof t == "function")
            wc(t) ? (a = va(t, a), e.tag = 1, e = Ed(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = xf(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === R) {
                e.tag = 11, e = hd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === lt) {
                e.tag = 14, e = vd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === ct) {
                e.tag = 10, e.type = t, e = zd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = jt(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return xf(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = va(
          a,
          e.pendingProps
        ), Ed(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (Su(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, kc(t, e), Ln(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, Ml(e, Xt, a), a !== u.cache && Qc(
            e,
            [Xt],
            l,
            !0
          ), Gn(), a = i.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = Td(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = De(
                Error(o(424)),
                e
              ), Un(n), e = Td(
                t,
                e,
                a,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Ht = Be(t.firstChild), Ft = e, vt = !0, Ol = null, He = !0, l = yr(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (ua(), a === n) {
              e = gl(
                t,
                e,
                l
              );
              break t;
            }
            Kt(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Fa(t, e), t === null ? (l = Im(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : vt || (e.stateNode = Cm(
          e.type,
          e.pendingProps,
          Tl.current,
          e
        )) : e.memoizedState = Im(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return lc(e), t === null && vt && (a = e.stateNode = Fm(
          e.type,
          e.pendingProps,
          Tl.current
        ), Ft = e, He = !0, n = Ht, Zl(e.type) ? (zs = n, Ht = Be(a.firstChild)) : Ht = n), Kt(
          t,
          e,
          e.pendingProps.children,
          l
        ), Fa(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && vt && ((n = a = Ht) && (a = bg(
          a,
          e.type,
          e.pendingProps,
          He
        ), a !== null ? (e.stateNode = a, Ft = e, Ht = Be(a.firstChild), He = !1, n = !0) : n = !1), n || _l(e)), lc(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, ys(n, u) ? a = null : i !== null && ys(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = af(
          t,
          e,
          hv,
          null,
          null,
          l
        ), mn._currentValue = n), Fa(t, e), Kt(t, e, a, l), e.child;
      case 6:
        return t === null && vt && ((t = l = Ht) && (l = pg(
          l,
          e.pendingProps,
          He
        ), l !== null ? (e.stateNode = l, Ft = e, Ht = null, t = !0) : t = !1), t || _l(e)), null;
      case 13:
        return xd(t, e, l);
      case 4:
        return Su(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = ma(
          e,
          null,
          a,
          l
        ) : Kt(t, e, a, l), e.child;
      case 11:
        return hd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, Fa(t, e), Kt(t, e, a, l), e.child;
      case 8:
        return Kt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return Kt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return zd(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, fa(e), n = Pt(n), a = a(n), e.flags |= 1, Kt(t, e, a, l), e.child;
      case 14:
        return vd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return gd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return _f(t, e, l);
      case 31:
        return xv(t, e, l);
      case 22:
        return yd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return fa(e), a = Pt(Xt), t === null ? (n = Kc(), n === null && (n = Rt, u = Vc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, Fc(e), Ml(e, Xt, n)) : ((t.lanes & l) !== 0 && (kc(t, e), Ln(e, null, null, l), Gn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Ml(e, Xt, a)) : (a = u.cache, Ml(e, Xt, a), a !== n.cache && Qc(
          e,
          [Xt],
          l,
          !0
        ))), Kt(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : vt && Xu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Fa(t, e), Kt(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function yl(t) {
    t.flags |= 4;
  }
  function Cf(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? lh(e, a) : lh(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (fm()) t.flags |= 8192;
        else
          throw da = ku, Jc;
    } else t.flags &= -16777217;
  }
  function Od(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !ah(e))
      if (fm()) t.flags |= 8192;
      else
        throw da = ku, Jc;
  }
  function hi(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? eo() : 536870912, t.lanes |= e, Pa |= e);
  }
  function Jn(t, e) {
    if (!vt)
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
  function wt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function zv(t, e, l) {
    var a = e.pendingProps;
    switch (qc(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return wt(e), null;
      case 1:
        return wt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), ml(Xt), Na(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (La(e) ? yl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Lc())), wt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (yl(e), u !== null ? (wt(e), Od(e, u)) : (wt(e), Cf(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (yl(e), wt(e), Od(e, u)) : (wt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && yl(e), wt(e), Cf(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (bu(e), l = Tl.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && yl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return wt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Ke.current, La(e) ? ir(e) : (t = Fm(n, a, l), e.stateNode = t, yl(e));
        }
        return wt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (bu(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && yl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return wt(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = Ke.current, La(e))
            ir(e);
          else {
            var i = nu(
              Tl.current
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
            u[It] = e, u[oe] = a;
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
            t: switch (ae(u, n, a), n) {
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
            a && yl(e);
          }
        }
        return wt(e), e.subtreeFlags &= -33554433, Cf(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && yl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = Tl.current, La(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = Ft, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[It] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Am(t.nodeValue, l)), t || _l(e, !0);
          } else
            t = nu(t).createTextNode(
              a
            ), t[It] = e, e.stateNode = t;
        }
        return wt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = La(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[It] = e;
            } else
              ua(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            wt(e), t = !1;
          } else
            l = Lc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (xe(e), e) : (xe(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return wt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = La(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(o(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[It] = e;
            } else
              ua(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            wt(e), n = !1;
          } else
            n = Lc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (xe(e), e) : (xe(e), null);
        }
        return xe(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), hi(e, e.updateQueue), wt(e), null);
      case 4:
        return Na(), t === null && ds(e.stateNode.containerInfo), e.flags |= 67108864, wt(e), null;
      case 10:
        return ml(e.type), wt(e), null;
      case 19:
        if (ef(e), a = e.memoizedState, a === null) return wt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Jn(a, !1);
          else {
            if (Gt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Pu(t), u !== null) {
                  for (e.flags |= 128, Jn(a, !1), t = u.updateQueue, e.updateQueue = t, hi(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    er(l, t), l = l.sibling;
                  return Xn(
                    e,
                    ee.current & 1 | 2
                  ), vt && rl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Se() > zi && (e.flags |= 128, n = !0, Jn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Pu(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, hi(e, t), Jn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !vt)
                return wt(e), null;
            } else
              2 * Se() - a.renderingStartTime > zi && l !== 536870912 && (e.flags |= 128, n = !0, Jn(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Se(), t.sibling = null, u = ee.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || vt ? Xn(e, u) : (l = u, Ut(te, e), Ut(ee, l), ue === null && (ue = e)), vt && rl(e, a.treeForkCount), t;
        }
        return wt(e), null;
      case 22:
      case 23:
        return xe(e), Pc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (wt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : wt(e), l = e.updateQueue, l !== null && hi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && $t(oa), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), ml(Xt), wt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, wt(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function Av(t, e) {
    switch (qc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return ml(Xt), Na(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return bu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (xe(e), e.alternate === null)
            throw Error(o(340));
          ua();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (xe(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
          ua();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return ef(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Na(), null;
      case 10:
        return ml(e.type), null;
      case 22:
      case 23:
        return xe(e), Pc(), t !== null && $t(oa), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return ml(Xt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function _d(t, e) {
    switch (qc(e), e.tag) {
      case 3:
        ml(Xt), Na();
        break;
      case 26:
      case 27:
      case 5:
        bu(e);
        break;
      case 4:
        Na();
        break;
      case 31:
        e.memoizedState !== null && xe(e);
        break;
      case 13:
        xe(e);
        break;
      case 19:
        ef(e);
        break;
      case 10:
        ml(e.type);
        break;
      case 22:
      case 23:
        xe(e), Pc(), t !== null && $t(oa);
        break;
      case 24:
        ml(Xt);
    }
  }
  function Fn(t, e) {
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
    } catch (f) {
      Mt(e, e.return, f);
    }
  }
  function Yl(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var i = a.inst, f = i.destroy;
            if (f !== void 0) {
              i.destroy = void 0, n = e;
              var r = l, b = f;
              try {
                b();
              } catch (x) {
                Mt(
                  n,
                  r,
                  x
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (x) {
      Mt(e, e.return, x);
    }
  }
  function Md(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        br(e, l);
      } catch (a) {
        Mt(t, t.return, a);
      }
    }
  }
  function Cd(t, e, l) {
    l.props = va(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Mt(t, e, a);
    }
  }
  function We(t, e) {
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
            var n = t.stateNode, u = fl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = Ym(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new Oe(t);
              d(
                t.child,
                !1,
                yg,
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
    } catch (f) {
      Mt(t, e, f);
    }
  }
  function le(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Mt(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Mt(t, e, n);
        }
      else l.current = null;
  }
  function vi(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        Vm(
          t.stateNode,
          e[l]
        );
  }
  function Dd(t) {
    for (var e = t.return; e !== null && (Rf(e) && Vm(t.stateNode, e.stateNode), !Df(e)); )
      e = e.return;
  }
  function kn(t) {
    for (var e = t.return; e !== null && (Rf(e) && Sg(t.stateNode, e.stateNode), !Df(e)); )
      e = e.return;
  }
  function Df(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Rf(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Uf(t) {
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
      Mt(t, t.return, n);
    }
  }
  function Hf(t, e, l) {
    try {
      var a = t.stateNode;
      Pv(a, t.type, l, e), a[oe] = e;
    } catch (n) {
      Mt(t, t.return, n);
    }
  }
  function Rd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Zl(t.type) || t.tag === 4;
  }
  function wf(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Rd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Zl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Bf(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Je)), vi(t, a), Nt = !0;
    else if (n !== 4 && (n === 27 && (vi(t, a), a = null, Zl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (Bf(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        Bf(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function gi(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), vi(t, a), Nt = !0;
    else if (n !== 4 && (n === 27 && (vi(t, a), a = null, Zl(t.type) && (l = t.stateNode)), t = t.child, t !== null))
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
  function Ud(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      ae(e, a, l), e[It] = t, e[oe] = l;
    } catch (u) {
      Mt(t, t.return, u);
    }
  }
  var yi = !1, je = null;
  function Hd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (yi = !0);
  }
  var $e = null;
  function wd() {
    var t = $e;
    return $e = null, t;
  }
  var de = 0;
  function ka(t, e, l, a, n) {
    return de = 0, Bd(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function Bd(t, e, l, a, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (a !== null) {
          var f = ps(i);
          a.push(f), f.view && (u = !0);
        } else
          u || ps(i).view && (u = !0);
        yi = !0, wm(
          i,
          de === 0 ? e : e + "_" + de,
          l
        ), de++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Bd(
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
  function Ie(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Bm(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || Ie(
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
            throw Error(o(544));
          var l = e.name;
          e = sl(e.default, e.share), e !== "none" && (ka(
            t,
            l,
            e,
            null,
            !1
          ) || Ie(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Yf(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = fl(a, l), u = sl(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? ka(t, n, u, null, !1) ? (Si(t), l.paired || e || an(t, a.onEnter)) : Ie(t.child, !1) : Si(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Yf(t, e), t = t.sibling;
    else Si(t);
  }
  function qf(t) {
    if (je !== null && je.size !== 0) {
      var e = je;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = e.get(a);
                if (n !== void 0) {
                  var u = sl(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && (ka(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, an(t, l.onShare)) : Ie(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            qf(t);
          }
          t = t.sibling;
        }
    }
  }
  function Gf(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = fl(e, t.stateNode), a = je !== null ? je.get(l) : void 0, n = sl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (ka(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, je.delete(l), an(t, e.onShare)) : an(t, e.onExit) : Ie(t.child, !1)), je !== null && qf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Gf(t), t = t.sibling;
    else
      je !== null && qf(t);
  }
  function Yd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = fl(e, t.stateNode);
        e = sl(e.default, e.update), t.flags &= -5, e !== "none" && ka(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Yd(t);
      t = t.sibling;
    }
  }
  function Lf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, Ie(t.child, !1));
          }
          Lf(t);
        }
        t = t.sibling;
      }
  }
  function bi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Ie(t.child, !1), Lf(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        bi(t), t = t.sibling;
    else Lf(t);
  }
  function qd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Ie(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && qd(t), t = t.sibling;
  }
  function Xf(t, e, l, a, n, u, i) {
    for (var f = !1; e !== null; ) {
      if (e.tag === 5) {
        var r = e.stateNode;
        if (u !== null && de < u.length) {
          var b = u[de], x = ps(r);
          (b.view || x.view) && (f = !0);
          var O;
          if (O = (t.flags & 4) === 0)
            if (x.clip) O = !0;
            else {
              O = b.rect;
              var g = x.rect;
              O = O.y !== g.y || O.x !== g.x || O.height !== g.height || O.width !== g.width;
            }
          O && (t.flags |= 4), x.abs ? x = !b.abs : (b = b.rect, x = x.rect, x = b.height !== x.height || b.width !== x.width), x && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && wm(
          r,
          de === 0 ? l : l + "_" + de,
          n
        ), f && (t.flags & 4) !== 0 || ($e === null && ($e = []), $e.push(
          r,
          de === 0 ? a : a + "_" + de,
          e.memoizedProps
        )), de++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i ? t.flags |= e.flags & 32 : Xf(
        t,
        e.child,
        l,
        a,
        n,
        u,
        i
      ) && (f = !0));
      e = e.sibling;
    }
    return f;
  }
  function Gd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = fl(l, a), u = sl(l.default, l.update), i;
        i = t.memoizedState, t.memoizedState = null, a = t;
        var f = t.child;
        de = 0, n = Xf(
          a,
          f,
          n,
          n,
          u,
          i,
          !1
        ), (t.flags & 4) !== 0 && n && an(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Gd(t);
      t = t.sibling;
    }
  }
  var kt = !1, Ot = !1, Pe = !1, Qf = !1, Ld = typeof WeakSet == "function" ? WeakSet : Set, Wt = null, tl = !1, Wn = !1, pi = !1, Vf = !1;
  function Ov(t, e, l) {
    if (t = t.containerInfo, vs = hn, t = Zo(t), _c(t)) {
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
            var f = 0, r = -1, b = -1, x = 0, O = 0, g = t, E = null;
            e: for (; ; ) {
              for (var X; g !== a || u !== 0 && g.nodeType !== 3 || (r = f + u), g !== i || n !== 0 && g.nodeType !== 3 || (b = f + n), g.nodeType === 3 && (f += g.nodeValue.length), (X = g.firstChild) !== null; )
                E = g, g = X;
              for (; ; ) {
                if (g === t) break e;
                if (E === a && ++x === u && (r = f), E === i && ++O === n && (b = f), (X = g.nextSibling) !== null) break;
                g = E, E = g.parentNode;
              }
              g = X;
            }
            a = r === -1 || b === -1 ? null : { start: r, end: b };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (gs = { focusedElem: t, selectionRange: a }, hn = !1, l = (l & 335544064) === l, Wt = e, e = l ? 9270 : 1024; Wt !== null; ) {
      if (t = Wt, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && Gf(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Hd(t), Ei(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Gf(a), Ei(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Hd(t), Ei(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Wt = a) : (l && Yd(t), Ei(l));
      }
    }
    je = null;
  }
  function Ei(t) {
    for (; Wt !== null; ) {
      var e = Wt, l = t, a = e.alternate, n = e.flags;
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
              var i = va(
                e.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                i,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = l;
            } catch (f) {
              Mt(e, e.return, f);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              xs(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  xs(a);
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
          l && a !== null && (l = fl(
            a.memoizedProps,
            a.stateNode
          ), n = e.memoizedProps, n = sl(n.default, n.update), n !== "none" && ka(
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
        a.return = e.return, Wt = a;
        break;
      }
      Wt = e.return;
    }
  }
  function Xd(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        el(t, l), a & 4 && Fn(5, l);
        break;
      case 1:
        if (el(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (i) {
              Mt(l, l.return, i);
            }
          else {
            var n = va(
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
              Mt(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && Md(l), a & 512 && We(l, l.return);
        break;
      case 3:
        if (el(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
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
            br(t, e);
          } catch (i) {
            Mt(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Ud(l);
      case 26:
      case 5:
        el(t, l), e === null && a & 4 && Uf(l), a & 512 && We(l, l.return);
        break;
      case 12:
        el(t, l);
        break;
      case 31:
        el(t, l), a & 4 && Kd(t, l);
        break;
      case 13:
        el(t, l), a & 4 && Jd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Gv.bind(
          null,
          l
        ), Eg(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || kt, !a) {
          var u = e !== null && e.memoizedState !== null || Ot;
          e = kt, n = Ot, kt = a, (Ot = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Xe(
            t,
            l,
            a
          )) : el(t, l), kt = e, Ot = n;
        }
        break;
      case 30:
        el(t, l), a & 512 && We(l, l.return);
        break;
      case 7:
        a & 512 && We(l, l.return);
      default:
        el(t, l);
    }
  }
  function Zf(t, e) {
    for (t = t.child; t !== null; )
      Qd(t, e), t = t.sibling;
  }
  function Qd(t, e) {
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
        } catch (r) {
          Mt(t, t.return, r);
        }
        Kf(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Nt = !0;
        } catch (r) {
          Mt(t, t.return, r);
        }
        break;
      case 18:
        try {
          var f = t.stateNode;
          e ? Hm(f, !0) : Hm(t.stateNode, !1);
        } catch (r) {
          Mt(t, t.return, r);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Zf(t, e);
        break;
      default:
        Zf(t, e);
    }
  }
  function Kf(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Qd(l, a);
              break t;
            case 22:
              l.memoizedState === null && Kf(l, a);
              break t;
            default:
              Kf(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function Vd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Vd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && zu(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Bt = null, me = !1;
  function Ge(t, e, l) {
    for (l = l.child; l !== null; )
      Zd(t, e, l), l = l.sibling;
  }
  function Zd(t, e, l) {
    if (be && typeof be.onCommitFiberUnmount == "function")
      try {
        be.onCommitFiberUnmount(bn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Ot || le(l, e), Ge(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Ot && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Ot || le(l, e), kn(l);
        var a = Bt, n = me;
        Zl(l.type) && (Bt = l.stateNode, me = !1), Ge(
          t,
          e,
          l
        ), km(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Bt = a, me = n;
        break;
      case 5:
        Ot || le(l, e), kn(l);
      case 6:
        if (l.tag === 6 && kn(l), a = Bt, n = me, Bt = null, Ge(
          t,
          e,
          l
        ), Bt = a, me = n, Bt !== null)
          if (me)
            try {
              (Bt.nodeType === 9 ? Bt.body : Bt.nodeName === "HTML" ? Bt.ownerDocument.body : Bt).removeChild(l.stateNode), Nt = !0;
            } catch (u) {
              Mt(
                l,
                e,
                u
              );
            }
          else
            try {
              Bt.removeChild(l.stateNode), Nt = !0;
            } catch (u) {
              Mt(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Bt !== null && (me ? (t = Bt, Um(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), vn(t)) : Um(Bt, l.stateNode));
        break;
      case 4:
        a = Bt, n = me, Bt = l.stateNode.containerInfo, me = !0, Ge(
          t,
          e,
          l
        ), Bt = a, me = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Yl(2, l, e), Ot || Yl(4, l, e), Ge(
          t,
          e,
          l
        );
        break;
      case 1:
        Ot || (le(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Cd(
          l,
          e,
          a
        )), Ge(
          t,
          e,
          l
        );
        break;
      case 21:
        Ge(
          t,
          e,
          l
        );
        break;
      case 22:
        Ot = (a = Ot) || l.memoizedState !== null, Ge(
          t,
          e,
          l
        ), Ot = a;
        break;
      case 30:
        le(l, e), Ge(
          t,
          e,
          l
        );
        break;
      case 7:
        Ot || le(l, e), Ge(
          t,
          e,
          l
        );
        break;
      default:
        Ge(
          t,
          e,
          l
        );
    }
  }
  function Kd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        vn(t);
      } catch (l) {
        Mt(e, e.return, l);
      }
    }
  }
  function Jd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        vn(t);
      } catch (l) {
        Mt(e, e.return, l);
      }
  }
  function _v(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Ld()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Ld()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function Ti(t, e) {
    var l = _v(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Lv.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function fe(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], i = t, f = e, r = f;
        t: for (; r !== null; ) {
          switch (r.tag) {
            case 27:
              if (Zl(r.type)) {
                Bt = r.stateNode, me = !1;
                break t;
              }
              break;
            case 5:
              Bt = r.stateNode, me = !1;
              break t;
            case 3:
            case 4:
              Bt = r.stateNode.containerInfo, me = !0;
              break t;
          }
          r = r.return;
        }
        if (Bt === null) throw Error(o(160));
        Zd(i, f, u), Bt = null, me = !1, i = u.alternate, i !== null && (i.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Fd(e, t, l), e = e.sibling;
  }
  var Le = null;
  function Fd(t, e, l) {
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
        fe(e, t, l), se(t), n & 4 && (Yl(3, t, t.return), Fn(3, t), Yl(5, t, t.return));
        break;
      case 1:
        fe(e, t, l), se(t), n & 512 && (Ot || a === null || le(a, a.return)), n & 64 && kt && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = Le, fe(e, t, l), se(t), n & 512 && (Ot || a === null || le(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (kt)
                  t.stateNode = Cm(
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
                        a = n.getElementsByTagName("title")[0], (!a || a[Tn] || a[It] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), ae(a, e, l), a[It] = t, Jt(a), e = a;
                        break t;
                      case "link":
                        if (u = eh(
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
                        a = n.createElement(e), ae(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = eh(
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
                        a = n.createElement(e), ae(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    a[It] = t, Jt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                kt || Ms(u, t.type, t.stateNode);
            else
              t.stateNode = th(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || Ot || e.parentNode.removeChild(e)) : n.count--, l === null ? kt || Ms(u, t.type, t.stateNode) : th(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && Hf(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        fe(e, t, l), se(t), n & 512 && (Ot || a === null || le(a, a.return)), a !== null && n & 4 && Hf(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = Pe, Pe = !1, fe(e, t, l), Pe = u, se(t), n & 512 && (Ot || a === null || le(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ca(e, ""), Nt = !0;
          } catch (x) {
            Mt(t, t.return, x);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Hf(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Qf = !0);
        break;
      case 6:
        if (fe(e, t, l), se(t), n & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, Nt = !0;
          } catch (x) {
            Mt(t, t.return, x);
          }
        }
        break;
      case 3:
        if (Nt = !1, Bi = null, u = Le, Le = uu(e.containerInfo), fe(e, t, l), Le = u, se(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            vn(e.containerInfo);
          } catch (x) {
            Mt(t, t.return, x);
          }
        Qf && (Qf = !1, kd(t)), Nt = !1;
        break;
      case 4:
        n = Pe, Pe = kt, a = vo(), u = Le, Le = uu(
          t.stateNode.containerInfo
        ), fe(e, t, l), se(t), Le = u, Nt && Wn && (pi = !0), Nt = a, Pe = n;
        break;
      case 12:
        fe(e, t, l), se(t);
        break;
      case 31:
        fe(e, t, l), se(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ti(t, e)));
        break;
      case 13:
        fe(e, t, l), se(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ni = Se()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ti(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var f = kt, r = Ot, b = Pe;
        kt = f || u, Pe = b || u, Ot = r || i, fe(e, t, l), Ot = r, Pe = b, kt = f, se(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || i || kt || Ot || (e = i || Ot, l = kt, a = Ot, kt = u || kt, Ot = e, ql(t, 2), kt = l, Ot = a), !u && Pe || Zf(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Ti(t, l))));
        break;
      case 19:
        fe(e, t, l), se(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ti(t, e)));
        break;
      case 30:
        n & 512 && (Ot || a === null || le(a, a.return)), n = vo(), u = Wn, i = (l & 335544064) === l, f = t.memoizedProps, Wn = i && sl(
          f.default,
          f.update
        ) !== "none", fe(e, t, l), se(t), i && a !== null && Nt && (t.flags |= 4), Wn = u, Nt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Ot || a === null || le(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        fe(e, t, l), se(t);
    }
  }
  function se(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Rd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (Rf(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (Df(n)) break;
          n = n.return;
        }
        var i = a;
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var f = l.stateNode, r = wf(t);
            gi(
              t,
              r,
              f,
              i
            );
            break;
          case 5:
            var b = l.stateNode;
            l.flags & 32 && (Ca(b, ""), l.flags &= -33);
            var x = wf(t);
            gi(
              t,
              x,
              b,
              i
            );
            break;
          case 3:
          case 4:
            var O = l.stateNode.containerInfo, g = wf(t);
            Bf(
              t,
              g,
              O,
              i
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (E) {
        Mt(t, t.return, E);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function kd(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        kd(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, hn = !0, e.reset(), hn = !1), t = t.sibling;
      }
  }
  function Wa(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Wd(e, t), e = e.sibling;
    else Gd(e);
  }
  function Wd(t, e) {
    var l = t.alternate;
    if (l === null) Yf(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Vf = tl = !1, wd(), Wa(e, t), !tl && !pi) {
            if (t = $e, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                Bm(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), Vf = !0;
          }
          $e = null;
          break;
        case 5:
          Wa(e, t);
          break;
        case 4:
          a = tl, tl = !1, Wa(e, t), tl && (pi = !0), tl = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Yf(t, !1) : Wa(e, t));
          break;
        case 30:
          a = tl, n = wd(), tl = !1, Wa(e, t), tl && (t.flags |= 4);
          var u = t.memoizedProps, i = t.stateNode;
          e = fl(u, i), i = fl(l.memoizedProps, i);
          var f = sl(u.default, u.update);
          f === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, de = 0, e = Xf(
            t,
            l,
            e,
            i,
            f,
            u,
            !0
          ), de !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (an(
            t,
            t.memoizedProps.onUpdate
          ), $e = n) : n !== null && (n.push.apply(n, $e), $e = n), tl = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Wa(e, t);
      }
  }
  function el(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Xd(t, e.alternate, e), e = e.sibling;
  }
  function ql(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Yl(4, l, l.return), ql(
            l,
            a
          );
          break;
        case 1:
          le(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Cd(
            l,
            l.return,
            n
          ), ql(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && km(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          le(l, l.return), l.tag !== 5 && l.tag !== 27 || kn(l), ql(
            l,
            a
          );
          break;
        case 6:
          kn(l);
          break;
        case 26:
          le(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Ot || n.parentNode.removeChild(n), ql(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && ql(
            l,
            a
          );
          break;
        case 30:
          le(l, l.return), ql(
            l,
            a
          );
          break;
        case 7:
          le(l, l.return);
        default:
          ql(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Xe(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, i = u.flags, f = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Xe(
            n,
            u,
            l
          ), Fn(4, u);
          break;
        case 1:
          if (Xe(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (x) {
              Mt(a, a.return, x);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var r = a.stateNode;
            try {
              var b = n.shared.hiddenCallbacks;
              if (b !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < b.length; n++)
                  Sr(b[n], r);
            } catch (x) {
              Mt(a, a.return, x);
            }
          }
          f && i & 64 && Md(u), We(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && Ud(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Dd(u), Xe(
            n,
            u,
            l
          ), f && a === null && i & 4 && Uf(u), We(u, u.return);
          break;
        case 6:
          Dd(u);
          break;
        case 26:
          r = u.stateNode, u.memoizedState !== null || r === null || kt || Ms(
            uu(r.ownerDocument),
            u.type,
            r
          ), Xe(
            n,
            u,
            l
          ), f && a === null && i & 4 && Uf(u), We(u, u.return);
          break;
        case 12:
          Xe(
            n,
            u,
            l
          );
          break;
        case 31:
          Xe(
            n,
            u,
            l
          ), f && i & 4 && Kd(n, u);
          break;
        case 13:
          Xe(
            n,
            u,
            l
          ), f && i & 4 && Jd(n, u);
          break;
        case 22:
          u.memoizedState === null && Xe(
            n,
            u,
            l
          ), We(u, u.return);
          break;
        case 30:
          Xe(
            n,
            u,
            l
          ), We(u, u.return);
          break;
        case 7:
          We(u, u.return);
        default:
          Xe(
            n,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Jf(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Hn(l));
  }
  function Ff(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Hn(t));
  }
  function we(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        $d(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && qd(e);
  }
  function $d(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && bi(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        we(
          t,
          e,
          l,
          a
        ), u & 2048 && Fn(9, e);
        break;
      case 1:
        we(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        we(
          t,
          e,
          l,
          a
        ), n && Vf && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Hn(u)));
        break;
      case 12:
        if (u & 2048) {
          we(
            t,
            e,
            l,
            a
          ), u = e.stateNode;
          try {
            var i = e.memoizedProps, f = i.id, r = i.onPostCommit;
            typeof r == "function" && r(
              f,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (b) {
            Mt(e, e.return, b);
          }
        } else
          we(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        we(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        we(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = e.stateNode, f = e.alternate, e.memoizedState !== null ? (n && f !== null && f.memoizedState === null && bi(f), i._visibility & 2 ? we(
          t,
          e,
          l,
          a
        ) : $n(
          t,
          e
        )) : (n && f !== null && f.memoizedState !== null && bi(e), i._visibility & 2 ? we(
          t,
          e,
          l,
          a
        ) : (i._visibility |= 2, $a(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Jf(f, e);
        break;
      case 24:
        we(
          t,
          e,
          l,
          a
        ), u & 2048 && Ff(e.alternate, e);
        break;
      case 30:
        n && (u = e.alternate, u !== null && (Ie(u.child, !0), Ie(e.child, !0))), we(
          t,
          e,
          l,
          a
        );
        break;
      default:
        we(
          t,
          e,
          l,
          a
        );
    }
  }
  function $a(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, i = e, f = l, r = a, b = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          $a(
            u,
            i,
            f,
            r,
            n
          ), Fn(8, i);
          break;
        case 23:
          break;
        case 22:
          var x = i.stateNode;
          i.memoizedState !== null ? x._visibility & 2 ? $a(
            u,
            i,
            f,
            r,
            n
          ) : $n(
            u,
            i
          ) : (x._visibility |= 2, $a(
            u,
            i,
            f,
            r,
            n
          )), n && b & 2048 && Jf(
            i.alternate,
            i
          );
          break;
        case 24:
          $a(
            u,
            i,
            f,
            r,
            n
          ), n && b & 2048 && Ff(i.alternate, i);
          break;
        default:
          $a(
            u,
            i,
            f,
            r,
            n
          );
      }
      e = e.sibling;
    }
  }
  function $n(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            $n(l, a), n & 2048 && Jf(
              a.alternate,
              a
            );
            break;
          case 24:
            $n(l, a), n & 2048 && Ff(a.alternate, a);
            break;
          default:
            $n(l, a);
        }
        e = e.sibling;
      }
  }
  var ga = 8192;
  function ya(t, e, l) {
    if (t.subtreeFlags & ga)
      for (t = t.child; t !== null; )
        Id(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function Id(t, e, l) {
    switch (t.tag) {
      case 26:
        ya(
          t,
          e,
          l
        ), t.flags & ga && (t.memoizedState !== null ? Hg(
          l,
          Le,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && uh(l, t)));
        break;
      case 5:
        ya(
          t,
          e,
          l
        ), t.flags & ga && (t = t.stateNode, (e & 335544128) === e && uh(l, t));
        break;
      case 3:
      case 4:
        var a = Le;
        Le = uu(t.stateNode.containerInfo), ya(
          t,
          e,
          l
        ), Le = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = ga, ga = 16777216, ya(
          t,
          e,
          l
        ), ga = a) : ya(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & ga) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, je === null && (je = /* @__PURE__ */ new Map()), je.set(a, n);
        }
        ya(
          t,
          e,
          l
        );
        break;
      default:
        ya(
          t,
          e,
          l
        );
    }
  }
  function Pd(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function In(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Wt = a, em(
            a,
            t
          );
        }
      Pd(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        tm(t), t = t.sibling;
  }
  function tm(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        In(t), t.flags & 2048 && Yl(9, t, t.return);
        break;
      case 3:
        In(t);
        break;
      case 12:
        In(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, xi(t)) : In(t);
        break;
      default:
        In(t);
    }
  }
  function xi(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Wt = a, em(
            a,
            t
          );
        }
      Pd(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Yl(8, e, e.return), xi(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, xi(e));
          break;
        default:
          xi(e);
      }
      t = t.sibling;
    }
  }
  function em(t, e) {
    for (; Wt !== null; ) {
      var l = Wt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Yl(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Hn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, Wt = a;
      else
        t: for (l = t; Wt !== null; ) {
          a = Wt;
          var n = a.sibling, u = a.return;
          if (Vd(a), a === l) {
            Wt = null;
            break t;
          }
          if (n !== null) {
            n.return = u, Wt = n;
            break t;
          }
          Wt = u;
        }
    }
  }
  var Mv = {
    getCacheForType: function(t) {
      var e = Pt(Xt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return Pt(Xt).controller.signal;
    }
  }, Cv = typeof WeakMap == "function" ? WeakMap : Map, At = 0, Rt = null, yt = null, bt = 0, _t = 0, Ne = null, Gl = !1, Ia = !1, kf = !1, Sl = 0, Gt = 0, Ll = 0, Sa = 0, ji = 0, ze = 0, Pa = 0, Pn = null, he = null, Wf = !1, Ni = 0, lm = 0, zi = 1 / 0, Ai = null, Xl = null, Yt = 0, Qe = null, ba = null, ll = 0, $f = 0, If = null, am = null, tn = null, en = null, ln = null, tu = 0, Oi = null;
  function Ae() {
    return (At & 2) !== 0 && bt !== 0 ? bt & -bt : I.T !== null ? fs() : uo();
  }
  function nm() {
    if (ze === 0)
      if ((bt & 536870912) === 0 || vt) {
        var t = Tu;
        Tu <<= 1, (Tu & 3932160) === 0 && (Tu = 262144), ze = t;
      } else ze = 536870912;
    return t = te.current, t !== null && (t.flags |= 32), ze;
  }
  function an(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Ym(
        fl(t.memoizedProps, l)
      )), en === null && (en = []), en.push(e.bind(null, a));
    }
  }
  function ve(t, e, l) {
    (t === Rt && (_t === 2 || _t === 9) || t.cancelPendingCommit !== null) && (nn(t, 0), Ql(
      t,
      bt,
      ze,
      !1
    )), En(t, l), ((At & 2) === 0 || t !== Rt) && (t === Rt && ((At & 2) === 0 && (Sa |= l), Gt === 4 && Ql(
      t,
      bt,
      ze,
      !1
    )), al(t));
  }
  function um(t, e, l) {
    if ((At & 6) !== 0) throw Error(o(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || pn(t, e), n = a ? Uv(t, e) : ts(t, e, !0), u = a;
    do {
      if (n === 0) {
        Ia && !a && Ql(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !Dv(l)) {
          n = ts(t, e, !1), u = !1;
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
              var f = t;
              n = Pn;
              var r = f.current.memoizedState.isDehydrated;
              if (r && (nn(f, i).flags |= 256), i = ts(
                f,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (kf && !r) {
                  f.errorRecoveryDisabledLanes |= u, Sa |= u, n = 4;
                  break t;
                }
                u = he, he = n, u !== null && (he === null ? he = u : he.push.apply(
                  he,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          nn(t, 0), Ql(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Ql(
                a,
                e,
                ze,
                !Gl
              );
              break t;
            case 2:
              he = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && (n = Ni + 300 - Se(), 10 < n)) {
            if (Ql(
              a,
              e,
              ze,
              !Gl
            ), ju(a, 0, !0) !== 0) break t;
            ll = e, a.timeoutHandle = bs(
              im.bind(
                null,
                a,
                l,
                he,
                Ai,
                Wf,
                e,
                ze,
                Sa,
                Pa,
                Gl,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          im(
            a,
            l,
            he,
            Ai,
            Wf,
            e,
            ze,
            Sa,
            Pa,
            Gl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    al(t);
  }
  function im(t, e, l, a, n, u, i, f, r, b, x, O, g, E) {
    t.timeoutHandle = -1;
    var X = e.subtreeFlags, W = (u & 335544064) === u;
    if (O = null, (W || X & 8192 || (X & 16785408) === 16785408) && (O = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Je
    }, je = null, Id(
      e,
      u,
      O
    ), W && (X = O, W = t.containerInfo, W = (W.nodeType === 9 ? W : W.ownerDocument).__reactViewTransition, W != null && (X.count++, X.waitingForViewTransition = !0, X = fu.bind(X), W.finished.then(X, X))), X = (u & 62914560) === u ? Ni - Se() : (u & 4194048) === u ? lm - Se() : 0, X = wg(
      O,
      X
    ), X !== null)) {
      ll = u, t.cancelPendingCommit = X(
        hm.bind(
          null,
          t,
          e,
          u,
          l,
          a,
          n,
          i,
          f,
          r,
          b,
          x,
          O,
          null,
          g,
          E
        )
      ), Ql(t, u, i, !b);
      return;
    }
    hm(
      t,
      e,
      u,
      l,
      a,
      n,
      i,
      f,
      r,
      b,
      x,
      O
    );
  }
  function Dv(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!Te(u(), n)) return !1;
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
  function Ql(t, e, l, a) {
    e = to(t, e), e &= ~ji, e &= ~Sa, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - pe(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && lo(t, l, e);
  }
  function _i() {
    return (At & 6) === 0 ? (eu(0), !1) : !0;
  }
  function Pf() {
    if (yt !== null) {
      if (_t === 0)
        var t = yt.return;
      else
        t = yt, dl = ia = null, cf(t), Va = null, Yn = 0, t = yt;
      for (; t !== null; )
        _d(t.alternate, t), t = t.return;
      yt = null;
    }
  }
  function nn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, lg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), ll = 0, Pf(), Rt = t, yt = l = ol(t.current, null), bt = e, _t = 0, Ne = null, Gl = !1, Ia = pn(t, e), kf = !1, Pa = ze = ji = Sa = Ll = Gt = 0, he = Pn = null, Wf = !1, Sl = to(t, e), Bu(), l;
  }
  function cm(t, e) {
    dt = null, I.H = fi, e === Qa || e === Fu ? (e = hr(), _t = 3) : e === Jc ? (e = hr(), _t = 4) : _t = e === Tf ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ne = e, yt === null && (Gt = 1, si(
      t,
      De(e, t.current)
    ));
  }
  function fm() {
    var t = te.current;
    return t === null ? !0 : (bt & 4194048) === bt ? ue === null : (bt & 62914560) === bt || (bt & 536870912) !== 0 ? t === ue : !1;
  }
  function sm() {
    var t = I.H;
    return I.H = fi, t === null ? fi : t;
  }
  function om() {
    var t = I.A;
    return I.A = Mv, t;
  }
  function Mi() {
    Gt = 4, Gl || (bt & 4194048) !== bt && te.current !== null || (Ia = !0), (Ll & 134217727) === 0 && (Sa & 134217727) === 0 || Rt === null || Ql(
      Rt,
      bt,
      ze,
      !1
    );
  }
  function ts(t, e, l) {
    var a = At;
    At |= 2;
    var n = sm(), u = om();
    (Rt !== t || bt !== e) && (Ai = null, nn(t, e)), e = !1;
    var i = Gt;
    t: do
      try {
        if (_t !== 0 && yt !== null) {
          var f = yt, r = Ne;
          switch (_t) {
            case 8:
              Pf(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              te.current === null && (e = !0);
              var b = _t;
              if (_t = 0, Ne = null, un(t, f, r, b), l && Ia) {
                i = 0;
                break t;
              }
              break;
            default:
              b = _t, _t = 0, Ne = null, un(t, f, r, b);
          }
        }
        Rv(), i = Gt;
        break;
      } catch (x) {
        cm(t, x);
      }
    while (!0);
    return e && t.shellSuspendCounter++, dl = ia = null, At = a, I.H = n, I.A = u, yt === null && (Rt = null, bt = 0, Bu()), i;
  }
  function Rv() {
    for (; yt !== null; ) rm(yt);
  }
  function Uv(t, e) {
    var l = At;
    At |= 2;
    var a = sm(), n = om();
    Rt !== t || bt !== e ? (Ai = null, zi = Se() + 500, nn(t, e)) : Ia = pn(
      t,
      e
    );
    t: do
      try {
        if (_t !== 0 && yt !== null) {
          e = yt;
          var u = Ne;
          e: switch (_t) {
            case 1:
              _t = 0, Ne = null, un(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (dr(u)) {
                _t = 0, Ne = null, dm(e);
                break;
              }
              e = function() {
                _t !== 2 && _t !== 9 || Rt !== t || (_t = 7), al(t);
              }, u.then(e, e);
              break t;
            case 3:
              _t = 7;
              break t;
            case 4:
              _t = 5;
              break t;
            case 7:
              dr(u) ? (_t = 0, Ne = null, dm(e)) : (_t = 0, Ne = null, un(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (yt.tag) {
                case 26:
                  i = yt.memoizedState;
                case 5:
                case 27:
                  var f = yt;
                  if (i ? ah(i) : f.stateNode.complete) {
                    _t = 0, Ne = null;
                    var r = f.sibling;
                    if (r !== null) yt = r;
                    else {
                      var b = f.return;
                      b !== null ? (yt = b, Ci(b)) : yt = null;
                    }
                    break e;
                  }
              }
              _t = 0, Ne = null, un(t, e, u, 5);
              break;
            case 6:
              _t = 0, Ne = null, un(t, e, u, 6);
              break;
            case 8:
              Pf(), Gt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        Hv();
        break;
      } catch (x) {
        cm(t, x);
      }
    while (!0);
    return dl = ia = null, I.H = a, I.A = n, At = l, yt !== null ? 0 : (Rt = null, bt = 0, Bu(), Gt);
  }
  function Hv() {
    for (; yt !== null && !Ih(); )
      rm(yt);
  }
  function rm(t) {
    var e = Ad(t.alternate, t, Sl);
    t.memoizedProps = t.pendingProps, e === null ? Ci(t) : yt = e;
  }
  function dm(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = pd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          bt
        );
        break;
      case 11:
        e = pd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          bt
        );
        break;
      case 5:
        cf(e);
        var a = e;
        a === Ft && (vt ? (Qu(a), a.tag === 5 && a.stateNode != null && (Ht = a.stateNode)) : (Qu(a), vt = !0));
      default:
        _d(l, e), e = yt = er(e, Sl), e = Ad(l, e, Sl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Ci(t) : yt = e;
  }
  function un(t, e, l, a) {
    dl = ia = null, cf(e), Va = null, Yn = 0;
    var n = e.return;
    try {
      if (Tv(
        t,
        n,
        e,
        l,
        bt
      )) {
        Gt = 1, si(
          t,
          De(l, t.current)
        ), yt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw yt = n, u;
      Gt = 1, si(
        t,
        De(l, t.current)
      ), yt = null;
      return;
    }
    e.flags & 32768 ? (vt || a === 1 ? t = !0 : Ia || (bt & 536870912) !== 0 ? t = !1 : (Gl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = te.current, a !== null && a.tag === 13 && (a.flags |= 16384))), mm(e, t)) : Ci(e);
  }
  function Ci(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        mm(
          e,
          Gl
        );
        return;
      }
      t = e.return;
      var l = zv(
        e.alternate,
        e,
        Sl
      );
      if (l !== null) {
        yt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        yt = e;
        return;
      }
      yt = e = t;
    } while (e !== null);
    Gt === 0 && (Gt = 5);
  }
  function mm(t, e) {
    do {
      var l = Av(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, yt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        yt = t;
        return;
      }
      yt = t = l;
    } while (t !== null);
    Gt = 6, yt = null;
  }
  function hm(t, e, l, a, n, u, i, f, r, b, x, O) {
    t.cancelPendingCommit = null;
    do
      Di();
    while (Yt !== 0);
    if ((At & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === Rt && (yt = Rt = null, bt = 0), ba = e, Qe = t, ll = l, If = n, am = a, wv(
        t,
        e,
        l,
        i,
        f,
        r,
        O
      );
    }
  }
  function wv(t, e, l, a, n, u, i) {
    var f = e.lanes | e.childLanes;
    if ($f = f, f |= Uc, f0(
      t,
      l,
      f,
      a,
      n,
      u
    ), en = null, (l & 335544064) === l ? (ln = ov(t), a = 10262) : (ln = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Xv(pu, function() {
      return ns(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), yi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = I.T, I.T = null, n = ft.p, ft.p = 2, u = At, At |= 4;
      try {
        Ov(t, e, l);
      } finally {
        At = u, ft.p = n, I.T = a;
      }
    }
    Yt = 1, yi ? tn = fg(
      i,
      t.containerInfo,
      ln,
      es,
      ls,
      Yv,
      as,
      ns,
      Bv
    ) : (es(), ls(), as());
  }
  function Bv(t) {
    if (Yt !== 0) {
      var e = Qe.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Yv() {
    Yt === 3 && (Yt = 0, Wd(ba, Qe), Yt = 4);
  }
  function es() {
    if (Yt === 1) {
      Yt = 0;
      var t = Qe, e = ba, l = ll, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = I.T, I.T = null;
        var n = ft.p;
        ft.p = 2;
        var u = At;
        At |= 4;
        try {
          Wn = pi = !1, Fd(e, t, l), l = gs;
          var i = Zo(t.containerInfo), f = l.focusedElem, r = l.selectionRange;
          if (i !== f && f && f.ownerDocument && Vo(
            f.ownerDocument.documentElement,
            f
          )) {
            if (r !== null && _c(f)) {
              var b = r.start, x = r.end;
              if (x === void 0 && (x = b), "selectionStart" in f)
                f.selectionStart = b, f.selectionEnd = Math.min(
                  x,
                  f.value.length
                );
              else {
                var O = f.ownerDocument || document, g = O && O.defaultView || window;
                if (g.getSelection) {
                  var E = g.getSelection(), X = f.textContent.length, W = Math.min(r.start, X), mt = r.end === void 0 ? W : Math.min(r.end, X);
                  !E.extend && W > mt && (i = mt, mt = W, W = i);
                  var S = Qo(
                    f,
                    W
                  ), m = Qo(
                    f,
                    mt
                  );
                  if (S && m && (E.rangeCount !== 1 || E.anchorNode !== S.node || E.anchorOffset !== S.offset || E.focusNode !== m.node || E.focusOffset !== m.offset)) {
                    var p = O.createRange();
                    p.setStart(S.node, S.offset), E.removeAllRanges(), W > mt ? (E.addRange(p), E.extend(m.node, m.offset)) : (p.setEnd(m.node, m.offset), E.addRange(p));
                  }
                }
              }
            }
            for (O = [], E = f; E = E.parentNode; )
              E.nodeType === 1 && O.push({
                element: E,
                left: E.scrollLeft,
                top: E.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < O.length; f++) {
              var A = O[f];
              A.element.scrollLeft = A.left, A.element.scrollTop = A.top;
            }
          }
          hn = !!vs, gs = vs = null;
        } finally {
          At = u, ft.p = n, I.T = a;
        }
      }
      t.current = e, Yt = 2;
    }
  }
  function ls() {
    if (Yt === 2) {
      Yt = 0;
      var t = Qe, e = ba, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = I.T, I.T = null;
        var a = ft.p;
        ft.p = 2;
        var n = At;
        At |= 4;
        try {
          Xd(t, e.alternate, e);
        } finally {
          At = n, ft.p = a, I.T = l;
        }
      }
      Yt = 3;
    }
  }
  function as() {
    if (Yt === 4 || Yt === 3) {
      Yt = 0;
      var t = tn;
      tn = null, Ph();
      var e = Qe, l = ba, a = ll, n = am, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Yt = 5 : (Yt = 0, ba = Qe = null, vm(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Xl = null), rc(a), l = l.stateNode, be && typeof be.onCommitFiberRoot == "function")
        try {
          be.onCommitFiberRoot(
            bn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = I.T, u = ft.p, ft.p = 2, I.T = null;
        try {
          for (var i = e.onRecoverableError, f = 0; f < n.length; f++) {
            var r = n[f];
            i(r.value, {
              componentStack: r.stack
            });
          }
        } finally {
          I.T = l, ft.p = u;
        }
      }
      if (n = en, i = ln, ln = null, n !== null && (en = null, i === null && (i = []), t !== null))
        for (r = 0; r < n.length; r++)
          l = (0, n[r])(
            i
          ), l !== void 0 && t.finished.finally(l);
      (ll & 3) !== 0 && Di(), al(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === Oi ? tu++ : (tu = 0, Oi = e) : (tu = 0, Oi = null), eu(0);
    }
  }
  function vm(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Hn(e)));
  }
  function Di() {
    return tn !== null && (tn.skipTransition(), tn = null), es(), ls(), as(), ns();
  }
  function ns() {
    if (Yt !== 5) return !1;
    var t = Qe, e = $f;
    $f = 0;
    var l = rc(ll), a = I.T, n = ft.p;
    try {
      ft.p = 32 > l ? 32 : l, I.T = null, l = If, If = null;
      var u = Qe, i = ll;
      if (Yt = 0, ba = Qe = null, ll = 0, (At & 6) !== 0) throw Error(o(331));
      var f = At;
      if (At |= 4, tm(u.current), $d(
        u,
        u.current,
        i,
        l
      ), At = f, eu(0, !1), be && typeof be.onPostCommitFiberRoot == "function")
        try {
          be.onPostCommitFiberRoot(bn, u);
        } catch {
        }
      return !0;
    } finally {
      ft.p = n, I.T = a, vm(t, e);
    }
  }
  function gm(t, e, l) {
    e = De(l, e), e = Ef(t.stateNode, e, 2), t = Ul(t, e, 2), t !== null && (En(t, 2), al(t));
  }
  function Mt(t, e, l) {
    if (t.tag === 3)
      gm(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          gm(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Xl === null || !Xl.has(a))) {
            t = De(l, t), l = dd(2), a = Ul(e, l, 2), a !== null && (md(
              l,
              a,
              e,
              t
            ), En(a, 2), al(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function us(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Cv();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (kf = !0, n.add(l), t = qv.bind(null, t, e, l), e.then(t, t));
  }
  function qv(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Rt === t && (bt & l) === l && ((Gt === 4 || Gt === 3 && (bt & 62914560) === bt && 300 > Se() - Ni) && (At & 2) === 0 ? nn(t, 0) : ji |= l, Pa === bt && (Pa = 0)), al(t);
  }
  function ym(t, e) {
    e === 0 && (e = eo()), t = aa(t, e), t !== null && (En(t, e), al(t));
  }
  function Gv(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), ym(t, l);
  }
  function Lv(t, e) {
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
    a !== null && a.delete(e), ym(t, l);
  }
  function Xv(t, e) {
    return cc(t, e);
  }
  var cn = null, fn = null, is = !1, Ri = !1, cs = !1, Vl = 0;
  function al(t) {
    t !== fn && t.next === null && (fn === null ? cn = fn = t : fn = fn.next = t), Ri = !0, is || (is = !0, Vv());
  }
  function eu(t, e) {
    if (!cs && Ri) {
      cs = !0;
      do
        for (var l = !1, a = cn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, f = a.pingedLanes;
              u = (1 << 31 - pe(42 | t) + 1) - 1, u &= n & ~(i & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, Em(a, u));
          } else
            u = bt, u = ju(
              a,
              a === Rt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || pn(a, u) || (l = !0, Em(a, u));
          a = a.next;
        }
      while (l);
      cs = !1;
    }
  }
  function Qv() {
    Sm();
  }
  function Sm() {
    Ri = is = !1;
    var t = 0;
    Vl !== 0 && eg() && (t = Vl);
    for (var e = Se(), l = null, a = cn; a !== null; ) {
      var n = a.next, u = bm(a, e);
      u === 0 ? (a.next = null, l === null ? cn = n : l.next = n, n === null && (fn = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Ri = !0)), a = n;
    }
    Yt !== 0 && Yt !== 5 || eu(t), Vl !== 0 && (Vl = 0);
  }
  function bm(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - pe(u), f = 1 << i, r = n[i];
      r === -1 ? ((f & l) === 0 || (f & a) !== 0) && (n[i] = c0(f, e)) : r <= e && (t.expiredLanes |= f), u &= ~f;
    }
    if (e = Rt, l = bt, l = ju(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (_t === 2 || _t === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && fc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || pn(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && fc(a), rc(l)) {
        case 2:
        case 8:
          l = Is;
          break;
        case 32:
          l = pu;
          break;
        case 268435456:
          l = Ps;
          break;
        default:
          l = pu;
      }
      return a = pm.bind(null, t), l = cc(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && fc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function pm(t, e) {
    if (Yt !== 0 && Yt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Di() && t.callbackNode !== l)
      return null;
    var a = bt;
    return a = ju(
      t,
      t === Rt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (um(t, a, e), bm(t, Se()), t.callbackNode != null && t.callbackNode === l ? pm.bind(null, t) : null);
  }
  function Em(t, e) {
    if (Di()) return null;
    um(t, e, !0);
  }
  function Vv() {
    ag(function() {
      (At & 6) !== 0 ? cc(
        $s,
        Qv
      ) : Sm();
    });
  }
  function fs() {
    if (Vl === 0) {
      var t = sa;
      t === 0 && (t = Eu, Eu <<= 1, (Eu & 261888) === 0 && (Eu = 256)), Vl = t;
    }
    return Vl;
  }
  function Tm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : _u(t);
  }
  function Zv(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = Tm(
        (n[oe] || null).action
      ), i = a.submitter;
      i && (e = (e = i[oe] || null) ? Tm(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
      var f = new Ru(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Vl !== 0) {
                  var r = new FormData(n, i);
                  gf(
                    l,
                    {
                      pending: !0,
                      data: r,
                      method: n.method,
                      action: u
                    },
                    null,
                    r
                  );
                }
              } else
                typeof u == "function" && (f.preventDefault(), r = new FormData(n, i), gf(
                  l,
                  {
                    pending: !0,
                    data: r,
                    method: n.method,
                    action: u
                  },
                  u,
                  r
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var ss = 0; ss < Rc.length; ss++) {
    var os = Rc[ss], Kv = os.toLowerCase(), Jv = os[0].toUpperCase() + os.slice(1);
    qe(
      Kv,
      "on" + Jv
    );
  }
  qe(Fo, "onAnimationEnd"), qe(ko, "onAnimationIteration"), qe(Wo, "onAnimationStart"), qe("dblclick", "onDoubleClick"), qe("focusin", "onFocus"), qe("focusout", "onBlur"), qe(lv, "onTransitionRun"), qe(av, "onTransitionStart"), qe(nv, "onTransitionCancel"), qe($o, "onTransitionEnd"), _a("onMouseEnter", ["mouseout", "mouseover"]), _a("onMouseLeave", ["mouseout", "mouseover"]), _a("onPointerEnter", ["pointerout", "pointerover"]), _a("onPointerLeave", ["pointerout", "pointerover"]), ta(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ta(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ta("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ta(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ta(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ta(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var lu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Fv = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(lu)
  );
  function xm(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var i = a.length - 1; 0 <= i; i--) {
            var f = a[i], r = f.instance, b = f.currentTarget;
            if (f = f.listener, r !== u && n.isPropagationStopped())
              break t;
            u = f, n.currentTarget = b;
            try {
              u(n);
            } catch (x) {
              wu(x);
            }
            n.currentTarget = null, u = r;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (f = a[i], r = f.instance, b = f.currentTarget, f = f.listener, r !== u && n.isPropagationStopped())
              break t;
            u = f, n.currentTarget = b;
            try {
              u(n);
            } catch (x) {
              wu(x);
            }
            n.currentTarget = null, u = r;
          }
      }
    }
  }
  function St(t, e) {
    var l = e[co];
    l === void 0 && (l = e[co] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (jm(e, t, 2, !1), l.add(a));
  }
  function rs(t, e, l) {
    var a = 0;
    e && (a |= 4), jm(
      l,
      t,
      a,
      e
    );
  }
  var Ui = "_reactListening" + Math.random().toString(36).slice(2);
  function ds(t) {
    if (!t[Ui]) {
      t[Ui] = !0, oo.forEach(function(l) {
        l !== "selectionchange" && (Fv.has(l) || rs(l, !1, t), rs(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ui] || (e[Ui] = !0, rs("selectionchange", !1, e));
    }
  }
  function jm(t, e, l, a) {
    switch (mh(e)) {
      case 2:
        var n = Gg;
        break;
      case 8:
        n = Lg;
        break;
      default:
        n = Ds;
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
  function ms(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var f = a.stateNode.containerInfo;
          if (f === n) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var r = i.tag;
              if ((r === 3 || r === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; f !== null; ) {
            if (i = Pl(f), i === null) return;
            if (r = i.tag, r === 5 || r === 6 || r === 26 || r === 27) {
              a = u = i;
              continue t;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    jo(function() {
      var b = u, x = yc(l), O = [];
      t: {
        var g = Io.get(t);
        if (g !== void 0) {
          var E = Ru, X = t;
          switch (t) {
            case "keypress":
              if (Cu(l) === 0) break t;
            case "keydown":
            case "keyup":
              E = D0;
              break;
            case "focusin":
              X = "focus", E = xc;
              break;
            case "focusout":
              X = "blur", E = xc;
              break;
            case "beforeblur":
            case "afterblur":
              E = xc;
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
              E = Ao;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              E = p0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              E = B0;
              break;
            case Fo:
            case ko:
            case Wo:
              E = x0;
              break;
            case $o:
              E = q0;
              break;
            case "scroll":
            case "scrollend":
              E = S0;
              break;
            case "wheel":
              E = L0;
              break;
            case "copy":
            case "cut":
            case "paste":
              E = N0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              E = _o;
              break;
            case "submit":
              E = H0;
              break;
            case "toggle":
            case "beforetoggle":
              E = Q0;
          }
          var W = (e & 4) !== 0, mt = !W && (t === "scroll" || t === "scrollend"), S = W ? g !== null ? g + "Capture" : null : g;
          W = [];
          for (var m = b, p; m !== null; ) {
            var A = m;
            if (p = A.stateNode, A = A.tag, A !== 5 && A !== 26 && A !== 27 || p === null || S === null || (A = jn(m, S), A != null && W.push(
              au(m, A, p)
            )), mt) break;
            m = m.return;
          }
          0 < W.length && (g = new E(
            g,
            X,
            null,
            l,
            x
          ), O.push({ event: g, listeners: W }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (E = t === "mouseover" || t === "pointerover", g = t === "mouseout" || t === "pointerout", E && l !== gc && (X = l.relatedTarget || l.fromElement) && (Pl(X) || X[za]))
            break t;
          (g || E) && (X = x.window === x ? x : (E = x.ownerDocument) ? E.defaultView || E.parentWindow : window, g ? (E = l.relatedTarget || l.toElement, g = b, E = E ? Pl(E) : null, E !== null && (mt = M(E), W = E.tag, E !== mt || W !== 5 && W !== 27 && W !== 6) && (E = null)) : (g = null, E = b), g !== E && (W = Ao, A = "onMouseLeave", S = "onMouseEnter", m = "mouse", (t === "pointerout" || t === "pointerover") && (W = _o, A = "onPointerLeave", S = "onPointerEnter", m = "pointer"), mt = g == null ? X : xn(g), p = E == null ? X : xn(E), X = new W(
            A,
            m + "leave",
            g,
            l,
            x
          ), X.target = mt, X.relatedTarget = p, A = null, Pl(x) === b && (W = new W(
            S,
            m + "enter",
            E,
            l,
            x
          ), W.target = p, W.relatedTarget = mt, A = W), mt = A, W = g && E ? w(
            g,
            E,
            kv
          ) : null, g !== null && Nm(
            O,
            X,
            g,
            W,
            !1
          ), E !== null && mt !== null && Nm(
            O,
            mt,
            E,
            W,
            !0
          )));
        }
        t: {
          if (g = b ? xn(b) : window, E = g.nodeName && g.nodeName.toLowerCase(), E === "select" || E === "input" && g.type === "file")
            var F = Bo;
          else if (Ho(g))
            if (Yo)
              F = P0;
            else {
              F = $0;
              var pt = W0;
            }
          else
            E = g.nodeName, !E || E.toLowerCase() !== "input" || g.type !== "checkbox" && g.type !== "radio" ? b && vc(b.elementType) && (F = Bo) : F = I0;
          if (F && (F = F(t, b))) {
            wo(
              O,
              F,
              l,
              x
            );
            break t;
          }
          pt && pt(t, g, b);
        }
        switch (pt = b ? xn(b) : window, t) {
          case "focusin":
            (Ho(pt) || pt.contentEditable === "true") && (Ha = pt, Mc = b, Dn = null);
            break;
          case "focusout":
            Dn = Mc = Ha = null;
            break;
          case "mousedown":
            Cc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Cc = !1, Ko(O, l, x);
            break;
          case "selectionchange":
            if (ev) break;
          case "keydown":
          case "keyup":
            Ko(O, l, x);
        }
        var et;
        if (Nc)
          t: {
            switch (t) {
              case "compositionstart":
                var it = "onCompositionStart";
                break t;
              case "compositionend":
                it = "onCompositionEnd";
                break t;
              case "compositionupdate":
                it = "onCompositionUpdate";
                break t;
            }
            it = void 0;
          }
        else
          Ua ? Ro(t, l) && (it = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (it = "onCompositionStart");
        it && (Mo && l.locale !== "ko" && (Ua || it !== "onCompositionStart" ? it === "onCompositionEnd" && Ua && (et = No()) : (Nl = x, pc = "value" in Nl ? Nl.value : Nl.textContent, Ua = !0)), pt = Hi(b, it), 0 < pt.length && (it = new Oo(
          it,
          t,
          null,
          l,
          x
        ), O.push({ event: it, listeners: pt }), et ? it.data = et : (et = Uo(l), et !== null && (it.data = et)))), (et = Z0 ? K0(t, l) : J0(t, l)) && (it = Hi(b, "onBeforeInput"), 0 < it.length && (pt = new Oo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          x
        ), O.push({
          event: pt,
          listeners: it
        }), pt.data = et)), Zv(
          O,
          t,
          b,
          l,
          x
        );
      }
      xm(O, e);
    });
  }
  function au(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Hi(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = jn(t, l), n != null && a.unshift(
        au(t, n, u)
      ), n = jn(t, e), n != null && a.push(
        au(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function kv(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Nm(t, e, l, a, n) {
    for (var u = e._reactName, i = []; l !== null && l !== a; ) {
      var f = l, r = f.alternate, b = f.stateNode;
      if (f = f.tag, r !== null && r === a) break;
      f !== 5 && f !== 26 && f !== 27 || b === null || (r = b, n ? (b = jn(l, u), b != null && i.unshift(
        au(l, b, r)
      )) : n || (b = jn(l, u), b != null && i.push(
        au(l, b, r)
      ))), l = l.return;
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var Wv = /\r\n?/g, $v = /\u0000|\uFFFD/g;
  function zm(t) {
    return (typeof t == "string" ? t : "" + t).replace(Wv, `
`).replace($v, "");
  }
  function Am(t, e) {
    return e = zm(e), zm(t) === e;
  }
  function Ct(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Ca(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Ca(t, "" + a);
        else return;
        break;
      case "className":
        Ou(t, "class", a);
        break;
      case "tabIndex":
        Ou(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ou(t, l, a);
        break;
      case "style":
        To(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          Ou(t, "data", a);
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
        a = _u(a), t.setAttribute(l, a);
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
          typeof u == "function" && (l === "formAction" ? (e !== "input" && Ct(t, e, "name", n.name, n, null), Ct(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ct(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ct(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ct(t, e, "encType", n.encType, n, null), Ct(t, e, "method", n.method, n, null), Ct(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = _u(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = Je);
        return;
      case "onScroll":
        a != null && St("scroll", t);
        return;
      case "onScrollEnd":
        a != null && St("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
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
        l = _u(a), t.setAttributeNS(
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
        St("beforetoggle", t), St("toggle", t), Au(t, "popover", a);
        break;
      case "xlinkActuate":
        il(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        il(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        il(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        il(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        il(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        il(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        il(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        il(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        il(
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
          l = g0.get(l) || l, Au(t, l, a);
        else return;
    }
    Nt = !0;
  }
  function hs(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        To(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ca(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ca(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && St("scroll", t);
        return;
      case "onScrollEnd":
        a != null && St("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = Je);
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
        if (!ro.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), e = t[oe] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, a, n);
              break t;
            }
            Nt = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : Au(t, l, a);
          }
        return;
    }
    Nt = !0;
  }
  function ae(t, e, l) {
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
        St("error", t), St("load", t);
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
                  throw Error(o(137, e));
                default:
                  Ct(t, e, u, i, l, null);
              }
          }
        n && Ct(t, e, "srcSet", l.srcSet, l, null), a && Ct(t, e, "src", l.src, l, null);
        return;
      case "input":
        St("invalid", t);
        var f = u = i = n = null, r = null, b = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var x = l[a];
            if (x != null)
              switch (a) {
                case "name":
                  n = x;
                  break;
                case "type":
                  i = x;
                  break;
                case "checked":
                  r = x;
                  break;
                case "defaultChecked":
                  b = x;
                  break;
                case "value":
                  u = x;
                  break;
                case "defaultValue":
                  f = x;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (x != null)
                    throw Error(o(137, e));
                  break;
                default:
                  Ct(t, e, a, x, l, null);
              }
          }
        So(
          t,
          u,
          f,
          r,
          b,
          i,
          n,
          !1
        );
        return;
      case "select":
        St("invalid", t), a = i = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (f = l[n], f != null))
            switch (n) {
              case "value":
                u = f;
                break;
              case "defaultValue":
                i = f;
                break;
              case "multiple":
                a = f;
              default:
                Ct(t, e, n, f, l, null);
            }
        e = u, l = i, t.multiple = !!a, e != null ? Ma(t, !!a, e, !1) : l != null && Ma(t, !!a, l, !0);
        return;
      case "textarea":
        St("invalid", t), u = n = a = null;
        for (i in l)
          if (l.hasOwnProperty(i) && (f = l[i], f != null))
            switch (i) {
              case "value":
                a = f;
                break;
              case "defaultValue":
                n = f;
                break;
              case "children":
                u = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(o(91));
                break;
              default:
                Ct(t, e, i, f, l, null);
            }
        po(t, a, n, u);
        return;
      case "option":
        for (r in l)
          l.hasOwnProperty(r) && (a = l[r], a != null) && (r === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : Ct(t, e, r, a, l, null));
        return;
      case "dialog":
        St("beforetoggle", t), St("toggle", t), St("cancel", t), St("close", t);
        break;
      case "iframe":
      case "object":
        St("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < lu.length; a++)
          St(lu[a], t);
        break;
      case "image":
        St("error", t), St("load", t);
        break;
      case "details":
        St("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        St("error", t), St("load", t);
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
        for (b in l)
          if (l.hasOwnProperty(b) && (a = l[b], a != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                Ct(t, e, b, a, l, null);
            }
        return;
      default:
        if (vc(e)) {
          for (x in l)
            l.hasOwnProperty(x) && (a = l[x], a !== void 0 && hs(
              t,
              e,
              x,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (f in l)
      l.hasOwnProperty(f) && (a = l[f], a != null && Ct(t, e, f, a, l, null));
  }
  var Iv = {};
  function Pv(t, e, l, a) {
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
        var n = null, u = null, i = null, f = null, r = null, b = null, x = null;
        for (E in l) {
          var O = l[E];
          if (l.hasOwnProperty(E) && O != null)
            switch (E) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                r = O;
              default:
                a.hasOwnProperty(E) || Ct(t, e, E, null, a, O);
            }
        }
        for (var g in a) {
          var E = a[g];
          if (O = l[g], a.hasOwnProperty(g) && (E != null || O != null))
            switch (g) {
              case "type":
                E !== O && (Nt = !0), u = E;
                break;
              case "name":
                E !== O && (Nt = !0), n = E;
                break;
              case "checked":
                E !== O && (Nt = !0), b = E;
                break;
              case "defaultChecked":
                E !== O && (Nt = !0), x = E;
                break;
              case "value":
                E !== O && (Nt = !0), i = E;
                break;
              case "defaultValue":
                E !== O && (Nt = !0), f = E;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(o(137, e));
                break;
              default:
                E !== O && Ct(
                  t,
                  e,
                  g,
                  E,
                  a,
                  O
                );
            }
        }
        mc(
          t,
          i,
          f,
          r,
          b,
          x,
          u,
          n
        );
        return;
      case "select":
        E = i = f = g = null;
        for (u in l)
          if (r = l[u], l.hasOwnProperty(u) && r != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                E = r;
              default:
                a.hasOwnProperty(u) || Ct(
                  t,
                  e,
                  u,
                  null,
                  a,
                  r
                );
            }
        for (n in a)
          if (u = a[n], r = l[n], a.hasOwnProperty(n) && (u != null || r != null))
            switch (n) {
              case "value":
                u !== r && (Nt = !0), g = u;
                break;
              case "defaultValue":
                u !== r && (Nt = !0), f = u;
                break;
              case "multiple":
                u !== r && (Nt = !0), i = u;
              default:
                u !== r && Ct(
                  t,
                  e,
                  n,
                  u,
                  a,
                  r
                );
            }
        e = f, l = i, a = E, g != null ? Ma(t, !!l, g, !1) : !!a != !!l && (e != null ? Ma(t, !!l, e, !0) : Ma(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        E = g = null;
        for (f in l)
          if (n = l[f], l.hasOwnProperty(f) && n != null && !a.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ct(t, e, f, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                n !== u && (Nt = !0), g = n;
                break;
              case "defaultValue":
                n !== u && (Nt = !0), E = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== u && Ct(t, e, i, n, a, u);
            }
        bo(t, g, E);
        return;
      case "option":
        for (var X in l)
          g = l[X], l.hasOwnProperty(X) && g != null && !a.hasOwnProperty(X) && (X === "selected" ? t.selected = !1 : Ct(
            t,
            e,
            X,
            null,
            a,
            g
          ));
        for (r in a)
          g = a[r], E = l[r], a.hasOwnProperty(r) && g !== E && (g != null || E != null) && (r === "selected" ? (g !== E && (Nt = !0), t.selected = g && typeof g != "function" && typeof g != "symbol") : Ct(
            t,
            e,
            r,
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
        for (var W in l)
          g = l[W], l.hasOwnProperty(W) && g != null && !a.hasOwnProperty(W) && Ct(t, e, W, null, a, g);
        for (b in a)
          if (g = a[b], E = l[b], a.hasOwnProperty(b) && g !== E && (g != null || E != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(o(137, e));
                break;
              default:
                Ct(
                  t,
                  e,
                  b,
                  g,
                  a,
                  E
                );
            }
        return;
      default:
        if (vc(e)) {
          for (var mt in l)
            g = l[mt], l.hasOwnProperty(mt) && g !== void 0 && !a.hasOwnProperty(mt) && hs(
              t,
              e,
              mt,
              void 0,
              a,
              g
            );
          for (x in a)
            g = a[x], E = l[x], !a.hasOwnProperty(x) || g === E || g === void 0 && E === void 0 || hs(
              t,
              e,
              x,
              g,
              a,
              E
            );
          return;
        }
    }
    for (var S in l)
      g = l[S], l.hasOwnProperty(S) && g != null && !a.hasOwnProperty(S) && Ct(t, e, S, null, a, g);
    for (O in a)
      g = a[O], E = l[O], !a.hasOwnProperty(O) || g === E || g == null && E == null || Ct(t, e, O, g, a, E);
  }
  function Om(t) {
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
  function tg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, f = n.duration;
        if (u && f && Om(i)) {
          for (i = 0, f = n.responseEnd, a += 1; a < l.length; a++) {
            var r = l[a], b = r.startTime;
            if (b > f) break;
            var x = r.transferSize, O = r.initiatorType;
            x && Om(O) && (r = r.responseEnd, i += x * (r < f ? 1 : (f - b) / (r - b)));
          }
          if (--a, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var vs = null, gs = null;
  function nu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function _m(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Mm(t, e) {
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
  function Cm(t, e, l, a) {
    return l = nu(
      l
    ).createElement(t), l[It] = a, l[oe] = e, ae(l, t, e), Jt(l), l;
  }
  function ys(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Ss = null;
  function eg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Ss ? !1 : (Ss = t, !0) : (Ss = null, !1);
  }
  var bs = typeof setTimeout == "function" ? setTimeout : void 0, lg = typeof clearTimeout == "function" ? clearTimeout : void 0, Dm = typeof Promise == "function" ? Promise : void 0, Rm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : bs, ag = typeof queueMicrotask == "function" ? queueMicrotask : typeof Dm < "u" ? function(t) {
    return Dm.resolve(null).then(t).catch(ng);
  } : bs;
  function ng(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Zl(t) {
    return t === "head";
  }
  function Um(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), vn(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          As(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, As(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, f = u.nodeName;
            u[Tn] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && As(t.ownerDocument.body);
      l = n;
    } while (l);
    vn(e);
  }
  function Hm(t, e) {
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
  function wm(t, e, l) {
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
  function Bm(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function ug(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function ps(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return ug(e, l, t);
  }
  function ig(t) {
    return t.documentElement.clientHeight;
  }
  function cg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function fg(t, e, l, a, n, u, i, f, r) {
    var b = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var x = b.startViewTransition({
        update: function() {
          var g = b.defaultView, E = g.navigation && g.navigation.transition, X = b.fonts.status;
          a();
          var W = [];
          if (X === "loaded" && (ig(b), b.fonts.status === "loading" && W.push(b.fonts.ready)), X = W.length, t !== null)
            for (var mt = t.suspenseyImages, S = 0, m = 0; m < mt.length; m++) {
              var p = mt[m];
              if (!p.complete) {
                var A = p.getBoundingClientRect();
                if (0 < A.bottom && 0 < A.right && A.top < g.innerHeight && A.left < g.innerWidth) {
                  if (S += nh(p), S > Yi) {
                    W.length = X;
                    break;
                  }
                  p = new Promise(
                    cg.bind(p)
                  ), W.push(p);
                }
              }
            }
          if (0 < W.length)
            return g = Promise.race([
              Promise.all(W),
              new Promise(function(F) {
                return setTimeout(F, 500);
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
      b.__reactViewTransition = x;
      var O = [];
      return x.ready.then(
        function() {
          for (var g = b.documentElement.getAnimations({
            subtree: !0
          }), E = 0; E < g.length; E++) {
            var X = g[E], W = X.effect, mt = W.pseudoElement;
            if (mt != null && mt.startsWith("::view-transition")) {
              O.push(X), X = W.getKeyframes();
              for (var S = mt = void 0, m = !0, p = 0; p < X.length; p++) {
                var A = X[p], F = A.width;
                if (mt === void 0) mt = F;
                else if (mt !== F) {
                  m = !1;
                  break;
                }
                if (F = A.height, S === void 0) S = F;
                else if (S !== F) {
                  m = !1;
                  break;
                }
                delete A.width, delete A.height, A.transform === "none" && delete A.transform;
              }
              m && mt !== void 0 && S !== void 0 && (W.setKeyframes(X), m = getComputedStyle(
                W.target,
                W.pseudoElement
              ), m.width !== mt || m.height !== S) && (m = X[0], m.width = mt, m.height = S, m = X[X.length - 1], m.width = mt, m.height = S, W.setKeyframes(X));
            }
          }
          i();
        },
        function(g) {
          b.__reactViewTransition === x && (b.__reactViewTransition = null);
          try {
            typeof g == "object" && g !== null && g.name === "InvalidStateError" && (g.message === "View transition was skipped because document visibility state is hidden." || g.message === "Skipping view transition because document visibility state has become hidden." || g.message === "Skipping view transition because viewport size changed." || g.message === "Transition was aborted because of invalid state") && (g = null), g !== null && r(g);
          } finally {
            a(), n(), i();
          }
        }
      ), x.finished.finally(function() {
        for (var g = 0; g < O.length; g++)
          O[g].cancel();
        b.__reactViewTransition === x && (b.__reactViewTransition = null), f();
      }), x;
    } catch {
      return a(), n(), i(), null;
    }
  }
  function pa(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  pa.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : _({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, pa.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, pa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Ym(t) {
    return {
      name: t,
      group: new pa("group", t),
      imagePair: new pa("image-pair", t),
      old: new pa("old", t),
      new: new pa("new", t)
    };
  }
  function Oe(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Oe.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Gm(u, t, e, l) === -1) {
        var i = this, f = e;
        l != null && typeof l != "boolean" && l.once === !0 && (f = function(r) {
          i.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, r) : e.handleEvent(r);
        }), a !== null && (n = i.removeEventListener.bind(
          i,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = sn(l), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: f,
          cleanup: n
        }), d(
          this._fragmentFiber.child,
          !1,
          sg,
          t,
          f,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function sg(t, e, l, a) {
    return P(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Oe.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = Gm(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var u = n.cleanup;
      n = sn(n.optionsOrUseCapture), d(
        this._fragmentFiber.child,
        !1,
        og,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function og(t, e, l, a) {
    return P(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function sn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function qm(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Gm(t, e, l, a) {
    if (t.length === 0) return -1;
    a = qm(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === l && qm(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Oe.prototype.dispatchEvent = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = P(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            sn(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            sn(u.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Oe.prototype.focus = function(t) {
    d(
      this._fragmentFiber.child,
      !0,
      Lm,
      t,
      void 0,
      void 0
    );
  };
  function Lm(t, e) {
    return t.tag === 6 ? !1 : (t = P(t), Tg(t, e));
  }
  Oe.prototype.focusLast = function(t) {
    var e = [];
    d(
      this._fragmentFiber.child,
      !0,
      Es,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !Lm(e[l], t); l--) ;
  };
  function Es(t, e) {
    return e.push(t), !1;
  }
  Oe.prototype.blur = function() {
    var t = j(
      this._fragmentFiber
    );
    t !== null && (t = P(t), t = nu(t).activeElement, t !== null && d(
      this._fragmentFiber.child,
      !1,
      rg,
      t,
      void 0,
      void 0
    ));
  };
  function rg(t, e) {
    return t.tag === 6 ? !1 : (t = P(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Oe.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), d(
      this._fragmentFiber.child,
      !1,
      dg,
      t,
      void 0,
      void 0
    );
  };
  function dg(t, e) {
    return t.tag === 6 || (t = P(t), e.observe(t)), !1;
  }
  Oe.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), d(
        this._fragmentFiber.child,
        !1,
        mg,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < Ve.length; l++) {
        var a = Ve[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Ve[e++] = a;
      }
      Ve.length = e;
    }
  };
  function mg(t, e) {
    return t.tag === 6 || (t = P(t), e.unobserve(t)), !1;
  }
  var Ve = [], Ts = !1;
  function hg(t, e, l) {
    Ve.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Ts || (Ts = !0, xg(function() {
      Ts = !1;
      var a = Ve;
      Ve = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Oe.prototype.getClientRects = function() {
    var t = [];
    return d(
      this._fragmentFiber.child,
      !1,
      vg,
      t,
      void 0,
      void 0
    ), t;
  };
  function vg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = P(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Oe.prototype.getRootNode = function(t) {
    var e = j(
      this._fragmentFiber
    );
    return e === null ? this : P(e).getRootNode(t);
  }, Oe.prototype.compareDocumentPosition = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    d(
      this._fragmentFiber.child,
      !1,
      Es,
      l,
      void 0,
      void 0
    );
    var a = P(e);
    if (l.length === 0) {
      if (l = a, V(this._fragmentFiber)) {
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = J(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = P(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = P(l[0]), n = P(l[l.length - 1]);
    var u = V(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = e.compareDocumentPosition(t), f = n.compareDocumentPosition(t), r = i & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && u && i & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && n === t || r || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || gg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function gg(t, e, l, a, n) {
    var u = Pl(n);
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = w(
      l,
      u,
      Q
    ), e === null ? e = !1 : (d(
      e,
      !0,
      $,
      u,
      l
    ), u = T, T = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = w(
      a,
      u,
      Q
    ), e === null ? e = !1 : (d(
      e,
      !0,
      U,
      u,
      a
    ), u = T, tt = T = null, e = u !== null)), e) : !1;
  }
  function Xm(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Oe.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    d(
      this._fragmentFiber.child,
      !1,
      Es,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = J(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || j(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = P(a), Xm(t, l);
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
      n.tag === 6 ? (n = P(n), Xm(n, l)) : P(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function yg(t, e) {
    return t = P(t), Qm(t, e), !1;
  }
  function Qm(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Vm(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          sn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      for (var i = 0, f = 0; f < Ve.length; f++) {
        var r = Ve[f];
        (r.fragmentInstance !== e || r.observer !== u || r.instance !== t) && (Ve[i++] = r);
      }
      Ve.length = i, u.observe(t);
    }), Qm(t, e));
  }
  function Sg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          sn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      typeof u.rootMargin == "string" ? hg(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function xs(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          xs(l), zu(l);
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
  function bg(t, e, l, a) {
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
      if (t = Be(t.nextSibling), t === null) break;
    }
    return null;
  }
  function pg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Be(t.nextSibling), t === null)) return null;
    return t;
  }
  function Zm(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Be(t.nextSibling), t === null)) return null;
    return t;
  }
  function js(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Ns(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Eg(t, e) {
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
  function Be(t) {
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
  var zs = null;
  function Km(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return Be(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Jm(t) {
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
  function Tg(t, e) {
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
  function xg(t) {
    Rm(function() {
      Rm(function(e) {
        return t(e);
      });
    });
  }
  function Fm(t, e, l) {
    switch (e = nu(l), t) {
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
  function km(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Ct(t, e, a, null, Iv, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Je && (t.onclick = null), zu(t);
  }
  function As(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    zu(t);
  }
  var Ye = /* @__PURE__ */ new Map(), Wm = /* @__PURE__ */ new Set();
  function uu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var bl = ft.d;
  ft.d = {
    f: jg,
    r: Ng,
    D: zg,
    C: Ag,
    L: Og,
    m: _g,
    X: Cg,
    S: Mg,
    M: Dg
  };
  function jg() {
    var t = bl.f(), e = _i();
    return t || e;
  }
  function Ng(t) {
    var e = Aa(t);
    e !== null && e.tag === 5 && e.type === "form" ? Ir(e) : bl.r(t);
  }
  var on = typeof document > "u" ? null : document;
  function $m(t, e, l) {
    var a = on;
    if (a && typeof e == "string" && e) {
      var n = Me(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Wm.has(n) || (Wm.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), ae(e, "link", t), Jt(e), a.head.appendChild(e)));
    }
  }
  function zg(t) {
    bl.D(t), $m("dns-prefetch", t, null);
  }
  function Ag(t, e) {
    bl.C(t, e), $m("preconnect", t, e);
  }
  function Og(t, e, l) {
    bl.L(t, e, l);
    var a = on;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Me(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Me(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Me(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Me(t) + '"]';
      var u = n;
      switch (e) {
        case "style":
          u = rn(t);
          break;
        case "script":
          u = dn(t);
      }
      if (!(Ye.has(u) || (t = _(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ye.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(iu(u)) || e === "script" && a.querySelector(cu(u))))) {
        var i = a.createElement("link");
        ae(i, "link", t), e === "style" && (i[Nu] = !0, i.onload = i.onerror = function() {
          so(i);
        }), Jt(i), a.head.appendChild(i);
      }
    }
  }
  function _g(t, e) {
    bl.m(t, e);
    var l = on;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Me(a) + '"][href="' + Me(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = dn(t);
      }
      if (!Ye.has(u) && (t = _({ rel: "modulepreload", href: t }, e), Ye.set(u, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(cu(u)))
              return;
        }
        a = l.createElement("link"), ae(a, "link", t), Jt(a), l.head.appendChild(a);
      }
    }
  }
  function Mg(t, e, l) {
    bl.S(t, e, l);
    var a = on;
    if (a && t) {
      var n = Oa(a).hoistableStyles, u = rn(t);
      e = e || "default";
      var i = n.get(u);
      if (!i) {
        var f = { loading: 0, preload: null };
        if (i = a.querySelector(
          iu(u)
        ))
          f.loading = 5;
        else {
          t = _(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ye.get(u)) && Os(t, l);
          var r = i = a.createElement("link");
          Jt(r), ae(r, "link", t), r._p = new Promise(function(b, x) {
            r.onload = b, r.onerror = x;
          }), r.addEventListener("load", function() {
            f.loading |= 1;
          }), r.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, wi(i, e, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: f
        }, n.set(u, i);
      }
    }
  }
  function Cg(t, e) {
    bl.X(t, e);
    var l = on;
    if (l && t) {
      var a = Oa(l).hoistableScripts, n = dn(t), u = a.get(n);
      u || (u = l.querySelector(cu(n)), u || (t = _({ src: t, async: !0 }, e), (e = Ye.get(n)) && _s(t, e), u = l.createElement("script"), Jt(u), ae(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Dg(t, e) {
    bl.M(t, e);
    var l = on;
    if (l && t) {
      var a = Oa(l).hoistableScripts, n = dn(t), u = a.get(n);
      u || (u = l.querySelector(cu(n)), u || (t = _({ src: t, async: !0, type: "module" }, e), (e = Ye.get(n)) && _s(t, e), u = l.createElement("script"), Jt(u), ae(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Im(t, e, l, a) {
    var n = (n = Tl.current) ? uu(n) : null;
    if (!n) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = rn(l.href), e = Oa(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = rn(l.href);
          var u = Oa(
            n
          ).hoistableStyles, i = u.get(t);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, i), (u = n.querySelector(
            iu(t)
          )) ? u._p || (i.instance = u, i.state.loading = 5) : (u = Ye.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ye.set(t, u)), Rg(
            n,
            t,
            u,
            i.state
          ))), e && a === null)
            throw Error(o(528, ""));
          return i;
        }
        if (e && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = dn(l), e = Oa(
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
  function rn(t) {
    return 'href="' + Me(t) + '"';
  }
  function iu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Pm(t) {
    return _({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Rg(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Nu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Nu] = !0, e.onload = e.onerror = so.bind(null, e), ae(e, "link", l), Jt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function dn(t) {
    return '[src="' + Me(t) + '"]';
  }
  function cu(t) {
    return "script[async]" + t;
  }
  function th(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Me(l.href) + '"]'
          );
          if (a)
            return e.instance = a, Jt(a), a;
          var n = _({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Jt(a), ae(a, "style", n), wi(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = rn(l.href);
          var u = t.querySelector(
            iu(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Jt(u), u;
          a = Pm(l), (n = Ye.get(n)) && Os(a, n), u = (t.ownerDocument || t).createElement("link"), Jt(u);
          var i = u;
          return i._p = new Promise(function(f, r) {
            i.onload = f, i.onerror = r;
          }), ae(u, "link", a), e.state.loading |= 4, wi(u, l.precedence, t), e.instance = u;
        case "script":
          return u = dn(l.src), (n = t.querySelector(
            cu(u)
          )) ? (e.instance = n, Jt(n), n) : (a = l, (n = Ye.get(u)) && (a = _({}, l), _s(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Jt(n), ae(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, wi(a, l.precedence, t));
    return e.instance;
  }
  function wi(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var f = a[i];
      if (f.dataset.precedence === e) u = f;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function Os(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function _s(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Bi = null;
  function eh(t, e, l) {
    if (Bi === null) {
      var a = /* @__PURE__ */ new Map(), n = Bi = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Bi, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[Tn] || u[It] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(e) || "";
        i = t + i;
        var f = a.get(i);
        f ? f.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function Ms(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Ug(t, e, l) {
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
  function lh(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function ah(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function nh(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function uh(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += nh(e), t.suspenseyImages.push(e)), t = Bg.bind(t), e.decode().then(t, t));
  }
  function Hg(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = rn(a.href), u = e.querySelector(
          iu(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = fu.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Jt(u);
          return;
        }
        u = e.ownerDocument || e, a = Pm(a), (n = Ye.get(n)) && Os(a, n), u = u.createElement("link"), Jt(u);
        var i = u;
        i._p = new Promise(function(f, r) {
          i.onload = f, i.onerror = r;
        }), ae(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = fu.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Yi = 0;
  function wg(t, e) {
    return t.stylesheets && t.count === 0 && Gi(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Gi(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Yi === 0 && (Yi = 62500 * tg());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Gi(t, t.stylesheets), t.unsuspend)) {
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
  function ih(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Gi(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function fu() {
    this.count--, ih(this);
  }
  function Bg() {
    this.imgCount--, ih(this);
  }
  var qi = null;
  function Gi(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, qi = /* @__PURE__ */ new Map(), e.forEach(Yg, t), qi = null, fu.call(t));
  }
  function Yg(t, e) {
    if (!(e.state.loading & 4)) {
      var l = qi.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), qi.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), a = i);
        }
        a && l.set(null, a);
      }
      n = e.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = fu.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var mn = {
    $$typeof: ct,
    Provider: null,
    Consumer: null,
    _currentValue: nl,
    _currentValue2: nl,
    _threadCount: 0
  };
  function qg(t, e, l, a, n, u, i, f, r) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = sc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = sc(0), this.hiddenUpdates = sc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = r, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function ch(t, e, l, a, n, u, i, f, r, b, x, O) {
    return t = new qg(
      t,
      e,
      l,
      i,
      r,
      b,
      x,
      O,
      f
    ), e = 1, u === !0 && (e |= 24), u = re(3, null, null, e), t.current = u, u.stateNode = t, e = Vc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, Fc(u), t;
  }
  function fh(t) {
    return t ? (t = Ya, t) : Ya;
  }
  function sh(t, e, l, a, n, u) {
    n = fh(n), a.context === null ? a.context = n : a.pendingContext = n, a = Rl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Ul(t, a, e), l !== null && (ve(l, t, e), qn(l, t, e));
  }
  function oh(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Cs(t, e) {
    oh(t, e), (t = t.alternate) && oh(t, e);
  }
  function rh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = aa(t, 67108864);
      e !== null && ve(e, t, 67108864), Cs(t, 67108864);
    }
  }
  function dh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ae();
      e = oc(e);
      var l = aa(t, e);
      l !== null && ve(l, t, e), Cs(t, e);
    }
  }
  var hn = !0;
  function Gg(t, e, l, a) {
    var n = I.T;
    I.T = null;
    var u = ft.p;
    try {
      ft.p = 2, Ds(t, e, l, a);
    } finally {
      ft.p = u, I.T = n;
    }
  }
  function Lg(t, e, l, a) {
    var n = I.T;
    I.T = null;
    var u = ft.p;
    try {
      ft.p = 8, Ds(t, e, l, a);
    } finally {
      ft.p = u, I.T = n;
    }
  }
  function Ds(t, e, l, a) {
    if (hn) {
      var n = Rs(a);
      if (n === null)
        ms(
          t,
          e,
          a,
          Li,
          l
        ), hh(t, a);
      else if (Qg(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (hh(t, a), e & 4 && -1 < Xg.indexOf(t)) {
        for (; n !== null; ) {
          var u = Aa(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = Il(u.pendingLanes);
                  if (i !== 0) {
                    var f = u;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                      var r = 1 << 31 - pe(i);
                      f.entanglements[1] |= r, i &= ~r;
                    }
                    al(u), (At & 6) === 0 && (zi = Se() + 500, eu(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = aa(u, 2), f !== null && ve(f, u, 2), _i(), Cs(u, 2);
            }
          if (u = Rs(a), u === null && ms(
            t,
            e,
            a,
            Li,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        ms(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Rs(t) {
    return t = yc(t), Us(t);
  }
  var Li = null;
  function Us(t) {
    if (Li = null, t = Pl(t), t !== null) {
      var e = M(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = H(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = Z(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Li = t, null;
  }
  function mh(t) {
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
        switch (t0()) {
          case $s:
            return 2;
          case Is:
            return 8;
          case pu:
          case e0:
            return 32;
          case Ps:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Hs = !1, Kl = null, Jl = null, Fl = null, su = /* @__PURE__ */ new Map(), ou = /* @__PURE__ */ new Map(), kl = [], Xg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function hh(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Kl = null;
        break;
      case "dragenter":
      case "dragleave":
        Jl = null;
        break;
      case "mouseover":
      case "mouseout":
        Fl = null;
        break;
      case "pointerover":
      case "pointerout":
        su.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ou.delete(e.pointerId);
    }
  }
  function ru(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = Aa(e), e !== null && rh(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function Qg(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return Kl = ru(
          Kl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Jl = ru(
          Jl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Fl = ru(
          Fl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return su.set(
          u,
          ru(
            su.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, ou.set(
          u,
          ru(
            ou.get(u) || null,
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
  function vh(t) {
    var e = Pl(t.target);
    if (e !== null) {
      var l = M(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = H(l), e !== null) {
            t.blockedOn = e, io(t.priority, function() {
              dh(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = Z(l), e !== null) {
            t.blockedOn = e, io(t.priority, function() {
              dh(l);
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
      var l = Rs(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        gc = a, l.target.dispatchEvent(a), gc = null;
      } else
        return e = Aa(l), e !== null && rh(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function gh(t, e, l) {
    Xi(t) && l.delete(e);
  }
  function Vg() {
    Hs = !1, Kl !== null && Xi(Kl) && (Kl = null), Jl !== null && Xi(Jl) && (Jl = null), Fl !== null && Xi(Fl) && (Fl = null), su.forEach(gh), ou.forEach(gh);
  }
  function Qi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Hs || (Hs = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      Vg
    )));
  }
  var Vi = null;
  function yh(t) {
    Vi !== t && (Vi = t, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        Vi === t && (Vi = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Us(a || l) === null)
              continue;
            break;
          }
          var u = Aa(l);
          u !== null && (t.splice(e, 3), e -= 3, gf(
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
  function vn(t) {
    function e(r) {
      return Qi(r, t);
    }
    Kl !== null && Qi(Kl, t), Jl !== null && Qi(Jl, t), Fl !== null && Qi(Fl, t), su.forEach(e), ou.forEach(e);
    for (var l = 0; l < kl.length; l++) {
      var a = kl[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < kl.length && (l = kl[0], l.blockedOn === null); )
      vh(l), l.blockedOn === null && kl.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[oe] || null;
        if (typeof u == "function")
          i || yh(l);
        else if (i) {
          var f = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[oe] || null)
              f = i.formAction;
            else if (Us(n) !== null) continue;
          } else f = i.action;
          typeof f == "function" ? l[a + 1] = f : (l.splice(a, 3), a -= 3), yh(l);
        }
      }
  }
  function Sh() {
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
  function ws(t) {
    this._internalRoot = t;
  }
  Zi.prototype.render = ws.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var l = e.current, a = Ae();
    sh(l, a, t, e, null, null);
  }, Zi.prototype.unmount = ws.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      sh(t.current, 2, null, t, null, null), _i(), e[za] = null;
    }
  };
  function Zi(t) {
    this._internalRoot = t;
  }
  Zi.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = uo();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < kl.length && e !== 0 && e < kl[l].priority; l++) ;
      kl.splice(l, 0, t), l === 0 && vh(t);
    }
  };
  var bh = y.version;
  if (bh !== "19.3.1")
    throw Error(
      o(
        527,
        bh,
        "19.3.1"
      )
    );
  ft.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = B(e), t = t !== null ? z(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Zg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: I,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ki = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ki.isDisabled && Ki.supportsFiber)
      try {
        bn = Ki.inject(
          Zg
        ), be = Ki;
      } catch {
      }
  }
  return mu.createRoot = function(t, e) {
    if (!N(t)) throw Error(o(299));
    var l = !1, a = "", n = fd, u = sd, i = od;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError)), e = ch(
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
      Sh
    ), t[za] = e.current, ds(t), new ws(e);
  }, mu.hydrateRoot = function(t, e, l) {
    if (!N(t)) throw Error(o(299));
    var a = !1, n = "", u = fd, i = sd, f = od, r = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (f = l.onRecoverableError), l.formState !== void 0 && (r = l.formState)), e = ch(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      r,
      u,
      i,
      f,
      Sh
    ), e.context = fh(null), l = e.current, a = Ae(), a = oc(a), n = Rl(a), n.callback = null, Ul(l, n, a), l = a, e.current.lanes = l, En(e, l), al(e), t[za] = e.current, ds(t), new Zi(e);
  }, mu.version = "19.3.1", mu;
}
var _h;
function ty() {
  if (_h) return qs.exports;
  _h = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (y) {
        console.error(y);
      }
  }
  return s(), qs.exports = Pg(), qs.exports;
}
var ey = ty();
const ly = [
  [
    "Practice",
    "Pick your topic, dial in the difficulty and keep your drafts between sessions.",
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
function ay({ paused: s }) {
  const y = L.useRef(null);
  return L.useEffect(() => {
    const v = new IntersectionObserver(
      (o) => {
        for (const N of o)
          N.isIntersecting && (N.target.classList.add("seen"), v.unobserve(N.target));
      },
      { threshold: 0.1 }
    );
    return y.current?.querySelectorAll("section").forEach((o) => v.observe(o)), () => v.disconnect();
  }, []), /* @__PURE__ */ c.jsx("section", { className: "guide", ref: y, "data-paused": s, children: /* @__PURE__ */ c.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ c.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((v) => /* @__PURE__ */ c.jsx("li", { children: v }, v)) }),
    /* @__PURE__ */ c.jsxs("section", { children: [
      /* @__PURE__ */ c.jsx("div", { className: "kicker", children: "What is CodeKar?" }),
      /* @__PURE__ */ c.jsxs("h2", { children: [
        "Practice DSA, race a friend, ",
        /* @__PURE__ */ c.jsx("span", { children: "trade hints." })
      ] })
    ] }),
    ly.map(([v, o, N], M) => /* @__PURE__ */ c.jsxs(
      "section",
      {
        className: "grid items-center gap-8 md:grid-cols-2",
        children: [
          /* @__PURE__ */ c.jsxs("div", { className: M === 1 ? "md:order-last" : "", children: [
            /* @__PURE__ */ c.jsxs("div", { className: "kicker", children: [
              "0",
              M + 1,
              " / Guest preview"
            ] }),
            /* @__PURE__ */ c.jsx("h2", { children: v }),
            /* @__PURE__ */ c.jsx("p", { children: o }),
            /* @__PURE__ */ c.jsxs("a", { href: "#" + N, children: [
              v,
              " →"
            ] })
          ] }),
          ["dark", "light"].map((H) => /* @__PURE__ */ c.jsx(
            "img",
            {
              className: "shot " + H,
              loading: "lazy",
              width: 1100,
              height: 740,
              src: "assets/" + v.toLowerCase() + "-" + H + ".jpg",
              alt: v + " page with sample data"
            },
            H
          ))
        ]
      },
      v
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
      ].map((v) => /* @__PURE__ */ c.jsx("li", { children: v }, v)) })
    ] }),
    /* @__PURE__ */ c.jsxs("section", { children: [
      /* @__PURE__ */ c.jsx("h2", { children: "Tournaments" }),
      /* @__PURE__ */ c.jsx("p", { children: "Four players, two rounds. Eight players, three rounds. One champion." }),
      /* @__PURE__ */ c.jsx("a", { href: "#tournaments", children: "Explore brackets →" })
    ] }),
    /* @__PURE__ */ c.jsxs("section", { children: [
      /* @__PURE__ */ c.jsx("h2", { children: "FAQ" }),
      [
        [
          "Is an account needed?",
          "Guest Mode opens every page with sample data. Local multiplayer requires an account."
        ],
        [
          "Which languages can I use?",
          "C, C++, Java, Python and JavaScript."
        ],
        [
          "Is code really judged?",
          "Local accounts can run supported problems against test cases. Guest Mode and the hosted preview simulate matches and save ungraded attempts."
        ]
      ].map(([v, o]) => /* @__PURE__ */ c.jsxs("details", { children: [
        /* @__PURE__ */ c.jsx("summary", { children: v }),
        /* @__PURE__ */ c.jsx("p", { children: o })
      ] }, v))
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
function ny(s, y, v) {
  const o = s.getContext("2d"), N = matchMedia("(prefers-reduced-motion: reduce)");
  let M = !1, H, Z, q = 0;
  const B = Array.from({ length: 420 }, () => [Math.random() * 1900, Math.random() * 980, Math.random()]);
  function z(U, Q, w, _, Y) {
    o.fillStyle = Y, o.fillRect(Math.round(U), Math.round(Q), Math.round(w), Math.round(_));
  }
  function d(U, Q, w, _) {
    const Y = o.createRadialGradient(U, Q, 0, U, Q, w);
    Y.addColorStop(0, _), Y.addColorStop(1, "transparent"), o.fillStyle = Y, o.fillRect(U - w, Q - w, w * 2, w * 2);
  }
  function j(U, Q, w, _, Y) {
    const rt = Math.floor(U * 12) % 6, gt = Math.max(0, 1 - Math.abs(Y - Math.round(Y)) * 6), Et = gt * (2 - gt) * 6, K = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][rt], ut = "#080e21", ot = "#8296b9", ct = "#253755";
    o.save(), o.translate(Q, w), o.scale(_ / 34, _ / 34), z(-6, -1, 12, 1, "#0008"), o.translate(0, -Et - (rt % 3 === 0 ? 1 : 0));
    function R(D, G, lt, ht, ge) {
      const ye = Math.max(Math.abs(lt - D), Math.abs(ht - G));
      for (let _e = 0; _e <= ye; _e++) z(D + (lt - D) * _e / ye, G + (ht - G) * _e / ye, 3, 3, ge);
    }
    for (const D of [0, 2]) {
      const G = K[D], lt = Math.round(G / 2) + 1, ht = D ? ut : ct;
      R(-2, -8, lt, -6, ht), R(lt, -6, G, K[D + 1] - 3, ht), z(G, K[D + 1] - 1, 4, 1, ot);
    }
    R(-2, -9, 1, -13, ut), R(1, -12, -6, -10, ct), z(-3, -9, 6, 2, "#c23322"), z(0, -18, 7, 6, ut), z(1, -19, 5, 1, ot), z(1, -16, 6, 2, "#f4a55c"), z(4, -16, 2, 1, "white"), z(-1, -13, 6, 2, "#ff492a");
    for (let D = 0; D < 13; D++) {
      const G = -13 - D * 0.21 + Math.sin(U * 10 - D * 0.6) * D * 0.11;
      z(-D, G, 1, 2, D < 7 ? "#ff5531" : "#dc2814");
    }
    R(2, -11, 5, -9, ct), z(6, -11, 2, 3, ut), o.restore();
  }
  function V(U, Q) {
    const w = (U + 8) % 24, _ = 3.04 - w * 0.19;
    if (_ < -1.65) return;
    const Y = (K) => 590 + 940 / Math.max(0.77, K), rt = (K) => 710 + (K - 590) * 0.051, gt = (K) => (K - 590) * 0.205;
    function Et(K, ut, ot, ct, R) {
      o.fillStyle = R, o.beginPath(), o.moveTo(K, rt(K) - gt(K) * ot), o.lineTo(ut, rt(ut) - gt(ut) * ot), o.lineTo(ut, rt(ut) - gt(ut) * ct), o.lineTo(K, rt(K) - gt(K) * ct), o.closePath(), o.fill();
    }
    o.save(), o.beginPath(), o.rect(590, 440, 903, 330), o.clip(), o.globalAlpha = Math.min(1, w / 2);
    for (let K = 8; K >= 0; K--) {
      const ut = _ + K * 0.31, ot = Y(ut), ct = Y(ut + 0.305);
      if (ct >= 1493) continue;
      const R = (D) => ct + (ot - ct) * D;
      Et(ct, ot, 1, 0, Q ? "#acb9be" : "#475568"), Et(ct, ot, 1, 0.97, "#bec7ce"), Et(ct, ot, 0.94, 0.88, "#253040"), Et(ct, ot, 0.25, 0.18, "#ec4931"), Et(ct, ot, 0.1, 0, "#142331");
      for (let D = 0; D < 9; D++) {
        const G = R((D + 0.14) / 9), lt = R((D + 0.92) / 9);
        D % 3 === 0 && Et(G, lt, 0.86, 0.12, "#273648"), Et(G, lt, 0.78, 0.41, "#0c1625"), Et(G + 1, lt - 1, 0.75, 0.44, Q ? "#485c74" : D % 2 ? "#ffda98" : "#ffba77"), Et(G, lt, 0.56, 0.53, "#533c4477"), Et((G + lt) / 2, (G + lt) / 2 + 1, 0.77, 0.42, "#242733"), !Q && D % 3 === 1 && Et(G + 2, lt - 2, 0.53, 0.44, "#6c4540");
      }
      if (K === 0) {
        const D = gt(ot), G = D * 0.72, lt = rt(ot) - D;
        z(ot, lt, G, D, "#253340"), z(ot + 2, lt + 3, G - 4, D * 0.69, "#080f1c"), z(ot + G * 0.21, lt + D * 0.065, G * 0.58, D * 0.067, "#fa603f"), z(ot, lt + D * 0.73, G, D * 0.09, "#fa4425");
        for (const ht of [0.07, 0.57])
          z(ot + ht * G, lt + D * 0.2, G * 0.36, D * 0.37, "#18283b"), z(ot + ht * G, lt + D * 0.7, G * 0.24, D * 0.09, "#fff1cf"), d(ot + (ht + 0.12) * G, lt + D * 0.75, G * 0.38, "#ff9556cc");
      }
    }
    if (y) {
      const K = 4.25 - w * 0.31, ut = Y(_ + K * 0.31);
      K > 0 && ut < 1470 && j(U, ut, rt(ut) - gt(ut), gt(ut), K);
    }
    o.restore();
  }
  function J(U, Q) {
    if (Q) {
      for (let Y = 0; Y < 24; Y++) {
        const rt = 26 + Y % 5 * 7, gt = U * 1.6 + Y * 3, Et = (Y * 173 + U * rt) % 980, K = (Y * 719 + U * rt * 1.5) % 1760 + Math.sin(gt) * 13 - 44, ut = 2 + Math.abs(Math.cos(gt)) * 6;
        z(K, Et, ut, 4, "#ea7586bb"), z(K + 2, Et - 2, ut * 0.6, 3, "#ffced3");
      }
      return;
    }
    const w = 520 + (U + 6) % 27 * 34, _ = 205 - (w - 520) * 0.157;
    if (!(w >= 1220)) {
      o.save(), o.globalAlpha = Math.max(0, Math.min(1, (w - 520) / 130, (1220 - w) / 80));
      for (let Y = 0; Y < 12; Y++) z(w - 9 - Y * 5, _ + 2 + Y * 0.8, 5, 1, "#d2e5ff" + (85 - Y * 6).toString(16).padStart(2, "0"));
      z(w - 10, _, 21, 3, "#111e32"), z(w - 9, _ - 4, 3, 5, "#111e32"), z(w - 3, _ - 3, 5, 9, "#111e32"), z(w + 9, _, 3, 2, "#ffeed5"), U % 1.8 < 0.24 && (z(w - 10, _ - 5, 3, 3, "#ff5037"), d(w - 9, _ - 4, 12, "#ff5037bb")), o.restore();
    }
  }
  function k(U) {
    const Q = document.documentElement.dataset.theme === "light";
    o.clearRect(0, 0, 1672, 941), y && J(U, Q), V(U, Q);
    for (let w = 0; w < 17; w++) {
      const _ = 739 + Math.sin(w * 0.27 - U * 3) * w * 0.42;
      z(208 - w * 2, _, 2, 12 - w * 0.6, Q ? "#cc2716" : "#b92114"), z(208 - w * 2, _, 2, 2, "#ff4627");
    }
    if (Q)
      for (let w = 0; w < 5; w++) {
        const _ = (U * 38 + 710 + w * 25) % 1800, Y = 145 + Math.abs(w - 2) * 12, rt = Math.sin(U * 6 + w) * 6;
        o.strokeStyle = "#2f4567", o.lineWidth = 2, o.beginPath(), o.moveTo(_ - 8, Y + rt), o.lineTo(_, Y), o.lineTo(_ + 8, Y + rt), o.stroke(), o.lineWidth = 1;
      }
    else {
      o.globalAlpha = 0.68 + 0.23 * Math.sin(U * 2.4) + 0.08 * Math.sin(U * 13), d(1474, 350, 124, "#ff301642");
      for (let w = 0; w < 10; w++) {
        const _ = 745 + w * 76, Y = 741 + (_ - 745) * 0.082;
        o.globalAlpha = 0.25 + 0.2 * Math.sin(U * 3 + w * 1.7), z(_, Y, 7, 5, "#ffc496"), z(_ - 2, Y + 8, 11, 2, "#ff835c");
      }
      o.globalAlpha = 0.45 + 0.3 * Math.cos(U * 2.3), d(307, 627, 32, "#ff472f"), d(1233, 29, 18, "#ff4828"), o.globalAlpha = 1;
      for (const [w, _, Y] of B) {
        const rt = (_ + U * (320 + 400 * Y)) % 980, gt = w - rt * 0.21;
        o.strokeStyle = Y > 0.7 ? "#9acfff36" : "#a2c7ef20", o.beginPath(), o.moveTo(gt, rt), o.lineTo(gt - Y * 6, rt + Y * 29), o.stroke(), rt > 832 && rt < 853 && gt > 180 && gt < 490 && z(gt, rt, 7, 2, "#ffc7a799");
      }
    }
  }
  function P(U) {
    U - Z >= 30 && (q += Math.min(U - Z, 90) / 1e3 * (y ? 1 : 0.5), Z = U, k(q)), H = requestAnimationFrame(P);
  }
  function T() {
    cancelAnimationFrame(H);
    const U = v || N.matches || !M || document.hidden;
    k(q), Z = performance.now(), U || (H = requestAnimationFrame(P));
  }
  const tt = new IntersectionObserver(([U]) => {
    M = U.isIntersecting, T();
  });
  tt.observe(s);
  const $ = new MutationObserver(T);
  return $.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", T), N.addEventListener("change", T), T(), () => {
    cancelAnimationFrame(H), tt.disconnect(), $.disconnect(), document.removeEventListener("visibilitychange", T), N.removeEventListener("change", T);
  };
}
function Bh({
  home: s,
  paused: y,
  toggle: v
}) {
  const o = L.useRef(null);
  L.useEffect(() => ny(o.current, s, y), [s, y]);
  const N = y ? "Play animation" : "Pause animation";
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: "city", "aria-hidden": "true", children: [
      /* @__PURE__ */ c.jsx(
        "img",
        {
          className: "night",
          src: "assets/midnight.png",
          alt: "",
          fetchPriority: "high"
        }
      ),
      /* @__PURE__ */ c.jsx("img", { className: "day", src: "assets/sunrise.png", alt: "" }),
      /* @__PURE__ */ c.jsx("canvas", { ref: o, id: "world", width: "1672", height: "941" })
    ] }),
    /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": N,
        title: N,
        onClick: v,
        children: y ? "▶" : "Ⅱ"
      }
    )
  ] });
}
const Mh = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case."
];
function uy({ paused: s }) {
  const [y, v] = L.useState(0), [o, N] = L.useState(!1);
  return L.useEffect(() => {
    if (s) return;
    const M = matchMedia("(prefers-reduced-motion: reduce)");
    let H;
    const Z = window.setInterval(() => {
      document.hidden || M.matches || (N(!0), H = window.setTimeout(() => {
        M.matches || v((q) => (q + 1) % Mh.length), N(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(Z), clearTimeout(H), N(!1);
    };
  }, [s]), /* @__PURE__ */ c.jsx("b", { id: "motivation", style: { opacity: o ? 0 : 1 }, children: Mh[y] });
}
let Ta = "", $i = "", Fs = 0, Yh, qh;
function Gh() {
  Ta && (Ii(), window.dispatchEvent(new Event("signed-out")));
}
function Ea() {
  Ta && Date.now() >= Fs && Gh();
}
function iy(s) {
  try {
    const y = s.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: v } = JSON.parse(atob(y));
    if (Number.isSafeInteger(v) && v * 1e3 > Date.now()) return v * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function Ii() {
  clearTimeout(Yh), clearTimeout(qh), Fs = 0, Ta = "", $i = "";
}
async function El(s, y, v = !0, o = "") {
  v && Ea();
  const N = Ta, M = { Accept: "application/json, text/plain" };
  if (v) {
    if (!N) throw Error("Log in to continue.");
    M.Authorization = "Bearer " + N;
  }
  o && (M["X-Demo"] = o), y && (M["Content-Type"] = "application/json");
  let H;
  try {
    H = await fetch("/api/" + s, {
      method: y ? "POST" : "GET",
      body: JSON.stringify(y),
      headers: M,
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(s === "arena" && y?.action === "attempt" ? 32e3 : 15e3)
    });
  } catch {
    throw Error(s === "arena" ? "Local arena unavailable." : y && v ? "Could not confirm submission. Check My submissions before retrying." : "Could not reach CodeKar. Check your connection and try again.");
  }
  if (v && N !== Ta) throw Error("Session changed.");
  if (!H.ok)
    throw v && H.status === 401 && Gh(), Error({
      400: "Check the fields and try again.",
      401: v ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[H.status] || "The server could not complete this request.");
  if (s === "auth/logout") return;
  if (y && s !== "auth/login" && s !== "arena") {
    if (H.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
    return;
  }
  if (!H.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
  let Z;
  try {
    Z = await H.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (v && N !== Ta) throw Error("Session changed.");
  return Z;
}
async function cy(s, y) {
  const v = await El("arena", s, !y, y);
  if (v.error) throw Error(v.error);
  return v;
}
async function Lh(s, y, v = () => !0) {
  const o = await El("auth/login", { username: s, password: y }, !1);
  if (typeof o?.token != "string" || typeof o.username != "string" || !o.username)
    throw Error("Incomplete login response.");
  if (!v()) return;
  const N = iy(o.token);
  Ii(), Fs = N;
  const M = N - Date.now();
  Yh = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, M - 12e4)), qh = setTimeout(Ea, M + 10), Ta = o.token, $i = o.username;
}
const Xh = (s) => El("auth/register", s, !1), Qh = () => El("auth/logout", {});
function Pi(s) {
  if (!s) throw Error("Unexpected data from CodeKar. Try again.");
}
const Vh = (s) => Number.isSafeInteger(s) && s > 0, Zh = (s) => gu(s?.slug) && typeof s.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(s.difficulty);
async function fy() {
  const s = await El("problems");
  return Pi(Array.isArray(s) && s.every(Zh)), s;
}
async function sy() {
  const s = await El("users/me/submissions");
  return Pi(Array.isArray(s) && s.every((y) => Vh(y?.id) && typeof y.language == "string" && typeof y.verdict == "string")), s;
}
async function oy(s) {
  if (!Vh(s)) throw Error("Invalid submission.");
  const y = await El("submissions/" + s);
  return Pi(y?.id === s && gu(y.problemSlug) && typeof y.code == "string"), y;
}
function gu(s) {
  return typeof s == "string" && /^[a-z0-9-]{1,220}$/i.test(s);
}
async function ry(s) {
  if (!gu(s)) throw Error("Invalid problem link.");
  const y = await El("problems/" + s);
  return Pi(Zh(y) && y.slug === s && typeof y.statement == "string"), y;
}
async function dy(s, y, v) {
  if (!gu(s)) throw Error("Invalid problem.");
  await El("problems/" + s + "/submissions", { language: y, code: v });
}
const my = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: cy,
  checkExpiry: Ea,
  clearSession: Ii,
  history: sy,
  listProblems: fy,
  login: Lh,
  logout: Qh,
  problem: ry,
  register: Xh,
  submission: oy,
  submit: dy,
  get username() {
    return $i;
  },
  validSlug: gu
}, Symbol.toStringTag, { value: "Module" })), hu = document.documentElement.dataset.preview === "true";
function hy({ motion: s }) {
  return /* @__PURE__ */ c.jsxs("section", { className: s.paused ? "hero still" : "hero", children: [
    /* @__PURE__ */ c.jsx(Bh, { home: !0, ...s }),
    /* @__PURE__ */ c.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ c.jsx(uy, { paused: s.paused })
      ] }),
      /* @__PURE__ */ c.jsxs("h1", { className: "hero-title", children: [
        /* @__PURE__ */ c.jsx("strong", { children: "Less scroll." }),
        " ",
        /* @__PURE__ */ c.jsx("span", { children: "More code." })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: "hero-description", children: hu ? "Practice in five languages. Try a simulated battle or chase a new badge." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
      /* @__PURE__ */ c.jsxs("div", { className: "hero-actions", children: [
        /* @__PURE__ */ c.jsx("a", { href: "#problems", className: "btn-primary", children: "Start practicing →" }),
        hu ? /* @__PURE__ */ c.jsx("a", { href: "#history", className: "btn-secondary", children: "View submissions" }) : /* @__PURE__ */ c.jsx("a", { href: "#battles", className: "btn-secondary", children: "1v1 battles" })
      ] })
    ] })
  ] });
}
function vy({
  signup: s,
  motion: y,
  notice: v,
  done: o
}) {
  const [N, M] = L.useState(!1), [H, Z] = L.useState(!1), [q, B] = L.useState(v), z = L.useRef(!0);
  L.useEffect(
    () => () => {
      z.current = !1;
    },
    []
  );
  async function d(j) {
    if (j.preventDefault(), N || hu) return;
    const V = Object.fromEntries(new FormData(j.currentTarget)), J = String(V.password);
    if (!J.trim() || J.length < 8 || J.length > 24 || new TextEncoder().encode(J).length > 72) {
      B(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), j.currentTarget.querySelector("#password")?.focus();
      return;
    }
    M(!0), B("");
    try {
      s ? await Xh(V) : await Lh(V.username, J, () => z.current), z.current && o(s);
    } catch (k) {
      z.current && B(String(k));
    } finally {
      z.current && M(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs("section", { id: "auth", children: [
    /* @__PURE__ */ c.jsx(Bh, { home: !1, ...y }),
    /* @__PURE__ */ c.jsxs("div", { className: "auth-card", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "ticket-line", children: [
        /* @__PURE__ */ c.jsx("img", { width: "36", height: "36", src: "assets/byte.svg", alt: "" }),
        /* @__PURE__ */ c.jsx("span", { children: "Practice club" })
      ] }),
      /* @__PURE__ */ c.jsx("h1", { id: "auth-title", children: s ? "Create account" : "Welcome back." }),
      /* @__PURE__ */ c.jsx("p", { id: "intro", children: hu ? "Account preview · Sign-in is unavailable here. Continue as a guest to explore every page." : s ? "Choose a username with letters, numbers or underscores." : "Log in to pick up where you left off." }),
      /* @__PURE__ */ c.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
        /* @__PURE__ */ c.jsx("b", { "aria-hidden": "true", children: "G" }),
        " Sign in with Google ",
        /* @__PURE__ */ c.jsx("small", { children: "Preview" })
      ] }),
      /* @__PURE__ */ c.jsxs("form", { onSubmit: d, method: "post", id: "credentials", children: [
        /* @__PURE__ */ c.jsxs("fieldset", { disabled: hu || N, children: [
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
          s && /* @__PURE__ */ c.jsxs("label", { id: "email-row", children: [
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
                type: H ? "text" : "password",
                required: !0,
                name: "password",
                minLength: 8,
                maxLength: 24,
                placeholder: "8–24 characters",
                autoComplete: s ? "new-password" : "current-password"
              }
            ),
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                id: "show",
                "aria-controls": "password",
                onClick: () => Z(!H),
                "aria-label": H ? "Hide password" : "Show password",
                children: H ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ c.jsx("button", { className: "action primary", id: "authenticate", children: N ? "Please wait…" : s ? "Create account" : "Log in" })
        ] }),
        /* @__PURE__ */ c.jsx("p", { role: "status", id: "auth-status", children: q })
      ] }),
      /* @__PURE__ */ c.jsx("span", { id: "prompt", children: s ? "Already have an account?" : "New to CodeKar?" }),
      " ",
      /* @__PURE__ */ c.jsx("a", { id: "switch", href: s ? "#login" : "#signup", children: s ? "Log in" : "Create account" }),
      /* @__PURE__ */ c.jsx("div", { className: "ticket-bottom", children: /* @__PURE__ */ c.jsx("a", { className: "action primary", href: "#guest", children: "Continue as guest ↗" }) })
    ] })
  ] });
}
var gy = wh();
function Ch(s) {
  try {
    return localStorage.getItem("codekar:" + s);
  } catch {
    return null;
  }
}
function yy() {
  const [s, y] = L.useState(
    () => Ch("theme") === "light" ? "light" : "dark"
  ), [v, o] = L.useState(() => Ch("dissolve") !== "false"), N = L.useRef(!1);
  L.useLayoutEffect(() => {
    document.documentElement.dataset.theme = s;
    try {
      localStorage.setItem("codekar:theme", s), localStorage.setItem("codekar:dissolve", String(v));
    } catch {
    }
  }, [s, v]);
  async function M(H) {
    if (N.current) return;
    const Z = () => y((z) => z === "light" ? "dark" : "light");
    if (!v || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      Z();
      return;
    }
    N.current = !0;
    const q = Sy(H.getBoundingClientRect()), B = document.startViewTransition(() => gy.flushSync(Z));
    try {
      await B.ready, document.documentElement.animate(q, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await B.finished;
      } finally {
        N.current = !1;
      }
    }
  }
  return [s, M, v, o];
}
function Sy(s) {
  const y = innerWidth, v = innerHeight, o = Math.max(18, Math.ceil(Math.max(y, v) / 52)), N = s.left + s.width / 2, M = s.top + s.height / 2, H = Math.hypot(Math.max(N, y - N), Math.max(M, v - M)), Z = 26, q = Array.from(
    { length: Math.ceil(v / o) },
    (B, z) => Array.from({ length: Math.ceil(y / o) }, (d, j) => {
      const V = Math.hypot(
        (j + 0.5) * o - N,
        (z + 0.5) * o - M
      );
      return Math.min(1, 0.74 * V / H + 0.26 * Math.random());
    })
  );
  return Array.from({ length: Z + 1 }, (B, z) => {
    let d = "M0 0Z";
    return q.forEach((j, V) => {
      let J = -1;
      for (let k = 0; k <= j.length; k++)
        k < j.length && j[k] <= z / Z ? J < 0 && (J = k) : J >= 0 && (d += "M" + J * o + " " + V * o + "H" + k * o + "v" + o + "H" + J * o + "Z", J = -1);
    }), { clipPath: 'path("' + d + '")', easing: "steps(1, end)" };
  });
}
const by = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function py({
  page: s,
  session: y
}) {
  const [v, o] = L.useState(
    null
  ), [N, M, H, Z] = yy(), q = L.useRef(null), B = L.useRef(null), z = L.useRef(null), { username: d, guest: j, onLogout: V } = y, J = v === "profile" || v === "settings", k = s === "studio" ? "problems" : s, P = () => o(null);
  return L.useEffect(P, [s, d]), L.useEffect(() => {
    if (!v) return;
    function T(U) {
      q.current?.contains(U.target) || P();
    }
    function tt(U) {
      U.key === "Escape" && (P(), (v === "mobile" ? B : z).current?.focus());
    }
    const $ = matchMedia("(max-width: 1020px)");
    return $.addEventListener("change", P), document.addEventListener("pointerdown", T), document.addEventListener("focusin", T), document.addEventListener("keydown", tt), () => {
      $.removeEventListener("change", P), document.removeEventListener("pointerdown", T), document.removeEventListener("focusin", T), document.removeEventListener("keydown", tt);
    };
  }, [v]), /* @__PURE__ */ c.jsx("header", { className: "shell", children: /* @__PURE__ */ c.jsxs(
    "nav",
    {
      ref: q,
      "aria-label": "Main",
      onClick: (T) => {
        T.target instanceof Element && T.target.closest("a") && P();
      },
      children: [
        /* @__PURE__ */ c.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ c.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            ref: B,
            className: "nav-icon mobile-toggle",
            "aria-label": "Navigation menu",
            "aria-controls": "destinations",
            "aria-expanded": v === "mobile",
            onClick: () => o(v === "mobile" ? null : "mobile"),
            children: /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ c.jsx(
              "path",
              {
                d: v === "mobile" ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"
              }
            ) })
          }
        ),
        /* @__PURE__ */ c.jsx("div", { id: "destinations", className: "links", "data-open": v === "mobile", children: by.map(([T, tt]) => /* @__PURE__ */ c.jsx(
          "a",
          {
            href: "#" + T,
            "aria-current": k === T ? "page" : void 0,
            children: tt
          },
          T
        )) }),
        /* @__PURE__ */ c.jsxs("div", { className: "account", children: [
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              className: "nav-icon",
              id: "theme",
              "aria-label": "Switch to " + (N === "dark" ? "light" : "dark") + " mode",
              onClick: (T) => {
                P(), M(T.currentTarget);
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
              ref: z,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (d || "signed out"),
              "aria-expanded": J,
              "aria-controls": "profile-panel",
              onClick: () => o(J ? null : "profile"),
              children: [
                /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ c.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ c.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ c.jsx("span", { children: j ? "Guest" : d || "Account" }),
                /* @__PURE__ */ c.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ c.jsxs("div", { id: "profile-panel", hidden: !J, children: [
            /* @__PURE__ */ c.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": s === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !d && /* @__PURE__ */ c.jsx("a", { href: "#guest", children: "Continue as guest" }),
            /* @__PURE__ */ c.jsxs(
              "button",
              {
                type: "button",
                "aria-controls": "preferences",
                "aria-expanded": v === "settings",
                onClick: () => o(v === "settings" ? "profile" : "settings"),
                children: [
                  "Settings",
                  " ",
                  /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: v === "settings" ? "−" : "+" })
                ]
              }
            ),
            /* @__PURE__ */ c.jsxs("div", { id: "preferences", hidden: v !== "settings", children: [
              /* @__PURE__ */ c.jsxs("label", { children: [
                /* @__PURE__ */ c.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: H,
                    onChange: (T) => Z(T.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              /* @__PURE__ */ c.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!d || j) && /* @__PURE__ */ c.jsx("a", { href: "#login", children: "Log in" }),
            !d && /* @__PURE__ */ c.jsx("a", { href: "#signup", children: "Create account" }),
            d && /* @__PURE__ */ c.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  P(), V();
                },
                children: j ? "Exit guest mode" : "Log out"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function vu({ label: s, title: y }) {
  return /* @__PURE__ */ c.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ c.jsx("div", { className: "kicker", children: s }),
    /* @__PURE__ */ c.jsx("h1", { children: y })
  ] });
}
function Ey({
  rows: s,
  guest: y,
  ready: v
}) {
  const [o, N] = L.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [M, H] = L.useState("Number"), Z = L.useRef(null), q = s.map((d, j) => ({ ...d, n: j + 1 })).filter(
    (d) => d.title.toLowerCase().includes(o.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
      (j) => !o[j] || d[j] === o[j]
    )
  ), B = ["EASY", "MEDIUM", "HARD"];
  M === "Title" && q.sort((d, j) => d.title.localeCompare(j.title)), M === "Difficulty" && q.sort(
    (d, j) => B.indexOf(d.difficulty) - B.indexOf(j.difficulty)
  );
  const z = (d) => /* @__PURE__ */ c.jsx(c.Fragment, { children: ["topic", "difficulty", "status"].map((j) => /* @__PURE__ */ c.jsxs("fieldset", { disabled: j === "status" && !v, children: [
    /* @__PURE__ */ c.jsx("legend", { className: "capitalize font-bold", children: j }),
    ["", ...new Set(s.map((V) => V[j]))].map((V) => /* @__PURE__ */ c.jsxs("label", { className: "flex items-center gap-2 py-1", children: [
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "radio",
          name: d + j,
          checked: o[j] === V,
          onChange: () => N({ ...o, [j]: V })
        }
      ),
      V || "All"
    ] }, V))
  ] }, j)) });
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("p", { children: y ? "Guest mode · Sample progress and ungraded attempts" : v ? "Local grading · Five languages" : "Local grading offline · You can still save solutions" }),
    v && /* @__PURE__ */ c.jsxs("p", { className: "my-4", children: [
      s.filter((d) => d.status === "Solved").length,
      " / ",
      s.length,
      " ",
      "solved · ",
      s.filter((d) => d.status === "Attempted").length,
      " ",
      "attempted"
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "grid gap-6 lg:grid-cols-[14rem_1fr]", children: [
      /* @__PURE__ */ c.jsx("aside", { className: "panel hidden lg:block self-start", children: z("desktop") }),
      /* @__PURE__ */ c.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
          /* @__PURE__ */ c.jsx(
            "input",
            {
              className: "min-w-0 flex-1",
              type: "search",
              placeholder: "Search",
              "aria-label": "Search problems",
              value: o.query,
              onChange: (d) => N({ ...o, query: d.target.value })
            }
          ),
          /* @__PURE__ */ c.jsx(
            "select",
            {
              "aria-label": "Sort by",
              value: M,
              onChange: (d) => H(d.target.value),
              children: ["Number", "Title", "Difficulty"].map((d) => /* @__PURE__ */ c.jsx("option", { children: d }, d))
            }
          ),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action lg:hidden!",
              onClick: () => Z.current?.showModal(),
              children: "Filters"
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("dialog", { className: "panel", "aria-label": "Filter problems", ref: Z, children: [
          /* @__PURE__ */ c.jsxs("button", { className: "action", onClick: () => Z.current?.close(), children: [
            "Show ",
            q.length,
            " results"
          ] }),
          z("drawer")
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "my-4 flex items-center gap-2 flex-wrap", role: "status", children: [
          q.length,
          " of ",
          s.length,
          " problems",
          Object.entries(o).map(
            ([d, j]) => j && /* @__PURE__ */ c.jsxs(
              "button",
              {
                className: "action break-all",
                onClick: () => N({ ...o, [d]: "" }),
                children: [
                  j,
                  " ×"
                ]
              },
              d
            )
          ),
          Object.values(o).some(Boolean) && /* @__PURE__ */ c.jsx(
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
          /* @__PURE__ */ c.jsx("tbody", { children: q.map((d) => /* @__PURE__ */ c.jsxs("tr", { children: [
            /* @__PURE__ */ c.jsx("td", { "aria-label": d.status, title: d.status, children: d.status === "Solved" ? "✓" : d.status === "Attempted" ? "◐" : "○" }),
            /* @__PURE__ */ c.jsx("td", { children: d.n }),
            /* @__PURE__ */ c.jsxs("td", { children: [
              /* @__PURE__ */ c.jsx("a", { href: "#problem/" + d.slug, children: d.title }),
              /* @__PURE__ */ c.jsx("small", { className: "block md:hidden", children: d.topic })
            ] }),
            /* @__PURE__ */ c.jsx("td", { className: "hidden md:table-cell", children: d.topic }),
            /* @__PURE__ */ c.jsx("td", { children: /* @__PURE__ */ c.jsx("span", { className: d.difficulty, children: d.difficulty }) })
          ] }, d.slug)) })
        ] }),
        !q.length && /* @__PURE__ */ c.jsx("p", { children: s.length ? "No matches. Try another title or clear filters." : "No problems published yet." })
      ] })
    ] })
  ] });
}
const Ty = (s, y, v) => "codekar:draft:" + JSON.stringify([s, y, v]), Fi = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, ki = /* @__PURE__ */ new Map();
function xy(s, y) {
  if (ki.has(s)) return ki.get(s);
  try {
    return localStorage.getItem(s) ?? y;
  } catch {
    return y;
  }
}
function jy(s, y) {
  ki.set(s, y);
  try {
    return localStorage.setItem(s, y), ki.delete(s), !0;
  } catch {
    return !1;
  }
}
function Kh({ api: s, slug: y }) {
  const [v, o] = L.useState(""), [N, M] = L.useState(""), [H, Z] = L.useState(""), [q, B] = L.useState(), [z, d] = L.useState(), [j, V] = L.useState(""), [J, k] = L.useState(0);
  if (L.useEffect(() => {
    let T = !0;
    async function tt() {
      const $ = (await s.history()).slice().sort((Q, w) => w.id - Q.id), U = [];
      for (let Q = 0; Q < $.length; Q += 4) {
        if (!T) return;
        const w = await Promise.all(
          $.slice(Q, Q + 4).map(async (_) => _.problemSlug && _.code !== void 0 ? _ : { ..._, ...await s.submission(_.id) })
        );
        U.push(...w.filter((_) => !y || _.problemSlug === y)), T && U.length && d([...U]);
      }
      T && d(U);
    }
    return tt().catch(($) => {
      T && V($.message);
    }), () => {
      T = !1;
    };
  }, [s, y, J]), j)
    return /* @__PURE__ */ c.jsxs("p", { role: "alert", children: [
      j,
      " ",
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            V(""), k(J + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!z) return /* @__PURE__ */ c.jsx("p", { role: "status", children: "Loading submissions…" });
  const P = z.filter(
    (T) => (!v || T.language === v) && (!N || T.verdict === N) && T.problemSlug?.replaceAll("-", " ").toLowerCase().includes(H.trim().toLowerCase())
  );
  return /* @__PURE__ */ c.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !y && /* @__PURE__ */ c.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: H,
          onChange: (T) => Z(T.target.value)
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: v,
          onChange: (T) => o(T.target.value),
          children: [
            /* @__PURE__ */ c.jsx("option", { value: "", children: "All languages" }),
            [...new Set(z.map((T) => T.language))].map((T) => /* @__PURE__ */ c.jsx("option", { value: T, children: Fi[T]?.[0] || T }, T))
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
            [...new Set(z.map((T) => T.verdict))].map((T) => /* @__PURE__ */ c.jsx("option", { children: T }, T))
          ]
        }
      )
    ] }),
    P.length ? /* @__PURE__ */ c.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ c.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
        /* @__PURE__ */ c.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ c.jsx("th", { children: "Language" }),
        /* @__PURE__ */ c.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ c.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ c.jsx("tbody", { children: P.map((T) => /* @__PURE__ */ c.jsxs(L.Fragment, { children: [
        /* @__PURE__ */ c.jsxs("tr", { children: [
          /* @__PURE__ */ c.jsx("td", { children: /* @__PURE__ */ c.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": T.id === q,
              onClick: () => B(q === T.id ? void 0 : T.id),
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
        T.id === q && /* @__PURE__ */ c.jsx("tr", { children: /* @__PURE__ */ c.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ c.jsx("a", { href: "#problem/" + T.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ c.jsx("pre", { children: T.code })
        ] }) })
      ] }, T.id)) })
    ] }) }) : /* @__PURE__ */ c.jsxs("p", { children: [
      z.length ? "No matching submissions." : "No submissions yet.",
      " ",
      /* @__PURE__ */ c.jsx("a", { href: "#problems", children: "Browse problems →" })
    ] })
  ] });
}
const xa = {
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
  "path-exists": {
    topic: "Graphs",
    args: "n, edges, start, end",
    example: "solve(4, [[0,1],[1,2]], 0, 2) → true"
  },
  "tree-depth": {
    topic: "Trees",
    args: "tree",
    example: "solve([1,[2],[3,[4]]]) → 3"
  }
}, Ny = {
  "two-sum": ["pair", "array", "int"],
  "mirror-check": ["bool", "string"],
  "coin-change": ["int", "array", "int"],
  "minimum-window": ["string", "string", "string"],
  "path-exists": ["bool", "int", "edges", "int", "int"],
  "tree-depth": ["int", "tree"]
}, zy = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", edges: "vector<vector<int>>", tree: "Node*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", edges: "int (*edges)[2]", tree: "Node*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", edges: "int[][]", tree: "Node" }
};
function Ay(s, y) {
  const { args: v } = xa[s];
  if (y === "JS") return "function solve(" + v + `) {
    
}`;
  if (y === "PYTHON") return "def solve(" + v + `):
    pass`;
  const [o, ...N] = Ny[s], M = y === "JAVA", H = y === "C", Z = zy[y], q = v.split(", ").map((j, V) => {
    const J = N[V];
    return H && J === "array" ? "int *" + j + ", int length" : H && J === "edges" ? "int edges[][2], int edgeCount" : (Z[J] || J) + " " + j;
  }).join(", "), B = M ? `import java.util.*;
class Solution {
` : H ? `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>
` : `#include <algorithm>
#include <vector>
#include <string>
#include <unordered_map>
using namespace std;
`, z = s === "tree-depth" ? `// Provided Node fields: int val, left and right child nodes.
` : H && o === "pair" ? `// Return a pointer to two indices (static or allocated).
` : "", d = M ? "    " : "";
  return B + z + d + (M ? "public static " : "") + (Z[o] || o) + " solve(" + q + `) {
` + d + `    
` + d + "}" + (M ? `
}` : "");
}
let Dh;
function Oy() {
  return Dh ??= new Promise((s, y) => {
    const v = document.createElement("link");
    v.rel = "stylesheet", v.href = "assets/monaco.css", v.onload = () => s(), v.onerror = () => {
      Dh = void 0, v.remove(), y(Error("Styles unavailable"));
    }, document.head.append(v);
  });
}
function _y({ item: s, user: y, guest: v, api: o, children: N, submit: M }) {
  const { slug: H } = s, [Z, q] = L.useState(!1), [B, z] = L.useState(40), [d, j] = L.useState(!1), [V, J] = L.useState("JS"), k = L.useRef(null), P = L.useRef(0);
  L.useEffect(() => {
    k.current?.focus({ preventScroll: !0 });
    let Q = Date.now();
    const w = () => {
      Q = Date.now();
    }, _ = ["keydown", "pointerdown", "wheel", "input"];
    _.forEach((rt) => document.addEventListener(rt, w));
    const Y = setInterval(() => {
      !document.hidden && Date.now() - Q < 6e4 && P.current++;
    }, 1e3);
    return () => {
      clearInterval(Y), _.forEach((rt) => document.removeEventListener(rt, w));
    };
  }, []), L.useEffect(() => {
    if (!d) return;
    const Q = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#studio > a"
    );
    Q.forEach((_) => _.inert = !0);
    const w = (_) => {
      _.key === "Escape" && !_.defaultPrevented && j(!1);
    };
    return document.addEventListener("keydown", w), () => {
      document.removeEventListener("keydown", w), Q.forEach((_) => _.inert = !1);
    };
  }, [d]);
  const T = (Q) => z(Math.max(28, Math.min(60, Math.round(Q)))), tt = xa[H]?.example, [$, U] = L.useState(!1);
  return /* @__PURE__ */ c.jsxs("div", { id: "split", style: { "--left": B + "%" }, children: [
    /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("div", { className: "tools", children: ["Description", "Submissions"].map((Q, w) => /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          "aria-pressed": Z === !!w,
          onClick: () => q(!!w),
          children: Q
        },
        Q
      )) }),
      /* @__PURE__ */ c.jsx("h1", { ref: k, tabIndex: -1, id: "title", children: s.title }),
      Z ? /* @__PURE__ */ c.jsx(Kh, { api: o, slug: H }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx("span", { className: s.difficulty, children: s.difficulty }),
        /* @__PURE__ */ c.jsxs("p", { id: "limits", children: [
          s.timeLimitMs,
          " ms · ",
          s.memoryLimitMb,
          " MB"
        ] }),
        /* @__PURE__ */ c.jsx("div", { id: "statement", children: s.statement }),
        tt && /* @__PURE__ */ c.jsxs("p", { id: "example", children: [
          "Example · ",
          tt
        ] })
      ] }),
      /* @__PURE__ */ c.jsx("div", { id: "match", children: N })
    ] }),
    /* @__PURE__ */ c.jsx(
      "div",
      {
        role: "separator",
        tabIndex: 0,
        "aria-orientation": "vertical",
        "aria-valuemin": 28,
        "aria-valuemax": 60,
        "aria-valuenow": B,
        id: "divider",
        "aria-label": "Resize problem panel",
        onPointerDown: (Q) => Q.currentTarget.setPointerCapture(Q.pointerId),
        onPointerMove: (Q) => {
          if (!Q.currentTarget.hasPointerCapture(Q.pointerId)) return;
          const w = Q.currentTarget.parentElement.getBoundingClientRect();
          T(100 * (Q.clientX - w.left) / w.width);
        },
        onKeyDown: (Q) => {
          ["ArrowLeft", "ArrowRight"].includes(Q.key) && (Q.preventDefault(), T(B + (Q.key === "ArrowLeft" ? -2 : 2)));
        }
      }
    ),
    /* @__PURE__ */ c.jsxs("section", { id: "editor", className: "panel" + (d ? " full" : ""), children: [
      /* @__PURE__ */ c.jsx("div", { className: "kicker", children: "Code editor" }),
      /* @__PURE__ */ c.jsx(
        My,
        {
          lang: V,
          language: J,
          slug: H,
          user: y,
          guest: v,
          full: d,
          expand: j,
          busy: $,
          submit: async (Q) => {
            U(!0);
            try {
              const w = await M(Q, V, P.current);
              return P.current = 0, q(!1), w;
            } finally {
              U(!1);
            }
          }
        },
        V
      )
    ] })
  ] });
}
function My({
  lang: s,
  language: y,
  slug: v,
  user: o,
  guest: N,
  full: M,
  expand: H,
  busy: Z,
  submit: q
}) {
  const B = Ty(N ? "guest" : "account:" + o, v, s), z = () => Object.hasOwn(xa, v) ? Ay(v, s) : "", [d, j] = L.useState(() => xy(B, z())), [V, J] = L.useState(
    N ? "Guest · Ungraded. Drafts stay in this browser." : "Drafts stay in this browser."
  ), [k, P] = L.useState(!1), T = L.useRef(null), tt = L.useRef(null), $ = L.useRef(d), U = L.useRef(null);
  function Q(_) {
    $.current = _, j(_), J(
      jy(B, _) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  L.useEffect(() => {
    let _ = !0, Y;
    const rt = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        rt
      ),
      Oy(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([gt]) => {
      if (!_) return;
      const Et = gt.mount(
        T.current,
        $.current,
        s,
        Q,
        () => tt.current?.click()
      );
      U.current = Et.set, Y = Et.dispose, P(!0);
    }).catch(() => {
      _ && J("Basic editor active. Download and submit still work.");
    }), () => {
      _ = !1, Y?.();
    };
  }, []);
  const w = Fi[s][1];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
      /* @__PURE__ */ c.jsx(
        "select",
        {
          id: "lang",
          disabled: Z,
          "aria-label": "Programming language",
          value: s,
          onChange: (_) => y(_.target.value),
          children: Object.entries(Fi).map(([_, Y]) => /* @__PURE__ */ c.jsx("option", { value: _, children: Y[0] }, _))
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          onClick: async () => {
            try {
              await navigator.clipboard.writeText(d), J("Code copied.");
            } catch {
              J("Clipboard unavailable. Copy manually.");
            }
          },
          children: "Copy"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            confirm("Replace this draft with starter code?") && (Q(z()), U.current?.(z()));
          },
          children: "Reset"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          ref: tt,
          onClick: () => {
            const _ = document.createElement("a");
            _.download = v + "." + w, _.href = URL.createObjectURL(
              new Blob([d], { type: "text/plain" })
            ), _.click(), setTimeout(() => URL.revokeObjectURL(_.href), 1e4);
          },
          children: "Download"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          "aria-pressed": M,
          onClick: () => H(!M),
          children: M ? "Exit fullscreen" : "Fullscreen"
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "file-bar", children: [
      /* @__PURE__ */ c.jsxs("span", { id: "filename", children: [
        "solution.",
        w
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        d.length.toLocaleString(),
        " / 50,000"
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("div", { ref: T, id: "monaco", hidden: !k }),
    /* @__PURE__ */ c.jsx(
      "textarea",
      {
        id: "source",
        hidden: k,
        "aria-label": "Solution",
        spellCheck: !1,
        value: d,
        maxLength: 5e4,
        onChange: (_) => Q(_.target.value)
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
      /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "primary action",
          id: "submit",
          disabled: Z,
          onClick: async () => {
            if (!d.trim() || d.length > 5e4)
              return J("Enter 1–50,000 characters.");
            J("Submitting…");
            try {
              const _ = await q(d);
              J(
                _ + ($.current !== d ? " Submitted the previous draft." : "")
              );
            } catch (_) {
              J(String(_));
            }
          },
          children: N ? "Save attempt" : "Submit solution"
        }
      ),
      /* @__PURE__ */ c.jsx("a", { href: "#history", children: "My submissions →" })
    ] }),
    /* @__PURE__ */ c.jsx("p", { id: "result", role: "status", children: V })
  ] });
}
function Cy({
  name: s,
  self: y,
  winner: v,
  sample: o
}) {
  return /* @__PURE__ */ c.jsxs("details", { children: [
    /* @__PURE__ */ c.jsxs("summary", { children: [
      s,
      y ? " (you)" : ""
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 flex-wrap py-2", children: [
      /* @__PURE__ */ c.jsx("img", { width: 36, src: "assets/byte.svg", alt: "" }),
      /* @__PURE__ */ c.jsx("strong", { children: s }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        o ? "Sample badges" : "Match badges",
        " ·",
        " ",
        v ? "Round winner" : "Contender"
      ] })
    ] })
  ] });
}
function Rh({
  room: s,
  request: y,
  update: v,
  compact: o
}) {
  const [N, M] = L.useState(""), [H, Z] = L.useState(""), [q, B] = L.useState(!1), z = s.rounds.length - 1, d = s.rounds.findLastIndex(
    ($) => $.some((U) => U.seat >= 0)
  ), [j, V] = L.useState(null);
  L.useEffect(() => V(null), [z, s.code]);
  const J = j ?? d, k = s.rounds[J]?.find(($) => $.seat >= 0), P = Math.max(0, Math.ceil(((k?.end || 0) - s.now) / 1e3)), T = k && !k.finished && z === J;
  async function tt($) {
    if (!q) {
      B(!0);
      try {
        v(
          await y({
            action: "chat",
            room: s.code,
            round: J,
            help: $,
            text: $ ? "Could I get a hint?" : N
          })
        ), $ || M((U) => U === N ? "" : U), Z("");
      } catch (U) {
        Z(String(U));
      } finally {
        B(!1);
      }
    }
  }
  return /* @__PURE__ */ c.jsxs("div", { className: "match", children: [
    !o && /* @__PURE__ */ c.jsx(
      vu,
      {
        label: (s.size > 2 ? "Tournament" : "1v1 battle") + " · " + (s.sample ? "Simulation · No live players" : "Local room"),
        title: s.title || "Battle room"
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: "matchHead my-3 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ c.jsxs("strong", { children: [
        s.sample ? "Sample · " : "Room ",
        /* @__PURE__ */ c.jsx("code", { children: s.code })
      ] }),
      T && /* @__PURE__ */ c.jsxs("b", { children: [
        k.overtime ? "Overtime · " : "",
        String(Math.floor(P / 60)).padStart(2, "0"),
        ":",
        String(P % 60).padStart(2, "0")
      ] }),
      !o && /* @__PURE__ */ c.jsx("button", { className: "action", onClick: () => v(null), children: "Leave view" })
    ] }),
    k ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      s.finished && /* @__PURE__ */ c.jsx("h2", { children: s.champion ? s.champion + " wins!" : "Draw" }),
      s.size > 2 && !o && s.rounds.map(($, U) => /* @__PURE__ */ c.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          "Round ",
          U + 1,
          " / ",
          Math.log2(s.size),
          " ·",
          " ",
          $.length === 1 ? "Final" : $.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        $.map((Q, w) => /* @__PURE__ */ c.jsxs("p", { children: [
          Q.players.join(" vs "),
          " ·",
          " ",
          Q.winner ? Q.winner + ($.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          Q.seat >= 0 && /* @__PURE__ */ c.jsx(
            "button",
            {
              className: "action",
              onClick: () => V(U),
              "aria-pressed": J === U,
              children: "View round"
            }
          )
        ] }, w))
      ] }, U)),
      /* @__PURE__ */ c.jsx("div", { className: "scores my-6 grid grid-cols-2 gap-2", children: k.players.map(($, U) => /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx(
          Cy,
          {
            name: $,
            sample: !!s.sample,
            self: k.seat === U,
            winner: k.winner === $
          }
        ),
        /* @__PURE__ */ c.jsx("br", {}),
        k.scores[U],
        " ",
        s.sample ? "sample points" : "tests passed",
        " ·",
        " ",
        k.tries[U],
        " ",
        k.tries[U] === 1 ? "try" : "tries"
      ] }, U)) }),
      T && !o && /* @__PURE__ */ c.jsxs("a", { className: "action primary", href: "#problem/" + k.slug, children: [
        "Open ",
        k.slug.replaceAll("-", " "),
        " →"
      ] }),
      o && /* @__PURE__ */ c.jsx("a", { href: s.size > 2 ? "#tournaments" : "#battles", children: s.size > 2 ? "View bracket & next round →" : "View room →" }),
      /* @__PURE__ */ c.jsx("h3", { children: T ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ c.jsxs("p", { children: [
        s.sample ? "Simulated chat · " : "",
        T ? "Ask for a nudge without leaving your code." : "Compare approaches, complexity and edge cases here."
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "messages max-h-52 overflow-auto", role: "log", children: k.messages.map(($, U) => /* @__PURE__ */ c.jsxs("p", { children: [
        /* @__PURE__ */ c.jsx("strong", { children: $.from }),
        " ",
        $.help ? " · Hint request · " : " · ",
        $.text
      ] }, U)) }),
      /* @__PURE__ */ c.jsxs(
        "form",
        {
          onSubmit: ($) => {
            $.preventDefault(), N.trim() && tt(!1);
          },
          children: [
            /* @__PURE__ */ c.jsx(
              "input",
              {
                "aria-label": "Message opponent",
                placeholder: T ? "Share an approach…" : "Discuss your solution…",
                maxLength: 320,
                value: N,
                onChange: ($) => M($.target.value)
              }
            ),
            /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
              /* @__PURE__ */ c.jsx("button", { className: "action", disabled: q || !N.trim(), children: "Send" }),
              T && /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  className: "action",
                  disabled: q,
                  onClick: () => tt(!0),
                  children: "Ask for help"
                }
              )
            ] })
          ]
        }
      ),
      H && /* @__PURE__ */ c.jsx("p", { role: "alert", children: H })
    ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsxs("h2", { children: [
        "Waiting for players · ",
        s.players.length,
        "/",
        s.size
      ] }),
      /* @__PURE__ */ c.jsx("p", { children: "Share the code with another local player. The timer starts when everyone joins." }),
      /* @__PURE__ */ c.jsx("p", { children: s.players.join("  /  ") })
    ] })
  ] });
}
function Dy({
  tournament: s,
  request: y,
  catalog: v,
  stats: o,
  join: N,
  recent: M
}) {
  const [H, Z] = L.useState(""), [q, B] = L.useState(!1);
  async function z(j) {
    B(!0), Z("");
    try {
      N(await y({ action: "event", series: j }));
    } catch (V) {
      Z(String(V));
    } finally {
      B(!1);
    }
  }
  async function d(j) {
    j.preventDefault();
    const V = Object.fromEntries(new FormData(j.currentTarget));
    B(!0), Z("");
    try {
      N(
        await y(
          V.room ? { action: "join", room: String(V.room).trim().toUpperCase() } : {
            ...V,
            action: "create",
            size: Number(V.size),
            minutes: Number(V.minutes)
          }
        )
      );
    } catch (J) {
      Z(String(J));
    } finally {
      B(!1);
    }
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      vu,
      {
        label: (s ? "Knockout series" : "Head to head") + " · " + o.name,
        title: s ? "Tournaments" : "1v1 battles"
      }
    ),
    o.sample && /* @__PURE__ */ c.jsx("div", { className: "sample-note", children: "Guest mode · Simulated opponents, chat and results" }),
    /* @__PURE__ */ c.jsx("p", { children: s ? "Run a four- or eight-player bracket. Each round brings a new problem." : "Same problem. Same clock. Ask your opponent for a hint whenever you need one." }),
    !s && /* @__PURE__ */ c.jsx(
      "button",
      {
        className: "action primary",
        disabled: q,
        onClick: () => z("quick"),
        children: o.sample ? "Play a sample match →" : "Find a local opponent →"
      }
    ),
    s && /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("h2", { children: "Open events" }),
      /* @__PURE__ */ c.jsxs("p", { children: [
        o.sample ? "Play a simulated bracket." : "Join the next local heat.",
        " ",
        o.sample ? "Sample events start with Mirror Check." : "The opening problem rotates each week or month.",
        " ",
        "Rounds last 15 minutes. Four players play two rounds, eight play three."
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "tools", children: [
        /* @__PURE__ */ c.jsx(
          "button",
          {
            className: "action",
            disabled: q,
            onClick: () => z("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            className: "action",
            disabled: q,
            onClick: () => z("monthly"),
            children: "Monthly Masters · 8 players"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ c.jsxs("form", { className: "panel", onSubmit: d, children: [
        /* @__PURE__ */ c.jsx("h2", { children: s ? "Host a private cup" : "Challenge a friend" }),
        s ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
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
          /* @__PURE__ */ c.jsx("select", { name: "slug", children: v.filter((j) => Object.hasOwn(xa, j.slug)).map((j) => /* @__PURE__ */ c.jsxs("option", { value: j.slug, children: [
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
        /* @__PURE__ */ c.jsx("button", { className: "action primary", disabled: q, children: "Create room →" })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsxs("form", { className: "panel", onSubmit: d, children: [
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
          /* @__PURE__ */ c.jsx("button", { className: "action", disabled: q, children: "Join room →" }),
          /* @__PURE__ */ c.jsx("p", { children: o.sample ? "Try CAFE2026 for a sample room. Opponents and results are simulated." : "Share your code with a signed-in player." })
        ] }),
        /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
          /* @__PURE__ */ c.jsx("h2", { children: "Match rules" }),
          /* @__PURE__ */ c.jsxs("p", { children: [
            o.sample ? "Save an attempt to preview a win. No code is graded." : "Any of the five languages. First full pass wins.",
            " ",
            "At timeout the most tests passed wins. Ties",
            " ",
            s ? "extend the round by two minutes." : "end in a draw."
          ] })
        ] })
      ] })
    ] }),
    H && /* @__PURE__ */ c.jsx("p", { role: "alert", children: H }),
    /* @__PURE__ */ c.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ c.jsxs("p", { children: [
      o.sample ? "Sample rooms" : "Local rooms",
      " · This session"
    ] }),
    M.some((j) => j.size > 2 === s) ? M.filter((j) => j.size > 2 === s).map((j) => /* @__PURE__ */ c.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: q,
        onClick: async () => {
          B(!0);
          try {
            N(await y({ action: "state", room: j.code }));
          } catch (V) {
            Z(String(V));
          } finally {
            B(!1);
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
    /* @__PURE__ */ c.jsx("h2", { children: o.sample ? "Sample standings" : "Local standings" }),
    o.ranking.length ? o.ranking.map((j, V) => /* @__PURE__ */ c.jsxs("div", { className: "timeRow", children: [
      "#",
      V + 1,
      " ",
      j.name,
      /* @__PURE__ */ c.jsxs("span", { children: [
        j.wins,
        " wins"
      ] }),
      V === 0 ? "Champion" : ""
    ] }, V)) : /* @__PURE__ */ c.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const Qs = (s) => Math.floor(s / 60) + "m " + Math.floor(s % 60) + "s", gn = (s) => new Date(s).toLocaleDateString("sv-SE"), Ry = (s, y) => y ? Math.round(100 * s / y) + "%" : "—", Vs = (s) => s.verdict === "ACCEPTED";
function Uy({ stats: s, catalog: y }) {
  const v = s.attempts.filter((T) => T.verdict !== "SAVED"), o = new Set(v.filter(Vs).map((T) => T.slug)), N = new Set(v.map((T) => T.slug)), M = (T) => T.reduce((tt, $) => tt + $.seconds, 0), H = /* @__PURE__ */ new Date(), Z = /* @__PURE__ */ new Map();
  for (const T of v) Z.set(gn(T.at), (Z.get(gn(T.at)) || 0) + 1);
  let q = 0;
  for (Z.has(gn(H)) || H.setDate(H.getDate() - 1); Z.has(gn(H)); )
    q++, H.setDate(H.getDate() - 1);
  const B = y.reduce((T, tt) => {
    const $ = xa[tt.slug]?.topic || "Other";
    return (T[$] ??= []).push(tt), T;
  }, {}), z = Object.entries(B).map(([T, tt]) => {
    const $ = v.filter((U) => tt.some((Q) => Q.slug === U.slug));
    return {
      name: T,
      items: tt,
      attempts: $,
      rate: $.filter(Vs).length / ($.length || 1)
    };
  }), d = z.filter((T) => T.attempts.length && T.rate < 1).sort((T, tt) => T.rate - tt.rate)[0], j = /* @__PURE__ */ new Date(), V = Array.from(
    { length: 14 },
    (T, tt) => gn(
      new Date(j.getFullYear(), j.getMonth(), j.getDate() - 13 + tt)
    )
  ), J = (T) => Ry(T.filter(Vs).length, T.length), k = (T) => J(
    v.filter((tt) => V.slice(T, T + 7).includes(gn(tt.at)))
  ), P = [
    ["Solved", o.size + " / " + y.length],
    ["Success rate", J(v)],
    [
      "Avg. per problem",
      N.size ? Qs(M(v) / N.size) : "—"
    ],
    ["Active streak", q + (q === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(vu, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ c.jsxs("p", { children: [
      v.length ? v.length + (v.length === 1 ? " graded submission · " : " graded submissions · ") + Qs(M(v)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      s.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: P.map(([T, tt]) => /* @__PURE__ */ c.jsxs("div", { children: [
      T,
      /* @__PURE__ */ c.jsx("strong", { children: tt })
    ] }, T)) }),
    /* @__PURE__ */ c.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ c.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ c.jsx("div", { className: "bars", children: V.map((T) => /* @__PURE__ */ c.jsxs("div", { title: T + " · " + (Z.get(T) || 0), children: [
          /* @__PURE__ */ c.jsx("small", { children: Z.get(T) || "" }),
          /* @__PURE__ */ c.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (Z.get(T) || 0) / Math.max(1, ...Z.values())
                )
              }
            }
          ),
          /* @__PURE__ */ c.jsx("small", { children: T.slice(-2) })
        ] }, T)) }),
        /* @__PURE__ */ c.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          k(0),
          " → latest 7 days",
          " ",
          k(7)
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ c.jsx("h2", { children: "Topic accuracy" }),
        z.map((T) => /* @__PURE__ */ c.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ c.jsx("span", { children: T.name }),
          /* @__PURE__ */ c.jsx("progress", { max: 1, value: T.rate }),
          J(T.attempts)
        ] }, T.name)),
        d && /* @__PURE__ */ c.jsxs(
          "a",
          {
            href: "#problem/" + (d.items.find((T) => !o.has(T.slug)) || d.items[0]).slug,
            children: [
              "Review ",
              d.name,
              " →"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("h2", { children: "Achievements" }),
    /* @__PURE__ */ c.jsx("a", { href: "#profile", children: "Badge collection →" }),
    /* @__PURE__ */ c.jsx("p", { children: [
      o.size && "First solve",
      q >= 3 && "Three-day streak",
      s.wins && "Match winner",
      s.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ c.jsx("h2", { children: "Time by problem" }),
    y.map((T) => /* @__PURE__ */ c.jsxs("a", { className: "timeRow", href: "#problem/" + T.slug, children: [
      T.title,
      /* @__PURE__ */ c.jsx("span", { children: o.has(T.slug) ? "Solved" : N.has(T.slug) ? "Attempted" : "Unsolved" }),
      Qs(M(v.filter((tt) => tt.slug === T.slug)))
    ] }, T.slug)),
    /* @__PURE__ */ c.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const Hy = (s) => s.verdict === "ACCEPTED";
function wy({ stats: s, catalog: y }) {
  const v = s.custom || {}, [o, N] = L.useState(s.sample && v.name || s.name), [M, H] = L.useState(s.sample && v.icon || "byte"), Z = new Set(s.attempts.filter(Hy).map((B) => B.slug)), q = [
    ["terminal", "First commit", "Submit a solution", s.attempts.length],
    ["mountain", "Summit", "Solve three problems", Z.size >= 3],
    ["byte", "Duelist", "Win a match", s.wins],
    ["disk", "Cup holder", "Win a tournament", s.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      y.length && Z.size === y.length
    ]
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("div", { className: "kicker", children: s.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ c.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + M + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("h1", { children: o.trim() || "Guest" }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          Z.size,
          " solved · ",
          s.wins,
          " wins · ",
          s.cups,
          " ",
          s.cups === 1 ? "cup" : "cups"
        ] })
      ] })
    ] }),
    s.sample && /* @__PURE__ */ c.jsxs("div", { className: "tools my-4", children: [
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Display name",
        " ",
        /* @__PURE__ */ c.jsx(
          "input",
          {
            maxLength: 22,
            value: o,
            onChange: (B) => {
              N(B.target.value), v.name = B.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((B) => /* @__PURE__ */ c.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + B,
          "aria-pressed": B === M,
          onClick: () => {
            H(B), v.icon = B;
          },
          children: /* @__PURE__ */ c.jsx("img", { alt: "", width: "26", src: "assets/" + B + ".svg" })
        },
        B
      ))
    ] }),
    /* @__PURE__ */ c.jsxs("details", { className: "panel my-4", children: [
      /* @__PURE__ */ c.jsx("summary", { children: "Public card preview" }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ c.jsx("img", { src: "assets/" + M + ".svg", alt: "", width: 48 }),
        /* @__PURE__ */ c.jsx("strong", { children: o.trim() || "Guest" })
      ] }),
      /* @__PURE__ */ c.jsxs("p", { children: [
        s.sample ? "Sample badges · " : "",
        q.filter((B) => B[3]).map((B) => B[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ c.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ c.jsxs("h2", { children: [
      "Badge collection · ",
      q.filter((B) => B[3]).length,
      "/",
      q.length
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "awards", children: q.map(([B, z, d, j]) => /* @__PURE__ */ c.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ c.jsx("img", { src: "assets/" + B + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ c.jsx("h3", { children: z }),
      /* @__PURE__ */ c.jsx("p", { children: d }),
      /* @__PURE__ */ c.jsx("strong", { children: j ? "Unlocked" : "Locked" })
    ] }, z)) }),
    /* @__PURE__ */ c.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function Uh(s, { code: y, title: v, size: o, champion: N, finished: M }) {
  return [
    { code: y, title: v, size: o, champion: N, finished: M },
    ...s.filter((H) => H.code !== y)
  ].slice(0, 12);
}
const By = [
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
function Yy(s) {
  const y = s.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(y) ? y : By.find((v) => v === y) ?? "home";
}
let tc = "";
const $l = [
  {
    title: "Two Sum",
    slug: "two-sum",
    difficulty: "EASY",
    statement: `Given an integer array and a target, return the zero-based indices of two distinct entries that sum to the target. There is exactly one solution.

Example
[2, 7, 11, 15], target 9
Output: [0, 1]`,
    timeLimitMs: 1e3,
    memoryLimitMb: 128
  },
  {
    title: "Mirror Check",
    slug: "mirror-check",
    difficulty: "EASY",
    statement: `Return true if a nonempty lowercase word reads the same in both directions.

Example
level → true
code → false`,
    timeLimitMs: 1e3,
    memoryLimitMb: 128
  },
  {
    title: "Coin Change",
    slug: "coin-change",
    difficulty: "MEDIUM",
    statement: `Find the fewest coins needed to reach an amount using positive denominations. Reuse is allowed. Return -1 if impossible.

Example
[1, 2, 5], amount 11 → 3`,
    timeLimitMs: 1e3,
    memoryLimitMb: 128
  },
  {
    title: "Minimum Window",
    slug: "minimum-window",
    difficulty: "HARD",
    statement: `Return the shortest substring containing every character of a second string, including repeats. Choose the earliest match on ties or an empty string if no match exists.

Example
ADOBECODEBANC, ABC → BANC`,
    timeLimitMs: 1e3,
    memoryLimitMb: 128
  },
  {
    slug: "path-exists",
    title: "Path Exists",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given n vertices numbered from 0 and undirected edge pairs, return whether start can reach end. A vertex can reach itself."
  },
  {
    slug: "tree-depth",
    title: "Tree Depth",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the maximum number of nodes along a root-to-leaf path. A tree is null or [value, left, right]. Missing children are empty."
  }
];
let yn = [];
function Jh() {
  tc = "Guest", Ky(), Zs("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), Zs("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function Zs(s, y, v, o = !1) {
  yn.unshift({
    id: yn.length + 1,
    problemSlug: s,
    language: y,
    code: v,
    verdict: o ? "SAMPLE" : "GUEST",
    createdAt: o ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const qy = async () => $l, Gy = (s) => $l.some((y) => y.slug === s);
async function Fh(s) {
  const y = $l.find((v) => v.slug === s);
  if (!y) throw Error("This problem is unavailable in guest mode.");
  return y;
}
async function kh(s, y, v, o = "GUEST") {
  await Fh(s), Zs(s, y, v), yn[0].verdict = o;
}
const Ly = async () => yn.slice(), Xy = async (s) => yn.find((y) => y.id === s), Qy = () => {
}, Vy = async () => {
};
function Ks() {
  tc = "", yn = [], Wi.clear(), pl = null;
}
let pl;
const Wi = /* @__PURE__ */ new Map(), Zy = ["Store earlier values in a map and look up the complement.", "Compare characters from opposite ends.", "Build answers from amount zero up.", "Shrink the window once every required character is present.", "Mark visited vertices before adding their neighbors.", "Take the larger subtree depth and add one."];
function Ky() {
  Wi.clear();
  const s = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1].map((y, v) => ({
    slug: $l[y].slug,
    seconds: 180 + v * 34,
    at: Date.now() - (13 - v) * 864e5,
    verdict: y === 3 || v % 4 === 0 ? "WRONG_ANSWER" : "ACCEPTED"
  }));
  pl = {
    custom: {},
    sample: !0,
    name: "Guest",
    wins: 5,
    cups: 1,
    attempts: s,
    ranking: [{ name: "Akira", wins: 12 }, { name: "Mika", wins: 9 }, { name: "Guest", wins: 5 }, { name: "Kai", wins: 3 }]
  };
}
function Wh(s, y, v) {
  s.rounds.push(Array.from({ length: y.length / 2 }, (o, N) => {
    const M = y.slice(N * 2, N * 2 + 2);
    return {
      players: M,
      seat: N ? -1 : 0,
      slug: v,
      end: Date.now() + s.duration,
      scores: N ? [4, 2] : [0, 2],
      tries: N ? [2, 1] : [0, 1],
      winner: N ? M[0] : null,
      finished: !!N,
      messages: N ? [] : [{ from: M[1], text: "Need a hint? Just ask." }]
    };
  }));
}
function Hh(s, y) {
  const v = s.rounds.at(-1), o = v[0];
  if (o.finished = !0, o.winner = o.players[y ? 0 : 1], y && v.length > 1) {
    const N = ($l.findIndex((M) => M.slug === o.slug) + 1) % $l.length;
    Wh(s, v.map((M) => M.winner), $l[N].slug);
  } else
    s.finished = !0, s.champion = y ? "Guest" : o.winner, y && (pl.wins++, s.size > 2 && pl.cups++, pl.ranking.find((N) => N.name === "Guest").wins++, pl.ranking.sort((N, M) => M.wins - N.wins));
}
function Jy(s) {
  if (s.action === "stats") return { ...structuredClone(pl), custom: pl.custom };
  let y = Wi.get(s.room);
  if (s.action === "join" && !y && s.room !== "CAFE2026") throw Error("Use CAFE2026 for a sample room.");
  if (["create", "event"].includes(s.action) || s.action === "join" && !y) {
    const v = s.size || (s.series === "monthly" ? 8 : s.series === "weekly" ? 4 : 2), o = ["Guest", "Akira", "Mika", "Kai", "Ren", "Aya", "Rio", "Yuki"].slice(0, v), N = s.room || crypto.randomUUID().slice(0, 8).toUpperCase();
    y = {
      sample: !0,
      size: v,
      code: N,
      players: o,
      title: s.title || (v === 2 ? "Rooftop duel" : "Midnight cup"),
      rounds: [],
      duration: (s.minutes || 15) * 6e4
    }, Wh(y, o, s.slug || "mirror-check"), Wi.set(N, y);
  }
  if (y && !y.finished && Date.now() >= y.rounds.at(-1)[0].end && Hh(y, !1), s.action === "attempt") {
    const v = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (y) {
      const o = y.rounds.at(-1)[0];
      if (y.finished || s.round !== y.rounds.length - 1 || s.slug !== o.slug) throw Error("Round ended. Open the bracket.");
      o.tries[0]++, o.scores[0] = 4, Hh(y, !0);
    }
    return pl.attempts.push({ slug: s.slug, at: Date.now(), seconds: s.seconds, verdict: "SAVED" }), v;
  }
  if (!y) throw Error("Guest room expired.");
  if (s.action === "chat") {
    const v = y.rounds[s.round][0];
    v.messages.push({ from: "Guest", text: s.text, help: s.help }, {
      from: v.players[1],
      text: s.help ? Zy[$l.findIndex((o) => o.slug === v.slug)] : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...y, now: Date.now() });
}
const Fy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: Jy,
  checkExpiry: Qy,
  clearSession: Ks,
  history: Ly,
  listProblems: qy,
  logout: Vy,
  problem: Fh,
  startGuest: Jh,
  submission: Xy,
  submit: kh,
  get username() {
    return tc;
  },
  validSlug: Gy
}, Symbol.toStringTag, { value: "Module" }));
function ky(s) {
  return window.addEventListener("hashchange", s), () => window.removeEventListener("hashchange", s);
}
const Ji = () => Yy(location.hash), Wy = {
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
function $y() {
  const s = L.useSyncExternalStore(ky, Ji), y = s.startsWith("problem/") ? "studio" : s, [v, o] = L.useState(!1), N = { paused: v, toggle: () => o((T) => !T) }, [M, H] = L.useState("visitor"), [Z, q] = L.useState(""), [B, z] = L.useState(!1), d = L.useRef("problems"), j = L.useRef(null), V = y === "signup" || y === "login", J = !V && y !== "home";
  L.useEffect(() => {
    M === "visitor" && J && s === Ji() && (Jh(), H("guest")), (y === "guest" || V && M === "account") && location.replace("#problems"), document.title = (Wy[y] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), j.current?.focus({ preventScroll: !0 });
  }, [s, y, J, V, M]), L.useEffect(() => {
    const T = () => {
      d.current = ["login", "signup", "guest", "home"].includes(Ji()) ? "problems" : Ji(), z(!1), q("Your session expired. Log in again to continue."), H("visitor"), location.replace("#login");
    }, tt = () => z(!0);
    return window.addEventListener("signed-out", T), window.addEventListener("session-warning", tt), window.addEventListener("pageshow", Ea), document.addEventListener("visibilitychange", Ea), () => {
      window.removeEventListener("signed-out", T), window.removeEventListener("session-warning", tt), window.removeEventListener("pageshow", Ea), document.removeEventListener("visibilitychange", Ea);
    };
  }, []);
  const k = M === "guest";
  function P() {
    k && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (k ? Ks() : (Qh().catch(() => {
    }), Ii()), H("visitor"), q(""), z(!1), d.current = "problems", location.replace(k ? "#home" : "#login"));
  }
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (T) => {
          T.preventDefault(), j.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ c.jsx(
      py,
      {
        page: y,
        session: {
          username: k ? tc : $i,
          guest: k,
          onLogout: P
        }
      }
    ),
    /* @__PURE__ */ c.jsxs("main", { ref: j, id: "main", tabIndex: -1, children: [
      B && /* @__PURE__ */ c.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      y === "home" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx(hy, { motion: N }),
        /* @__PURE__ */ c.jsx(ay, { paused: v })
      ] }),
      V && /* @__PURE__ */ c.jsx(
        vy,
        {
          motion: N,
          signup: y === "signup",
          notice: Z,
          done: (T) => {
            if (T) {
              q("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            Ks(), H("account"), q(""), location.hash = d.current, d.current = "problems";
          }
        },
        y
      ),
      M !== "visitor" && /* @__PURE__ */ c.jsx(Iy, { sample: k, route: s, page: y }, M)
    ] })
  ] });
}
function Iy({
  sample: s,
  route: y,
  page: v
}) {
  const o = s ? Fy : my, [N, M] = L.useState(null), [H, Z] = L.useState([]), [q, B] = L.useState(""), [z, d] = L.useState(""), [j, V] = L.useState(0), [J, k] = L.useState(), P = L.useRef(!0), T = L.useRef(/* @__PURE__ */ new Set()), tt = L.useRef(!0);
  L.useEffect(
    () => () => {
      tt.current = !1;
    },
    []
  );
  const $ = async (K) => {
    const ut = await o.arena(K, "");
    if (!tt.current) throw Error("Session ended.");
    return ut;
  };
  function U(K) {
    M(K), B(""), K && Z((ut) => Uh(ut, K));
  }
  L.useEffect(() => {
    if (!N) return;
    let K = !0, ut;
    async function ot() {
      try {
        const ct = await $({ action: "state", room: N.code });
        K && U(ct);
      } catch (ct) {
        K && (B(String(ct)), ut = window.setTimeout(ot, 3e3));
      }
    }
    return ut = window.setTimeout(ot, N.finished ? 2500 : 1e3), () => {
      K = !1, clearTimeout(ut);
    };
  }, [N]), L.useEffect(() => {
    let K = !0;
    d(""), k(void 0);
    async function ut() {
      if (v === "studio") {
        const ot = await o.problem(y.slice(8));
        K && k({ route: y, item: ot, catalog: [] });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        v
      )) {
        const [ot, ct] = await Promise.all([
          o.listProblems(),
          Promise.resolve().then(() => o.arena({ action: "stats" }, "")).catch((R) => {
            if (v !== "problems") throw R;
          })
        ]);
        K && (P.current = !!ct, k({ route: y, catalog: ot, stats: ct }));
      }
    }
    return ut().catch((ot) => {
      K && d(String(ot));
    }), () => {
      K = !1;
    };
  }, [v, y, j, o]);
  const Q = N?.rounds.at(-1)?.find((K) => K.seat >= 0);
  async function w(K, ut, ot) {
    const ct = y.slice(8), R = N && Q && !Q.finished && Q.slug === ct;
    if (Object.hasOwn(xa, ct) && (P.current || R)) {
      const D = await o.arena(
        {
          action: "attempt",
          slug: ct,
          code: K,
          language: ut,
          seconds: ot,
          ...R ? { room: N.code, round: N.rounds.length - 1 } : {}
        },
        ""
      );
      if (!tt.current) throw Error("Session ended.");
      if (s && await kh(ct, ut, K, "UNGRADED"), R)
        try {
          const G = await $({ action: "state", room: N.code });
          M(
            (lt) => lt?.code === G.code && lt.now <= G.now ? G : lt
          ), Z((lt) => Uh(lt, G));
        } catch {
          B("Waiting for a room update…");
        }
      return s ? R ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded." : D.verdict.replaceAll("_", " ") + " · " + D.passed + "/" + D.total + " tests passed.";
    }
    return await o.submit(ct, ut, K), T.current.add(ct), "Saved without grading.";
  }
  if (v === "history")
    return /* @__PURE__ */ c.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ c.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ c.jsx(vu, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ c.jsx("p", { children: s ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ c.jsx(Kh, { api: o })
    ] });
  if (["home", "login", "signup", "guest"].includes(v)) return null;
  if (z)
    return /* @__PURE__ */ c.jsxs("p", { className: "page", role: "alert", children: [
      z,
      " ",
      /* @__PURE__ */ c.jsx("button", { className: "action", onClick: () => V(j + 1), children: "Retry" })
    ] });
  if (!J || J.route !== y)
    return /* @__PURE__ */ c.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: _, stats: Y, item: rt } = J, gt = { request: $, update: U };
  if (rt)
    return /* @__PURE__ */ c.jsxs("section", { id: "studio", className: "page", children: [
      /* @__PURE__ */ c.jsx("a", { href: "#problems", children: "← All problems" }),
      /* @__PURE__ */ c.jsx(
        _y,
        {
          item: rt,
          api: o,
          guest: s,
          user: o.username,
          submit: w,
          children: N && Q?.slug === rt.slug && /* @__PURE__ */ c.jsx(Rh, { room: N, compact: !0, ...gt })
        },
        y
      )
    ] });
  if (v === "problems")
    return /* @__PURE__ */ c.jsxs("section", { className: "page", id: "library", children: [
      /* @__PURE__ */ c.jsx(vu, { label: "Problem library", title: "Practice" }),
      /* @__PURE__ */ c.jsx(
        Ey,
        {
          guest: s,
          ready: !!Y,
          rows: _.map((K) => {
            const ut = Y?.attempts.filter((ot) => ot.slug === K.slug);
            return {
              ...K,
              topic: xa[K.slug]?.topic || "Other",
              status: ut ? ut.some((ot) => ot.verdict === "ACCEPTED") ? "Solved" : ut.length || T.current.has(K.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!Y) return null;
  const Et = v === "tournaments";
  return /* @__PURE__ */ c.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ c.jsx("div", { id: "connection", role: "status", children: q }),
    v === "dashboard" ? /* @__PURE__ */ c.jsx(Uy, { stats: Y, catalog: _ }) : v === "profile" ? /* @__PURE__ */ c.jsx(wy, { stats: Y, catalog: _ }) : N && N.size > 2 === Et ? /* @__PURE__ */ c.jsx(Rh, { room: N, ...gt }) : /* @__PURE__ */ c.jsx(
      Dy,
      {
        request: $,
        recent: H,
        tournament: Et,
        stats: Y,
        catalog: _,
        join: (K) => {
          U(K), location.hash = K.size > 2 ? "tournaments" : "battles";
        }
      },
      v
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : ey.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ c.jsx($y, {}));
